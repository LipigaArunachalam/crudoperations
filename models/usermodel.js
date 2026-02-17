var mongoose = require("mongoose");

const userScheme = new mongoose.Schema({
   username : { type : String, unique : true},
   password : { type : String, required : true}
},{collection : "users"});

module.exports = mongoose.model("user", userScheme);