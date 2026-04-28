# MatchIQ 🤝(RoomSync)

A roommate matching web app that pairs users based on lifestyle compatibility.
Built with Spring Boot + React as a full-stack learning project.

---

## 🚀 Live Demo

> Coming soon

---

## 🧩 Features

**For Users**
- Sign up & log in
- Fill a lifestyle questionnaire (sleep schedule, cleanliness, noise level, etc.)
- See your matches ranked by compatibility score
- Best match highlighted with a score breakdown

**For Admins**
- Dedicated admin panel (only accessible to `admin@matchiq.com`)
- View all registered users + survey completion status
- Delete any user
- View all matched pairs with compatibility scores
- Re-run the matching algorithm
- Live stats (total users, completed surveys, pending)

---

## 🛠️ Tech Stack

| Layer     | Technology        |
|-----------|-------------------|
| Frontend  | React + Vite      |
| Backend   | Spring Boot (Java)|
| Database  | MySQL             |
| Styling   | Plain CSS + inline styles |

#Project structure

matchiq-project/
├── backend/
│   └── src/main/java/com/example/app/
│       ├── controller/
│       │   ├── AuthController.java      # signup, login, matches
│       │   └── AdminController.java     # admin-only endpoints
│       ├── entity/
│       │   ├── User.java
│       │   └── Answer.java
│       ├── repository/
│       │   ├── UserRepository.java
│       │   └── AnswerRepository.java
│       └── Application.java
│
└── frontend/
└── src/
├── pages/
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── SignupPage.jsx
│   ├── Dashboard.jsx
│   ├── Questionnaire.jsx
│   ├── MatchesPage.jsx
│   ├── SettingsPage.jsx
│   └── AdminPage.jsx
├── components/
│   ├── Navbar.jsx
│   ├── Layout.jsx
│   └── ProtectedRoute.jsx
└── App.jsx

---

## ⚙️ Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL running locally

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/matchiq-project.git
cd matchiq-project
```

### 2. Set up the database

Open MySQL and run:

```sql
CREATE DATABASE matchiq;
```

### 3. Configure backend

Open `backend/src/main/resources/application.properties` and update:

```properties
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### 4. Run the backend

```bash
cd backend
./mvnw spring-boot:run
```

Backend runs on `http://localhost:8080`

### 5. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

---

## 🔑 Admin Access(most important because it's hidden)

Sign up with the email `admin@matchiq.com` (any password).
You will be automatically redirected to the admin panel on login.

---

## 🧮 How Matching Works

Each user answers questions on a scale of 1–10.
For every pair of users, the app compares their answers question by question:
score per question = 10 - |answer1 - answer2|
final match % = (total score / max possible score) × 100

Users are ranked from highest to lowest compatibility.

---

## 🗺️ Roadmap

- [ ] Password hashing (BCrypt)
- [ ] JWT authentication
- [ ] User profile with name & photo
- [ ] Filter matches by city
- [ ] Mobile responsive design
- [ ] Deploy to Railway / Vercel

---

## 👨‍💻 Author

Built by **[Anshu Singh]**
- GitHub: [@anshuindian](https://github.com/anshuindian/RoomSync-project.git)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).




---

## 📁 Project Structure
