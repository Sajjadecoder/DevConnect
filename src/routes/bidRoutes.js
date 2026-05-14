const router = require('express').Router();
const { authenticate, requireRole } = require('../middleware/authMiddleware');
const { placeBid } = require('../controllers/bidController');

router.post('/place', authenticate, requireRole('developer'), placeBid);

module.exports = router;