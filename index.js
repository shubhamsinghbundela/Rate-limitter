const express = require('express');
const {rateLimitMiddleware} = require('./middleware.js')

const app = express();

app.use(express.json())

app.get('/user', rateLimitMiddleware, function(req, res) {
  res.status(200).json({ name: 'john' });
});

app.post('/user', rateLimitMiddleware, function(req, res) {
  res.status(200).json({ msg: 'created dummy user' });
});

app.listen(3000, ()=>{
    console.log("Server running on 3000")
})

module.exports = app;