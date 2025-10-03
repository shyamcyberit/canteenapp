// D:\WebApps\canteenapp\backend\src\routes\menuRoutes.ts

import express from 'express';
import {
  getMeals,
  createMeal,
  getMenuItems,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem
} from '../controllers/menuController'; // FIX: Ensured no .js extension here
import {
  authenticateToken,
  authorizeRoles
} from '../middleware/authMiddleware'; // Assuming this also doesn't need .js

const router = express.Router();

router.get('/meals', getMeals);
router.post('/meals', authenticateToken, authorizeRoles('admin'), createMeal);

router.get('/meals/:mealId/menu', getMenuItems);
router.post('/menu', authenticateToken, authorizeRoles('admin'), addMenuItem);
router.put('/menu/:id', authenticateToken, authorizeRoles('admin'), updateMenuItem);
router.delete('/menu/:id', authenticateToken, authorizeRoles('admin'), deleteMenuItem);

export default router;