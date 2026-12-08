
import React from "react";

function Authors() {
  return (
    <div className="page-content">
      <h2>Authors Management</h2>
      <p>Manage all library authors here.</p>

      <button>Add Author</button>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Bio</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan="5">No authors available</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Authors;
