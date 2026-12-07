const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const https = require('https');
const http = require('http');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const os = require('os');
const cloudinary = require('cloudinary').v2;
require('dotenv').config();

const { db } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
app.set('trust proxy', 1);
const JWT_SECRET = process.env.JWT_SECRET || (process.env.NODE_ENV === 'production' ? '' : 'local-development-only-change-before-deploy');
if (!JWT_SECRET) throw new Error('JWT_SECRET must be configured in production');
const NEWS_API_KEY = process.env.NEWS_API_KEY || '';
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4.1-mini';
const guideRequestWindows = new Map();

// Configure Cloudinary API
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Ensure local uploads folder exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Get Server IP for local network access
function getServerIP() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
}

// Middleware
const allowedOrigins = [...new Set([
    ...(process.env.FRONTEND_ORIGIN || '').split(',').map(origin => origin.trim()).filter(Boolean),
    'https://mynotes-ppq0.onrender.com'
])];
app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error('Origin is not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// This process serves the API only. Deploy the static frontend separately.
app.get('/', (req, res) => res.status(200).json({ service: 'MyNotes API', health: '/health' }));

// Multer Storage Configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadsDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        const safeName = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
        cb(null, `${safeName}-${uniqueSuffix}${ext}`);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 50 * 1024 * 1024 } // 50MB Max File Size
});

// Helper for JWT Token Verification
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        req.user = null;
        return next();
    }

    jwt.verify(token, JWT_SECRET, async (err, decoded) => {
        if (err) {
            req.user = null;
        } else {
            // Fetch live user record to verify active status & current role
            const user = await db.getUserById(decoded.id);
            if (user && user.status !== 'suspended') {
                req.user = {
                    id: user.id || user._id,
                    username: user.username,
                    email: user.email,
                    role: user.role || 'user',
                    profileImage: user.profile_image || user.profileImage || null
                };
            } else {
                req.user = null;
            }
        }
        next();
    });
}

// Strict Auth Middleware for Protected Actions
function requireAuth(req, res, next) {
    if (!req.user) {
        return res.status(401).json({ success: false, message: 'Authentication required' });
    }
    next();
}

// Strict Role-Based Access Control (RBAC) Admin Middleware
function requireAdmin(req, res, next) {
    if (!req.user) {
        return res.status(401).json({ success: false, message: 'Authentication required' });
    }
    if (req.user.role !== 'admin') {
        return res.status(403).json({ success: false, message: 'Access denied: Admin privileges required' });
    }
    next();
}

// Cloudinary credentials can be supplied as separate variables or CLOUDINARY_URL.
function cloudinaryConfigured() {
    const config = cloudinary.config();
    return Boolean(config.cloud_name && config.api_key && config.api_secret);
}

// Helper to Upload File to Cloudinary
async function uploadToCloudinary(filePath, originalname) {
    try {
        if (!cloudinaryConfigured()) {
            throw new Error('Cloudinary storage is not configured');
        }
        const ext = path.extname(originalname).toLowerCase();
        let resourceType = 'auto';
        if (['.pdf', '.doc', '.docx', '.txt', '.ppt', '.pptx', '.xls', '.xlsx'].includes(ext)) {
            resourceType = 'raw';
        } else if (['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext)) {
            resourceType = 'image';
        }

        const result = await cloudinary.uploader.upload(filePath, {
            folder: 'mynotes_uploads',
            resource_type: resourceType,
            type: 'upload',
            access_control: [{ access_type: 'anonymous' }],
            use_filename: true,
            unique_filename: true,
            flags: 'attachment:false'
        });

        return result;
    } catch (err) {
        console.error('Cloudinary upload failed:', err.message);
        throw err;
    }
}

// Helper function to map mimetypes / extensions to file types
function getFileType(mimetype, originalname = '') {
    const ext = path.extname(originalname).toLowerCase();
    if (mimetype.startsWith('image/') || ['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext)) return 'img';
    if (mimetype === 'application/pdf' || ext === '.pdf') return 'pdf';
    if (mimetype === 'text/plain' || ext === '.txt') return 'txt';
    if (['.doc', '.docx'].includes(ext) || mimetype.includes('word')) return 'doc';
    if (['.ppt', '.pptx'].includes(ext) || mimetype.includes('presentation')) return 'ppt';
    if (['.xls', '.xlsx'].includes(ext) || mimetype.includes('spreadsheet') || mimetype.includes('excel')) return 'xls';
    if (mimetype.startsWith('video/') || ['.mp4', '.webm', '.mov', '.m4v', '.ogg'].includes(ext)) return 'video';
    return 'other';
}

function buildAcademicFilename(originalName, metadata) {
    const extension = path.extname(originalName || '').toLowerCase();
    const originalBase = path.basename(originalName || 'study-resource', extension);
    const labels = [
        metadata.course,
        metadata.classLevel !== 'N/A' ? metadata.classLevel : metadata.branch,
        metadata.semester,
        metadata.subject
    ].filter(value => value && !['General', 'N/A', 'All Semesters'].includes(String(value).trim()));
    const prefix = [...new Set(labels.map(value => String(value).trim()).filter(Boolean))].join(' - ');
    const safePrefix = prefix.replace(/[<>:"/\\|?*\x00-\x1F]/g, ' ').replace(/\s+/g, ' ').trim();
    const safeBase = String(originalBase || 'study-resource').replace(/[<>:"/\\|?*\x00-\x1F]/g, ' ').replace(/\s+/g, ' ').trim();
    const availableBase = Math.max(8, 180 - extension.length - safePrefix.length - 3);
    const fileLabel = `${safePrefix ? `${safePrefix} - ` : ''}${safeBase.slice(0, availableBase)}`.trim();
    return `${fileLabel || 'study-resource'}${extension}`;
}

function validHttpUrl(value) {
    try {
        const url = new URL(String(value || '').trim());
        return ['http:', 'https:'].includes(url.protocol) ? url.toString() : null;
    } catch (_) {
        return null;
    }
}

async function deleteCloudinaryAsset(file) {
    if (!file || !file.cloudinaryId || !cloudinaryConfigured()) return;
    const preferred = file.cloudinaryResourceType || (file.type === 'video' ? 'video' : (['pdf', 'doc', 'ppt', 'xls', 'txt'].includes(file.type) ? 'raw' : 'image'));
    const types = [...new Set([preferred, 'raw', 'image', 'video'])];
    for (const resource_type of types) {
        try {
            const result = await cloudinary.uploader.destroy(file.cloudinaryId, {
                resource_type,
                type: file.cloudinaryDeliveryType || 'upload',
                invalidate: true
            });
            if (result.result === 'ok') return;
        } catch (error) {
            console.warn('Cloudinary cleanup attempt failed:', error.message);
        }
    }
}

async function cleanupDeletedFile(file) {
    await deleteCloudinaryAsset(file);
    const storedName = file && (file.filename || (file.path ? path.basename(file.path) : ''));
    if (!storedName) return;
    const uploadRoot = path.resolve(uploadsDir);
    const localPath = path.resolve(uploadRoot, path.basename(storedName));
    if (!localPath.startsWith(`${uploadRoot}${path.sep}`) || !fs.existsSync(localPath)) return;
    if (fs.statSync(localPath).isFile()) fs.unlinkSync(localPath);
}

// ==========================================
// ROUTES
// ==========================================

// Health check endpoint
app.get('/health', async (req, res) => {
    const dbStatus = await db.testConnection();
    res.json({
        status: 'ok',
        message: 'MyNotes Universal Platform Server is running with MongoDB Atlas, Cloudinary & News Engine',
        database: dbStatus ? 'connected' : 'local_json',
        ip: getServerIP(),
        port: PORT
    });
});

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
    try {
        const { username, email, password, profileImage } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ success: false, message: 'Username, email, and password are required' });
        }
        if (profileImage && (!/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+=*$/.test(profileImage) || profileImage.length > 1_500_000)) {
            return res.status(400).json({ success: false, message: 'Choose a PNG, JPEG, WEBP, or GIF photo under 1 MB.' });
        }

        const existingUsername = await db.getUserByUsername(username);
        if (existingUsername) {
            return res.status(400).json({ success: false, message: 'Username already taken' });
        }

        const existingEmail = await db.getUserByEmail(email);
        if (existingEmail) {
            return res.status(400).json({ success: false, message: 'Email address already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const userId = Date.now().toString();
        const newUser = await db.createUser(userId, username, email, hashedPassword, profileImage, 'user');

        const token = jwt.sign(
            { id: newUser.id, username: newUser.username, role: newUser.role },
            JWT_SECRET,
            { expiresIn: '30d' }
        );

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            token,
            user: {
                id: newUser.id,
                username: newUser.username,
                email: newUser.email,
                role: newUser.role,
                profileImage: newUser.profile_image || newUser.profileImage
            }
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ success: false, message: 'Server error during registration' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ success: false, message: 'Username/email and password are required' });
        }

        // Allow login with either username OR email
        let user = await db.getUserByUsername(username);
        if (!user) {
            user = await db.getUserByEmail(username);
        }

        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid username/email or password' });
        }

        if (user.status === 'suspended') {
            return res.status(403).json({ success: false, message: 'Account is suspended. Please contact admin.' });
        }

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(401).json({ success: false, message: 'Invalid username/email or password' });
        }

        const token = jwt.sign(
            { id: user.id || user._id, username: user.username, role: user.role || 'user' },
            JWT_SECRET,
            { expiresIn: '30d' }
        );

        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user.id || user._id,
                username: user.username,
                email: user.email,
                role: user.role || 'user',
                profileImage: user.profile_image || user.profileImage
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, message: 'Server error during login' });
    }
});

app.get('/api/auth/me', authenticateToken, requireAuth, (req, res) => {
    res.json({ success: true, user: req.user });
});

app.patch('/api/auth/profile-image', authenticateToken, requireAuth, async (req, res) => {
    const profileImage = String(req.body.profileImage || '');
    const validImage = /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+=*$/.test(profileImage);
    if (!validImage || profileImage.length > 1_500_000) {
        return res.status(400).json({ success: false, message: 'Choose a PNG, JPEG, WEBP, or GIF image under 1 MB.' });
    }
    try {
        const user = await db.updateUserProfileImage(req.user.id, profileImage);
        if (!user) return res.status(404).json({ success: false, message: 'Account not found.' });
        res.json({ success: true, user: { id: user.id || user._id, username: user.username, email: user.email, role: user.role || 'user', profileImage: user.profileImage || user.profile_image || null } });
    } catch (error) {
        console.error('Profile image update error:', error.message);
        res.status(500).json({ success: false, message: 'Could not save your profile photo. Please retry.' });
    }
});

// Serve uploader avatars only to signed-in viewers; do not expose profile images publicly.
app.get('/api/users/:id/avatar', authenticateToken, requireAuth, async (req, res) => {
    try {
        const user = await db.getUserById(req.params.id);
        const match = String(user?.profile_image || user?.profileImage || '').match(/^data:image\/(png|jpeg|webp|gif);base64,([A-Za-z0-9+/]+=*)$/);
        if (!match) return res.sendStatus(404);
        const imageBytes = Buffer.from(match[2], 'base64');
        if (!imageBytes.length || imageBytes.length > 1024 * 1024) return res.sendStatus(404);
        res.set({ 'Cache-Control': 'private, max-age=300', 'X-Content-Type-Options': 'nosniff' });
        res.type(`image/${match[1]}`).send(imageBytes);
    } catch (error) {
        console.error('Uploader avatar read error:', error.message);
        res.sendStatus(404);
    }
});

// GET Shared Notes with Multi-Criteria Advanced Filtering & Search
app.get('/api/files', authenticateToken, async (req, res) => {
    try {
        const filters = {
            educationLevel: req.query.educationLevel,
            classLevel: req.query.classLevel,
            stream: req.query.stream,
            branch: req.query.branch,
            semester: req.query.semester,
            subject: req.query.subject,
            category: req.query.category,
            type: req.query.type,
            search: req.query.search,
            sort: req.query.sort
        };

        const files = await db.getPublicFiles(filters);
        res.json({ success: true, files, count: files.length });
    } catch (error) {
        console.error('Fetch shared notes error:', error);
        res.status(500).json({ success: false, message: 'Error fetching shared notes' });
    }
});

// Upload Notes with Full Academic Metadata
app.post('/api/files/upload', authenticateToken, requireAuth, upload.array('files', 10), async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ success: false, message: 'No files were selected for upload' });
        }

        const title = req.body.title || '';
        const educationLevel = req.body.educationLevel || 'Engineering';
        const classLevel = req.body.classLevel || 'N/A';
        const stream = req.body.stream || 'N/A';
        const course = req.body.course || 'General';
        const branch = req.body.branch || 'Computer Science Engineering';
        const year = req.body.year || 'N/A';
        const semester = req.body.semester || 'Sem 1';
        const subject = req.body.subject || 'General';
        const category = req.body.category || 'Class Notes';
        const description = req.body.description || '';
        const tags = req.body.tags ? String(req.body.tags).split(',').map(t => t.trim()) : [];
        const academicYear = req.body.academicYear || '2025-2026';
        const isCustomSubject = req.body.isCustomSubject === 'true' || req.body.isCustomSubject === true;
        const isCustomBranch = req.body.isCustomBranch === 'true' || req.body.isCustomBranch === true;

        const uploaderId = req.user ? req.user.id : 'anonymous';
        const uploaderName = req.user ? req.user.username : 'Student';
        const uploaderEmail = req.user ? (req.user.email || '') : '';

        const uploadedFiles = [];
        for (const file of req.files) {
            const fileType = getFileType(file.mimetype, file.originalname);
            const cloudRes = await uploadToCloudinary(file.path, file.originalname);
            
            const fileData = {
                id: Date.now().toString() + '-' + Math.random().toString(36).substring(2, 9),
                title: title || file.originalname,
                name: buildAcademicFilename(file.originalname, { course, classLevel, branch, semester, subject }),
                filename: file.filename,
                url: cloudRes ? cloudRes.secure_url : `/uploads/${file.filename}`,
                cloudinaryId: cloudRes ? cloudRes.public_id : null,
                cloudinaryResourceType: cloudRes ? cloudRes.resource_type : null,
                cloudinaryDeliveryType: cloudRes ? cloudRes.type : null,
                resourceKind: 'file',
                resourceUrl: '',
                type: fileType,
                size: file.size,
                mimetype: file.mimetype,
                
                educationLevel: educationLevel,
                classLevel: classLevel,
                stream: stream,
                course: course,
                branch: branch,
                year: year,
                semester: semester,
                subject: subject,
                category: category,
                description: description,
                tags: tags,
                academicYear: academicYear,
                isCustomSubject: isCustomSubject,
                isCustomBranch: isCustomBranch,

                uploaderId: uploaderId,
                uploader: uploaderName,
                uploaderEmail: uploaderEmail,
                downloadCount: 0,
                uploadDate: new Date()
            };

            const savedFile = await db.createFile(fileData);
            uploadedFiles.push(savedFile);
        }

        res.status(201).json({
            success: true,
            message: 'Notes uploaded successfully!',
            files: uploadedFiles
        });
    } catch (error) {
        console.error('Upload notes error:', error);
        res.status(500).json({ success: false, message: 'Upload failed. Verify database and cloud storage configuration.' });
    } finally {
        for (const file of req.files || []) {
            try { fs.unlinkSync(file.path); } catch (_) { /* already removed */ }
        }
    }
});

// Add a video or learning website as a searchable, editable library resource.
app.post('/api/resources', authenticateToken, requireAuth, async (req, res) => {
    try {
        const type = String(req.body.type || '').toLowerCase();
        const title = String(req.body.title || '').trim();
        const url = validHttpUrl(req.body.url);
        if (!['video', 'link'].includes(type)) {
            return res.status(400).json({ success: false, message: 'Resource type must be video or link.' });
        }
        if (!title || title.length > 180) {
            return res.status(400).json({ success: false, message: 'Add a title up to 180 characters.' });
        }
        if (!url) return res.status(400).json({ success: false, message: 'Enter a valid http or https URL.' });

        const metadata = {
            educationLevel: String(req.body.educationLevel || 'Engineering'),
            classLevel: String(req.body.classLevel || 'N/A'),
            stream: String(req.body.stream || 'N/A'),
            course: String(req.body.course || 'B.Tech'),
            branch: String(req.body.branch || 'General'),
            year: String(req.body.year || 'N/A'),
            semester: String(req.body.semester || 'All Semesters'),
            subject: String(req.body.subject || 'General'),
            category: String(req.body.category || (type === 'video' ? 'Video Lesson' : 'Website Resource')),
            academicYear: String(req.body.academicYear || ''),
            description: String(req.body.description || '').slice(0, 2000),
            tags: String(req.body.tags || '').split(',').map(tag => tag.trim()).filter(Boolean).slice(0, 20)
        };
        const resource = await db.createFile({
            id: `resource-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            title,
            name: buildAcademicFilename(title, metadata),
            filename: null,
            url,
            resourceKind: 'external',
            resourceUrl: url,
            type,
            size: 0,
            mimetype: type === 'video' ? 'video/external' : 'text/html',
            ...metadata,
            uploaderId: req.user.id,
            uploader: req.user.username,
            uploaderEmail: req.user.email || '',
            downloadCount: 0,
            uploadDate: new Date()
        });
        res.status(201).json({ success: true, message: 'Resource added to the study library.', resource });
    } catch (error) {
        console.error('External resource create error:', error.message);
        res.status(500).json({ success: false, message: 'Could not add this resource. Please retry.' });
    }
});

function builtInGuideReply(question) {
    const text = String(question || '').toLowerCase();
    if (/upload|file|document|pdf|notes/.test(text)) {
        return 'Notes add karne ke liye **Upload Notes** kholen, education level, class/branch, semester aur subject select karein, phir title aur file add karein. File name mein course, branch, semester aur subject automatically prefix hote hain; upload ke baad owner/Admin ise edit kar sakte hain.';
    }
    if (/video|youtube|vimeo|website|link/.test(text)) {
        return 'Upload Notes section mein **Add video** ya **Add website** mode chun kar URL, course details aur title bhar dein. YouTube, TikTok, Instagram, Facebook, X, Threads, Vimeo, Twitch, Reddit aur direct video links ke liye in-app preview available hai where the provider allows embedding. Card par Play dabane se player khulta hai; private/restricted posts source site par khulenge.';
    }
    if (/preview|watch|view/.test(text)) {
        return 'Kisi card par **Preview/Watch** dabayein. Document preview ke liye sign-in chahiye; YouTube/Vimeo videos player mein khulte hain, aur websites safe new tab mein open hoti hain.';
    }
    if (/admin|delete|edit|moderation/.test(text)) {
        return 'Admin ke liye `/Admin/login` kholen. Dashboard → **Note Moderation** mein search, edit aur delete all uploaded documents, videos aur website links kar sakte hain.';
    }
    if (/course|class|branch|semester|student|search|filter/.test(text)) {
        return 'Har resource card par education level, course/branch, semester, subject aur uploader show hote hain. Search box mein title, student, course ya subject likhein; filters se level, branch aur semester narrow down karein.';
    }
    if (/download/.test(text)) {
        return 'Document card ka **Download** button original file download karta hai. Video aur website links source URL se play/open hote hain; unhe file download ke roop mein store nahi kiya jata.';
    }
    return 'MyNotes students ko course-wise notes, videos aur learning websites dhoondhne aur share karne deta hai. Aap upload, course search, preview, download ya admin moderation ke baare mein pooch sakte hain.';
}

app.post('/api/assistant/guide', async (req, res) => {
    const now = Date.now();
    const key = req.ip || req.socket.remoteAddress || 'unknown';
    const recent = (guideRequestWindows.get(key) || []).filter(time => now - time < 60_000);
    if (guideRequestWindows.size > 1000) {
        for (const [ip, timestamps] of guideRequestWindows) {
            if (!timestamps.some(time => now - time < 60_000)) guideRequestWindows.delete(ip);
        }
    }
    if (recent.length >= 12) {
        return res.status(429).json({ success: false, message: 'Please wait a minute before asking more questions.' });
    }
    recent.push(now);
    guideRequestWindows.set(key, recent);

    const rawMessages = Array.isArray(req.body.messages) ? req.body.messages.slice(-8) : [];
    const messages = rawMessages
        .filter(item => item && ['user', 'assistant'].includes(item.role) && typeof item.content === 'string')
        .map(item => ({ role: item.role, content: item.content.trim().slice(0, 1000) }))
        .filter(item => item.content);
    const question = [...messages].reverse().find(item => item.role === 'user')?.content || '';
    if (!question) return res.status(400).json({ success: false, message: 'Ask a question about the MyNotes project.' });

    if (!OPENAI_API_KEY) {
        return res.json({ success: true, reply: builtInGuideReply(question), mode: 'built-in' });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 18_000);
    try {
        const response = await fetch('https://api.openai.com/v1/responses', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${OPENAI_API_KEY}` },
            body: JSON.stringify({
                model: OPENAI_MODEL,
                instructions: 'You are MyNotes Guide, a concise assistant for the MyNotes academic notes sharing project. Explain how students use course filters, upload files, add video/website resources, preview and download, and how admins moderate resources. Stay within this project. Never ask for or reveal passwords, API keys, or private information. Uploaded documents are not available to you.',
                input: messages
            }),
            signal: controller.signal
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload.error?.message || `AI provider HTTP ${response.status}`);
        const reply = payload.output_text || (payload.output || [])
            .flatMap(item => item.content || [])
            .filter(item => item.type === 'output_text')
            .map(item => item.text)
            .join('\n').trim();
        return res.json({ success: true, reply: reply || builtInGuideReply(question), mode: reply ? 'ai' : 'built-in' });
    } catch (error) {
        console.warn('Guide AI fallback:', error.name === 'AbortError' ? 'timeout' : error.message);
        return res.json({ success: true, reply: builtInGuideReply(question), mode: 'built-in' });
    } finally {
        clearTimeout(timeout);
    }
});

function getMimeTypeFromExt(filename = '') {
    const ext = path.extname(filename).toLowerCase();
    switch (ext) {
        case '.pdf': return 'application/pdf';
        case '.jpg':
        case '.jpeg': return 'image/jpeg';
        case '.png': return 'image/png';
        case '.webp': return 'image/webp';
        case '.gif': return 'image/gif';
        case '.txt': return 'text/plain; charset=utf-8';
        case '.doc': return 'application/msword';
        case '.docx': return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        case '.ppt': return 'application/vnd.ms-powerpoint';
        case '.pptx': return 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
        case '.xls': return 'application/vnd.ms-excel';
        case '.xlsx': return 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
        default: return 'application/octet-stream';
    }
}

// Helper to reliably fetch remote Cloudinary files with automatic URL fallback between /raw/upload/ and /image/upload/
async function fetchRemoteBuffer(fileOrUrl) {
    const file = typeof fileOrUrl === 'string' ? { url: fileOrUrl } : (fileOrUrl || {});
    const url = file.url;
    if (!url || (!url.startsWith('http://') && !url.startsWith('https://'))) return null;

    const reqHeaders = {
        'User-Agent': 'MyNotes document preview/1.0',
        'Accept': 'application/pdf,application/octet-stream,*/*'
    };
    const isPdf = file.type === 'pdf' || path.extname(file.name || url.split('?')[0]).toLowerCase() === '.pdf';

    const tryFetch = async (targetUrl) => {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 20000);
        try {
            const response = await fetch(targetUrl, { headers: reqHeaders, redirect: 'follow', signal: controller.signal });
            if (!response.ok) {
                const providerError = response.headers.get('x-cld-error');
                console.warn('Remote document delivery rejected:', response.status, providerError || 'no provider detail');
                return null;
            }
            const buffer = Buffer.from(await response.arrayBuffer());
            if (!buffer.length) return null;
            if (isPdf && !/%PDF-\d\.\d/.test(buffer.subarray(0, 1024).toString('latin1'))) {
                console.warn('Remote document response was not a valid PDF');
                return null;
            }
            return buffer;
        } catch (error) {
            console.warn('Remote document fetch failed:', error.name === 'AbortError' ? 'timeout' : error.message);
            return null;
        } finally {
            clearTimeout(timeout);
        }
    };

    // Try the stored public CDN URL first, then the historic raw/image URL variant.
    const candidates = [url];
    if (!isPdf && url.includes('/image/upload/')) candidates.push(url.replace('/image/upload/', '/raw/upload/'));
    if (!isPdf && url.includes('/raw/upload/')) candidates.push(url.replace('/raw/upload/', '/image/upload/'));

    for (const candidate of candidates) {
        const buffer = await tryFetch(candidate);
        if (buffer) return buffer;
    }

    // Some existing assets are protected by Cloudinary delivery rules. Use the
    // server-side API secret to create a short-lived download URL; never expose it
    // to browser code. Try delivery types in case old rows predate these fields.
    if (file.cloudinaryId && cloudinaryConfigured()) {
        const extension = path.extname(file.name || file.cloudinaryId).replace(/^\./, '').toLowerCase();
        const resourceType = file.cloudinaryResourceType || (url.includes('/raw/') ? 'raw' : 'image');
        const urlType = url.match(/\/(?:image|raw|video)\/(upload|private|authenticated)\//)?.[1];
        const types = [...new Set([file.cloudinaryDeliveryType, urlType, 'upload', 'private', 'authenticated'].filter(Boolean))];
        for (const type of types) {
            try {
                const signedUrl = cloudinary.utils.private_download_url(file.cloudinaryId, extension, {
                    resource_type: resourceType,
                    type,
                    attachment: false,
                    expires_at: Math.floor(Date.now() / 1000) + 15 * 60
                });
                const buffer = await tryFetch(signedUrl);
                if (buffer) return buffer;
            } catch (error) {
                console.warn('Could not create signed Cloudinary download URL:', error.message);
            }
        }
    }

    return null;
}

// File Download Endpoint (Prioritizes local disk file and fixes Cloudinary redirects/raw URLs)
app.get('/api/files/:id/download', async (req, res) => {
    try {
        const file = await db.getFileById(req.params.id);

        if (!file) {
            return res.status(404).json({ success: false, message: 'Note file not found' });
        }

        if (file.resourceKind === 'external') {
            return res.status(409).json({ success: false, message: 'This is an external learning resource. Open it from the study library instead of downloading it.' });
        }

        await db.incrementDownloadCount(req.params.id);

        const originalName = file.name || file.title || 'note_document';
        const contentType = file.mimetype || getMimeTypeFromExt(originalName);

        // 1. Check local server disk storage first (100% reliable direct binary stream)
        const filenameOnDisk = file.filename || (file.path ? path.basename(file.path) : '') || path.basename(file.url || '');
        if (filenameOnDisk) {
            const filePath = path.join(uploadsDir, filenameOnDisk);
            if (fs.existsSync(filePath)) {
                return res.download(filePath, originalName);
            }
        }

        // 2. Fallback to Cloudinary / Remote Storage with automatic URL fallback
        if (file.url) {
            const buffer = await fetchRemoteBuffer(file);
            if (buffer) {
                // Detect actual content type from buffer magic bytes for PDFs
                let dlContentType = contentType;
                if (buffer.length > 4 && buffer.slice(0, 5).toString('ascii').startsWith('%PDF')) {
                    dlContentType = 'application/pdf';
                }
                res.setHeader('Content-Type', dlContentType);
                res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(originalName)}"`);
                res.setHeader('Content-Length', buffer.length);
                return res.send(buffer);
            }
            // Do not redirect users to a Cloudinary 401 page; return a useful API error.
            return res.status(502).json({ success: false, message: 'This stored file is not accessible. Re-upload it or check Cloudinary access settings.' });
        }

        return res.status(404).json({ success: false, message: 'Note file not found on server or cloud storage' });
    } catch (error) {
        console.error('Download error:', error);
        res.status(500).json({ success: false, message: 'Error initiating file download' });
    }
});

// File View / Inline Preview Endpoint (Prioritizes local disk file and fixes PDF/Document rendering)
app.get('/api/files/:id/view', async (req, res) => {
    try {
        const file = await db.getFileById(req.params.id);

        if (!file) {
            return res.status(404).send('Note file not found');
        }

        if (file.resourceKind === 'external') {
            return res.status(409).type('text/plain').send('This is an external resource. Open its source URL from the study library.');
        }

        const originalName = file.name || file.title || 'note_document';
        let contentType = file.mimetype || getMimeTypeFromExt(originalName);

        // Force correct MIME for known PDF files (by extension or type field)
        if (originalName.toLowerCase().endsWith('.pdf') || file.type === 'pdf') {
            contentType = 'application/pdf';
        }

        // CORS and cache headers for inline preview
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Cache-Control', 'public, max-age=3600');

        // 1. Check local server disk storage first (100% reliable direct binary stream)
        const filenameOnDisk = file.filename || (file.path ? path.basename(file.path) : '') || path.basename(file.url || '');
        if (filenameOnDisk) {
            const filePath = path.join(uploadsDir, filenameOnDisk);
            if (fs.existsSync(filePath)) {
                res.setHeader('Content-Type', contentType);
                res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(originalName)}"`);
                return res.sendFile(filePath);
            }
        }

        // 2. Fallback to Cloudinary / Remote Storage with automatic URL fallback
        if (file.url) {
            const buffer = await fetchRemoteBuffer(file);
            if (buffer) {
                // Detect actual content type from buffer magic bytes
                if (buffer.length > 4) {
                    const header = buffer.slice(0, 5).toString('ascii');
                    if (header.startsWith('%PDF')) {
                        contentType = 'application/pdf';
                    }
                }
                res.setHeader('Content-Type', contentType);
                res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(originalName)}"`);
                res.setHeader('Content-Length', buffer.length);
                return res.send(buffer);
            }
            // Do not redirect users to a Cloudinary 401 page; return a useful API error.
            return res.status(502).type('text/plain').send('This stored file is not accessible. Re-upload it or check Cloudinary access settings.');
        }

        return res.status(404).send('Note file missing on server storage');
    } catch (error) {
        console.error('View file error:', error);
        res.status(500).send('Error loading file preview');
    }
});

// Articles Public & Admin APIs
app.get('/api/articles', async (req, res) => {
    try {
        const articles = await db.getArticles('PUBLISHED');
        res.json({ success: true, articles });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching articles' });
    }
});

app.get('/api/articles/:slug', async (req, res) => {
    try {
        const article = await db.getArticleBySlug(req.params.slug);
        if (!article) return res.status(404).json({ success: false, message: 'Article not found' });
        res.json({ success: true, article });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching article' });
    }
});

// Current Affairs & Daily News Engine API (Server-side fetch & Cache)
app.get('/api/current-affairs', async (req, res) => {
    try {
        let newsItems = await db.getNewsItems();

        // Seed initial news items if database is empty
        if (!newsItems || newsItems.length === 0) {
            const initialNews = [
                {
                    title: 'GATE 2026 Official Syllabus & Exam Pattern Announced for All Engineering Streams',
                    summary: 'IIT organises GATE 2026 with revised exam paper structure for CS, ECE, EE, Civil and Mechanical streams.',
                    category: 'Education',
                    source: 'National Academic News',
                    examRelevance: ['GATE', 'UPSC'],
                    isFeatured: true
                },
                {
                    title: 'UPSC Engineering Services & Civil Services Exam Registration Guidelines Updated',
                    summary: 'Union Public Service Commission updates candidate profile verification rules and subject choice formats.',
                    category: 'Government',
                    source: 'UPSC Portal',
                    examRelevance: ['UPSC', 'SSC'],
                    isFeatured: true
                },
                {
                    title: 'AI & Data Science Curriculum Standardized Across Technical Universities',
                    summary: 'New industry-aligned AI/ML core modules introduced for 3rd and 4th-year engineering undergraduates.',
                    category: 'Technology',
                    source: 'Tech Higher Ed',
                    examRelevance: ['GATE', 'Banking'],
                    isFeatured: false
                }
            ];
            newsItems = await db.saveNewsItems(initialNews);
        }

        if (req.query.category && req.query.category !== 'all') {
            const requestedCategory = String(req.query.category).toLowerCase();
            newsItems = newsItems.filter(item => String(item.category || '').toLowerCase() === requestedCategory);
        }
        res.json({ success: true, news: newsItems });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching current affairs' });
    }
});

app.get('/api/news', async (req, res) => {
    try {
        const newsItems = await db.getNewsItems();
        res.json({ success: true, news: newsItems });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching news' });
    }
});

// Report Note Endpoint
app.post('/api/reports', authenticateToken, async (req, res) => {
    try {
        const { fileId, fileTitle, reason, details } = req.body;
        if (!fileId || !reason) {
            return res.status(400).json({ success: false, message: 'fileId and reason are required' });
        }

        const report = await db.createReport({
            fileId,
            fileTitle: fileTitle || 'Note Document',
            reporterId: req.user ? req.user.id : 'anonymous',
            reporterName: req.user ? req.user.username : 'Student',
            reason,
            details: details || ''
        });

        res.status(201).json({ success: true, message: 'Report submitted successfully', report });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error submitting report' });
    }
});

app.post('/api/contact', authenticateToken, async (req, res) => {
    try {
        const name = String(req.body.name || '').trim();
        const subject = String(req.body.subject || '').trim();
        const message = String(req.body.message || '').trim();
        if (!name || !subject || !message) {
            return res.status(400).json({ success: false, message: 'Name, subject, and message are required' });
        }
        if (name.length > 100 || subject.length > 200 || message.length > 5000) {
            return res.status(400).json({ success: false, message: 'Please shorten your message and try again' });
        }
        await db.createContactMessage({ name, subject, message, userId: req.user ? req.user.id : 'anonymous' });
        res.status(201).json({ success: true, message: 'Your message has been sent successfully.' });
    } catch (error) {
        console.error('Contact message save error:', error.message);
        res.status(500).json({ success: false, message: 'Unable to save your message right now. Please retry.' });
    }
});

// Owners may delete their own notes; admins may moderate any note.
app.delete('/api/files/:id', authenticateToken, requireAuth, async (req, res) => {
    try {
        const file = await db.getFileById(req.params.id);

        if (!file) {
            return res.status(404).json({ success: false, message: 'Note not found' });
        }

        const isAdmin = req.user.role === 'admin';
        const isOwner = String(file.uploaderId || file.userId || '') === String(req.user.id);
        if (!isAdmin && !isOwner) {
            return res.status(403).json({ success: false, message: 'You can only delete notes you uploaded.' });
        }

        const deletedFile = await db.deleteFile(req.params.id, isAdmin ? 'admin' : req.user.id);
        if (!deletedFile) return res.status(403).json({ success: false, message: 'You can only delete notes you uploaded.' });
        await cleanupDeletedFile(deletedFile);

        res.json({ success: true, message: 'Note deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting note' });
    }
});

// Note owners may edit their own metadata; admins may edit any note.
app.patch('/api/files/:id', authenticateToken, requireAuth, async (req, res) => {
    try {
        const file = await db.getFileById(req.params.id);

        if (!file) {
            return res.status(404).json({ success: false, message: 'Note not found' });
        }

        const isAdmin = req.user.role === 'admin';
        const isOwner = String(file.uploaderId || file.userId || '') === String(req.user.id);
        if (!isAdmin && !isOwner) {
            return res.status(403).json({ success: false, message: 'You can only edit notes you uploaded.' });
        }

        const { title, subject, educationLevel, classLevel, stream, course, year, academicYear, branch, semester, category, description, tags } = req.body;
        const updateData = {};
        if (req.body.name !== undefined) {
            const name = String(req.body.name).trim().replace(/[\\/]/g, '_');
            if (!name || name.length > 180) {
                return res.status(400).json({ success: false, message: 'Document file name must be between 1 and 180 characters.' });
            }
            const originalExtension = path.extname(file.name || '').toLowerCase();
            const requestedExtension = path.extname(name).toLowerCase();
            if (originalExtension && requestedExtension && originalExtension !== requestedExtension) {
                return res.status(400).json({ success: false, message: `Keep the original ${originalExtension} file extension.` });
            }
            updateData.name = path.basename(name) + (originalExtension && !requestedExtension ? originalExtension : '');
        }
        if (req.body.resourceUrl !== undefined) {
            if (file.resourceKind !== 'external') {
                return res.status(400).json({ success: false, message: 'Only external video and website resources have an editable source URL.' });
            }
            const resourceUrl = validHttpUrl(req.body.resourceUrl);
            if (!resourceUrl) return res.status(400).json({ success: false, message: 'Enter a valid http or https URL.' });
            updateData.resourceUrl = resourceUrl;
            updateData.url = resourceUrl;
        }
        if (title !== undefined) updateData.title = title;
        if (subject !== undefined) updateData.subject = subject;
        if (educationLevel !== undefined) updateData.educationLevel = educationLevel;
        if (classLevel !== undefined) updateData.classLevel = classLevel;
        if (stream !== undefined) updateData.stream = stream;
        if (course !== undefined) updateData.course = course;
        if (year !== undefined) updateData.year = year;
        if (academicYear !== undefined) updateData.academicYear = academicYear;
        if (branch !== undefined) updateData.branch = branch;
        if (semester !== undefined) updateData.semester = semester;
        if (category !== undefined) updateData.category = category;
        if (description !== undefined) updateData.description = description;
        if (tags !== undefined) updateData.tags = Array.isArray(tags) ? tags : String(tags).split(',').map(t => t.trim());

        const updatedFile = await db.updateFile(req.params.id, updateData, isAdmin ? 'admin' : req.user.id);
        if (!updatedFile) {
            return res.status(403).json({ success: false, message: 'You can only edit notes you uploaded.' });
        }
        res.json({ success: true, message: 'Note updated successfully', file: updatedFile });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating note' });
    }
});

// ==========================================
// STRICT ADMIN PROTECTED APIS (/api/admin/*)
// ==========================================

app.get('/api/admin/dashboard', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const stats = await db.getAdminDashboardStats();
        res.json({ success: true, stats });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching admin dashboard stats' });
    }
});

app.get('/api/admin/users', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const users = await db.getAllUsers();
        res.json({ success: true, users });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching users list' });
    }
});

app.put('/api/admin/users/:id/role', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { role } = req.body;
        const allowedRoles = ['user', 'student', 'teacher', 'moderator', 'admin'];
        if (!allowedRoles.includes(role)) {
            return res.status(400).json({ success: false, message: `Role must be one of: ${allowedRoles.join(', ')}.` });
        }
        if (String(req.user.id) === String(req.params.id) && role !== 'admin') {
            return res.status(400).json({ success: false, message: 'You cannot remove your own admin access.' });
        }
        const targetUser = await db.getUserById(req.params.id);
        if (!targetUser) return res.status(404).json({ success: false, message: 'User not found.' });
        if (targetUser.role === 'admin' && role !== 'admin') {
            const adminCount = (await db.getAllUsers()).filter(user => user.role === 'admin').length;
            if (adminCount <= 1) return res.status(400).json({ success: false, message: 'At least one admin account must remain.' });
        }
        const updated = await db.updateUserRole(req.params.id, role);
        if (!updated) return res.status(404).json({ success: false, message: 'User not found.' });
        res.json({ success: true, message: 'User role updated', user: updated });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating user role' });
    }
});

app.delete('/api/admin/users/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        if (req.user.id === req.params.id) {
            return res.status(400).json({ success: false, message: 'You cannot delete your own admin account' });
        }
        const deleted = await db.deleteUser(req.params.id);
        res.json({ success: true, message: 'User deleted successfully', user: deleted });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting user' });
    }
});

app.get('/api/admin/notes', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const files = await db.getPublicFiles();
        res.json({ success: true, files });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching admin notes' });
    }
});

app.patch('/api/admin/notes/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { title, subject, educationLevel, classLevel, stream, course, year, academicYear, branch, semester, category, description, tags } = req.body;
        const updateData = {};
        if (req.body.name !== undefined) updateData.name = String(req.body.name).trim().slice(0, 180);
        if (req.body.resourceUrl !== undefined) {
            const resourceUrl = validHttpUrl(req.body.resourceUrl);
            if (!resourceUrl) return res.status(400).json({ success: false, message: 'Enter a valid http or https URL.' });
            updateData.resourceUrl = resourceUrl;
            updateData.url = resourceUrl;
        }
        if (title !== undefined) updateData.title = title;
        if (subject !== undefined) updateData.subject = subject;
        if (educationLevel !== undefined) updateData.educationLevel = educationLevel;
        if (classLevel !== undefined) updateData.classLevel = classLevel;
        if (stream !== undefined) updateData.stream = stream;
        if (course !== undefined) updateData.course = course;
        if (year !== undefined) updateData.year = year;
        if (academicYear !== undefined) updateData.academicYear = academicYear;
        if (branch !== undefined) updateData.branch = branch;
        if (semester !== undefined) updateData.semester = semester;
        if (category !== undefined) updateData.category = category;
        if (description !== undefined) updateData.description = description;
        if (tags !== undefined) updateData.tags = Array.isArray(tags) ? tags : String(tags).split(',').map(t => t.trim());

        const updatedFile = await db.updateFile(req.params.id, updateData, 'admin');
        res.json({ success: true, message: 'Note updated by admin', file: updatedFile });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating note' });
    }
});

app.delete('/api/admin/notes/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const existingFile = await db.getFileById(req.params.id);
        if (!existingFile) return res.status(404).json({ success: false, message: 'Note not found' });
        const deletedFile = await db.deleteFile(req.params.id, 'admin');
        if (deletedFile) await cleanupDeletedFile(deletedFile);
        res.json({ success: true, message: 'Note deleted by admin' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting note' });
    }
});

app.get('/api/admin/articles', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const articles = await db.getArticles('ALL');
        res.json({ success: true, articles });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching articles' });
    }
});

app.post('/api/admin/articles', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { title, shortDescription, summary, content, category, status, tags } = req.body;
        if (!title || !content) {
            return res.status(400).json({ success: false, message: 'Title and content are required' });
        }
        const newArt = await db.createArticle({
            title,
            shortDescription: shortDescription || summary || '',
            content,
            category: category || 'Education',
            tags: Array.isArray(tags) ? tags : [],
            status: status || 'PUBLISHED',
            author: req.user.username || 'Admin'
        });
        res.status(201).json({ success: true, message: 'Article created successfully', article: newArt });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating article' });
    }
});

app.post('/api/admin/news/fetch', authenticateToken, requireAdmin, async (req, res) => {
    if (!NEWS_API_KEY) {
        return res.status(503).json({ success: false, message: 'News sync is not configured. Add NEWS_API_KEY to the backend environment.' });
    }
    try {
        const response = await fetch(`https://newsapi.org/v2/everything?q=education%20OR%20exams%20OR%20technology&language=en&sortBy=publishedAt&pageSize=30&apiKey=${encodeURIComponent(NEWS_API_KEY)}`);
        const payload = await response.json();
        if (!response.ok || payload.status !== 'ok') {
            return res.status(502).json({ success: false, message: payload.message || 'News provider request failed' });
        }
        const items = (payload.articles || []).filter(item => item.title && item.url).map(item => ({
            title: item.title,
            summary: item.description || '',
            content: item.content || '',
            url: item.url,
            source: item.source && item.source.name ? item.source.name : 'News',
            imageUrl: item.urlToImage || '',
            category: /technology|science/i.test(`${item.title} ${item.description}`) ? 'Technology' : 'Education',
            publishedAt: item.publishedAt ? new Date(item.publishedAt) : new Date(),
            examRelevance: ['UPSC', 'GATE']
        }));
        const news = await db.saveNewsItems(items);
        res.json({ success: true, message: `Fetched ${news.length} news items`, count: news.length });
    } catch (error) {
        console.error('News sync error:', error.message);
        res.status(502).json({ success: false, message: 'Could not fetch news right now. Please retry later.' });
    }
});

app.delete('/api/admin/articles/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const deleted = await db.deleteArticle(req.params.id);
        res.json({ success: true, message: 'Article deleted', article: deleted });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting article' });
    }
});

app.get('/api/admin/reports', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const reports = await db.getReports();
        res.json({ success: true, reports });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching reports' });
    }
});

app.patch('/api/admin/reports/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const status = String(req.body.status || '').toLowerCase();
        if (!['pending', 'resolved'].includes(status)) {
            return res.status(400).json({ success: false, message: 'Status must be pending or resolved' });
        }
        const report = await db.updateReportStatus(req.params.id, status);
        if (!report) return res.status(404).json({ success: false, message: 'Report not found' });
        res.json({ success: true, message: 'Report status updated', report });
    } catch (error) {
        console.error('Report update error:', error.message);
        res.status(500).json({ success: false, message: 'Error updating report' });
    }
});

// Server Initialization
async function ensureConfiguredAdmin() {
    // Accept the misspelled legacy variable used by the original Render setup.
    const username = String(process.env.ADMIN_USERNAME || process.env.ADMIN_UNSERNAME || '').trim();
    const email = String(process.env.ADMIN_EMAIL || '').trim();
    const password = process.env.ADMIN_PASSWORD || '';
    if (!username || !email || !password) {
        console.warn('Admin auto-provisioning skipped: configure ADMIN_USERNAME, ADMIN_EMAIL, and ADMIN_PASSWORD.');
        return;
    }

    let admin = await db.getUserByUsername(username);
    if (!admin) admin = await db.getUserByEmail(email);
    if (admin) {
        if (admin.role !== 'admin') {
            await db.updateUserRole(admin.id || admin._id, 'admin');
            console.log('Configured administrator role verified.');
        }
        if (!await bcrypt.compare(password, admin.password || '')) {
            const hashedPassword = await bcrypt.hash(password, 12);
            await db.updateUserPassword(admin.id || admin._id, hashedPassword);
            console.log('Configured administrator password synchronized.');
        }
        return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    await db.createUser(`admin-${Date.now()}`, username, email, hashedPassword, null, 'admin');
    console.log('Configured administrator account provisioned.');
}

async function startServer() {
    const databaseConnected = await db.testConnection();
    if (process.env.NODE_ENV === 'production' && !databaseConnected) {
        throw new Error('MongoDB is unavailable. Configure MONGODB_URI before starting in production.');
    }
    try {
        await ensureConfiguredAdmin();
    } catch (error) {
        // Keep public APIs available if an admin provisioning check fails.
        console.error('Admin provisioning check failed:', error.message);
    }
    const serverIP = getServerIP();

    app.listen(PORT, '0.0.0.0', () => {
        console.log('\n==================================================');
        console.log('🚀 MYNOTES UNIVERSAL PLATFORM & ADMIN PORTAL');
        console.log('==================================================');
        console.log(`📍 Local access:   http://localhost:${PORT}`);
        console.log(`🌐 Network access: http://${serverIP}:${PORT}`);
        console.log(`🛡️ Admin Portal:  http://localhost:${PORT}/Admin`);
        console.log('==================================================\n');
    });
}

startServer();

