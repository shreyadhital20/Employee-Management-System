import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { getSummary } from '../controllers/dashboardController.js';
import roleMiddleware from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/summary',authMiddleware,roleMiddleware('admin'),getSummary )

export default router;