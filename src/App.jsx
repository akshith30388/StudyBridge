import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Common Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import CreateAssignment from './pages/CreateAssignment';
import MonitorPage from './pages/MonitorPage';
import FeedbackPage from './pages/FeedbackPage';

// Student Pages
import StudentDashboard from './pages/StudentDashboard';
import CollaborationPage from './pages/CollaborationPage';
import ReviewPage from './pages/ReviewPage';
import MyFeedback from './pages/MyFeedback';

// Import styles
import './styles/main.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        {/* Common Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/create-assignment" element={<CreateAssignment />} />
        <Route path="/admin/monitor" element={<MonitorPage />} />
        <Route path="/admin/feedback" element={<FeedbackPage />} />

        {/* Student Routes */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/collaboration" element={<CollaborationPage />} />
        <Route path="/student/review" element={<ReviewPage />} />
        <Route path="/student/feedback" element={<MyFeedback />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
