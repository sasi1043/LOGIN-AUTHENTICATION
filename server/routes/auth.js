
//==>jwt-- json web token
// ==>structure of Jwt 
//         -Headers
//         -payload
//         -signature


const router =require("express").Router()
const bcrypt =require("bcrypt")
const jwt=require ("jsonwebtoken")

//taking user and loginschema from models
const {user,loginSchema}=require('../model/User')

//post through '/api/auth'

router.post('/',async(req,res)=>{

    //validating the input field of login page in frontend
    const {error,value}=loginSchema.validate(req.body);
    if(error) return res.status(400).send(error.details[0].message);

    //checking weather the given login email is already exixst or not 

    const loginuser =await user.findOne({email:value.email.toLowerCase()});
    if(!loginuser) return res.status(401).send("invalid email id or password");

    //checking user password weather matching or not
    const check=await bcrypt.compare(value.password,loginuser.passwordHash)
    if(!check) res.status(401).send("invalid email or password");

    //creating jwt token for given email id for login user
    const token = jwt.sign(
        {
            id:loginuser._id,
            email:loginuser.email,
            name:loginuser.firstName
        },
        process.env.JWT_SECRET || "dev_secret_change_me",
        {expiresIn:process.env.JWT_EXPIRES_IN || '7d'}

    )

    //
    res.send({
        message:"Logged in successfully",
        token,
        id:loginuser._id,
        firstname:loginuser.firstName,
        lastname:loginuser.lastName,
        email:loginuser.email
    })
})

module.exports=router;