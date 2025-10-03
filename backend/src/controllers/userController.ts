import { AuthRequest } from '../middleware/authMiddleware';
import { Response, NextFunction } from 'express';

import bcrypt from 'bcryptjs';
// FIX 1: Change to default import and name it 'pool' (or 'db', but 'pool' is more descriptive here)
import pool from '../utils/db'; // Now 'pool' correctly refers to your database pool

// Get all users
export async function getAllUsers(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    // FIX 2: You're already using 'pool' here, which is now correct after the import change
    const result = await pool.query(
      'SELECT id, name, employee_id, role, created_at FROM users ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
}

// Create user
export async function createUser(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { name, employeeId, password, role } = req.body;

    if (!name || !employeeId || !password || !['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'All fields required with valid role' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // FIX 2: You're already using 'pool' here, which is now correct
    const result = await pool.query(
      `INSERT INTO users (name, employee_id, password, role)
       VALUES ($1, $2, $3, $4) RETURNING id, name, employee_id, role`,
      [name, employeeId, hashedPassword, role]
    );

    res.status(201).json(result.rows[0]);
  } catch (err: any) {
    if (err.code === '23505') {
      return res.status(409).json({ message: 'Employee ID already exists' });
    }
    next(err);
  }
}

// Update user role
export async function updateUserRole(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    // FIX 2: You're already using 'pool' here, which is now correct
    const result = await pool.query(
      `UPDATE users SET role = $1 WHERE id = $2 RETURNING id, name, employee_id, role`,
      [role, id]
    );

    if (!result.rowCount) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

// Delete user
export async function deleteUser(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    // FIX 2: You're already using 'pool' here, which is now correct
    const result = await pool.query(
      `DELETE FROM users WHERE id = $1 RETURNING id, name, employee_id, role`,
      [id]
    );

    if (!result.rowCount) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'Deleted', user: result.rows[0] });
  } catch (err) {
    next(err);
  }
}