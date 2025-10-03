// D:\WebApps\canteenapp\backend\src\controllers\reportController.ts

import { Request, Response, NextFunction } from 'express';
// FIX: Change '../utils/db' to '@utils/db'
import pool from '@utils/db';
import { parse } from 'json2csv';
// FIX: Change '../middleware/authMiddleware' to '@middleware/authMiddleware'
import { AuthRequest } from '@middleware/authMiddleware';

// GET /api/reports/items?date=YYYY-MM-DD
export async function getDailyItemSummary(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { date } = req.query;

    const result = await pool.query(
      `SELECT mi.name, SUM(oi.quantity) AS total_quantity
       FROM order_items oi
       JOIN menu_items mi ON oi.menu_item_id = mi.id
       JOIN orders o ON oi.order_id = o.id
       WHERE DATE(o.created_at) = $1
       GROUP BY mi.name
       ORDER BY total_quantity DESC`,
      [date]
    );

    res.json(result.rows);
  } catch (err) {
    next(err);
  }
}

// GET /api/reports/summary?date=YYYY-MM-DD
export async function getOrderStats(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { date } = req.query;

    const totalOrders = await pool.query(
      `SELECT COUNT(*) FROM orders WHERE DATE(created_at) = $1`,
      [date]
    );

    const avgItems = await pool.query(
      `SELECT ROUND(AVG(item_count), 2) AS avg_items
       FROM (
          SELECT order_id, SUM(quantity) AS item_count
          FROM order_items
          GROUP BY order_id
        ) sub`
    );

    res.json({
      date,
      totalOrders: parseInt(totalOrders.rows[0].count),
      averageItemsPerOrder: parseFloat(avgItems.rows[0].avg_items)
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/reports/export?date=YYYY-MM-DD&type=csv
export async function exportReportCSV(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { date } = req.query;
    const result = await pool.query(
      `SELECT mi.name AS item, SUM(oi.quantity) AS total_quantity
       FROM order_items oi
       JOIN menu_items mi ON oi.menu_item_id = mi.id
       JOIN orders o ON oi.order_id = o.id
       WHERE DATE(o.created_at) = $1
       GROUP BY mi.name
       ORDER BY total_quantity DESC`,
      [date]
    );

    const csv = parse(result.rows);
    const filename = `report_${date}.csv`;

    res.header('Content-Type', 'text/csv');
    res.attachment(filename);
    res.send(csv);
  } catch (err) {
    next(err);
  }
}