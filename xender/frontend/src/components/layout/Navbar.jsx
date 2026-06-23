import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Prop<span>Space</span>
        </Link>

        <div className="navbar-links">
          <Link to="/">Browse</Link>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard/listings">My Listings</Link>
              <Link to="/dashboard/new" className="btn-primary">+ Add Listing</Link>
              <Link to="/dashboard/profile">
                {user?.username}
              </Link>
              <button onClick={handleLogout} style={{ color: 'var(--danger)' }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn-primary">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
