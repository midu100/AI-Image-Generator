const express = require('express')
const route = express.Router()
const generateRoute = require('./imgGenerate')

route.get("/", (req, res) => {
    res.send({ text: 'Hello world' })
})

route.use('/generate',generateRoute)

module.exports = route 