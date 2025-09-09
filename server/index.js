require('dotenv').config()

const express=require("express");
const cors=require("cors");
const db=require('./db.js')



const app =express();

const userRoutes=require('./routes/users.js')
const{user}=require('./model/User.js')

const loginRouter=require('./routes/auth.js');



app.use(cors());
app.use(express.json());

app.use('/api/users',userRoutes);

app.use('/api/auth',loginRouter);




//connect to db
db()


app.get("/",async(_req,res)=>{
   res.send("App is running")
});

//jwt token verification
const tokenauth=require('./middleware/authtoken.js')
app.get("/api/me",tokenauth,async(req ,res)=>{
   const me=await user.findById(req.user.id).select('-passwordHash');
   if(!me) return res.status(404).send("user not found")
      res.send(me)
})









const port= process.env.PORT || 5000
app.listen(port,()=>console.log(`server is running in ${port}`))