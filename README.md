# CampusConnect (Frontend only)

This is a Vite + React frontend demo for CampusConnect (plain CSS, mock auth).
It uses localStorage as a mock backend so you can test login/register/alumni/chat flows without a server.

## Quick start

1. Extract/unzip this folder.
2. Open terminal and run:
```bash
cd campusconnect
npm install
npm run dev
```
3. Open http://localhost:5173

## Demo users
- alice@example.com / password123
- raj@example.com / password123

## Notes
- This is frontend-only. All API calls are mocked in `src/services/api.js` and stored in localStorage.
- To reset demo data, clear site storage/localStorage in your browser devtools.
