var express = require('express');
var router = express.Router();
const {exec} = require('../db/mysql')
const { SuccessModel, ErrorModel } = require('../model/resModel')

/* GET home page. */
router.get('/administrative',(req,res,next) => {
  // lel 0 :省 1:市 2:县
  // paren_gd : lel为0 时这个值可以为空 省或市gd
  const {lel, paren_gd} = req.query
  if(!lel){
      res.json(
        new ErrorModel("lel参数不能为空")
      )
      return
  }
  let sql = null;
  console.log(req.query, 'query');
  
  if(lel*1 === 0){
    sql = `select * from provinces`
  } else if (lel*1 === 1 && paren_gd){
    sql = `select * from cities where province_gb='${paren_gd}'`
  } else {
      res.json(
        new ErrorModel("参数错误")
      )
      return
  }
  const result = exec(sql)
  return result.then(listData=>{
      res.json(
          new SuccessModel(listData)
      )
  })
})

module.exports = router;
