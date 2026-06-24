const express = require ('express');
const router = express.Router();

const urlController = require('/Users/abhadeshpande/Documents/CodingProjects/Personal/url_shortener/controller/urlController.js');

router.post('/create', urlController.createShortUrl);
router.get('/longUrl', urlController.getUrl);
router.post('/delete', urlController.deleteUrl);
router.post('/update', urlController.updateUrl);



module.exports = router;