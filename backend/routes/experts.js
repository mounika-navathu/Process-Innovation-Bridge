const express = require('express');
const router = express.Router();
const expertCtrl = require('../controllers/expertController');


router.get('/', expertCtrl.list);
router.post('/', expertCtrl.create);


module.exports = router;