# MyNotes

Student notes platform with user accounts, searchable notes, document preview/download, articles, and admin tools.

## Deploy frontend and backend separately

See [DEPLOYMENT.md](DEPLOYMENT.md). The backend is already deployed. The included `render.yaml` creates only `mynotes-web`, a static site served from `frontend/` and configured to call `https://mynotes-5jj4.onrender.com`.

The backend no longer serves HTML. The frontend API origin is generated from `MYNOTES_API_URL` at build time. Keep MongoDB and Cloudinary configured on the existing backend, and allow the frontend’s origin in its CORS settings.

## Local development

1. Install Node.js 18 or newer and run `npm ci`.
2. Copy `.env.example` to `.env` and set `MONGODB_URI`, `JWT_SECRET`, and Cloudinary credentials. For local development, the backend can use `data.json` if MongoDB is unavailable; that file is ignored by Git.
3. Run the API with `npm start` (defaults to port 3000).
4. Serve the `frontend/` directory using a local static server, and set `frontend/runtime-config.js` to `window.MYNOTES_API_URL = 'http://localhost:3000';`.

Open `/health` on the backend to inspect its service status. Never commit `.env`, database exports, or real API credentials.

