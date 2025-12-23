const express = require('express');
const router = express.Router();
const { getActiveBuses, seedBuses } = require('../controllers/busController');

router.get('/', getActiveBuses);
router.get('/seed', seedBuses);

module.exports = router;
