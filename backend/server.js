const app = require('./app');
const connectDB = require('./config/db');

const port = process.env.PORT || 5000;

connectDB()
  .then(() => app.listen(port, '0.0.0.0', () => console.log('Server running on port', port)))
  .catch((e) => {
    console.error('DB connection failed:', e.message);
    process.exit(1);
  });
