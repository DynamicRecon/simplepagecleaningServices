const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { MongoClient } = require('mongodb');
require('dotenv').config();

const bookingsRouter = require('./routes/bookings');
const servicesRouter = require('./routes/services');

const app = express();
//const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected.'))
.catch((err) => console.error('MongoDB connection error:', err));

app.use('/cleaning/services', servicesRouter);
app.use('/cleaning/bookings', bookingsRouter);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));