# StudyBridge - Peer Review and Collaboration Platform

A modern, responsive web application built with React for students and teachers to collaborate on projects and conduct peer reviews.

## 🚀 Project Overview

**Project Title:** FSAD-PS26 – Peer Review and Collaboration Platform  
**Tech Stack:** React, Vite, React Router, HTML, CSS, JavaScript

## 📋 Features

### Common Features
- **Landing Page** - Attractive hero section with features showcase
- **Authentication** - Login and Register pages with role selection
- **Responsive Navigation** - Dynamic navbar that changes based on user role
- **Modern UI** - Clean, card-based design with smooth animations

### Admin (Teacher) Features
- **Dashboard** - Overview of students, projects, and reviews
- **Create Assignments** - Form to create peer review assignments with student selection
- **Monitor Progress** - Table view to track submissions and review status
- **View Feedback** - See all peer reviews between students

### Student Features
- **Dashboard** - Overview of projects, pending reviews, and feedback
- **Project Collaboration** - Upload files and discuss with team members
- **Peer Review** - Rate projects with star ratings and provide detailed feedback
- **My Feedback** - View all received feedback with rating distribution

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation component with role-based menu
│   ├── Footer.jsx          # Footer with links and info
│   └── Card.jsx            # Reusable card component for stats
├── pages/
│   ├── Landing.jsx         # Landing page
│   ├── Login.jsx           # Login page with role selection
│   ├── Register.jsx        # Registration page
│   ├── AdminDashboard.jsx  # Admin main dashboard
│   ├── CreateAssignment.jsx # Create peer review assignment
│   ├── MonitorPage.jsx     # Monitor student progress
│   ├── FeedbackPage.jsx    # View all feedback (Admin)
│   ├── StudentDashboard.jsx # Student main dashboard
│   ├── CollaborationPage.jsx # Project collaboration workspace
│   ├── ReviewPage.jsx      # Peer review submission page
│   └── MyFeedback.jsx      # View received feedback (Student)
├── styles/
│   └── main.css            # Main stylesheet with all component styles
├── App.jsx                 # Main app component with routing
└── main.jsx                # Entry point with Router setup
```

## 🎨 Design Features

- **Color Scheme:** Blue gradient theme (#667eea, #764ba2)
- **Layout:** Flexbox and CSS Grid for responsive design
- **Animations:** Fade-in animations for smooth page transitions
- **Card-based UI:** Modern cards with hover effects
- **Responsive:** Works on desktop, tablet, and mobile devices

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Navigate to project directory:**
   ```bash
   cd StudyBridge
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - Navigate to `http://localhost:5173`

## 🔐 Using the Application

### Login Process
1. Go to the **Login** page
2. Enter any email and password (dummy authentication)
3. Select your role:
   - **Student** - Access student features
   - **Teacher (Admin)** - Access admin features
4. Click **Login**

### As Admin/Teacher
- View dashboard with statistics
- Create new peer review assignments
- Monitor student submissions and reviews
- View all feedback between students

### As Student
- View your dashboard with project overview
- Collaborate on projects with team members
- Review peers' projects with ratings and feedback
- View feedback you've received

## 📝 Dummy Data

The application uses static dummy data for demonstration:
- Sample students and projects
- Pre-filled reviews and feedback
- Mock collaboration discussions

## 🎯 Key Pages & Routes

| Route | Description | Access |
|-------|-------------|--------|
| `/` | Landing page | Public |
| `/login` | Login page | Public |
| `/register` | Registration page | Public |
| `/admin/dashboard` | Admin dashboard | Admin |
| `/admin/create-assignment` | Create assignment | Admin |
| `/admin/monitor` | Monitor progress | Admin |
| `/admin/feedback` | View all feedback | Admin |
| `/student/dashboard` | Student dashboard | Student |
| `/student/collaboration` | Project workspace | Student |
| `/student/review` | Peer review page | Student |
| `/student/feedback` | My feedback | Student |

## 💡 Usage Tips

1. **Navigation:** The navbar automatically shows relevant links based on your role
2. **Logout:** Click the logout button in navbar to return to landing page
3. **Responsive:** Try resizing the browser to see responsive design
4. **Hover Effects:** Hover over cards, buttons, and links for smooth animations

## 🎓 Academic Context

This is a student-level B.Tech project demonstrating:
- React functional components with Hooks
- React Router for navigation
- Modern CSS styling (no frameworks)
- Component-based architecture
- Responsive web design
- Clean code practices

## 📦 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🌟 Future Enhancements

- Backend API integration
- Real authentication
- Database for data persistence
- Real-time collaboration with WebSockets
- File upload functionality
- Advanced filtering and search

## 📄 License

This is a student project for educational purposes.

## 👨‍💻 Development Notes

- No external UI libraries (Bootstrap, Material-UI, etc.)
- Pure CSS with modern features (Grid, Flexbox)
- Clean, commented code for learning
- Static data for frontend-only demonstration

---

**Developed as part of FSAD-PS26 Project**  
© 2026 StudyBridge
