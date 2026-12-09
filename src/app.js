const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let students = [
    { id: 1, name: "Amalie", class: "XI", major: "Blockchain Development" },
    { id: 2, name: "Keysha", class: "XI", major: "Software Engineering" }
];

app.get("/", (req, res) => {
    res.json({ message: "Student Management API", status: "running" });
});

app.get("/students", (req, res) => {
    res.json({ success: true, data: students });
});

app.get("/students/:id", (req, res) => {
    const student = students.find(item => item.id === Number(req.params.id));
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });
    res.json({ success: true, data: student });
});

app.post("/students", (req, res) => {
    const { name, class: studentClass, major } = req.body || {};
    if (!name || !studentClass || !major) {
        return res.status(400).json({ success: false, message: "Name, class, and major are required" });
    }

    const newStudent = {
        id: students.length ? students[students.length - 1].id + 1 : 1,
        name,
        class: studentClass,
        major
    };

    students.push(newStudent);
    res.status(201).json({ success: true, data: newStudent });
});

app.put("/students/:id", (req, res) => {
    const student = students.find(item => item.id === Number(req.params.id));
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });

    const { name, class: studentClass, major } = req.body;
    if (!name || !studentClass || !major) {
        return res.status(400).json({ success: false, message: "Name, class, and major are required" });
    }

    student.name = name;
    student.class = studentClass;
    student.major = major;

    res.json({ success: true, data: student });
});

app.delete("/students/:id", (req, res) => {
    const index = students.findIndex(item => item.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ success: false, message: "Student not found" });

    const deleted = students.splice(index, 1);
    res.json({ success: true, message: "Student deleted", data: deleted[0] });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));