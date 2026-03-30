const express = require('express');
const router = express.Router();

const RelayController = require('../controllers/relayController');

router.get('/status', RelayController.getStatus);

router.post('/on', RelayController.turnOn);

router.post('/off', RelayController.turnOff);

module.exports = router;
