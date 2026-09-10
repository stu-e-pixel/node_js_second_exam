require("dotenv").config()
const express = require('express')
const app = express()
const DBconnect = require('./src/config/dbcon')
const cors = require('cors')
const cookeiParser = require('cookie-parser')
const session = require('express-session')
const path = require('path')




DBconnect()

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000','https://first-project-convert-node-to-react.vercel.app'],
  credentials: true,
  methods: ['GET','POST', 'PUT','PATCH',  'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));

app.set('view engine','ejs')
app.set("views", path.join(__dirname, "src", "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookeiParser())
app.use(session({
    secret:'keyboardcat',
    resave:false,
    saveUninitialized:false,
    cookie:{
        maxAge:1000*60*60*24
    }
    

}))

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "API is working",
  });
});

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

