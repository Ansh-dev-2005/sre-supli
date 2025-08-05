import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'

import registrationRoutes from './routes/registration.js'
import courseRoutes from './routes/courses.js'
import adminRoutes from './routes/admin.js'
import authRoutes from './routes/auth.js'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// API Routes
app.use('/api/registration', registrationRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/admin/auth', authRoutes)
app.use('/api/admin', adminRoutes)

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'UPES SRE Server is running!',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  })
})

// Serve static files from React build in production
if (process.env.NODE_ENV === 'production') {
  const buildPath = path.join(__dirname, '../dist')
  app.use(express.static(buildPath))
  
  // Handle React Router routes - send all non-API requests to index.html
  app.get('*', (req, res) => {
    res.sendFile(path.join(buildPath, 'index.html'))
  })
}

const PORT = process.env.PORT || 5000

// Connect to MongoDB and start server
mongoose.connect(process.env.MONGO_URI, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
})
.then(() => {
  console.log('✅ Connected to MongoDB')
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`)
    console.log(`🌐 Access the app at: http://localhost:${PORT}`)
    console.log(`🔧 Health check: http://localhost:${PORT}/health`)
    if (process.env.NODE_ENV === 'production') {
      console.log('🎯 Production mode - serving static React build')
    }
  })
})
.catch((err) => {
  console.error('❌ MongoDB connection error:', err)
  process.exit(1)
})
