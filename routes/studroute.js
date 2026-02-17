const express = require("express");
const router = express.Router();

const studcontroller = require("../controllers/studcontroller");
const auth = require("../middleware/auth");

router.get("/stud",auth, studcontroller.getAllStudents);

router.get("/siblings",auth, studcontroller.getStudentsWithSiblings);

router.get("/stud/:userid", auth,studcontroller.fetchone);

router.post("/add", auth,studcontroller.createStudent);

router.put("/upd/:userid",auth, studcontroller.updateStudent);

router.patch("/update/:userid",auth, studcontroller.updateStudent1);

router.delete("/del/:userid", auth,studcontroller.deleteStudent);

router.get("/sum",auth, studcontroller.getSum);

router.get("/count",auth, studcontroller.getCount);

router.get("/selective", auth, studcontroller.getSelectiveFields);


module.exports = router;
