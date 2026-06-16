const mongoose=require('mongoose')
let dotenv=require('dotenv').config()
let connection=()=>{
    try{
        mongoose.connect(process.env.MONGODB_URL)
        console.log(`Database connected`)
    }
    catch(error){
        console.log(error.message)
    }
}
module.exports=connection