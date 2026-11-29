// Member 4: /api/reports
const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/reportController');

router.use(auth);
router.get('/summary', c.summary);   // ?from=YYYY-MM-DD&to=YYYY-MM-DD
router.get('/export', c.exportCsv);  // ?type=workouts|nutrition|progress&from=&to=

module.exports = router;
