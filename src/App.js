import React, { useState } from "react";
import StudentForm from "./StudentForm";
import StudentTable from "./StudentTable";

function App() {

  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const startEdit = (student) => {
    setEditStudent(student);
  };

  const updateStudent = (updatedStudent) => {
    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );
    setEditStudent(null);
  };

  return (
    <div className="container">

      <h1>Student Record Management System</h1>

      <StudentForm
        addStudent={addStudent}
        editStudent={editStudent}
        updateStudent={updateStudent}
      />

      <StudentTable
        students={students}
        deleteStudent={deleteStudent}
        startEdit={startEdit}
      />

    </div>
  );
}

export default App;