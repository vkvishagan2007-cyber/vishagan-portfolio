import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import contactRoutes from './routes/contactRoutes.js'
import { notFound, errorHandler } from './middleware/errorMiddleware.js'

const app = express()
app.use(cors({ origin: process.env.CLIENT_ORIGIN }))
app.use(express.json({ limit: '10kb' }))
app.use('/api/contact', contactRoutes)
app.use(notFound)
app.use(errorHandler)

const port = process.env.PORT || 5000
app.listen(port, () => console.log(`API on port ${port}`))
