const express = require('express');
const router = express.Router();
const authRoutes = require('./auth.routes');
const projectRoutes = require('./project.routes');

// Admin Auth (no lang needed usually)
router.use('/auth', authRoutes);

// Projects with Language prefix: /api/ru/projects, /api/uz/projects, etc.
router.use('/:lang/projects', (req, res, next) => {
  const { lang } = req.params;
  if (!['ru', 'uz', 'en'].includes(lang)) {
    return res.status(400).json({ message: 'Invalid language. Supported: ru, uz, en' });
  }
  req.lang = lang;
  next();
}, projectRoutes);

// Default if no lang is provided (e.g., /api/projects) -> returns raw data (useful for admin)
router.use('/projects', projectRoutes);

module.exports = router;
