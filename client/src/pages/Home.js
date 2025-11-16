import React from 'react';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="home">
      <div className="hero">
        <h1 className="hero-title">Find Your Dream Job</h1>
        <p className="hero-subtitle">
          Connect with top employers and discover opportunities that match your
          skills
        </p>
        {!user && (
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary btn-large">
              Get Started
            </Link>
            <Link to="/jobs" className="btn btn-secondary btn-large">
              Browse Jobs
            </Link>
          </div>
        )}
        {user && (
          <div className="hero-actions">
            <Link to="/jobs" className="btn btn-primary btn-large">
              Browse Jobs
            </Link>
            <Link to="/applications" className="btn btn-secondary btn-large">
              My Applications
            </Link>
          </div>
        )}
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">🔍</div>
          <h3>Search Jobs</h3>
          <p>Browse through hundreds of job listings from top companies</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📝</div>
          <h3>Easy Application</h3>
          <p>Apply to jobs with a simple and intuitive application process</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3>Track Status</h3>
          <p>Monitor your application status in real-time</p>
        </div>
      </div>
    </div>
  );
};

export default Home;

