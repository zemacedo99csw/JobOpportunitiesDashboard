import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import jobsRouter from './routes/jobs.js'
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api', jobsRouter)

app.use(notFoundHandler)
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`[server] Listening on http://localhost:${PORT}`)
})

export default app
