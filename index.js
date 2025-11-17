const express = require('express')
const app = express()
const port = 3000
const items = require('./routes/items');

// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })


app.use('/api', items);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
