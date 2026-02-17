const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/crud")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const userRoutes = require("./routes/userroute");
const studentRoutes = require("./routes/studroute");

app.use("/user", userRoutes);
app.use("/students", studentRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
