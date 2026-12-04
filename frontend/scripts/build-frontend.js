const fs = require('fs');
const path = require('path');

const apiUrl = (process.env.MYNOTES_API_URL || 'https://mynotes-5jj4.onrender.com').replace(/\/+$/, '');
if (!/^https:\/\//i.test(apiUrl)) throw new Error('MYNOTES_API_URL must be an HTTPS backend origin');

// Render uses Root Directory=frontend and Publish Directory=frontend.
const sourceDir = path.resolve(__dirname, '..', '..', 'frontend');
const outputDir = path.resolve(__dirname, '..', 'frontend');
fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });
for (const file of ['index.html', 'script.js', 'style.css']) {
    fs.copyFileSync(path.join(sourceDir, file), path.join(outputDir, file));
}
fs.writeFileSync(
    path.join(outputDir, 'runtime-config.js'),
    `// Generated at deploy time. This URL is public and must not contain secrets.\nwindow.MYNOTES_API_URL = ${JSON.stringify(apiUrl)};\n`
);
console.log(`Frontend built for ${apiUrl}`);

