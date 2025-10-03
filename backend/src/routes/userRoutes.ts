import express from 'express';
import {
  getAllUsers,
  createUser,
  updateUserRole,
  deleteUser
} from './../controllers/userController'; // <-- CHANGE THIS LINE
import {
  authenticateToken,
  authorizeRoles
} from './../middleware/authMiddleware';

const router = express.Router();

router.get('/', authenticateToken, authorizeRoles('admin'), getAllUsers);
router.post('/', authenticateToken, authorizeRoles('admin'), createUser);
router.put('/:id/role', authenticateToken, authorizeRoles('admin'), updateUserRole);
router.delete('/:id', authenticateToken, authorizeRoles('admin'), deleteUser);

export default router;
