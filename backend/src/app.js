const express = require('express');
const cors    = require('cors');

const orderRoutes   = require('./routes/orderRoutes');
const webhookRoutes = require('./routes/webhookRoutes');
const courseRoutes  = require('./routes/courseRoutes');

const app = express();

// ⚠️ الـ webhook لازم يجي الأول عشان express.raw يحفظ الـ raw body
app.use('/api/webhooks', express.raw({ type: 'application/json' }), webhookRoutes);

// باقي الـ routes
app.use(express.json());
app.use(cors());

app.use('/api/orders',  orderRoutes);
app.use('/api/courses', courseRoutes);

module.exports = app;