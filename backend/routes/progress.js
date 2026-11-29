// Member 4: /api/progress
const router = require('express').Router();
const auth = require('../middleware/auth');
const validId = require('../middleware/validId');
const c = require('../controllers/progressController');
const { progressRules, handle } = require('../middleware/validate');

router.use(auth);
router.param('id', validId);

router.get('/', c.list);
router.post('/', progressRules, handle, c.create);
router.get('/:id', c.get);
router.put('/:id', progressRules, handle, c.update);
router.delete('/:id', c.remove);

module.exports = router;
