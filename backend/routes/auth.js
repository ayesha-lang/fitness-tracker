const router = require('express').Router();
const c = require('../controllers/authController');
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');
const { registerRules, loginRules, handle } = require('../middleware/validate');

router.post('/register', upload.single('profileImage'), registerRules, handle, c.register);
router.post('/login', loginRules, handle, c.login);
router.post('/logout', auth, c.logout);

module.exports = router;
