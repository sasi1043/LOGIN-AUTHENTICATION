const mongoose=require("mongoose");
const Joi=require("joi");

const users=new mongoose.Schema(
    {firstName:{type:String,required:true,minlength:2,trim:true},
     lastName:{type:String,required:true,minlength:2,trim:true},
     email:{type:String,required:true,unique:true,lowercase:true,trim:true},
     passwordHash:{type:String,required:true}
    },
    {timestamps:true}
)

const user=mongoose.model("user",users);

const registerSchema=Joi.object({
    firstName:Joi.string().min(2).required(),
    lastName:Joi.string().min(2).required(),
    email:Joi.string().email().required(),
    password:Joi.string().min(6).required()
});
const loginSchema=Joi.object(
    {
        email:Joi.string().email().required(),
        password:Joi.string().min(6).required(),
    }
);

module.exports={user,registerSchema,loginSchema};