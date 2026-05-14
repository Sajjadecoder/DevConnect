const router = require('express').Router();
const { signupUser, signupDeveloper, login } = require('../controllers/authController.js');

router.post('/signup/user',      signupUser);
router.post('/signup/developer', signupDeveloper);
router.post('/login',            login);

module.exports = router;