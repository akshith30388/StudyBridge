import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [userRole, setUserRole] = useState(null); // 'admin' or 'student'
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in and get their role from localStorage
    const role = localStorage.getItem('userRole');
    setUserRole(role);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    setUserRole(null);
    navigate('/');
    setMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          StudyBridge
        </Link>
        
        <button className="navbar-hamburger" onClick={toggleMenu} aria-label="Toggle menu">
          <span className={menuOpen ? 'hamburger-open' : ''}></span>
          <span className={menuOpen ? 'hamburger-open' : ''}></span>
          <span className={menuOpen ? 'hamburger-open' : ''}></span>
        </button>
        
        <ul className={`navbar-menu ${menuOpen ? 'navbar-menu-active' : ''}`}>
          {!userRole && (
            <>
              <li><Link to="/" className="navbar-link" onClick={closeMenu}>Home</Link></li>
              <li><Link to="/login" className="navbar-link" onClick={closeMenu}>Login</Link></li>
              <li><Link to="/register" className="navbar-link navbar-link-register" onClick={closeMenu}>Register</Link></li>
            </>
          )}
          
          {userRole === 'admin' && (
            <>
              <li><Link to="/admin/dashboard" className="navbar-link" onClick={closeMenu}>Dashboard</Link></li>
              <li><Link to="/admin/create-assignment" className="navbar-link" onClick={closeMenu}>Create Assignment</Link></li>
              <li><Link to="/admin/monitor" className="navbar-link" onClick={closeMenu}>Monitor</Link></li>
              <li><Link to="/admin/feedback" className="navbar-link" onClick={closeMenu}>Feedback</Link></li>
              <li><button onClick={handleLogout} className="navbar-link navbar-logout">Logout</button></li>
            </>
          )}
          
          {userRole === 'student' && (
            <>
              <li><Link to="/student/dashboard" className="navbar-link" onClick={closeMenu}>Dashboard</Link></li>
              <li><Link to="/student/collaboration" className="navbar-link" onClick={closeMenu}>Collaboration</Link></li>
              <li><Link to="/student/review" className="navbar-link" onClick={closeMenu}>Peer Review</Link></li>
              <li><Link to="/student/feedback" className="navbar-link" onClick={closeMenu}>My Feedback</Link></li>
              <li><button onClick={handleLogout} className="navbar-link navbar-logout">Logout</button></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
