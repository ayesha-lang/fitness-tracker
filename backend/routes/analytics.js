// Member 4: /api/analytics
const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/analyticsController');

router.get('/', auth, c.overview); // ?days=30

module.exports = router;
