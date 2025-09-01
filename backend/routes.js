const express = require('express');
const { geturl, posturl } = require('./controller');
const router = express.Router();

router.post('/shorten', posturl);
router.get('/:shortCode', geturl);

module.exports = router;