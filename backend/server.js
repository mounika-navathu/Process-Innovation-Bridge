const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());


connectDB();


app.use('/api/auth', require('./routes/auth'));
app.use('/api/experts', require('./routes/experts'));
app.use('/api/cases', require('./routes/cases'));
app.use('/api/simulate', require('./routes/simulate'));


const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>console.log('Server running on', PORT));