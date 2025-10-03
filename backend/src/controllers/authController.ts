import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import pool from '../utils/db'

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { employeeId, password } = req.body

    if (!employeeId || !password) {
      return res.status(400).json({ message: 'Employee ID and password required' })
    }

    const result = await pool.query(
      'SELECT id, name, employee_id, password, role FROM users WHERE employee_id = $1',
      [employeeId]
    )

    const user = result.rows[0]

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: '1d' }
    )

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        employeeId: user.employee_id,
        role: user.role
      }
    })
  } catch (err) {
    next(err)
  }
}
