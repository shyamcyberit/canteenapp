// D:\WebApps\canteenapp\backend\src\routes\orderRoutes.ts

import express from 'express';
import {
  bookOrder,
  getUserOrders,
  getOrderDetails,
  updateOrder
// FIX: Changed '../controllers/orderController' to '@controllers/orderController'
} from '@controllers/orderController';
import {
// FIX: Changed '../middleware/authMiddleware' to '@middleware/authMiddleware'
  authenticateToken,
  authorizeRoles
} from '@middleware/authMiddleware';

const router = express.Router();

router.post('/', authenticateToken, bookOrder);
router.get('/', authenticateToken, getUserOrders);
router.get('/:orderId', authenticateToken, getOrderDetails);
router.put('/:orderId', authenticateToken, authorizeRoles('admin'), updateOrder);

export default router;