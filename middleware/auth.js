const jwt = require("jsonwebtoken");
const User = require("../models/usermodel");

module.exports = async function (req, res, next){
     try{
        const token = req.header("Authorization")?.split(" ")[1];
        if(!token){
            res.status(401).json({message : "No token found"});
        }
        const result = jwt.verify(token, process.env.SECRETKEY);
        const user = await User.findById({_id : result.id});
        if(!user){
            res.json({message : "user not found"});
        }
        req.user = result;
        res.status(200).json({message: "user matched", result : req.user});
        next();
     }
     catch(err){
        res.status(500).json({error : err.message});
     }
}