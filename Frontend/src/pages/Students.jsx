
import { useState, useEffect } from "react";
import API from "../api";

function Students() {
  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [loading, setLoading] = useState(false);

  // Get Students from Database
  const fetchStudents = async () => {
    try {
      setLoading(true);

      const response = await API.get("students/");

      setStudents(response.data.students || []);
    } catch (error) {
      console.error("Error fetching students:", error);
      alert("Students load nahi ho rahe. Django server check karo.");
    } finally {
      setLoading(false);
    }
  };

  // Load Students when page opens
  useEffect(() => {
    fetchStudents();
  }, []);

  // Add Student to Database
  const addStudent = async (e) => {
    e.preventDefault();

    const studentData = {
      name,
      email,
      phone,
      address
    };

    try {
      const response = await API.post("add-student/", studentData);

      alert(response.data.message || "Student Added Successfully!");

      setName("");
      setEmail("");
      setPhone("");
      setAddress("");

      // Refresh Student List
      fetchStudents();

    } catch (error) {
      console.error("Error adding student:", error);

      const errorMessage =
        error.response?.data?.error ||
        "Student add nahi hua. Please try again.";

      alert(errorMessage);
    }
  };

  // Delete Student from Database
  const deleteStudent = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        const response = await API.delete(`delete-student/${id}/`);

        alert(response.data.message || "Student Deleted Successfully!");

        // Refresh Student List
        fetchStudents();

      } catch (error) {
        console.error("Error deleting student:", error);
        alert(
          error.response?.data?.error ||
          "Student delete nahi hua."
        );
      }
    }
  };

  return (
    <div>
      <div className="page-heading">
        <h2>Student Management</h2>
        <p>Manage registered students</p>
      </div>

      <div className="form-card">
        <h3>Add New Student</h3>

        <form onSubmit={addStudent}>
          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <button type="submit" className="add-btn">
            Add Student
          </button>
        </form>
      </div>

      <div className="table-card">
        <h3>Student List</h3>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6">Loading students...</td>
              </tr>
            ) : students.length > 0 ? (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.address}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteStudent(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No students found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Students;
