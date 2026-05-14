const router = require('express').Router();
const { authenticate, requireRole } = require('../middleware/authMiddleware');
const { createProject, getOpenProjects} = require('../controllers/projectController');

router.post('/create',    authenticate, requireRole('user'),      createProject);
router.get('/open',       authenticate, requireRole('developer'),  getOpenProjects);

module.exports = router;