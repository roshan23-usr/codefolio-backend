import express from "express"
import template from "../database/loadformmodel.js"
import { authguard } from "./auth.js";

const router = express.Router()
export default router;

router.post("/loaddata", authguard, async(req, res) => {

    try {
        const payload = req.body
        const userId = req.user._id

        const data={...payload,userId}
       

        const dbvalues= new template(data)
        await dbvalues.save()
        res.status(200).json({erroe:false,message:"data saved successfully"})
    } catch (err) {
        console.log(err)
        res.status(401).json({error:true,message:"db error"})
    }


})