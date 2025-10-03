// D:\WebApps\canteenapp\backend\src\routes\reportRoutes.ts

import express from 'express';
import {
  getDailyItemSummary,
  getOrderStats,
  exportReportCSV
} from '@Controller/reportController'; // <-- THIS MUST MATCH @Controller
import {
  authenticateToken,
  authorizeRoles
}
from '@authMiddleware/authMiddleware'; // <-- THIS MUST MATCH @authMiddleware

const router = express.Router();

router.get('/items', authenticateToken, authorizeRoles('admin'), getDailyItemSummary);
router.get('/summary', authenticateToken, authorizeRoles('admin'), getOrderStats);
router.get('/export', authenticateToken, authorizeRoles('admin'), exportReportCSV);

export default router;