// D:\WebApps\canteenapp\backend\src\controllers\orderController.ts

// FIX: Changed '../middleware/authMiddleware' to '@middleware/authMiddleware'
import { AuthRequest } from '@middleware/authMiddleware';
import { Response, NextFunction } from 'express';
// FIX: Changed '../utils/db' to '@utils/db'
import pool from '@utils/db'; // Correctly imports the default export from db.ts

// Book an order
export async function bookOrder(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'At least one item required' });
    }

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      const orderRes = await client.query(
        `INSERT INTO orders (user_id) VALUES ($1) RETURNING id, created_at`,
        [req.user!.userId]
      );

      const orderId = orderRes.rows[0].id;

      const insertPromises = items.map((item: { menuItemId: number; quantity: number }) => {
        return client.query(
          `INSERT INTO order_items (order_id, menu_item_id, quantity)
           VALUES ($1, $2, $3)`,
          [orderId, item.menuItemId, item.quantity]
        );
      });

      await Promise.all(insertPromises);
      await client.query('COMMIT');

      res.status(201).json({ message: 'Order placed', orderId });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (err) {
    next(err);
  }
}

// Get current user's orders
export async function getUserOrders(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const result = await pool.query(
      `SELECT id, created_at, status FROM orders WHERE user_id = $1 ORDER BY created_at DESC`,
      [req.user!.userId]
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
}

// Get specific order details
export async function getOrderDetails(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { orderId } = req.params;

    const orderResult = await pool.query(
      `SELECT id, created_at, status FROM orders WHERE id = $1 AND user_id = $2`,
      [orderId, req.user!.userId]
    );

    if (orderResult.rowCount === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const itemsResult = await pool.query(
      `SELECT mi.name, mi.price, oi.quantity
       FROM order_items oi
       JOIN menu_items mi ON oi.menu_item_id = mi.id
       WHERE oi.order_id = $1`,
      [orderId]
    );

    res.json({ ...orderResult.rows[0], items: itemsResult.rows });
  } catch (err) {
    next(err);
  }
}

// Admin: Update order status
export async function updateOrder(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    if (!['pending', 'completed', 'cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const result = await pool.query(
      `UPDATE orders SET status = $1 WHERE id = $2 RETURNING *`,
      [status, orderId]
    );

    if (!result.rowCount) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}