const express = require('express');
const router = express.Router();
const simCtrl = require('../controllers/simulateController');


router.post('/run', simCtrl.runSimulation);


module.exports = router;