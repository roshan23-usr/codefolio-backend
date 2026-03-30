import express from "express"
import dotenv from "dotenv"
// import bodyparser from "body-parser"
import cors from "cors"
import authrouter from "./apiComponents/auth.js"
import {dbconnection} from "./database/dbconnection.js"
import loadrouter from "./apiComponents/loaddataform.js"
import identrouter from "./apiComponents/identifier.js"
import temprouter from "./apiComponents/templateApi.js"



const app=express()
dotenv.config()
app.listen(2005,()=>{console.log("server started")})
app.use(express.json())
app.use(cors())
dbconnection()
app.use("/auth",authrouter)
app.use("/load",loadrouter)
app.use("/referdata",identrouter)
app.use("/templateRef",temprouter)