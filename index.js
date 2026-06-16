const express=require('express')
let connection=require('./config/db')
let limiter=require('./middlewares/ratelimit')
const cors=require('cors')
let dotenv = require('dotenv').config()
//import routes
let productroutes=require('./routes/productroute')
let authroutes=require('./routes/authroute')


const app=express();
const port=process.env.PORT



//middlewares
app.use(cors())
app.use(limiter)
app.use(express.json())

app.use('/products',productroutes)
app.use('/auth',authroutes)


// app.get('/products',  )
// app.post('/products', )
// app.post('/bulkproducts', )
// app.put('/products/:id', )
// app.delete('/products/:id', )

// //registration
// app.post('/register', )

// //login workflow
// app.post('/login', )

app.listen(port,()=>{
    console.log(`server is started at ${port}`)
    connection();
})