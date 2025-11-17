const express = require('express')
const router = express.Router()



router.get('/', (req, res) => {
  res.send('Got a get request ok')
})

router.post('/items', (req, res) => {
  res.send('Got a Post request')
})

router.put('/items/:id', (req, res) => {
    const id = req.params.id;
  res.send(`Got a Put request for item with id: ${id}`)
})

router.delete('/items/:id', (req, res) => {
  res.send('Got a Put request')
})

module.exports = router