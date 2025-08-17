//in prisma we do not need to connect with the db it does it own

import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"
import router from "./router/User.router.js"

dotenv.config()

const port = process.env.PORT
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended  : true}))
app.use(cors({
    origin : process.env.BASE_URL,
    methods : ["GET" ,"POST", "PUT" ,"DELETE"],
    allowedHeaders : true
}))


app.use("/ap1/v1/users" , router)

app.listen(process.env.PORT , ()=>{
    console.log(`server is listening on port ${process.env.PORT}`)
})