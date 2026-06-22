const express = require('express');
const router = express.Router();
const { getAll, getById, create, update, remove } = require('../controllers/product.controller');
const { verifyToken, verifyAdmin } = require('../middleware/auth.middleware');

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', verifyToken, verifyAdmin, create);
router.put('/:id', verifyToken, verifyAdmin, update);
router.delete('/:id', verifyToken, verifyAdmin, remove);

module.exports = router;