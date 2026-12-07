# MyNotes deployment (frontend and backend separately)

The backend is already deployed. This repository’s `render.yaml` now creates only the separate static frontend, which calls the existing API at `https://mynotes-5jj4.onrender.com`. In Render, the existing Static Site should build the pushed commit. The Blueprint configuration also describes the same frontend service:

The service settings shown in Render should be:

- **Root Directory:** `frontend`
- **Build Command:** `node scripts/build-frontend.js`
- **Publish Directory:** `frontend`

The build script is inside `frontend/scripts/` and writes a clean publish tree to `frontend/frontend/`, relative to the repository. These paths match Render's current service settings.

If this Static Site was created manually (not from the Blueprint), add a **Rewrite** rule in Render Dashboard → Settings → Redirects/Rewrites: source `/*`, destination `/index.html`. This is needed for direct `/Admin/login` visits and page refreshes; the YAML rule is applied automatically to Blueprint-managed services. [Render rewrite docs](https://render.com/docs/redirects-rewrites)

- `mynotes-web`: static frontend, built from `frontend/` and configured to call the existing backend.

The backend URL is `https://mynotes-5jj4.onrender.com` and the existing frontend URL is `https://mynotes-ppq0.onrender.com`. If your deployed API URL differs, update `MYNOTES_API_URL` in the static-site environment and rebuild. Set the backend `FRONTEND_ORIGIN` to `https://mynotes-ppq0.onrender.com` (or allow this origin in CORS). Keep MongoDB and Cloudinary configured on that backend.

For admin login, set `ADMIN_USERNAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in the **backend** Render service environment. The API also accepts the old misspelled `ADMIN_UNSERNAME` key temporarily, but rename it to `ADMIN_USERNAME`. On startup, the API promotes the matching existing account or provisions it if it does not exist. Then open `https://mynotes-ppq0.onrender.com/Admin/login` and sign in with the configured username or email and password. Never place these values in the static frontend environment.

The project guide assistant has built-in MyNotes help and works without an AI key. To enable generated answers, set `OPENAI_API_KEY` on the **backend only**; optionally set `OPENAI_MODEL` there as well. Uploaded documents are not sent to the assistant. Students need to sign in before uploading files or adding video/website resources; each student can edit/delete their own resources, and admins can moderate all resources.

The video resource mode recognizes YouTube, TikTok, Instagram, Facebook, X, Threads, Vimeo, Twitch, Reddit, Pinterest, and direct video URLs. Cards show a provider preview first and load embeds only when a viewer taps Play; YouTube thumbnails are fetched from YouTube's public thumbnail URLs. Private posts and providers that block embedding open on their source site instead. The admin user panel can assign `user`, `student`, `teacher`, `moderator`, or `admin` roles.

If you use Firebase Hosting instead, `firebase.json` now publishes only `frontend/`. Set `MYNOTES_API_URL` to the public backend origin in the build environment and run:

```sh
MYNOTES_API_URL=https://<your-api-host> npm run build:frontend
firebase deploy --only hosting
```

On Windows PowerShell, set the build variable with `$env:MYNOTES_API_URL='https://<your-api-host>'` before running the build command. Configure `FRONTEND_ORIGIN` on the backend with the exact Firebase Hosting domain. Do not put credentials in `frontend/runtime-config.js`; it is public browser code.

The API exposes `/health` and `/api/*` only. The static frontend lives in `frontend/` and is no longer served by Express. Old uploads written to a Render service's local disk are ephemeral; restore those files from a durable storage backup or upload them again to Cloudinary.

## Credential cleanup

Credentials were present in the repository's previous source/configuration. Replace/rotate the MongoDB database user and Cloudinary API secret in their provider dashboards, update Render environment variables, and invalidate the old credentials. Removing them from the current source does not erase them from earlier Git commits.

