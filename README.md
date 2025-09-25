🗳️ Real-Time Voting App

A simple real-time voting application where multiple users can log in (no password), cast a vote, and see live results instantly.  
Built using **React (frontend)**, **Node.js + Express (backend)**, and **Socket.IO (real-time updates)**.

---

## ✨ Features

- 🔐 **Login with just a name** (no password required).
- ✅ **One vote per session** (tracked via session cookies).
- 🗳️ **Vote on options** (Option A, Option B, Option C by default).
- 📊 **Results page shows live tally of votes**.
- ⚡ **Real-time updates with Socket.IO** (no refresh required).
- 🔄 Optional **auto-refresh fallback every 5 seconds** (if sockets not used).
- 🎨 Simple UI with hover effects and animations.

---

## 📂 Project Structure

voting-app/
│
├── backend/ # Express + Socket.IO server
│ ├── server.js
│ ├── package.json
│ └── ...node_modules
│
├── frontend/ # React app
│ ├── src/
│ │ ├── App.js
│ │ ├── Login.js
│ │ ├── Vote.js
│ │ ├── Results.js
│ │ ├── styles.css
│ │ └── index.js
│ ├── package.json
│ └── ...node_modules
│
└── README.md # Project documentation


---

## 🛠️ Tech Stack

- **Frontend**: React, React Router, Socket.IO Client  
- **Backend**: Node.js, Express, Socket.IO, Express Session, CORS  
- **Styling**: CSS (custom styles with hover animations)  

---

## 🚀 Getting Started

Follow these steps to set up and run the project locally:

### 1️⃣ Clone the repository
```bash
git clone <your-repo-url>
cd voting-app
2️⃣ Backend Setup
```
```bash

cd backend
npm install
npm run dev
Runs the Express server with Socket.IO.

Default port: 5001

Backend API endpoints:

POST /api/login → login user with name

GET /api/options → get voting options

POST /api/vote → cast a vote

GET /api/results → fetch current results

POST /api/reset → reset votes (testing only)
```
3️⃣ Frontend Setup
Open a new terminal:

```bash

cd frontend
npm install
npm start
Runs React app on http://localhost:3000

Connects automatically to backend (http://localhost:5001)
```
🖥️ Usage
Open http://localhost:3000 in your browser.

Enter your name on the Login Page.

Vote for one of the options (only once per session).

Go to the Results Page → see live updates as others vote.

🔧 Configuration
Change options:
Edit the OPTIONS array in backend/server.js:

```bash
const OPTIONS = ['Cats 🐱', 'Dogs 🐶', 'Birds 🐦'];
Change backend port:
In server.js:

```
```bash
const PORT = process.env.PORT || 5001;
Change frontend API URL:
Update fetch/Socket.IO connection in React files (e.g., Results.js):

```
```bash
const socket = io("http://localhost:5001");
```
📊 Real-Time Updates
Uses Socket.IO:

When a user votes → backend broadcasts new results.

All connected clients update instantly.

Fallback option:

Auto-refresh results every 5 seconds (if sockets not available).

🧪 Development Notes
No database → votes stored in-memory (reset when server restarts).

Sessions used to prevent duplicate votes per user session.

Add database (MongoDB / PostgreSQL) for persistent storage.

🏆 Stretch Goals
Add bar chart or pie chart for results (e.g., using chart.js or recharts).

Add authentication with password or OAuth.

Deploy backend (Heroku/Render) + frontend (Netlify/Vercel).

Use Redis for session + real-time pub/sub in production.

⚡ Demo Flow
User 1 (Browser A) → Login → Vote for Option A

User 2 (Browser B) → Login → Vote for Option C

Both browsers see updated results instantly without refresh 🎉

👩‍💻 Author
Made with ❤️ for learning real-time apps using React + Node.js + Socket.IO.







