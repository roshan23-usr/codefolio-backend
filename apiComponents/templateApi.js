import express from "express"
import template from "../database/loadformmodel.js"
import {authguard} from "./auth.js"

const router =express.Router()
export default router;

router.post("/templates",async(req,res)=>{

    // const userId=req.user._id
    const {identifier}=req.body
    // const payload={userId,identifier}

    try {
        
        // const dbvalues=await template.findOne({userId,identifier:identifier})
        const dbvalues=await template.findOne({identifier:identifier})
        if(!dbvalues){
            res.status(404).json({error:true,message:"no field macthed"})
            return
        }
        console.log("dbvalues",dbvalues)
        const dataa=dbvalues
        res.status(200).json({error:false,message:"open your portfolio",data:dataa})
    } catch (err) {
        res.status(401).json({error:true,message:"data not recived"})
        console.log(err)
    }
})