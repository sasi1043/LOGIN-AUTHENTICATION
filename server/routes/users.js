const router = require("express").Router()
const bcrypt=require("bcrypt")

const {user,registerSchema,loginSchema}=require('../model/User')

router.post('/',async(req,res)=>{
    //step.1:: validating the input fied of register page  by given rules
    const{error,value}=registerSchema.validate(req.body);
    if(error) return res.status(400).send(error.details[0].message);

    // step.2:: checking weather the email is already exist or not
    const exists=await user.findOne({email:value.email.toLowerCase()});
    if(exists) return res.status(409).send("email already exist,so use a new email id");

    //step.3:: hash the password or decrypting the password
    const saltRounds=Number(process.env.SALT_ROUNDS) || 10
    const passwordHash =await bcrypt.hash(value.password,saltRounds);

    //creating the user
    const User=await user.create({
        firstName:value.firstName,
        lastName:value.lastName,
        email:value.email.toLowerCase(),
        passwordHash

    })

    //return basic info
    res.send(201).send({
        id:User._id,
        firstName:User.firstName,
        lastName:User.lastName,
        email:User.email,
    })

})

module.exports = router;