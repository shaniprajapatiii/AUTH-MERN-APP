const mongoose = require('mongoose');

mongoose.set('strictQuery', true);     // To suppress deprecation warning

const mongo_url = process.env.MONGO_CONN;

mongoose.connect(mongo_url)
   .then( () => {
      console.log('MongoDB Connected...');
   })
   .catch( (err) => {
      console.log('MongoDB Connection Error: ', err);
   })