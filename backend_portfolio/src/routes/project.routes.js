const express = require('express');
const router = express.Router();
const projectController = require('../controllers/project.controller');
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', projectController.getProjects);
router.get('/:id', projectController.getProjectById);

// Protected routes (Admin only)
router.post('/', authMiddleware, upload.fields([
  { name: 'title_img', maxCount: 1 },
  { name: 'images', maxCount: 10 }
]), projectController.createProject);

router.put('/:id', authMiddleware, upload.fields([
  { name: 'title_img', maxCount: 1 },
  { name: 'images', maxCount: 10 }
]), projectController.updateProject);

router.delete('/:id', authMiddleware, projectController.deleteProject);

module.exports = router;
