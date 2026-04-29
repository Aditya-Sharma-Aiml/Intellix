# Intellix - AI-Powered Interview Preparation Platform

Intellix is a comprehensive, AI-driven mock interview platform designed to help professionals improve their communication skills, technical depth, and professional confidence. It analyzes resumes, generates tailored interview questions, conducts dynamic voice-interactive sessions, and provides detailed feedback and reports.

---

## 🚀 Features & Functionality

### Core Features
- **AI Resume Analysis**: Upload a resume (PDF/DOCX) to automatically extract the candidate's Role, Experience Level, Top Skills, and Key Projects.
- **Dynamic Interview Generation**: Uses OpenRouter AI models to generate 10 highly tailored interview questions based on the resume analysis (progressive difficulty: Easy, Medium, Hard).
- **Voice-Interactive Sessions**: Features real-time Speech-to-Text (capturing user answers via system/Bluetooth mic) and Text-to-Speech (AI reads out the feedback).
- **Instant AI Feedback**: Evaluates spoken answers instantly, providing actionable feedback and ideal responses.
- **Comprehensive Reporting**: Generates a detailed breakdown of the interview, highlighting strengths, areas for improvement, and overall performance metrics.
- **Credit-Based Economy**: Integrated Razorpay payment gateway to purchase credits, with automated deductions per interview.
- **Secure Authentication**: Robust JWT-based authentication with secure cookie management.

---

## 💻 Tech Stack

### Frontend (Client)
- **Framework**: React.js (Vite)
- **Styling**: TailwindCSS & Framer Motion (Animations)
- **State Management**: Redux Toolkit
- **Routing**: React Router DOM
- **Icons**: React Icons (Lucide/Bootstrap)

### Backend (Server)
- **Runtime**: Node.js & Express.js
- **Database**: MongoDB (Mongoose)
- **AI Engine**: OpenRouter API (LLM Integration)
- **Payment Gateway**: Razorpay
- **Authentication**: JWT & Cookie-Parser
- **File Upload**: Multer

---

## 🏗️ Architecture & Folder Structure

```text
Intellix/
├── client/                     # React Frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components (Navbar, Footer, Steps)
│   │   ├── pages/              # Main Route Pages (Home, Auth, Pricing, Reports)
│   │   ├── redux/              # Global state management
│   │   └── App.jsx             # Main Application routing
│   ├── .env.development        # Frontend environment configurations
│   └── package.json            # Frontend dependencies
├── server/                     # Express Backend
│   ├── controllers/            # Core business logic (auth, interview, payment)
│   ├── middlewares/            # Auth protection & error handling
│   ├── models/                 # MongoDB schemas (User, Interview, Payment)
│   ├── routes/                 # API endpoint routing
│   ├── .env                    # Backend secrets
│   └── index.js                # Server entry point
└── README.md                   # Project documentation
```

---

## ⚙️ Installation & Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB connection string
- OpenRouter API Key
- Razorpay API Keys

### 1. Clone & Install Dependencies
```bash
# Install Server Dependencies
cd server
npm install

# Install Client Dependencies
cd ../client
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the **server** directory:
```env
PORT=3000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_key
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
CLIENT_URL=http://localhost:5173
```

Create a `.env.development` file in the **client** directory:
```env
VITE_API_URL=http://localhost:3000
VITE_RAZORPAY_KEY_ID=your_razorpay_key
```

### 3. Run the Development Servers
Open two terminals:

**Terminal 1 (Backend)**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend)**
```bash
cd client
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 🔌 Core APIs & Data Flow

- **POST `/api/auth/register`**: Registers a new user and issues a JWT cookie.
- **POST `/api/interview/resume`**: Accepts a multipart/form-data upload via Multer, extracts text, and queries the AI to return structured JSON containing Role, Skills, and Projects.
- **POST `/api/interview/generate-questions`**: Accepts the analyzed resume data and generates exactly 10 progressive questions. Deducts 50 credits.
- **POST `/api/interview/submit-answer`**: Submits a user's transcribed voice answer to the AI, calculates the score, and generates immediate feedback.
- **POST `/api/payment/create-order`**: Initiates a Razorpay order for purchasing credits.
- **POST `/api/payment/verify`**: Verifies the Razorpay signature and increments the user's credits atomically.

---

## 🔒 Important Notes & Best Practices
- **Security Check**: This application utilizes strict ownership checks on all interview data, preventing Broken Object Level Authorization (IDOR) vulnerabilities.
- **Data Unwrapping**: The backend adheres to a standardized response format: `{ success: true, data: { ... } }`.
- **Media Streams**: The interview component explicitly requests `getUserMedia` on mount to ensure Bluetooth microphones and native system audio hardware successfully bind to the WebKit Speech Recognition API.
