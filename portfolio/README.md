# Vishagan K - Portfolio
Architecture: React + Vite (5173) -> /api proxy -> Express (5000). Node 18+.

Backend:  cd backend && npm install && npm run dev
Frontend: cd frontend && npm install && npm run dev   (open http://localhost:5173)

## Edit
- frontend/src/data.js: all details. Fill TODOs (GitHub, demo links, study years).
- frontend/public/profile.png: add your photo (initials show until then).
- Production: set VITE_API_URL (frontend) to the backend URL, CLIENT_ORIGIN (backend) to the site URL.
- public/resume.pdf contains your phone number; replace it before publishing if you want it private.

Contact messages are validated and logged by the server only. They are NOT emailed or saved yet.
