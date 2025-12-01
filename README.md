Social Media Dashboard (Enhanced) - Project Package
===================================================

This enhanced package includes:
- A modern frontend (Bootstrap + Chart.js) that shows a beautiful dashboard UI.
- Backend (Express) with demo analytics and placeholder OAuth/connect endpoints for Facebook, Twitter, Instagram and Google.
- Clear instructions to register social apps, set environment variables, and enable real API integration.
- Project title and student names set as per the provided synopsis.

How to use
1. Unzip this package.
2. Backend:
   - cd backend
   - npm install
   - Set environment variables (see backend/README.md)
   - npm start
3. Frontend:
   - The backend serves the frontend statically at / (e.g., http://localhost:3000)
4. Deployment:
   - On Render: Use Build Command: cd backend && npm install
                 Start Command: cd backend && npm start

Files:
- frontend/ : modern HTML/CSS/JS dashboard using Bootstrap and Chart.js
- backend/  : Express server with API endpoints and OAuth placeholders
- docs/     : Notes on how to obtain API keys and configure OAuth
