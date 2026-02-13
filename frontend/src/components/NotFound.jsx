import { Link } from 'react-router-dom';
import './css/NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Oops! Page Not Found</h2>
        <p className="not-found-text">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="not-found-button">
            Go to Homepage
          </Link>
        </div>
      </div>
      <div className="not-found-illustration">
        <div className="not-found-sphere"></div>
        <div className="not-found-astronaut">
          <div className="helmet"></div>
          <div className="visor"></div>
          <div className="body"></div>
          <div className="arm left"></div>
          <div className="arm right"></div>
          <div className="leg left"></div>
          <div className="leg right"></div>
          {/* <div className="backpack"></div> */}
        </div>
      </div>
    </div>
  );
};

export default NotFound;