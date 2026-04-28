const express = require('express')
const routes = express.Router();
const Content = require('../models/ContentSkill')
const path = require('path')
const multer = require('multer')
const upload = multer.diskStorage({
  destination:(req,file,cb)=>{
    cb(null, path.join("./public/uploads/"))
  },
  filename:(req,file,cb)=>{
    
    cb(null,file.originalname)
  }
});
const uploadFile = multer({storage:upload})

routes.post('/upload',uploadFile.single('content'),async(req,res)=>{
  try{
    const {skillId , content,userId} = req.body;
    const data = await new Content({
      skillId:skillId,
      file:req.file.path,
      userId:userId
    })
    data.save();
    res.json({msg:"Content Uploaded Successfully"})
  }catch(er){
    console.log(er);
    res.json({msg:"Server error"})
    
  }
  
})
module.exports = routes
