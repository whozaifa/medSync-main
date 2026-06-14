# MedSync

**Your all-in-one health and wellness platform.**

---

## 🌟 Overview
MedSync is a modern, full-stack MERN application designed to help users manage their health holistically. It features medication search and reminders, vaccination alerts, calorie and nutrition tracking, hospital locator, a supportive community, and a seller dashboard for medicine orders—all wrapped in a beautiful, responsive, and user-friendly UI.

---

## 🚀 Features
- **Medication Search:** Find generic and branded medicines, compare, and order easily.
- **Medication Reminders:** Set, view, and manage personalized reminders so you never miss a dose.
- **Vaccination Alerts:** Get timely alerts for upcoming vaccinations based on your date of birth.
- **Calorie & Nutrition Tracker:** Log meals, track calories, and visualize weekly trends. Includes BMI calculator.
- **Hospital Locator:** Find nearby hospitals using your current location.
- **Community Page:** Share experiences, tips, and support with other users.
- **Seller Dashboard:** For sellers to manage orders, view real-time order feeds, and process requests.
- **Modern UI/UX:** Glassmorphism, gradients, responsive cards, dark mode, and toast notifications for a delightful experience.

---

## 🛠️ Tech Stack
- **Frontend:** React, Tailwind CSS, React Router, Framer Motion, React Toastify, FontAwesome, Recharts
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT Auth, CORS
- **APIs:** Custom RESTful APIs for all features
- **Deployment:** Vercel (frontend), Heroku/Render (backend)

---

## 📦 Project Structure
```
MedSync_MERN-main/
  medsync-frontend/   # React frontend
  medsync-backend/    # Express/MongoDB backend
```

---

## ⚡ Quick Start

### 1. Clone the repository
```bash
git clone <repo-url>
cd MedSync_MERN-main
```

### 2. Setup Backend
```bash
cd medsync-backend
npm install
# Create a .env file (see below)
npm run dev
```

#### Backend Environment Variables (`.env`)
```
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
PORT=5000
JWT_SECRET=your_jwt_secret
```

### 3. Setup Frontend
```bash
cd medsync-frontend
npm install
npm run dev
```

The frontend will run on [http://localhost:5173](http://localhost:5173) by default.

---

## 🌐 Deployment
- **Frontend:** Deploy `medsync-frontend` to Vercel. (See `vercel.json` for SPA routing.)
- **Backend:** Deploy `medsync-backend` to Heroku/Render. (See `Procfile` for Heroku.)
- Set environment variables in your deployment dashboard.

---

## 🖥️ Main Screenshots
> _Add screenshots/gifs here for Home, Medication Search, Reminders, Community, Seller Dashboard, etc._

---

## 📝 Credits
- **Frontend & Backend:** Shubham Sharma
- **UI/UX:** Inspired by modern health apps, built with ❤️

---

## 📄 License
This project is licensed under the MIT License. See [LICENSE](./LICENSE) for details.

---

## 🤝 Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

---

## 📬 Contact
For questions, suggestions, or support, please open an issue or contact the maintainers.