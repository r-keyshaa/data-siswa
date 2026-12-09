const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
  { id: 1, name: "Amalie", class: "XI RPL 1", email: "amalie@school.id" },
  { id: 2, name: "Keysha", class: "XI RPL 2", email: "keysha@school.id" }
];
let nextId = 3;

app.get("/", (req, res) => {
  res.json({ message: "Student Management API", status: "running" });
});

app.get("/api/students", (req, res) => {
  const { search } = req.query;

  if (search) {
    const keyword = search.toLowerCase();
    const filtered = students.filter(
      (s) =>
        s.name.toLowerCase().includes(keyword) ||
        s.class.toLowerCase().includes(keyword)
    );
    return res.json(filtered);
  }

  res.json(students);
});

app.get("/api/students/count", (req, res) => {
  res.json({ total: students.length });
});

app.get("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
});

app.post("/api/students", (req, res) => {
  const { name, class: studentClass, email } = req.body;

  if (!name || !studentClass) {
    return res.status(400).json({ message: "Name and class are required" });
  }

  const newStudent = {
    id: nextId++,
    name: name.trim(),
    class: studentClass.trim(),
    email: email ? email.trim() : "-"
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.put("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { name, class: studentClass, email } = req.body;

  if (!name || !studentClass) {
    return res.status(400).json({ message: "Name and class are required" });
  }

  student.name = name.trim();
  student.class = studentClass.trim();
  if (email !== undefined) {
    student.email = email.trim();
  }

  res.json(student);
});

app.delete("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deleted = students.splice(index, 1);
  res.json({ message: "Student deleted", student: deleted[0] });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));