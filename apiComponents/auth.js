import express from "express"
import user from "../database/model.js"
import jwt from "jsonwebtoken"


const router = express.Router()
export default router;
// const secretkey=process.env.JWT_SECRET

router.post("/registration", async(req, res) => {

    const { userEmail, password } = req.body

    if (!userEmail || !password) {
        res.status(401).json({ error: true, message: "Missing inputs" })
        return
    }

    try {
        const dbvalues = new user({ userEmail, password })
        await dbvalues.save()
        res.status(200).json({ error: false, message: "Registration successfull" })
    } catch (err) {
        res.status(404).json({ error: true, message: `registration failed check ${err.message}` })
    }
})

router.post("/login", async (req, res) => {

    const { userEmail, password } = req.body

    if (!userEmail || !password) {
        res.status(404).json({ error: true, message: "missing inputs" })
        return
    }

    try {
        const dbvalues = await user.findOne({ userEmail })
        if (!dbvalues) {
            res.status(500).json({ error: true, message: "Email invalid" })
            return
        }

        if(dbvalues.password === password){

            const payload={userEmail:dbvalues.userEmail,_id:dbvalues._id}
            const jwttoken=jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"0.5h"})
            res.status(200).json({error:false,message:"LOGIN SUCCESS",data:payload,token:jwttoken})

        }else{
             res.status(500).json({ error: true, message: "password invalid" })
        }
    } catch (err) {
            console.log(err)
             res.status(401).json({ error: true, message: "DB-SERVER ISSUE" })
    }

})


export function authguard(req,res,next){
    
    const token=req.headers.authorization;

    if(!token){
        res.status(404).json({error:true,message:"TOKEN MISSING"})
        return
    }

    try {
        const tokendecode=jwt.verify(token,process.env.JWT_SECRET);
        req.user=tokendecode
        next()
    } catch (err) {
        console.log(err)
        res.json({error:true,message:"token not match"})
    }
}