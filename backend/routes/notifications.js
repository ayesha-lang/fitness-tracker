// Member 4: /api/notifications
const router = require('express').Router();
const auth = require('../middleware/auth');
const validId = require('../middleware/validId');
const c = require('../controllers/notificationController');

router.use(auth);
router.param('id', validId);

router.get('/', c.list);
router.put('/read-all', c.markAllRead);
router.put('/:id/read', c.markRead);
router.delete('/:id', c.remove);

module.exports = router;
