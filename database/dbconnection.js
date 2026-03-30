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
        await mongoose.connect("mongodb://roshansmongodb:Kaartheesha23@ac-5huwkch-shard-00-00.rld0bcn.mongodb.net:27017,ac-5huwkch-shard-00-01.rld0bcn.mongodb.net:27017,ac-5huwkch-shard-00-02.rld0bcn.mongodb.net:27017/codeFolio?ssl=true&replicaSet=atlas-lfnefz-shard-0&authSource=admin&appName=Cluster0",
            {serverSelectionTimeoutMS:2000})
        console.log("database connected")
    } catch (err) {
        console.log(err)
        console.log("dbconnection failed")
    }
}