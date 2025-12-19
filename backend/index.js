const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const AuthRouter = require('./src/Routes/AuthRouter.js');
const ProductRouter = require('./src/Routes/ProductRouter.js');

require('dotenv').config();
require('./src/Models/db.js');
const PORT = process.env.PORT || 4000;

app.get('/ping', (req, res) => {
   res.send('PONG');
});


// Add this
app.get('/db-status', (req, res) => {
   const mongoose = require('mongoose');
   res.json({ 
      connected: mongoose.connection.readyState === 1,
      state: mongoose.connection.readyState 
   });
});



app.use(bodyParser.json());
app.use(cors());
app.use('/auth', AuthRouter);
app.use('/products', ProductRouter);


app.listen(PORT, () => {
   console.log(`Server is running on ${PORT}`)
})