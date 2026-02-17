var mongoose = require("mongoose");

const dataSchema = new mongoose.Schema({
  userid : {type : Number, unique: true},
  Gender: String,
  LunchType: String,
  TestPrep: String,
  PracticeSport: String,
  IsFirstChild: String,
  NrSiblings: Number,
  TransportMeans: String,
  MathScore: Number,
  ReadingScore: Number,
  WritingScore: Number
},{collection : "students"}); // { versionKey: false } is used to remove __v field from the document

module.exports = mongoose.model("student",dataSchema);