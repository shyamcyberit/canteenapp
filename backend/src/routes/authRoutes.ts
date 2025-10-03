import express from 'express'
import { login } from '../controllers/authController' // ✅ named import

const router = express.Router()

router.post('/login', login) // ✅ handler function

export default router
