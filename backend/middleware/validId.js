// router.param('id', validId): galat id par crash ke bajaye 404
const mongoose = require('mongoose');

module.exports = (req, res, next, id) =>
  mongoose.isValidObjectId(id) ? next() : res.status(404).json({ success: false, message: 'Not found' });
