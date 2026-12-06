# CareerAI Job Portal

A MERN career development platform for job discovery, resume analysis, mock interviews, application tracking, and referral assistance.

## Features

- Protected dashboard and local demo authentication
- Job search, filters, match scores, and saved-job interactions
- ATS resume upload and analysis flow
- Mock interview configuration and text interview interface
- Application tracker with status updates
- Interview experience and referral placeholders ready for providers
- Responsive light/dark SaaS interface
- REST API, Mongoose models, secure cookies, JWT, Helmet, CORS, and rate limiting

## Run locally

### Frontend

```powershell
cd client
npm install
npm run dev
```

Create `client/.env`:

```text
VITE_API_BASE_URL=http://localhost:5000
```

### Backend

```powershell
cd server
npm install
copy .env.example .env
npm run dev
```

The backend starts without MongoDB and uses clearly labeled demo data. Set `MONGODB_URI` to enable Mongoose-backed models.

## API

- `GET /api/health`
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/jobs`
- `GET /api/jobs/recommended`
- `POST /api/jobs/save`
- `GET /api/applications`
- `POST /api/applications`
- `PUT /api/applications/:id`
- `DELETE /api/applications/:id`

Demo job records are not live vacancies. Connect permitted job-board APIs before enabling live synchronization.

## Deployment

### Render

- Root directory: `server`
- Build: `npm install`
- Start: `npm start`
- Set `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=8h`, `FRONTEND_URL`, and `NODE_ENV=production`.

### Vercel

- Root directory: `client`
- Framework: Vite
- Set `VITE_API_BASE_URL` to the Render API URL.