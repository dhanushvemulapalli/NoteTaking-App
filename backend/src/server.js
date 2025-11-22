import express from 'express';
import notesRoutes from './routes/notesRoutes.js';
import { connectDB } from './config/db.js';
// const express = require('express');
import dotenv from 'dotenv';
import rateLimiter from './middleware/ratelimiter.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;

connectDB();
app.use(express.json());
app.use(rateLimiter)
app.use((req, res, next) => {
    console.log('Access-Control-Allow-Origin', '*');
    // res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    // res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
} );
app.use(express.urlencoded({ extended: true }));
app.use("/api/notes", notesRoutes)


app.listen(PORT, () => {
  console.log('Server is running on port ',PORT);
});

