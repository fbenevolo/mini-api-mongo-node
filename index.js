require('dotenv').config() // carrega variáveis do .env para o process.env

const express = require('express');
const mongoose = require('mongoose');

const { productsRouter } = require('./routes/product.routes.js');

const app = express();

// json middlware
app.use(express.json());

app.get('/', (req, res) => { res.send('Working'); });

// routing to api/products
app.use('/api/products', productsRouter);

mongoose.connect(process.env.MONGO_URI)
    .then(() => { 
        console.log('Connected to MongoDB');    
        app.listen(process.env.PORT)
})
    .catch(() => { console.log('Connection Failed');
});