const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Application = require('../models/Application');
const Job = require('../models/Job');
const { protect, admin } = require('../middleware/auth');

// @route   POST /api/applications
// @desc    Create a new application
// @access  Private
router.post(
  '/',
  protect,
  [
    body('job').notEmpty().withMessage('Job ID is required'),
    body('resume').trim().notEmpty().withMessage('Resume is required'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { job, resume, coverLetter } = req.body;

      // Check if job exists
      const jobExists = await Job.findById(job);
      if (!jobExists) {
        return res.status(404).json({ message: 'Job not found' });
      }

      // Check if already applied
      const existingApplication = await Application.findOne({
        applicant: req.user._id,
        job: job,
      });

      if (existingApplication) {
        return res
          .status(400)
          .json({ message: 'You have already applied for this job' });
      }

      const application = await Application.create({
        applicant: req.user._id,
        job,
        resume,
        coverLetter: coverLetter || '',
      });

      const populatedApplication = await Application.findById(
        application._id
      )
        .populate('applicant', 'name email')
        .populate('job', 'title company location');

      res.status(201).json(populatedApplication);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

// @route   GET /api/applications
// @desc    Get applications (user's own or all if admin)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    let applications;
    if (req.user.role === 'admin') {
      applications = await Application.find()
        .populate('applicant', 'name email')
        .populate('job', 'title company location')
        .sort({ createdAt: -1 });
    } else {
      applications = await Application.find({ applicant: req.user._id })
        .populate('job', 'title company location')
        .sort({ createdAt: -1 });
    }
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/applications/:id
// @desc    Get single application
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('applicant', 'name email')
      .populate('job', 'title company location description');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if user has access
    if (
      req.user.role !== 'admin' &&
      application.applicant._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/applications/:id
// @desc    Update application status (admin only)
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const { status, notes } = req.body;
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    const updatedApplication = await Application.findByIdAndUpdate(
      req.params.id,
      { status, notes },
      { new: true, runValidators: true }
    )
      .populate('applicant', 'name email')
      .populate('job', 'title company location');

    res.json(updatedApplication);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/applications/:id
// @desc    Delete application
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if user has access
    if (
      req.user.role !== 'admin' &&
      application.applicant.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await application.deleteOne();
    res.json({ message: 'Application removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

