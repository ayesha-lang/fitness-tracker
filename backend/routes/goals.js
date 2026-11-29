// Member 4: /api/goals
const router = require('express').Router();
const auth = require('../middleware/auth');
const validId = require('../middleware/validId');
const c = require('../controllers/goalController');
const { goalRules, handle } = require('../middleware/validate');

router.use(auth);
router.param('id', validId);

router.get('/', c.list);
router.post('/', goalRules, handle, c.create);
router.put('/:id', goalRules, handle, c.update);
router.delete('/:id', c.remove);

module.exports = router;
