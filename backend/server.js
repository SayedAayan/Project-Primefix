const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Configure CORS to allow secure API requests
// In a full production build, you can customize this to only allow the specific frontend origin.
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// 2. Parse incoming JSON requests
app.use(express.json());

// 3. Mount routes
const contactRouter = require('./routes/contact');
app.use('/api/contact', contactRouter);

// 4. API Health Check Endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'online',
    message: 'PrimeFix Solutions Contact API is running successfully.'
  });
});

// 5. Start listening on designated port
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
}

module.exports = app;
