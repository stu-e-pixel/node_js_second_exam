require("dotenv").config()
const express = require('express')
const app = express()
const DBconnect = require('./src/config/dbcon')
const cors = require('cors')



DBconnect()

app.use(cors())

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const productRouter = require('./src/router/apis/productRouter')
app.use("/api",productRouter)

const authRouter = require('./src/router/apis/authRouter')
app.use("/api",authRouter)

const router = require('./src/router/homeRouter')
app.use(router)






const port = process.env.PORT
app.listen(port,()=>{
    console.log("we are  run this code 3012 port");
    
})

