import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import './JobDetails.css';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [applicationData, setApplicationData] = useState({
    resume: '',
    coverLetter: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const res = await api.get(`/jobs/${id}`);
      setJob(res.data);
    } catch (error) {
      toast.error('Failed to fetch job details');
      navigate('/jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.info('Please login to apply');
      navigate('/login');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/applications', {
        job: id,
        resume: applicationData.resume,
        coverLetter: applicationData.coverLetter,
      });
      toast.success('Application submitted successfully!');
      setShowApplicationForm(false);
      setApplicationData({ resume: '', coverLetter: '' });
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Failed to submit application'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="spinner"></div>;
  }

  if (!job) {
    return null;
  }

  return (
    <div className="job-details">
      <Link to="/jobs" className="back-link">
        ← Back to Jobs
      </Link>

      <div className="job-details-card">
        <div className="job-details-header">
          <div>
            <h1>{job.title}</h1>
            <p className="job-company-name">{job.company}</p>
            <div className="job-meta">
              <span>📍 {job.location}</span>
              <span>{job.employmentType}</span>
              {job.salary && <span>💰 {job.salary}</span>}
              <span className={`badge badge-${job.status}`}>{job.status}</span>
            </div>
          </div>
        </div>

        <div className="job-description-section">
          <h2>Job Description</h2>
          <p>{job.description}</p>
        </div>

        {job.requirements && job.requirements.length > 0 && (
          <div className="job-requirements-section">
            <h2>Requirements</h2>
            <ul>
              {job.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </div>
        )}

        {user && user.role === 'applicant' && job.status === 'open' && (
          <div className="apply-section">
            {!showApplicationForm ? (
              <button
                className="btn btn-primary btn-large"
                onClick={() => setShowApplicationForm(true)}
              >
                Apply Now
              </button>
            ) : (
              <form onSubmit={handleApplicationSubmit} className="application-form">
                <h3>Submit Application</h3>
                <div className="form-group">
                  <label htmlFor="resume">Resume URL or Text *</label>
                  <textarea
                    id="resume"
                    name="resume"
                    className="form-control"
                    value={applicationData.resume}
                    onChange={(e) =>
                      setApplicationData({
                        ...applicationData,
                        resume: e.target.value,
                      })
                    }
                    required
                    placeholder="Paste your resume or provide a URL to your resume"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="coverLetter">Cover Letter (Optional)</label>
                  <textarea
                    id="coverLetter"
                    name="coverLetter"
                    className="form-control"
                    value={applicationData.coverLetter}
                    onChange={(e) =>
                      setApplicationData({
                        ...applicationData,
                        coverLetter: e.target.value,
                      })
                    }
                    placeholder="Tell us why you're a great fit for this position"
                  />
                </div>
                <div className="form-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setShowApplicationForm(false);
                      setApplicationData({ resume: '', coverLetter: '' });
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    {submitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {!user && job.status === 'open' && (
          <div className="apply-section">
            <p>Please login to apply for this job</p>
            <Link to="/login" className="btn btn-primary">
              Login to Apply
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetails;

