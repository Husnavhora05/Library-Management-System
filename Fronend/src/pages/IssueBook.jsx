
import { useState } from "react";

function IssueBook() {
  const [student, setStudent] = useState("");
  const [book, setBook] = useState("");
  const [date, setDate] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [issues, setIssues] = useState([]);

  const handleIssue = (e) => {
    e.preventDefault();

    setIssues([
      ...issues,
      {
        id: Date.now(),
        student,
        book,
        date,
        dueDate
      }
    ]);

    setStudent("");
    setBook("");
    setDate("");
    setDueDate("");

    alert("Book Issued Successfully!");
  };

  return (
    <div>
      <div className="page-heading">
        <h2>Issue Book</h2>
        <p>Issue books to registered students</p>
      </div>

      <div className="form-card">
        <h3>Issue Book Details</h3>

        <form onSubmit={handleIssue}>
          <label>Student Name</label>
          <input
            placeholder="Enter student name"
            value={student}
            onChange={(e) => setStudent(e.target.value)}
            required
          />

          <label>Book Name</label>
          <input
            placeholder="Enter book name"
            value={book}
            onChange={(e) => setBook(e.target.value)}
            required
          />

          <label>Issue Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>Due Date</label>
          <input
            type="date"
            min={date || undefined}
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
          />

          <button className="add-btn">
            Issue Book
          </button>
        </form>
      </div>

      <div className="table-card">
        <h3>Recently Issued Books</h3>

        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Book</th>
              <th>Issue Date</th>
              <th>Due Date</th>
            </tr>
          </thead>

          <tbody>
            {issues.map((item) => (
              <tr key={item.id}>
                <td>{item.student}</td>
                <td>{item.book}</td>
                <td>{item.date}</td>
                <td>{item.dueDate}</td>
              </tr>
            ))}

            {issues.length === 0 && (
              <tr>
                <td colSpan="4">No issued books yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default IssueBook;
