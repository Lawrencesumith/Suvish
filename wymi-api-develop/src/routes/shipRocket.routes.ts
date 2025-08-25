import { Router } from 'express';
import { getShiprocketToken } from '../controllers/shipRocket.controller';
const router = Router();

router.post('/token', getShiprocketToken);

export default router;