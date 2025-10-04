const express = require('express');
const router = express.Router();
const caseCtrl = require('../controllers/caseController');


router.post('/', caseCtrl.create);
router.get('/:id', caseCtrl.get);


module.exports = router;