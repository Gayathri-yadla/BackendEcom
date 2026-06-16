const express=require('express')
let connection=require('./config/db')
let limiter=require('./middlewares/ratelimit')
const cors=require('cors')
let dotenv = require('dotenv').config()
//import routes
let productroutes=require('./routes/productroute')
let authroutes=require('./routes/authroute')

const app=express();
const port=process.env.PORT || 3000;

//middlewares
app.use(cors())
app.use(limiter)
app.use(express.json())

app.use('/products',productroutes)
app.use('/auth',authroutes)

app.listen(port,()=>{
    console.log(`server is started at ${port}`)
    connection();
})