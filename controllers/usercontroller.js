const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/usermodel");
require('dotenv').config();

const SECRETKEY = process.env.SECRETKEY;

exports.authentication = async(req, res)=>{
   try{
       const result = await User.findOne({username : req.body.username});
       if(!result){
           res.status(401).json({message : "Invalid user"});
       } else{
           const match = await bcrypt.compare( req.body.password, result.password);
           if(match){
              const token = jwt.sign({ id: result._id }, SECRETKEY, {expiresIn: "1h"});
              res.status(200).json({message : "logged in successfully", token : token});
           }
           else{ 
              res.status(401).json({message : "Invalid password"});
           }
       }
    }catch(err){
       res.status(500).json({error : err.message});
    }
};

exports.register = async(req, res)=>{
    try{
        const {username, password } = req.body;
        const hashedp = await bcrypt.hash(password,10);
        const register = await User.create({username, password : hashedp});
        res.status(200).json(register);
    }catch(err){
        res.status(500).json({error : err.message});
    }
};