<div align="center">

<!-- Logo / Banner -->
<img src="https://img.shields.io/badge/Intellix-AI%20Interview%20Platform-6366f1?style=for-the-badge&logo=sparkles&logoColor=white" alt="Intellix Banner" />

<h1>🤖 Intellix — AI-Powered Interview Preparation Platform</h1>

<p><strong>Ace every interview with the power of Artificial Intelligence.</strong><br/>
Intellix analyses your resume, generates hyper-personalised questions, conducts real voice-interactive mock sessions, and delivers actionable feedback — all in one place.</p>

<!-- Badges -->
<p>
  <a href="https://intellix-ai-aditya.onrender.com" target="_blank">
    <img src="https://img.shields.io/badge/🚀%20Live%20Demo-intellix--ai--aditya.onrender.com-22c55e?style=for-the-badge" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/OpenRouter-LLM-7C3AED?style=for-the-badge&logo=openai&logoColor=white" alt="OpenRouter" />
  <img src="https://img.shields.io/badge/Razorpay-Payments-02042B?style=for-the-badge&logo=razorpay&logoColor=white" alt="Razorpay" />
  <img src="https://img.shields.io/badge/license-MIT-blue?style=for-the-badge" alt="License" />
</p>

</div>

---

## 🌐 Live Application

> **🔗 [https://intellix-ai-aditya.onrender.com](https://intellix-ai-aditya.onrender.com)**

Try the fully deployed platform — no installation required. Sign up, upload your resume, and start your AI mock interview in under a minute.

---

## ✨ Why Intellix?

Most interview prep tools give you generic questions from a fixed bank. **Intellix is different.**

| Traditional Tools | Intellix |
|---|---|
| Static question banks | ✅ AI-generated questions from *your* resume |
| Text-only answers | ✅ Real-time **voice** interaction |
| No personalised feedback | ✅ Instant AI scoring & ideal-answer generation |
| No progress tracking | ✅ Full session reports with performance metrics |
| No payment integration | ✅ Seamless credit-based economy via Razorpay |

---

## 🚀 Features At a Glance

### 📄 AI Resume Analysis
Upload your resume (PDF or DOCX) and Intellix extracts your **Role**, **Experience Level**, **Top Skills**, and **Key Projects** automatically — no manual input needed.

### 🎯 Hyper-Personalised Question Generation
Powered by **OpenRouter LLMs**, the platform generates **10 progressive interview questions** (Easy → Medium → Hard) tailored exclusively to your professional profile.

### 🎙️ Voice-Interactive Mock Sessions
- **Speech-to-Text** captures answers from your system or Bluetooth microphone in real time.
- **Text-to-Speech** reads back AI-generated feedback aloud, simulating a real interview environment.

### ⚡ Instant AI Feedback
After each answer, the AI evaluates your response, assigns a score, and provides:
- Constructive feedback on what you said
- An **ideal model answer** for comparison

### 📊 Comprehensive Interview Reports
After every session, receive a full report with:
- Per-question scores & feedback
- Overall performance metrics
- Identified strengths and areas for improvement
- Complete interview history

### 💳 Credit-Based Economy
- Purchase interview credits securely via **Razorpay**
- Each full interview session deducts **50 credits**
- Credits are added atomically with signature verification

### 🔒 Secure Authentication
JWT-based auth with secure HTTP-only cookies, IDOR-prevention ownership checks on all interview data, and strict server-side validation.

---

## 💻 Tech Stack

<table>
<tr>
  <th>Layer</th>
  <th>Technology</th>
  <th>Purpose</th>
</tr>
<tr>
  <td rowspan="5"><strong>Frontend</strong></td>
  <td>React 18 + Vite</td>
  <td>Fast, component-driven UI</td>
</tr>
<tr>
  <td>TailwindCSS + Framer Motion</td>
  <td>Utility-first styling & smooth animations</td>
</tr>
<tr>
  <td>Redux Toolkit</td>
  <td>Predictable global state management</td>
</tr>
<tr>
  <td>React Router DOM</td>
  <td>Client-side routing</td>
</tr>
<tr>
  <td>Web Speech API</td>
  <td>Browser-native STT & TTS</td>
</tr>
<tr>
  <td rowspan="6"><strong>Backend</strong></td>
  <td>Node.js + Express.js</td>
  <td>REST API server</td>
</tr>
<tr>
  <td>MongoDB + Mongoose</td>
  <td>Flexible document database</td>
</tr>
<tr>
  <td>OpenRouter API</td>
  <td>LLM-powered intelligence layer</td>
</tr>
<tr>
  <td>Razorpay</td>
  <td>Secure payment processing</td>
</tr>
<tr>
  <td>JWT + Cookie-Parser</td>
  <td>Stateless, secure authentication</td>
</tr>
<tr>
  <td>Multer</td>
  <td>Resume file uploads</td>
</tr>
</table>

---

## 🏗️ Project Architecture

```
Intellix/
├── client/                         # ⚛️  React + Vite Frontend
│   ├── src/
│   │   ├── components/             # Reusable UI — Navbar, Footer, Timers, Steps
│   │   │   ├── Step1SetUp.jsx      # Resume upload & analysis UI
│   │   │   ├── Step2Interview.jsx  # Live voice interview interface
│   │   │   └── Step3Report.jsx     # Per-question result cards
│   │   ├── pages/                  # Route-level pages
│   │   │   ├── Home.jsx            # Landing page
│   │   │   ├── Auth.jsx            # Login / Register
│   │   │   ├── InterviewPage.jsx   # 3-step interview wizard
│   │   │   ├── InterviewHistory.jsx# Past sessions list
│   │   │   ├── InterviewReport.jsx # Detailed report view
│   │   │   └── Pricing.jsx         # Plans & credits
│   │   ├── redux/                  # Global state slices
│   │   └── App.jsx                 # Root routing
│   └── package.json
│
└── server/                         # 🟢  Node.js + Express Backend
    ├── controllers/                # Business logic
    │   ├── auth.controller.js      # Register, login, logout
    │   ├── interview.controller.js # Resume parse, Q gen, answer eval
    │   ├── payment.controller.js   # Order creation & verification
    │   └── user.controller.js      # Profile & credits
    ├── middlewares/                # Auth guards & error handling
    ├── models/                     # Mongoose schemas (User, Interview)
    ├── routes/                     # Express routers
    ├── services/                   # AI & payment service abstractions
    ├── utils/                      # Shared helpers
    └── index.js                    # Server entry point
```

---

## ⚙️ Local Development Setup

### Prerequisites

| Requirement | Version |
|---|---|
| Node.js | v16 or higher |
| MongoDB | Atlas URI or local instance |
| OpenRouter API Key | [openrouter.ai](https://openrouter.ai) |
| Razorpay API Keys | [razorpay.com](https://razorpay.com) |

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Aditya-Sharma-Aiml/Intellix.git
cd Intellix
```

### 2️⃣ Install Dependencies

```bash
# Backend
cd server && npm install

# Frontend
cd ../client && npm install
```

### 3️⃣ Configure Environment Variables

**`server/.env`**
```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CLIENT_URL=http://localhost:5173
```

**`client/.env.development`**
```env
VITE_API_URL=http://localhost:3000
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

### 4️⃣ Start the Development Servers

Open two terminals:

```bash
# Terminal 1 — Backend
cd server && npm run dev

# Terminal 2 — Frontend
cd client && npm run dev
```

The app will be running at **`http://localhost:5173`** 🎉

---

## 🔌 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a new user, receive JWT cookie |
| `POST` | `/api/auth/login` | Log in and receive JWT cookie |
| `POST` | `/api/auth/logout` | Clear auth cookie |
| `GET`  | `/api/user/profile` | Get current user profile & credits |
| `POST` | `/api/interview/resume` | Upload resume → get AI-extracted profile |
| `POST` | `/api/interview/generate-questions` | Generate 10 personalised questions (costs 50 credits) |
| `POST` | `/api/interview/submit-answer` | Submit voice answer → receive score & feedback |
| `GET`  | `/api/interview/history` | Fetch all past interview sessions |
| `GET`  | `/api/interview/:id` | Fetch a specific interview report |
| `POST` | `/api/payment/create-order` | Create a Razorpay order for credits |
| `POST` | `/api/payment/verify` | Verify payment signature & add credits |

---

## 🔐 Security Highlights

- **IDOR Prevention** — Every interview resource is checked against the authenticated user's ID before access is granted.
- **JWT HTTP-Only Cookies** — Tokens are stored in `httpOnly` cookies, inaccessible to JavaScript, preventing XSS token theft.
- **Razorpay Signature Verification** — Payment success is cryptographically verified server-side before any credits are added.
- **Standardised API Responses** — All responses follow `{ success: boolean, data: {...} }` to prevent information leakage.
- **Media Stream Binding** — `getUserMedia` is explicitly requested on session start to reliably bind system/Bluetooth microphones to the Web Speech API.

---

## 🗺️ Roadmap

- [ ] 📹 Video interview mode with facial expression analysis
- [ ] 🌍 Multi-language interview support
- [ ] 📈 Dashboard with performance trends over time
- [ ] 🤝 Peer-to-peer mock interview matching
- [ ] 📱 Progressive Web App (PWA) support
- [ ] 🧩 Resume builder integrated with feedback loop

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/your-feature-name`
3. **Commit** your changes: `git commit -m "feat: add your feature"`
4. **Push** to your branch: `git push origin feature/your-feature-name`
5. **Open** a Pull Request

Please make sure your code follows the existing style and that all key functionality is tested.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ by [Aditya Sharma](https://github.com/Aditya-Sharma-Aiml)**

⭐ **If Intellix helped you land your dream job, please give it a star!** ⭐

<a href="https://intellix-ai-aditya.onrender.com">
  <img src="https://img.shields.io/badge/Try%20Intellix%20Now-6366f1?style=for-the-badge&logo=rocket&logoColor=white" alt="Try Intellix" />
</a>

</div>
