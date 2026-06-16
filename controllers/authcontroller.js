let users = require('../models/usersmodel')
let bcrypt=require('bcrypt')
let jwt = require("jsonwebtoken");
let dotenv = require('dotenv').config()
//registration
exports.register = async (req,res)=>{
    try{
        const{username,password,email,role}=req.body
        if(!username || !password || !email || !role){
            return res.json({"msg":"missing fields"})
        }
        //check the user already exist or not
        let checkuser=await users.findOne({username})
        if(checkuser) return res.json({"msg":"user already exists"})
            //hash the passwords
            let hashpassword=await bcrypt.hash(password,10)
            await users.create({username,password:hashpassword,email,role})

         //generate a json webtoken
         //payload.secretkey.expirydate     .sign()
         let payload={username:username,emailaddress:email,role:role}

         let token = await jwt.sign(payload,process.env.SECRET_KEY,{expiresIn:'1hr'})
        res.json({"msg":"registration successful"})
        await mail(email,username)

    }
    catch(error){
        res.json({msg:error.message})
    }
}


//login workflow
exports.login = async (req,res,next)=>{
   try{
      const{username,password}=req.body

      if(!username ||  !password) return res.json({"msg":"missing fields"})

     let checkuser = await users.findOne({username})
     if(!checkuser) return res.status(201).json({"msg":"user not found"})

     let ishashverified= await bcrypt.compare(password,checkuser.password)
     if(!ishashverified) return res.status(403).json({"msg":"Invalid credentials"})
   
     //verify the token first
     let token = req.headers.authorization.split(' ')[1]
     let isvalid = await jwt.verify(token,process.env.SECRET_KEY)
     if(!isvalid) return res.json({"msg":"invalid token"})

       res.json({"msg":"login successfull"})
   }
   catch(error){
      next(error)
   }
}