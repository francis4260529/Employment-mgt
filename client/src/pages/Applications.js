import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import './Applications.css';

const Applications = () => {
  const { user } = useContext(AuthContext);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await api.get('/applications');
      setApplications(res.data);
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await api.delete(`/applications/${id}`);
        toast.success('Application deleted');
        fetchApplications();
      } catch (error) {
        toast.error('Failed to delete application');
      }
    }
  };

  if (loading) {
    return <div className="spinner"></div>;
  }

  return (
    <div className="applications-page">
      <h1>My Applications</h1>
      {applications.length === 0 ? (
        <div className="no-applications">
          <p>You haven't applied to any jobs yet.</p>
          <Link to="/jobs" className="btn btn-primary">
            Browse Jobs
          </Link>
        </div>
      ) : (
        <div className="applications-list">
          {applications.map((application) => (
            <div key={application._id} className="application-card">
              <div className="application-header">
                <div>
                  <h3>
                    <Link to={`/jobs/${application.job._id}`}>
                      {application.job.title}
                    </Link>
                  </h3>
                  <p className="application-company">
                    {application.job.company} - {application.job.location}
                  </p>
                </div>
                <span className={`badge badge-${application.status}`}>
                  {application.status}
                </span>
              </div>
              <div className="application-details">
                <p>
                  <strong>Applied on:</strong>{' '}
                  {new Date(application.createdAt).toLocaleDateString()}
                </p>
                {application.coverLetter && (
                  <div className="application-cover-letter">
                    <strong>Cover Letter:</strong>
                    <p>{application.coverLetter}</p>
                  </div>
                )}
                {application.notes && (
                  <div className="application-notes">
                    <strong>Notes:</strong>
                    <p>{application.notes}</p>
                  </div>
                )}
              </div>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(application._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Applications;

