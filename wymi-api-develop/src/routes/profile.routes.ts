import { Router } from 'express';
import { createAddress, getProfile, updateProfile, updateSubscription, updatePassword, createContactMe, deleteAddressById } from '../controllers/profile.controller';
import { verifyToken } from '../middlewares/auth.middleware';
import { upload } from '../middlewares/handleMulter';
const router = Router();

router.post('/address/create', verifyToken, createAddress);

router.get('/get', verifyToken, getProfile);

router.put('/update', verifyToken, upload.single('profileImage'), updateProfile);

router.delete('/address/delete', verifyToken, deleteAddressById);

router.put('/update/password', verifyToken, updatePassword);

router.put('/update/subscription', verifyToken, updateSubscription);

router.post('/contact', createContactMe);

export default router;