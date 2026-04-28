const express=require('express')
const dotenv=require('dotenv')
const rateLimit = require('express-rate-limit')
const cluster = require('cluster')
const os = require('os')
dotenv.config();
const MongoDB=require('./config/db')
const cors=require('cors')
const app=express(); 





if(cluster.isPrimary){
  for(i=1;i<=os.availableParallelism();i++){
    cluster.fork();
  }
  cluster.on('fork',(worker)=>{
    console.log(worker.process.pid);
    
  })
}
else{
const app=express(); 
app.use(cors());
app.use(express.json());
MongoDB();
}

// api started
const a = rateLimit({
  window:1000*60,
  limit:5,
  message:"limit exceed ho gyi "
})

app.use('/register',require('./routes/userRoutes'))
app.use('/api/admin',require('./routes/adminRoutes'))
app.use('/api',require('./routes/skillRoutes'))
// app.use('/api',require('./routes/userRoutes'))
app.use('/api/user',require('./routes/userRoutes'))
app.use('/api/content',require('./routes/contentRoute'))
// api end

app.listen(process.env.PORT,()=>{
  console.log("Server is running on http://localhost:5000");
  
})