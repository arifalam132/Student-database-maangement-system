const express = require("express");
const app = express();
const students = require("./model/student")
const teachers = require("./model/teacher")
const cors = require("cors");



connection = require("./config/db") //connection with database
connection();

app.use(express.json()); //middleware
app.use(cors()); // cors 

//checking server...
app.get("/test", (req, resp) => {
    resp.send("this is get method");
})

//get Api of students
app.get("/student", async (req, resp) => {
    try {
        const data = await students.find();
        resp.json(data);
    }
    catch (err) {
        console.log(err.message);
    }
})

//post api of Students
app.post("/student", async (req, resp) => {
    try {
        const re = new students({
            teacherId: req.body.teacherId,
            name: req.body.name,
            email: req.body.email,
            CTname: req.body.CTname,
            class: req.body.class,
            mobile: req.body.mobile
        })
        await re.save();
        resp.json({ msg: "student saved" })
    }
    catch (err) {
        console.log(err.message);
    }

})
// single get Api of students,
app.get("/student/:id", async (req, resp) => {
    try {
        const data = await students.findById(req.params.id);
        resp.json(data);
    } catch (err) {
        console.log(err.message);
    }

})

//update api for students
app.put("/student/:id", async (req, resp) => {
    try {
        await students.findByIdAndUpdate(req.params.id, {
            teacherId: req.body.teacherId,
            name: req.body.name,
            email: req.body.email,
            CTname: req.body.CTname,
            class: req.body.class,
            mobile: req.body.mobile
        })
        resp.json({ msg: "recorde updated" });

    } catch (err) {
        console.log(err.message);
    }

})
//delete api for students;
app.delete("/student/:id", async (req, resp) => {
    try {
        await students.findByIdAndDelete(req.params.id);
        resp.json({ msg: "student record deleted" });
    } catch (err) {
        console.log(err.message);
    }
})

//teachers Api -------------------section------------------------------------------->
app.get("/teacher", async (req, resp) => {
    try {
        await teachers.find();
        resp.json({ msg: "this is get of teacher" });
    } catch (err) {
        console.log(err.message);
    }
})
app.post("/teacher", async (req, resp) => {
    try {
        const re = new teachers({
            name: req.body.name,
            email: req.body.email,
            gender: req.body.gender,
            mobile: req.body.mobile,
            address: req.body.address
        })
        await re.save();
        resp.json({ msg: "teacher saved" })
    } catch (err) {
        console.log(err.message);
        resp.send(err.message);
    }
})
app.get("/teacher/:id", async (req, resp) => {
    try {
        const data = await teachers.findById(req.params.id);
        resp.json(data);
    }
    catch (err) {
        console.log(err.message);
    }
})
app.put("/teacher/:id", async (req, resp) => {
    try {
        await teachers.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            email: req.body.email,
            gender: req.body.gender,
            mobile: req.body.mobile,
            address: req.body.address
        })
        resp.json({ msg: "teacher record update" });
    }
    catch (err) {
        console.log(err.message);
    }
})
app.delete("/teacher/:id", async (req, resp) => {
    try {
        await teachers.findByIdAndDelete(req.params.id);
        resp.json({ msg: "teacher record deleted" })
    }
    catch(err){
        console.log(err.message);
    }
})

app.listen(5500, () => {
    console.log("this is testing");
})