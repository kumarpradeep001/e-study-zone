const mongoose=require('mongoose')
const handShakeSchema=mongoose.Schema({
trainerId:{
  type:mongoose.Schema.ObjectId,
  rel:"user"
},
learnerId:{
  type:mongoose.Schema.ObjectId,
  rel:"user"
},
 status:{
    type:String,
    enum:['pandding','reject'],
    default:'active'
  }



})