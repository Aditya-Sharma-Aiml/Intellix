<div align="center">

<br/>

```
██╗███╗   ██╗████████╗███████╗██╗     ██╗     ██╗██╗  ██╗
██║████╗  ██║╚══██╔══╝██╔════╝██║     ██║     ██║╚██╗██╔╝
██║██╔██╗ ██║   ██║   █████╗  ██║     ██║     ██║ ╚███╔╝ 
██║██║╚██╗██║   ██║   ██╔══╝  ██║     ██║     ██║ ██╔██╗ 
██║██║ ╚████║   ██║   ███████╗███████╗███████╗██║██╔╝ ██╗
╚═╝╚═╝  ╚═══╝   ╚═╝   ╚══════╝╚══════╝╚══════╝╚═╝╚═╝  ╚═╝
```

### *Where Your Dream Job Begins — One Interview at a Time*

<br/>

[![Live Demo](https://img.shields.io/badge/🌐%20Live%20Demo-Visit%20Intellix-6366f1?style=for-the-badge&logoColor=white)]( https://intellix-ai-aditya.onrender.com)
[![License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-ff6b6b?style=for-the-badge)](CONTRIBUTING.md)

<br/>

> **Intellix** is a next-generation, AI-powered mock interview platform that transforms the way professionals prepare for career-defining moments. Upload your resume, let the AI dissect your profile, and step into a fully dynamic, voice-interactive interview experience — complete with real-time feedback, personalized reports, and a clear roadmap to your dream job.

<br/>

---

</div>

## 📸 Preview

<div align="center">

| 🏠 Dashboard | 🎙️ Live Interview | 📊 Performance Report |
|:---:|:---:|:---:|
| *AI-driven home hub* | *Voice-interactive session* | *Detailed analytics* |

</div>

---

## ✨ Why Intellix?

Most mock interview tools give you a generic question bank. **Intellix gives you a personalized AI interviewer** that actually reads your resume, understands your background, and challenges you at precisely the right level.

```
📄 Upload Resume  →  🤖 AI Analyzes Profile  →  🎙️ Dynamic Interview  →  📊 Deep Feedback  →  🚀 Get Hired
```

---

## 🚀 Core Features

<table>
<tr>
<td width="50%">

### 🧠 AI Resume Analysis
Upload a PDF or DOCX and our AI instantly extracts:
- 🎯 **Role & Seniority Level**
- 💡 **Top Technical Skills**
- 🏗️ **Key Projects & Achievements**
- 📈 **Experience Mapping**

</td>
<td width="50%">

### 🎯 Dynamic Question Generation
No two interviews are the same:
- 10 hyper-personalized questions
- **Progressive difficulty**: Easy → Medium → Hard
- Powered by **OpenRouter LLMs**
- Context-aware follow-ups

</td>
</tr>
<tr>
<td width="50%">

### 🎙️ Voice-Interactive Sessions
A truly immersive experience:
- **Real-time Speech-to-Text** (System & Bluetooth mic)
- **Text-to-Speech** AI feedback delivery
- Natural conversational flow
- Zero typing required

</td>
<td width="50%">

### ⚡ Instant AI Feedback
Get smarter after every answer:
- Actionable, specific feedback
- Ideal answer benchmarking
- Tone & confidence analysis
- Timestamped session logs

</td>
</tr>
<tr>
<td width="50%">

### 📊 Comprehensive Performance Reports
Know exactly where you stand:
- Strengths & improvement areas
- Per-question breakdown
- Overall performance score
- Downloadable PDF reports

</td>
<td width="50%">

### 💳 Credit-Based Economy
Fair, transparent pricing:
- **Razorpay** payment integration
- Auto credit deduction per session
- Purchase credits seamlessly
- Full transaction history

</td>
</tr>
</table>

---

</div>


---

## Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Demo and Screenshots](#demo-and-screenshots)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Repository Structure](#repository-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Using Intellix](#using-intellix)
- [Technical Workflows](#technical-workflows)
- [API Reference](#api-reference)
- [Data Model](#data-model)
- [AI, Scoring, and Privacy](#ai-scoring-and-privacy)
- [Troubleshooting and Limitations](#troubleshooting-and-limitations)
- [Testing and Project Status](#testing-and-project-status)
- [Contributing](#contributing)
- [License and Acknowledgements](#license-and-acknowledgements)

## Project Overview

Intellix is a full-stack interview-practice application. Users sign in with a Google-powered Firebase UI, choose a role, experience level, and interview mode, and can optionally upload a PDF resume for analysis. The application generates a set of interview questions, conducts a timed voice-and-text interview, and shows question feedback and an overall report.

The project is intended to make repeated interview practice more accessible and structured. Its current implementation combines a React single-page application, an Express API, MongoDB persistence, OpenRouter chat completions, browser speech APIs, and Razorpay checkout.

**Who it can help:** job seekers and learners who want role-oriented practice, a repeatable interview flow, and a record of past sessions. AI output is practice feedback, not a hiring decision or a guarantee of interview readiness.

## Features

| Capability | What the code currently provides |
|---|---|
| Sign-in | Google popup through Firebase Authentication UI, followed by a backend session cookie. See the auth limitation in [AI, Scoring, and Privacy](#ai-scoring-and-privacy). |
| Resume analysis | Optional PDF upload; extracts a limited amount of text and asks the configured AI service for role, experience, projects, skills, and certifications. |
| Interview setup | Role, experience, and `HR` or `Technical` mode; resume-derived information can be edited/used as context. |
| Question generation | Requests up to ten questions through OpenRouter. Difficulty and answer time are assigned by question position in application logic. |
| Interview interaction | Timed question flow with a text field, microphone speech recognition where supported, and browser speech synthesis for spoken prompts and feedback. |
| Evaluation | AI-provided per-answer feedback and metrics for confidence, communication, and correctness; empty or over-time answers take a deterministic zero-score path. |
| History and reports | Lists a user's interviews and displays a per-interview report with an overall score, skill metrics, question breakdown, and chart. |
| PDF export | Generates a downloadable report in the browser with jsPDF and jsPDF-AutoTable. |
| Credits and checkout | New users receive 100 credits; generating questions deducts 50. The UI offers paid plans and uses Razorpay order/verification endpoints. |

### Interview modes and credit plans

The supported interview modes are `Technical` and `HR`. The current server-side plan configuration is:

| Plan ID | Price | Credits |
|---|---:|---:|
| `free` | ₹0 | 100 |
| `basic` | ₹100 | 150 |
| `pro` | ₹500 | 650 |

The server controls the actual plan amount and credits; clients should not be treated as authoritative for payment values.

## Demo and Screenshots

The repository includes feature illustrations in [`client/src/assets/`](client/src/assets/) and [`client/public/`](client/public/), but no verified application screenshots or demo video. The illustrations are not screenshots of a running application. A deployment URL is not asserted here because the repository does not include a deployment manifest or a verified current availability check.

## Architecture

```mermaid
flowchart LR
    Browser[React + Vite browser app]
    API[Express API]
    DB[(MongoDB via Mongoose)]
    Firebase[Firebase Google sign-in UI]
    AI[OpenRouter chat completions]
    Razorpay[Razorpay checkout and API]
    Speech[Browser Web Speech APIs]
    PDF[Browser jsPDF export]

    Browser --> Firebase
    Browser <-->|Credentialed HTTP and session cookie| API
    API <--> DB
    API --> AI
    API --> Razorpay
    Browser <--> Speech
    Browser --> PDF
```

### Request and data flow

1. The browser runs Firebase's Google sign-in popup and sends the returned user's display name and email to the API.
2. The API creates/finds a MongoDB user and sets a signed `token` cookie.
3. Optional PDF upload is handled by the API, which extracts text and sends a bounded excerpt for AI analysis.
4. Interview setup is sent to the API; the API requests questions from OpenRouter, stores an interview document, and deducts credits.
5. The browser manages the question timer and speech APIs. Each answer is sent to the API for feedback and storage.
6. Finishing the session returns aggregate scores; the user can later fetch the persisted report. PDF generation itself is client-side.
7. For a paid plan, the API creates a Razorpay order. Razorpay checkout runs in the browser, and the API verifies the returned signature before adding credits.

### Application layers

- **Frontend:** route-level pages in `client/src/pages`, shared UI and interview steps in `client/src/components`, user state in Redux, and Firebase setup in `client/src/utils`.
- **Backend:** Express routes dispatch to controllers; middleware handles cookies, request validation, and PDF uploads; Mongoose models persist users, interviews, and payments.
- **AI:** `server/services/openRouter.service.js` calls OpenRouter chat completions. Prompt creation and result processing live in the interview controller.
- **Authentication:** Firebase is used for the sign-in popup in the browser. The backend session is a JWT stored in an HTTP-only cookie.
- **Speech:** recognition and synthesis run in the browser; audio is not sent to a backend speech service by the implementation described here.
- **Payments:** plan definitions and order/signature verification are server-side; Razorpay's checkout script is loaded by the frontend HTML.

## Technology Stack

Versions below are the declared package ranges in the project manifests, not a claim that every optional library is used at runtime.

| Area | Technology | Version declared | Use |
|---|---|---:|---|
| Frontend | React / React DOM | `^19.2.0` | Single-page UI |
| Frontend | Vite | `^7.3.1` | Development server and production build |
| Styling | Tailwind CSS / Vite plugin | `^4.1.18` | Utility styling |
| Routing | React Router DOM | `^7.13.0` | Client-side routes |
| State | Redux Toolkit, React Redux | `^2.11.2`, `^9.2.0` | Current user state |
| HTTP | Axios | `^1.13.5` | Credentialed API requests |
| UI | Motion, React Icons | `^12.34.1`, `^5.5.0` | Animation and icons |
| Charts | Recharts, react-circular-progressbar | `^3.7.0`, `^2.2.0` | Report visualization |
| PDF export | jsPDF, jsPDF-AutoTable | `^4.2.0`, `^5.0.7` | Client-side report download |
| Backend | Node.js (ES modules) | Runtime version not pinned | JavaScript server runtime |
| Backend | Express | `^5.2.1` | HTTP API |
| Database | MongoDB / Mongoose | Mongoose `^9.2.1` | Document persistence and schemas |
| Auth | Firebase JS SDK | `^12.9.0` | Browser Google sign-in popup |
| AI | OpenRouter API | Model configured as `gpt-3.5-turbo` | Resume parsing, question generation, and answer evaluation |
| Speech | Web Speech APIs | Browser-provided | `webkitSpeechRecognition` and `speechSynthesis` |
| Payments | Razorpay Node SDK | `^2.9.6` | Server-side order creation; checkout script in browser |
| Backend utilities | Multer, pdfjs-dist, Joi | `^2.0.2`, `^5.4.624`, `^18.1.2` | PDF upload, text extraction, request validation |
| Security / HTTP | Helmet, CORS, express-rate-limit, jsonwebtoken | Declared in `server/package.json` | Security headers, CORS, rate limiting, session cookie JWT |

## Repository Structure

The source tree below excludes installed `node_modules`, build output, local environment files, logs, and runtime upload contents.

```text
Intellix/
├── client/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── img1.png
│   ├── src/
│   │   ├── assets/
│   │   │   ├── videos/
│   │   │   │   ├── female-ai.mp4
│   │   │   │   └── male-ai.mp4
│   │   │   ├── HR.png
│   │   │   ├── MM.png
│   │   │   ├── ai-ans.png
│   │   │   ├── confi.png
│   │   │   ├── credit.png
│   │   │   ├── history.png
│   │   │   ├── img1.png
│   │   │   ├── pdf.png
│   │   │   ├── resume.png
│   │   │   └── tech.png
│   │   ├── components/
│   │   │   ├── AuthModel.jsx
│   │   │   ├── ErrorBoundary.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Step1SetUp.jsx
│   │   │   ├── Step2Interview.jsx
│   │   │   ├── Step3Report.jsx
│   │   │   └── Timer.jsx
│   │   ├── pages/
│   │   │   ├── Auth.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── InterviewHistory.jsx
│   │   │   ├── InterviewPage.jsx
│   │   │   ├── InterviewReport.jsx
│   │   │   └── Pricing.jsx
│   │   ├── redux/
│   │   │   ├── store.js
│   │   │   └── userSlice.js
│   │   ├── utils/
│   │   │   └── firebase.js
│   │   ├── App.jsx                 # Routes and API base URL
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx                # React entry point and providers
│   ├── .env.example
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── server/
│   ├── config/
│   │   ├── connectDb.js
│   │   └── token.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── interview.controller.js
│   │   ├── payment.controller.js
│   │   └── user.controller.js
│   ├── middlewares/
│   │   ├── isAuth.js
│   │   ├── multer.js
│   │   └── validation.js
│   ├── models/
│   │   ├── interview.model.js
│   │   ├── payment.model.js
│   │   └── user.model.js
│   ├── public/
│   │   ├── .gitkeep
│   │   └── uploads/                # Temporary uploaded PDFs
│   ├── routes/
│   │   ├── auth.route.js
│   │   ├── interview.route.js
│   │   ├── payment.route.js
│   │   └── user.route.js
│   ├── services/
│   │   ├── openRouter.service.js
│   │   └── razorpay.service.js
│   ├── utils/
│   │   ├── creditPlans.js
│   │   ├── errorHandler.js
│   │   └── validateEnv.js
│   ├── .env.example
│   ├── .gitignore
│   ├── index.js                    # Server bootstrap, middleware, route mounting
│   ├── package.json
│   └── package-lock.json
├── backup_md_files/                # Excluded from the source tree above
├── README.md
└── requirements.txt
```

The `requirements.txt` file is present at the repository root, but this application’s frontend and backend use npm; the README does not infer a runtime role for that file.

## Getting Started

### Prerequisites

- Node.js and npm compatible with the package versions in `client/package.json` and `server/package.json` (the repository does not pin a Node.js version).
- A MongoDB instance and connection URL.
- An OpenRouter API key.
- Firebase project configuration with Google sign-in enabled.
- Razorpay credentials if testing paid plans.
- A modern browser. Microphone recognition depends on browser support and permission.

### 1. Clone the repository

```bash
git clone https://github.com/Aditya-Sharma-Aiml/Intellix.git
cd Intellix
```

### 2. Configure and run the backend

**Windows PowerShell**

```powershell
cd server
Copy-Item .env.example .env
npm install
npm run dev
```

**macOS / Linux**

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Edit `server/.env` with the required server-side values listed below. The API listens on port `8000` by default.

### 3. Configure and run the frontend

In a second terminal:

**Windows PowerShell**

```powershell
cd client
Copy-Item .env.example .env
npm install
npm run dev
```

**macOS / Linux**

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

Set Firebase browser configuration in `client/.env`. The development API default is `http://localhost:8000`; Vite normally serves the UI at `http://localhost:5173`.

### 4. Verify the services

- Open the Vite URL printed by the dev server.
- Check the API health endpoint at `http://localhost:8000/health`.
- Make sure the configured Firebase authorized domain includes the local frontend origin.
- For a paid checkout test, use Razorpay test credentials and configure the browser key ID.

There is no root-level npm workspace or single combined start script; run client and server in separate terminals.

## Environment Variables

The files `client/.env.example` and `server/.env.example` are the templates. Do not commit populated `.env` files. Vite variables prefixed with `VITE_` are embedded in frontend assets and must not contain private server credentials.

### Backend (`server/.env`)

| Variable | Required? | Purpose / default |
|---|---|---|
| `MONGODB_URL` | Yes | MongoDB connection string; required by startup validation. |
| `JWT_SECRET` | Yes | Signs and verifies the session cookie JWT. |
| `OPEN_ROUTER_API_KEY` | Yes | OpenRouter authentication. |
| `RAZORPAY_KEY_ID` | Yes | Razorpay SDK configuration; required at startup. |
| `RAZORPAY_KEY_SECRET` | Yes | Razorpay order/signature operations; required at startup. |
| `PORT` | No | HTTP port; defaults to `8000`. |
| `NODE_ENV` | No | Defaults to `development`; production mode affects cookie behavior. |
| `FRONTEND_URL` | No | CORS frontend origin; code has a hosted-origin fallback. |
| `BACKEND_URL` | No | Used for the startup URL display; code has a hosted-origin fallback. |
| `JWT_REFRESH_SECRET` | No | Appears in the example file, but no runtime use was found. |
| `LOG_LEVEL` | No | Appears in the example file, but no runtime use was found. |

### Frontend (`client/.env`)

| Variable | Required? | Purpose / default |
|---|---|---|
| `VITE_API_URL` | Optional | API base URL. Development falls back to `http://localhost:8000`; production has a source-code fallback if the value is absent or points to a local/legacy host. |
| `VITE_FIREBASE_APIKEY` | Optional in code | Firebase client configuration. The client source contains fallback Firebase configuration values; set values for your own Firebase project. |
| `VITE_FIREBASE_AUTHDOMAIN` | Optional in code | Firebase auth domain. |
| `VITE_FIREBASE_PROJECTID` | Optional in code | Firebase project ID. |
| `VITE_FIREBASE_STORAGEBUCKET` | Optional in code | Firebase storage bucket configuration. |
| `VITE_FIREBASE_MESSAGINGSENDERID` | Optional in code | Firebase sender ID. |
| `VITE_FIREBASE_APPID` | Optional in code | Firebase app ID. |
| `VITE_FIREBASE_MEASUREMENTID` | Optional in code | Firebase measurement ID. |
| `VITE_RAZORPAY_KEY_ID` | Needed for checkout | Public Razorpay key ID passed to browser checkout; not included in the frontend `.env.example`. |

Safe templates (replace placeholders locally; never commit actual secrets):

```dotenv
# server/.env
PORT=8000
NODE_ENV=development
MONGODB_URL=mongodb://127.0.0.1:27017/intellix
JWT_SECRET=replace_with_a_long_random_secret
OPEN_ROUTER_API_KEY=replace_with_your_openrouter_key
RAZORPAY_KEY_ID=replace_with_your_razorpay_key_id
RAZORPAY_KEY_SECRET=replace_with_your_razorpay_secret
FRONTEND_URL=http://localhost:5173
BACKEND_URL=http://localhost:8000
```

```dotenv
# client/.env
VITE_API_URL=http://localhost:8000
VITE_FIREBASE_APIKEY=replace_with_firebase_project_value
VITE_FIREBASE_AUTHDOMAIN=replace_with_firebase_project_value
VITE_FIREBASE_PROJECTID=replace_with_firebase_project_value
VITE_FIREBASE_STORAGEBUCKET=replace_with_firebase_project_value
VITE_FIREBASE_MESSAGINGSENDERID=replace_with_firebase_project_value
VITE_FIREBASE_APPID=replace_with_firebase_project_value
VITE_FIREBASE_MEASUREMENTID=replace_with_firebase_project_value
VITE_RAZORPAY_KEY_ID=replace_with_razorpay_public_key_id
```

Firebase web configuration and the Razorpay key ID are client-side values, not server secrets. Keep `JWT_SECRET`, `OPEN_ROUTER_API_KEY`, and `RAZORPAY_KEY_SECRET` exclusively on the backend.

## Using Intellix

1. Open the application and choose **Continue with Google**.
2. Start an interview and enter a job role and experience level.
3. Choose `Technical` or `HR`. Optionally upload a PDF resume and select **Analyze Resume**. Review the extracted role, experience, projects, skills, and certifications.
4. Start the interview. The API generates questions using the selected details and available resume context. The current backend deducts 50 credits during question generation.
5. Read each question, speak using the microphone where browser recognition is available, or type into the answer field. Submit before the timer expires to receive feedback.
6. Move through the question set and finish the interview to see the summary.
7. Reopen past sessions from **Interview History**. Download the report as a PDF from the report screen.
8. Use **Pricing** to select a paid pack and complete Razorpay checkout when payment configuration is available.

Resume upload is optional. The UI provides text entry as an alternative to microphone input.

## Technical Workflows

### Resume analysis

```mermaid
sequenceDiagram
    actor User
    participant UI as React setup page
    participant API as Express interview API
    participant Upload as Multer and PDF.js
    participant AI as OpenRouter

    User->>UI: Select PDF and analyze
    UI->>API: POST /api/interview/resume (multipart: resume)
    API->>Upload: Check PDF type/extension and 5 MB limit
    Upload->>API: Store temporary upload
    API->>Upload: Extract up to 10 pages of text
    API->>AI: Request structured role/experience/projects/skills/certifications
    AI-->>API: Parsed analysis
    API-->>UI: Analysis fields and extracted resume text
    API->>Upload: Attempt temporary-file cleanup
```

The prompt context is bounded: the resume excerpt sent to the AI is limited to 3,000 characters. The API attempts to remove the temporary file after processing and on errors.

### Interview creation and completion

```mermaid
flowchart TD
    Setup[Role, experience, mode and optional resume context]
    Validate[Validate request]
    Prompt[Construct question-generation prompt]
    Model[OpenRouter chat completion]
    Parse[Parse up to ten non-empty question lines]
    Assign[Assign difficulty and time by position]
    Save[Create interview document and deduct 50 credits]
    Session[Browser timed interview]
    Answer[Submit answer and time taken]
    Evaluate[AI evaluation or deterministic zero-score path]
    Store[Persist answer, metrics, and feedback]
    Finish[Finish interview and average stored scores]
    Report[Render report and client-side PDF export]

    Setup --> Validate --> Prompt --> Model --> Parse --> Assign --> Save
    Save --> Session --> Answer --> Evaluate --> Store
    Store --> Session
    Session --> Finish --> Report
```

Question difficulty and answer time are assigned by position: easy / 60 seconds, medium / 90 seconds, and hard / 120 seconds. AI assessment is used for answer feedback and metrics; the application computes final report averages from the stored per-question values.

### Browser speech interaction

```mermaid
sequenceDiagram
    participant UI as Interview component
    participant STT as Browser speech recognition
    participant TTS as Browser speech synthesis
    participant API as Express API

    UI->>TTS: Speak intro/question
    UI->>STT: Start recognition after speech
    STT-->>UI: Transcript appended to answer text
    UI->>API: Submit answer, question index and elapsed time
    API-->>UI: Feedback text
    UI->>TTS: Speak feedback
```

Recognition is implemented using the browser-prefixed `webkitSpeechRecognition` interface. It is not a backend transcription service and is not guaranteed to be available in every browser. Speech synthesis uses the browser's available voices.

### Payment verification

```mermaid
sequenceDiagram
    actor User
    participant UI as React pricing page
    participant API as Express payment API
    participant DB as MongoDB
    participant RZP as Razorpay checkout

    UI->>API: POST /api/payment/order with planId
    API->>DB: Save created payment record
    API-->>UI: Razorpay order object
    UI->>RZP: Open checkout
    RZP-->>UI: order_id, payment_id, signature
    UI->>API: POST /api/payment/verify with signature fields
    API->>API: Verify HMAC signature
    API->>DB: Mark payment paid and add plan credits
    API-->>UI: Success and updated user
```

The server derives the amount and credit grant from its own plan configuration. Verification checks the Razorpay signature and associates the payment record with the current user.

## API Reference

All endpoints are served from the backend origin. Authenticated endpoints use the HTTP-only `token` cookie; browser requests include credentials. There is no bearer-token contract. Successful JSON below shows the documented fields; error responses generally use `{ "success": false, "statusCode": number, "message": string }`. Development errors may also include a stack. The unmatched-route response is `{ "success": false, "message": "Route not found" }`.

### System and authentication

| Method and path | Auth | Request | Success response |
|---|---|---|---|
| `GET /health` | No | — | `{ "status": "OK", "timestamp": "..." }` |
| `GET /api/test` | No | — | API status, timestamp, environment, and CORS headers |
| `POST /api/test/auth` | No | Any JSON body | `{ "success": true, "message": "...", "received": ... }` |
| `POST /api/auth/google` | No | `{ "name": string, "email": string }` | `{ "success": true, "data": { "_id", "name", "email", "credits" } }`; sets cookie |
| `GET /api/auth/logout` | No | — | `{ "success": true, "message": "Logged out successfully" }`; clears cookie |
| `GET /api/user/current-user` | No (optional cookie) | — | `{ "success": true, "authenticated": boolean, "data": user \| null }` |

**Important:** `/api/auth/google` accepts name and email from the browser but the backend handler does not verify a Firebase ID token. Firebase sign-in in the frontend should not be interpreted as server-side proof of identity.

### Interview endpoints (all require the session cookie)

| Method and path | Request | Success response |
|---|---|---|
| `POST /api/interview/resume` | Multipart form with PDF file field `resume` | `{ "success": true, "data": { "role", "experience", "projects", "skills", "certifications", "resumeText" } }` |
| `POST /api/interview/generate-questions` | `{ "role": string, "experience": string, "mode": "HR" \| "Technical", "resumeText"?: string, "projects"?: string[], "skills"?: string[] }` | `{ "success": true, "data": { "interviewId", "creditsLeft", "userName", "questions": Question[] } }` |
| `POST /api/interview/submit-answer` | `{ "interviewId": string, "questionIndex": number, "answer"?: string, "timeTaken": number }` | `{ "success": true, "data": { "feedback": string } }` |
| `POST /api/interview/finish` | `{ "interviewId": string }` | `{ "success": true, "data": Report }` |
| `GET /api/interview/get-interview` | Optional `page` and `limit` query parameters (defaults 1 and 10) | `{ "success": true, "data": { "interviews": InterviewSummary[], "pagination": { "page", "limit", "total", "pages" } } }` |
| `GET /api/interview/report/:id` | Interview ID in path | `{ "success": true, "data": Report }`; verifies interview ownership |

Generation validation requires role/experience (up to 100 characters) and an allowed mode. Project and skill entries are limited to 100 characters. Submission validation limits answers to 5,000 characters and requires non-negative question index and time. Unknown request fields are stripped by the validation middleware.

`Question` includes `question`, `difficulty`, `timeLimit`, `answer`, `feedback`, `score`, `confidence`, `communication`, and `correctness`. `Report` includes `finalScore`, aggregate `confidence`, `communication`, `correctness`, and `questionWiseScore[]`; each question result includes question text, score, feedback, and the three metrics.

### Payment endpoints (require the session cookie)

| Method and path | Request | Success response |
|---|---|---|
| `POST /api/payment/order` | `{ "planId": "basic" }` (or another configured plan ID) | Raw Razorpay order object; its fields are provider-defined |
| `POST /api/payment/verify` | `{ "razorpay_order_id": string, "razorpay_payment_id": string, "razorpay_signature": string }` | First success: `{ "success": true, "message": "Payment verified and credits added", "user": user }`; repeated paid order: `{ "success": true, "message": "Payment already processed" }` |

Example interview setup request:

```http
POST /api/interview/generate-questions
Content-Type: application/json
Cookie: token=<session-cookie>

{
  "role": "Frontend Developer",
  "experience": "2 years",
  "mode": "Technical",
  "resumeText": "Optional extracted resume context",
  "projects": ["Optional project summary"],
  "skills": ["React", "JavaScript"]
}
```

## Data Model

```mermaid
erDiagram
    USER ||--o{ INTERVIEW : owns
    USER ||--o{ PAYMENT : makes
    INTERVIEW ||--|{ QUESTION : contains

    USER {
        ObjectId _id
        String name
        String email
        Number credits
        Date createdAt
        Date updatedAt
    }
    INTERVIEW {
        ObjectId _id
        ObjectId userId
        String role
        String experience
        String mode
        String resumeText
        Number finalScore
        String status
        Date createdAt
        Date updatedAt
    }
    QUESTION {
        String question
        String difficulty
        Number timeLimit
        String answer
        String feedback
        Number score
        Number confidence
        Number communication
        Number correctness
    }
    PAYMENT {
        ObjectId _id
        ObjectId userId
        String planId
        Number amount
        Number credits
        String razorpayOrderId
        String razorpayPaymentId
        String status
        Date createdAt
        Date updatedAt
    }
```

| Collection | Fields and behavior |
|---|---|
| `User` | Required `name` and `email`; email is lowercase, unique, and indexed; `credits` is a number defaulting to 100. Timestamps enabled. Declared indexes include unique email and `{ email: 1, createdAt: -1 }`. |
| `Interview` | Required `userId` ObjectId reference to `User`, `role`, `experience`, and mode (`HR` or `Technical`); optional resume text; embedded question subdocuments; final score defaults to 0; status is `Incompleted` or `completed`, default `Incompleted`. Timestamps enabled. Indexes include `userId`, `{ userId: 1, createdAt: -1 }`, and `{ userId: 1, status: 1 }`. |
| Embedded question | Strings for question, difficulty, answer, and feedback; numeric time limit and numeric score/confidence/communication/correctness values defaulting to 0. No explicit required/range validation is defined for these fields. |
| `Payment` | Required user ObjectId reference; plan ID, Razorpay order/payment IDs, amount, credits, and status (`created`, `paid`, or `failed`, default `created`). Timestamps enabled. No additional explicit indexes are declared. |

These are MongoDB documents and Mongoose references/embedded subdocuments, not SQL tables or database-enforced foreign keys.

## AI, Scoring, and Privacy

### AI integration

The backend calls OpenRouter's chat-completions API using the model identifier `gpt-3.5-turbo`, with a 2,000-token completion cap in the service. Interview prompts include the selected role, experience, mode, and supplied resume-derived context. Question output is parsed into up to ten non-empty question lines.

The answer evaluation request asks the model for confidence, communication, correctness, a final score, and feedback. This is model-generated assessment, not an independently validated measurement of vocal confidence or objective correctness. The application averages saved question values for the final report. Empty or over-time answers use a deterministic zero-score result. The source does not establish a formal scoring-accuracy benchmark.

### Authentication and data handling

- The API stores a JWT in an HTTP-only cookie and validates it using `JWT_SECRET`.
- Interview list/report operations are scoped to the signed-in user; report retrieval checks ownership.
- The frontend sends cookie credentials for API calls.
- The backend applies Helmet, credentialed CORS, a global rate limit of 100 requests per 15 minutes, and a stricter auth-route limit of five unsuccessful requests per 15 minutes.
- PDF files are restricted to PDF MIME type/extension and 5 MB, are written temporarily under `server/public/uploads`, and are removed after processing where cleanup succeeds.
- Extracted resume text is sent to the configured OpenRouter model. Avoid uploading information you do not want processed by that provider.
- Do not deploy with development secrets or rely on client-side `VITE_` variables to keep values private.

**Security limitation to address before production:** The backend's Google auth endpoint validates only submitted `name` and `email`; it does not verify a Firebase ID token. This means the backend does not establish that the caller controls the claimed Google account. The application should be reviewed and the identity handoff corrected before relying on it for real user accounts or sensitive data.

## Troubleshooting and Limitations

| Symptom | Likely cause | What to check |
|---|---|---|
| API does not start | Missing required server environment values or database connection issue | Check `server/.env`; ensure `MONGODB_URL` is reachable and the required values are configured. |
| Browser cannot reach API | Wrong `VITE_API_URL`, server not running, or CORS origin mismatch | Check the API URL in the browser build, backend `FRONTEND_URL`, and `/health`. |
| Sign-in succeeds but API rejects the session | Cookie/CORS configuration mismatch, or backend identity is not verified | Use credentialed requests and the configured allowed origin; note the Google credential verification limitation above. |
| Resume analysis fails | Non-PDF, file larger than 5 MB, scanned/image-only PDF, or AI provider failure | Use a text-based PDF within the upload limit; check server logs and OpenRouter configuration. |
| Microphone does not transcribe | Browser lacks `webkitSpeechRecognition`, permission denied, or no microphone available | Try a supported browser, grant microphone permission, and use the text answer field as a fallback. |
| Questions are not generated | Invalid role/experience/mode, no credits, or OpenRouter/API failure | Check request validation, current credit balance, server logs, and API key configuration. |
| Razorpay checkout fails | Missing public key, invalid server credentials, or Razorpay checkout script not available | Set `VITE_RAZORPAY_KEY_ID`, backend Razorpay values, and use compatible test/live credentials. |
| Frontend works locally but not after hosting | API default/allowed origin does not match deployed frontend | Set the production API URL and backend CORS origin before building/deploying. No deployment manifest is included in this repository. |

### Known implementation limits

- Speech recognition relies on a browser-prefixed API and the experience is not uniform across browsers.
- The interview timer and speech interactions run in the browser; they are not a server-enforced real-time session.
- The backend parses PDF text, not image OCR. Scanned PDFs may yield little or no text.
- Question generation uses line parsing from model output; format deviations can reduce the number of usable questions.
- AI scores and qualitative feedback can be inconsistent and should be treated as practice guidance.
- The PDF report is generated in the browser from the report data; there is no server-side PDF report service.
- No automated test suite or deployment configuration was identified in the project manifests/tree.

## Testing and Project Status

Available npm scripts:

| Directory | Command | Purpose |
|---|---|---|
| `client` | `npm run dev` | Start Vite development server |
| `client` | `npm run build` | Create production frontend bundle |
| `client` | `npm run lint` | Run ESLint |
| `client` | `npm run preview` | Preview a built frontend |
| `server` | `npm run dev` | Start backend with nodemon |
| `server` | `npm start` | Start backend with Node.js |

Run the frontend checks:

```bash
cd client
npm run lint
npm run build
```

In the documentation verification run, `npm run build` completed (with Vite's large-chunk advisory), while `npm run lint` exited with 14 errors and 5 warnings in existing frontend files. These checks do not include a backend test suite.

No root `LICENSE` file, `CONTRIBUTING.md`, or Render deployment manifest is present in the repository tree. The server package metadata says `ISC`, but that is not a substitute for a repository-level license file. No performance numbers or user/accuracy statistics are claimed here.

## Contributing

Contributions are welcome. Before opening a pull request:

1. Create a focused branch, for example `feat/resume-validation` or `fix/payment-error`.
2. Keep changes scoped to the intended feature and follow the existing JavaScript/JSX style.
3. Install dependencies in the relevant `client` or `server` folder.
4. For frontend changes, run `npm run lint` and `npm run build` from `client`.
5. For backend changes, manually exercise the affected API with local environment values; the repository does not define a backend test script.
6. Do not commit `.env` files, API keys, payment secrets, or real resume data.
7. Open a pull request with a concise description, verification steps, and screenshots for user-visible changes when helpful.

## License and Acknowledgements

The server's `package.json` declares `ISC`, but there is no root-level license file in this checkout. Confirm the intended project license with the maintainer before reuse or redistribution.

**Author shown in the project UI and package metadata:** Aditya Sharma.

Intellix integrates community and provider software including React, Vite, Express, MongoDB/Mongoose, Firebase, OpenRouter, Razorpay, and browser Web Speech APIs. Refer to each provider's terms and documentation when using the corresponding service.

---

<div align="center">

**Intellix brings resume-aware setup, AI-generated practice questions, browser-based interview interaction, and saved feedback together in one application.**

To start locally, configure `server/.env` and `client/.env`, then run `npm run dev` in both the `server` and `client` directories.

</div>
