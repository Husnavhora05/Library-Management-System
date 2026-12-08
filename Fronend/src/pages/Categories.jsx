
import React from "react";

function Categories() {
  return (
    <div className="page-content">
      <h2>Categories Management</h2>
      <p>Manage all book categories here.</p>

      <button>Add Category</button>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan="4">No categories available</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Categories;
