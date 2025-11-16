import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../utils/api';
import './Dashboard.css';

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showJobForm, setShowJobForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [jobData, setJobData] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    requirements: '',
    salary: '',
    employmentType: 'Full-time',
    status: 'open',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [jobsRes, applicationsRes] = await Promise.all([
        api.get('/jobs'),
        api.get('/applications'),
      ]);
      setJobs(jobsRes.data);
      setApplications(applicationsRes.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleJobSubmit = async (e) => {
    e.preventDefault();
    try {
      const dataToSend = {
        ...jobData,
        requirements: jobData.requirements
          ? jobData.requirements.split('\n').filter((req) => req.trim() !== '')
          : [],
      };

      if (editingJob) {
        await api.put(`/jobs/${editingJob._id}`, dataToSend);
        toast.success('Job updated successfully');
      } else {
        await api.post('/jobs', dataToSend);
        toast.success('Job created successfully');
      }
      setShowJobForm(false);
      setEditingJob(null);
      setJobData({
        title: '',
        company: '',
        location: '',
        description: '',
        requirements: '',
        salary: '',
        employmentType: 'Full-time',
        status: 'open',
      });
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save job');
    }
  };

  const handleEditJob = (job) => {
    setEditingJob(job);
    setJobData({
      title: job.title,
      company: job.company,
      location: job.location,
      description: job.description,
      requirements: job.requirements ? job.requirements.join('\n') : '',
      salary: job.salary || '',
      employmentType: job.employmentType,
      status: job.status,
    });
    setShowJobForm(true);
  };

  const handleDeleteJob = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await api.delete(`/jobs/${id}`);
        toast.success('Job deleted');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete job');
      }
    }
  };

  const handleUpdateApplicationStatus = async (id, status) => {
    try {
      await api.put(`/applications/${id}`, { status });
      toast.success('Application status updated');
      fetchData();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  if (loading) {
    return <div className="spinner"></div>;
  }

  const stats = {
    totalJobs: jobs.length,
    openJobs: jobs.filter((j) => j.status === 'open').length,
    totalApplications: applications.length,
    pendingApplications: applications.filter(
      (a) => a.status === 'pending'
    ).length,
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <button
          className="btn btn-primary"
          onClick={() => {
            setShowJobForm(!showJobForm);
            setEditingJob(null);
            setJobData({
              title: '',
              company: '',
              location: '',
              description: '',
              requirements: '',
              salary: '',
              employmentType: 'Full-time',
              status: 'open',
            });
          }}
        >
          {showJobForm ? 'Cancel' : 'Create New Job'}
        </button>
      </div>

      {showJobForm && (
        <div className="card job-form-card">
          <h2>{editingJob ? 'Edit Job' : 'Create New Job'}</h2>
          <form onSubmit={handleJobSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  className="form-control"
                  value={jobData.title}
                  onChange={(e) =>
                    setJobData({ ...jobData, title: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Company *</label>
                <input
                  type="text"
                  className="form-control"
                  value={jobData.company}
                  onChange={(e) =>
                    setJobData({ ...jobData, company: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Location *</label>
                <input
                  type="text"
                  className="form-control"
                  value={jobData.location}
                  onChange={(e) =>
                    setJobData({ ...jobData, location: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Employment Type</label>
                <select
                  className="form-control"
                  value={jobData.employmentType}
                  onChange={(e) =>
                    setJobData({ ...jobData, employmentType: e.target.value })
                  }
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Description *</label>
              <textarea
                className="form-control"
                value={jobData.description}
                onChange={(e) =>
                  setJobData({ ...jobData, description: e.target.value })
                }
                required
              />
            </div>
            <div className="form-group">
              <label>Requirements (one per line)</label>
              <textarea
                className="form-control"
                value={jobData.requirements}
                onChange={(e) =>
                  setJobData({ ...jobData, requirements: e.target.value })
                }
                placeholder="Enter requirements, one per line"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Salary</label>
                <input
                  type="text"
                  className="form-control"
                  value={jobData.salary}
                  onChange={(e) =>
                    setJobData({ ...jobData, salary: e.target.value })
                  }
                  placeholder="e.g., $50,000 - $70,000"
                />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  className="form-control"
                  value={jobData.status}
                  onChange={(e) =>
                    setJobData({ ...jobData, status: e.target.value })
                  }
                >
                  <option value="open">Open</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary">
              {editingJob ? 'Update Job' : 'Create Job'}
            </button>
          </form>
        </div>
      )}

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Jobs</h3>
          <p className="stat-number">{stats.totalJobs}</p>
        </div>
        <div className="stat-card">
          <h3>Open Jobs</h3>
          <p className="stat-number">{stats.openJobs}</p>
        </div>
        <div className="stat-card">
          <h3>Total Applications</h3>
          <p className="stat-number">{stats.totalApplications}</p>
        </div>
        <div className="stat-card">
          <h3>Pending Applications</h3>
          <p className="stat-number">{stats.pendingApplications}</p>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>All Applications</h2>
        {applications.length === 0 ? (
          <p>No applications yet.</p>
        ) : (
          <div className="applications-table">
            {applications.map((application) => (
              <div key={application._id} className="application-row">
                <div className="application-info">
                  <h4>{application.job.title}</h4>
                  <p>
                    {application.applicant.name} ({application.applicant.email})
                  </p>
                  <p className="application-date">
                    Applied: {new Date(application.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="application-actions">
                  <select
                    className="form-control status-select"
                    value={application.status}
                    onChange={(e) =>
                      handleUpdateApplicationStatus(
                        application._id,
                        e.target.value
                      )
                    }
                  >
                    <option value="pending">Pending</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="rejected">Rejected</option>
                    <option value="accepted">Accepted</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="dashboard-section">
        <h2>All Jobs</h2>
        {jobs.length === 0 ? (
          <p>No jobs created yet.</p>
        ) : (
          <div className="jobs-list">
            {jobs.map((job) => (
              <div key={job._id} className="job-row">
                <div className="job-info">
                  <h4>{job.title}</h4>
                  <p>{job.company} - {job.location}</p>
                  <span className={`badge badge-${job.status}`}>
                    {job.status}
                  </span>
                </div>
                <div className="job-actions">
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleEditJob(job)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDeleteJob(job._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

