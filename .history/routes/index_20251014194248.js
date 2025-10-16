var express = require('express');
var router = express.Router();
const { SuccessModel, ErrorModel } = require('../model/resModel')

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

module.exports = router;
