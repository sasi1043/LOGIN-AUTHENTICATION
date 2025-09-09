const mongoose=require("mongoose")

module.exports=async()=>{
    const url=process.env.DB;
    try{
        await mongoose.connect(url)
        console.log("mongDB connected")
    }
    catch(e){
        console.log({error:e.message});
        process.exit(1);
    }
}