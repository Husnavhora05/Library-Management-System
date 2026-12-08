
import { useState } from "react";

function ReturnBook() {
  const [returns, setReturns] = useState([
    {
      id: 1,
      student: "Rahul Patel",
      book: "Atomic Habits",
      issueDate: "2026-11-20",
      status: "Issued"
    },
    {
      id: 2,
      student: "Priya Shah",
      book: "The Alchemist",
      issueDate: "2026-11-21",
      status: "Issued"
    }
  ]);

  const handleReturn = (id) => {
    setReturns(
      returns.map((item) =>
        item.id === id
          ? { ...item, status: "Returned" }
          : item
      )
    );

    alert("Book Returned Successfully!");
  };

  return (
    <div>
      <div className="page-heading">
        <h2>Return Book</h2>
        <p>Manage returned library books</p>
      </div>

      <div className="table-card">
        <h3>Issued Book Records</h3>

        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Book Name</th>
              <th>Issue Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {returns.map((item) => (
              <tr key={item.id}>
                <td>{item.student}</td>
                <td>{item.book}</td>
                <td>{item.issueDate}</td>
                <td>
                  <span className={
                    item.status === "Returned"
                      ? "returned"
                      : "issued"
                  }>
                    {item.status}
                  </span>
                </td>
                <td>
                  {item.status === "Issued" ? (
                    <button
                      className="add-btn"
                      onClick={() => handleReturn(item.id)}
                    >
                      Return
                    </button>
                  ) : (
                    <span>Completed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ReturnBook;
