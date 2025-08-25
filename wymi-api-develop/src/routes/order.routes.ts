import { Router } from 'express';
import { createOrder, getOrders, getOrderById, getOrderTracking, updateAddress, cancelOrder } from '../controllers/order.controller';
import { verifyToken } from '../middlewares/auth.middleware';
const router = Router();

router.post('/create', verifyToken, createOrder);

router.get('/get', verifyToken, getOrders);

router.get('/get-by-id', verifyToken, getOrderById);

router.get('/tracking', verifyToken, getOrderTracking);

router.put('/update-address', verifyToken, updateAddress);

router.delete('/cancel', verifyToken, cancelOrder);

export default router;