// Member 3: /api/nutrition
const router = require('express').Router();
const auth = require('../middleware/auth');
const validId = require('../middleware/validId');
const c = require('../controllers/nutritionController');
const { nutritionRules, handle } = require('../middleware/validate');

router.use(auth);
router.param('id', validId);

router.get('/', c.day);              // ?date=YYYY-MM-DD
router.get('/history', c.history);   // ?days=7
router.get('/foods', c.foods);       // ?q=egg
router.post('/', nutritionRules, handle, c.create);
router.put('/:id', c.update);
router.delete('/:id', c.remove);

module.exports = router;
