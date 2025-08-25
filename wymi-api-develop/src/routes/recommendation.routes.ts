import { Router } from 'express';
import { verifyToken } from '../middlewares/auth.middleware';
import { createUserActivityLog } from '../controllers/recommendation.controller';
const router = Router();

router.post('/user-activity-log', verifyToken, createUserActivityLog);

export default router;