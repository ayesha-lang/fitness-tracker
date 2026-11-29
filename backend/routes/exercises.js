// Member 2: /api/exercises
const router = require('express').Router();
const auth = require('../middleware/auth');
const validId = require('../middleware/validId');
const c = require('../controllers/exerciseController');

router.use(auth);
router.param('id', validId);

router.get('/', c.list);
router.get('/:id', c.get);

module.exports = router;
