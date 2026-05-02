const express = require('express')
const { generateImg } = require('../controllers/generateController')
const route = express.Router()

route.post('/image',generateImg)

module.exports = route 