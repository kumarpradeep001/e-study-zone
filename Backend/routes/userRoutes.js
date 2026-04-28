const express=require('express')
const User=require('../models/User')
const routes=express.Router();
const jwt =require('jsonwebtoken')
const sendEmail = require('../utils/Email');
const html = require('./register')
const verifyToken=require('../middleware/verifyToken')

//For User Registation
routes.post('/',async(req,res)=>{
  try{
    const {name,email,password,qualification,role}=req.body;
    const user=await User.findOne({email:email});
    if(user){
      return res.json({msg:"User Alrady Registered"})
    }
    const data=await new User({
      name:name,
      email:email,
      password:password,
      qualification:qualification,
      role:role
    })
    data.save();
    res.json({msg:"user registered Successfully"})

    
    let a =`
       <h1>you are register successfully . now you can join our plateform .
       please login first .</h1>
    `;
    setTimeout(()=>{
      sendEmail("registration on  E Study Zone Portal ", email, a)
    },100)

  }
  catch(er){
    console.log(er);
    res.json("user Not Registered")
    
  }
//get user by user id




});

routes.get('/getuser/:id',async(req,res)=>{
  try{
  const data=await User.findById(req.params.id).select('name email role qualification')
  return res.json({msg:"data fetced",data:data})
  }
  catch(er){
    console.log(er);
    res.json({msg:"User not Fetced"})
    
  }
})
//get all user
routes.get('/getuser',verifyToken,async(req,res)=>{
  try{
  const data=await User.find({status:'active'}).lean()
  return res.json({msg:"data fetced",data:data})
  }
  catch(er){
    console.log(er);
    res.json({msg:"User not Fetced"})
    
  }
})
//get all inactive user
routes.get('/getuser/all/inactive',async(req,res)=>{
  try{
  const data=await User.find({status:'inactive'})
  }
  catch(er){
    console.log(er);
    res.json({msg:"User not Fetced"})
    
  }
})
//routes for block the user
routes.get('/block/:id',async(req,res)=>{
  try{
  const data=await User.findByIdAndUpdate(req.params.id,{status:'inactive'})
    res.json({msg:"User Block Successfully"})
  }
  catch(er){
    console.log(er);
    res.json({msg:"Sorry try again later"})
    
  }
})

// routes for ub block the user
routes.get('/unblock/:id',async(req,res)=>{
  try{
  const data=await User.findByIdAndUpdate(req.params.id,{status:'active'})
    res.json({msg:"User unblock Successfully"})
  }
  catch(er){
    console.log(er);
    res.json({msg:"Sorry try again later"})
    
  }
})
routes.post('/login',async(req,res)=>{
  try{
  const{email,password}=req.body;
  const data=await User.findOne({email:email});
  if(!data){
    return  res.json({msg:"Invalid Email"})
  }
  if(data.password==password){
    const token=jwt.sign({id:data._id},process.env.JWT_SECRET,{expiresIn:"1d"});
    res.json({msg:"Login Successfully",data:{
      token,
      id:data._id,
      role:data.role,
      email:data.email,
      name:data.name
    }})
  }
  else{
    return res.json({msg:"Password Incroct"})
  }
}
catch(er){
console.log(er);
res.json({msg:"Sorry Try again"})
}})

// POST: change password
routes.post('/change-password', async (req, res) => {
  try {
    const { userId, oldPassword, newPassword, confirmPassword } = req.body;

    // check confirm password
    if (newPassword !== confirmPassword) {
      return res.json({ msg: "New password and confirm password do not match" });
    }

    // find user
    const user = await User.findById(userId);
    if (!user) {
      return res.json({ msg: "User not found" });
    }

    // check old password 
    if (user.password !== oldPassword) {
      return res.json({ msg: "Old password is incorrect" });
    }

    // update password
    user.password =confirmPassword;
    await user.save();

    res.json({ msg: "Password changed successfully" });
  } catch (er) {
    console.log(er);
    res.json({ msg: "Server error" });
  }
});
// get trainer only
routes.get('/getuser/trainer/get', async (req, res) => {
    try {
        const data = await User.find({ role: "Trainer" })
        res.json({ msg: "user fetched", data: data })
    }
    catch (er) {
        console.log(er);
        res.json({ msg: "user not fetched" })

    }
})


module.exports=routes;