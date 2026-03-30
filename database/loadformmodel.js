import mongoose from "mongoose"

const portfolioSchema =new mongoose.Schema({

    userId:{type:mongoose.Schema.Types.ObjectId,
            required:true,
            ref:"user"
    },
    fullName:String,
    title:String,
    bio:String,
    email:String,
    github:String,
    linkedIn:String,
    skills:{
        techSkills:[String],
        softSkills:[String]
    },
    projects:[
        {
            projTitle:String,
            description:String,
            technologies:[String],
            githubLink:String,
            liveLink:String
        }
    ],
    education:{
            college:String,
            degree:String,
            year:String
        },
    identifier:{
      type:String,
      required:true,
      unique:true
    }


},{timestamps:true});

export default mongoose.model("template",portfolioSchema,"templateData")