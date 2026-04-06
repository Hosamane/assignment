const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const ctrl = require('../controllers/recordController');

router.post('/',auth,role(['admin']),ctrl.create);
router.get('/',auth,ctrl.get);
router.put('/:id',auth,role(['admin']),ctrl.update);
router.delete('/:id',auth,role(['admin']),ctrl.delete);

module.exports = router;