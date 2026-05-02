const express = require('express')
const cors = require('cors')
const route = require('./routes')
const app = express()
const port = 8000

// ── CORS Setup ──
// Client (localhost:5173 / 5174 / 5175) থেকে request allow করা হচ্ছে
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
    'http://localhost:5176',
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}))

app.use(express.json())
app.use(route)

app.listen(port, () => {
  console.log(`✅ Server is running on http://localhost:${port}`)
})