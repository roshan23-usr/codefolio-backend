// import mongoose from "mongoose";

// export const dbconnection= async()=>{

//     try {
//         await mongoose.connect("mongodb://localhost:27017/codeFolio",{serverSelectionTimeoutMS:2000})
//         console.log("database connected")
//     } catch (err) {
//         console.log(err)
//         console.log("dbconnection failed")
//     }
// }
import mongoose from "mongoose";

export const dbconnection= async()=>{

    try {
        await mongoose.connect(process.env.MONGO_URI,
            {serverSelectionTimeoutMS:2000})
        console.log("database connected")
    } catch (err) {
        console.log(err)
        console.log("dbconnection failed")
    }
}