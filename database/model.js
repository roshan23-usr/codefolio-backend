import mongoose from "mongoose";


const userSchema=new mongoose.Schema({
    userEmail:{type:String,required:true,unique:true},
    password:{type:String,required:true}
})

export default mongoose.model("user",userSchema,"userInfo")