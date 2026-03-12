import React, { useState, useEffect } from "react";

function StudentForm({ addStudent, editStudent, updateStudent }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    if (editStudent) {
      setName(editStudent.name);
      setEmail(editStudent.email);
      setCourse(editStudent.course);
    }
  }, [editStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !course) {
      alert("All fields are required!");
      return;
    }

    const studentData = {
      id: editStudent ? editStudent.id : null,
      name,
      email,
      course
    };

    if (editStudent) {
      updateStudent(studentData);
    } else {
      addStudent(studentData);
    }

    setName("");
    setEmail("");
    setCourse("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Student Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="text"
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <button type="submit">
        {editStudent ? "Update Student" : "Add Student"}
      </button>

    </form>
  );
}

export default StudentForm;