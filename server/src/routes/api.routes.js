import { Router } from 'express';
import { getHealthStatus, getWelcomeMessage } from '../controllers/api.controller.js';

const router = Router();

// Base API welcome endpoint
router.get('/', getWelcomeMessage);

// Health check endpoint used by the frontend dashboard
router.get('/health', getHealthStatus);

export default router;
