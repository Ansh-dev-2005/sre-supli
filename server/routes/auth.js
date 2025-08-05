import express from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const router = express.Router()

// Simple admin credentials (in production, this should be in a database with hashed passwords)
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: null // Will be initialized below
}

// Initialize password hash
const initializePassword = async () => {
  ADMIN_CREDENTIALS.password = await bcrypt.hash('admin123', 10)
}
initializePassword()

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key-change-in-production'
const JWT_EXPIRES_IN = '24h'

// Middleware to verify JWT token
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization
  const token = authHeader && authHeader.split(' ')[1] // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ message: 'Access token required' })
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.user = decoded
    next()
  } catch (error) {
    return res.status(403).json({ message: 'Invalid or expired token' })
  }
}

// Admin login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' })
    }

    // Check credentials
    if (username !== ADMIN_CREDENTIALS.username) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    // Ensure password is initialized
    if (!ADMIN_CREDENTIALS.password) {
      return res.status(500).json({ message: 'Server initialization error' })
    }

    const isPasswordValid = await bcrypt.compare(password, ADMIN_CREDENTIALS.password)
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        username: username,
        role: 'admin',
        loginTime: new Date().toISOString()
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    )

    res.json({
      success: true,
      token,
      user: {
        username,
        role: 'admin'
      }
    })

  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
})

// Verify token endpoint
router.post('/verify', verifyToken, (req, res) => {
  res.json({
    success: true,
    user: {
      username: req.user.username,
      role: req.user.role
    }
  })
})

// Logout endpoint (optional - mainly for client-side cleanup)
router.post('/logout', verifyToken, (req, res) => {
  // In a more complex setup, you might want to blacklist the token
  res.json({ success: true, message: 'Logged out successfully' })
})

export default router
