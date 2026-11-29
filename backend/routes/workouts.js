// Member 2: /api/workouts
const router = require('express').Router();
const auth = require('../middleware/auth');
const validId = require('../middleware/validId');
const c = require('../controllers/workoutController');
const { workoutRules, handle } = require('../middleware/validate');

router.use(auth);
router.param('id', validId);

router.get('/', c.list);
router.post('/', workoutRules, handle, c.create);
router.get('/:id', c.get);
router.put('/:id', workoutRules, handle, c.update);
router.delete('/:id', c.remove);

module.exports = router;
