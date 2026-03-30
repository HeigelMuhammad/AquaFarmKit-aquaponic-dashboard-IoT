const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const turbidityRoutes = require('./src/routes/turbidityRoutes');
const relayRoutes = require('./src/routes/relayRoutes');
const getSchedule = require('./src/routes/scheduleget')

require('dotenv').config();

const path = require('path');
const dataRoutes = require('./src/routes/dataRoute');

app.use(express.static(path.join(__dirname, 'public')));

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Penting agar frontend bisa akses
app.use(bodyParser.json()); // Agar bisa baca JSON dari ESP
app.use(bodyParser.urlencoded({ extended: true })); // Agar bisa baca Form urlencoded (opsional)

app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/feeder', dataRoutes);
app.use('/api/turbidity', turbidityRoutes);
app.use('/api/relay', relayRoutes);
app.use('/api/scheduleget', relayRoutes);


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Jalankan Server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});