import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import './Jobs.css';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    employmentType: '',
  });

  useEffect(() => {
    fetchJobs();
  }, [filters]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.employmentType)
        params.append('employmentType', filters.employmentType);

      const res = await api.get(`/jobs?${params.toString()}`);
      setJobs(res.data);
    } catch (error) {
      toast.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="spinner"></div>;
  }

  return (
    <div className="jobs-page">
      <div className="page-header">
        <h1>Job Listings</h1>
        <div className="filters">
          <select
            className="form-control filter-select"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="">All Status</option>
            <option value="open">Open</option>
            <option value="closed">Closed</option>
          </select>
          <select
            className="form-control filter-select"
            value={filters.employmentType}
            onChange={(e) =>
              setFilters({ ...filters, employmentType: e.target.value })
            }
          >
            <option value="">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>
      </div>

      {jobs.length === 0 ? (
        <div className="no-jobs">
          <p>No jobs found. Please try different filters.</p>
        </div>
      ) : (
        <div className="jobs-grid">
          {jobs.map((job) => (
            <div key={job._id} className="job-card">
              <div className="job-header">
                <h3>{job.title}</h3>
                <span className={`badge badge-${job.status}`}>{job.status}</span>
              </div>
              <div className="job-info">
                <p className="job-company">{job.company}</p>
                <p className="job-location">📍 {job.location}</p>
                <p className="job-type">{job.employmentType}</p>
                {job.salary && <p className="job-salary">💰 {job.salary}</p>}
              </div>
              <p className="job-description">
                {job.description.substring(0, 150)}...
              </p>
              <Link to={`/jobs/${job._id}`} className="btn btn-primary">
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Jobs;

