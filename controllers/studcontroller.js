const Student = require("../models/studmodel");

exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStudentsWithSiblings = async (req, res) => {
  try {
    const students = await Student.find({
      NrSiblings: { $gt: 2 }
    });

    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);

    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.fetchone = async(req, res)=>{
    try{
        const user = await Student.findOne({userid : req.params.userid});
        res.status(200).json(user);
    } catch(err){
        res.status(500).json({ error: err.message });
    }
};

exports.updateStudent = async (req,res)=>{
    try{
        const updatedStudent = await Student.replaceOne(
            { userid: req.params.userid },
            req.body,
            { returnDocument: 'after'  }
        );
    
        res.json(updatedStudent);
    } catch(err){
        res.status(500).json({ error: err.message });
    }
};

exports.updateStudent1 = async (req,res)=>{
    try{
        const updatedStudent = await Student.findOneAndUpdate(
            { userid: req.params.userid },
            req.body,
            { returnDocument: 'after'  }
        );
        res.json(updatedStudent);
    } catch(err){
        res.status(500).json({ error: err.message });
    }
};

exports.deleteStudent = async (req,res)=>{
   const query = { userid : req.params.userid };
   try{
    const delstud = await Student.findOneAndDelete(query);
    if(!delstud){
        return res.status(404).json({ message: "Student not found" });
    }else{
        res.json({ message: "Student deleted successfully" });
    }
   } catch(err){
    res.status(500).json({ error: err.message });
   }
};

exports.getSum = async (req,res)=>{
    try{
        const result = await Student.aggregate([{
            $group:{
                _id : null,
                total : { $sum : "$MathScore"}
            }
        }])
        res.status(200).json(result);
    } catch(err){
        res.status(500).json({ error: err.message })
    }
};

exports.getCount = async(req, res)=>{
    try{
        const result = await Student.aggregate([
        {
            $group:{
                _id : null,
                count :{$sum : 1}
            }
        }
        ])
        res.status(200).json(result);
    }catch(err){
        res.status(500).json({ error : err.message});
    }
};

exports.getSelectiveFields = async(req,res)=>{
    try{
        const result = await Student.find().select(" Gender PracticeSport TransportMeans");
        res.status(200).json(result);
    }catch(err){
        res.status(500).json({error : err.message});
    }
};

