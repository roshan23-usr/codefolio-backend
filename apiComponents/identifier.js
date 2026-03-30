import express from "express"
import {authguard} from "./auth.js"
import template from "../database/loadformmodel.js"

const router = express.Router()
export default router;

router.post("/search",authguard,async(req,res)=>{

    const userId=req.user._id

    try {
        const dbvalues=await template.find({userId})
        if(!dbvalues){
            res.status(401).json({error:true,message:"not data reached"})
            return
        }

      const  data=dbvalues.map((item)=>({identifier:item.identifier}))
        res.status(200).json({error:false,message:"open identifiers",data:data})
    } catch (err) {
        console.log(err)
        res.status(401).json({error:true,message:"database server issue"})
    }



})