import cors from 'cors';
import express from 'express';
import apiRoutes from './routes/api.routes.js';

const app = express();

// Allow requests from the configured frontend origin during development
const allowedOrigin = process.env.CLIENT_URL || 'http://localhost:5173';

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  })
);

// Parse incoming JSON request bodies
app.use(express.json());

// Mount API routes under /api
app.use('/api', apiRoutes);

// Handle unmatched routes with a structured 404 JSON response
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global error-handling middleware
app.use((err, req, res, _next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

export default app;
