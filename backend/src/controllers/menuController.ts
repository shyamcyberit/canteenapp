// D:\WebApps\canteenapp\backend\src\controllers\menuController.ts

// It needs to be (assuming you have json2csv, otherwise remove that line):
import { Request, Response, NextFunction } from 'express';
import pool from '@utils/db'; // Make sure this is '@utils/db'
import { parse } from 'json2csv';
import { AuthRequest } from '@middleware/authMiddleware';
// Get all meals
export async function getMeals(_req: Request, res: Response, next: NextFunction) {
  try {
    const result = await pool.query('SELECT id, name, date FROM meals ORDER BY date DESC');
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
}

// Create a new meal (admin only)
export async function createMeal(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { name, date } = req.body;

    if (!name || !date) {
      return res.status(400).json({ message: 'Meal name and date are required' });
    }

    const result = await pool.query(
      `INSERT INTO meals (name, date)
       VALUES ($1, $2) RETURNING id, name, date`,
      [name, date]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

// Get menu items for a specific meal
export async function getMenuItems(req: Request, res: Response, next: NextFunction) {
  try {
    const { mealId } = req.params;

    const result = await pool.query(
      `SELECT id, name, description, price
       FROM menu_items
       WHERE meal_id = $1`,
      [mealId]
    );

    res.json(result.rows);
  } catch (err) {
    next(err);
  }
}

// Add a menu item (admin only)
export async function addMenuItem(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { mealId, name, description, price } = req.body;

    if (!mealId || !name || !price) {
      return res.status(400).json({ message: 'Meal ID, name, and price required' });
    }

    const result = await pool.query(
      `INSERT INTO menu_items (meal_id, name, description, price)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [mealId, name, description || '', price]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

// Update a menu item (admin only)
export async function updateMenuItem(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { name, description, price } = req.body;

    const result = await pool.query(
      `UPDATE menu_items
       SET name = $1, description = $2, price = $3
       WHERE id = $4
       RETURNING *`,
      [name, description, price, id]
    );

    if (!result.rowCount) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

// Delete a menu item (admin only)
export async function deleteMenuItem(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM menu_items WHERE id = $1 RETURNING *`,
      [id]
    );

    if (!result.rowCount) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.json({ message: 'Deleted', item: result.rows[0] });
  } catch (err) {
    next(err);
  }
}