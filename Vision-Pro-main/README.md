# AI-Powered Research Lab Entry Monitoring System

This project is a web-based security platform that uses face-recognition embeddings from CCTV events to:
- recognize students entering the research lab in real time,
- create entry logs only when an entry event occurs,
- detect unauthorized access (students from other departments),
- notify HOD and faculty recipients,
- provide a dashboard with metrics, records, and alert history.

## Project Structure

- `backend/`: FastAPI API, SQLAlchemy models, recognition and alert services
- `frontend/`: React + Vite monitoring dashboard
- `backend/dataset/`: placeholder folder for student face datasets/images

## Implemented Modules

1. User authentication
- Admin login endpoint with JWT token generation.
- Seeded admin account.

2. Student management and face dataset registration
- Register students with facial embedding vectors.
- Store student profile + embedding in database.

3. Real-time face recognition
- CCTV/event pipeline endpoint receives camera ID + embedding.
- Cosine similarity against enrolled student embeddings.

4. Lab entry logging
- Stores authorized, unauthorized, and unknown events with timestamp and confidence.
- Cooldown-based de-duplication prevents repeated logging for frequent detections.

5. Unauthorized access detection
- If recognized student department differs from configured authorized department,
  event is marked unauthorized.

6. Notification alerts
- Alerts are generated and sent to configured recipients (HOD/faculty).
- Alert records are persisted and exposed in API + dashboard.

7. Dashboard and reports
- Metrics cards: total, authorized, unauthorized, unique students.
- Entry records table and unauthorized alert table.
- Real-time event simulation panel for testing without live cameras.

## Backend Setup (FastAPI)

1. Open terminal in `backend`.
2. Create virtual environment and activate it.
3. Install dependencies:
   - `pip install -r requirements.txt`
4. Copy `.env.example` to `.env` and adjust values.
5. Start API:
   - `uvicorn app.main:app --reload --port 8000`

Default seeded admin:
- Email: `admin@college.edu`
- Password: `Admin@123`

## Frontend Setup (React)

1. Open terminal in `frontend`.
2. Install dependencies:
   - `npm install`
3. Run development server:
   - `npm run dev`
4. Open the URL shown by Vite (typically http://localhost:5173).

## Core API Endpoints

Authentication:
- `POST /api/v1/auth/login`

Students:
- `POST /api/v1/students`
- `GET /api/v1/students`

Monitoring:
- `POST /api/v1/monitoring/recognize`
- `GET /api/v1/monitoring/logs`
- `GET /api/v1/monitoring/metrics`
- `GET /api/v1/monitoring/alerts`

## Dashboard Pages

The web dashboard includes multiple sections accessible via navigation menu:

### 1. **Home Page**
- Real-time metrics cards (total entries, authorized, unauthorized, unique students)
- Recent lab entry records table
- Auto-refreshes every 30 seconds
- Quick overview of daily lab activity

### 2. **Live CCTV Footages**
- Multiple camera feed selection
- Real-time camera status monitoring (active/inactive)
- Camera controls (record, snapshot, fullscreen)
- Live timestamp tracking per camera
- Ready for integration with actual video streams

### 3. **Attendance Records**
- Date-based attendance filtering
- Shows which students visited the lab on each day
- Entry time and total entry count per student
- Department information
- Student presence status
- Exportable for attendance reports

### 4. **All Students Details**
- Complete list of registered students
- Search by name or student code
- Student department and year of study
- Registration date tracking
- Active status indicator
- Quick refresh button for live data

## Frontend Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Updates**: Auto-refresh metrics and logs every 30 seconds
- **Navigation Menu**: Easy switching between Home, CCTV, Attendance, and Students
- **Status Indicators**: Color-coded entries (authorized/unauthorized/unknown)
- **Search & Filter**: Find specific students or filter by date
- **Role-based Viewing**: Admin access to all data (can be extended for HOD/Faculty roles)

## CCTV Integration Notes

Current implementation accepts embedding vectors directly from camera processing software.
In production, connect CCTV stream to a face-recognition pipeline that:
1. Detects face in each frame,
2. Extracts embedding using a model (for example FaceNet, ArcFace, InsightFace),
3. Calls `/api/v1/monitoring/recognize` only when entry-zone crossing occurs.

This event-driven approach ensures students are logged only when they enter,
not continuously while staying inside the lab.

## Security and Production Hardening Suggestions

- Replace simulated alert sender with SMTP, SMS gateway, or Teams/Slack webhook.
- Add role-based access control for HOD/faculty/admin users.
- Encrypt secrets and use managed DB (PostgreSQL/MySQL) in production.
- Add HTTPS, API rate limiting, and audit logs.
- Add liveness detection and anti-spoofing in face pipeline.
