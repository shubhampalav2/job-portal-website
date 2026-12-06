require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const port = process.env.PORT || 5000;

async function start() {
  if (process.env.MONGODB_URI) {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
  } else {
    console.log('MONGODB_URI not set; running with demo data');
  }
  app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
}

start().catch(error => {
  console.error('Server startup failed', error);
  process.exit(1);
});
