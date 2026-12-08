
import { useEffect, useState } from "react";
import API from "../api";

function Books() {
  const [books, setBooks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  const emptyForm = {
    title: "",
    isbn: "",
    author_id: "",
    category_id: "",
    quantity: "",
    published_date: ""
  };

  const [form, setForm] = useState(emptyForm);

  // Load Books from Django Database
  const fetchBooks = async () => {
    try {
      setLoading(true);

      const response = await API.get("books/");

      console.log("API RESPONSE:", response.data);
      console.log("BOOKS DATA:", response.data.books);

      setBooks(response.data.books || []);

    } catch (error) {
      console.log("Books Fetch Error:", error);
      console.log("Error Response:", error.response?.data);
      alert("Books load કરવામાં Error આવ્યો.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Form Input Change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add / Update Book
  const handleSubmit = async (e) => {
    e.preventDefault();

    const bookData = {
      title: form.title,
      isbn: form.isbn,
      author_id: Number(form.author_id),
      category_id: Number(form.category_id),
      total_copies: Number(form.quantity),
      available_copies: Number(form.quantity),
      published_date: form.published_date || null
    };

    try {
      if (editId) {
        await API.put(`update-book/${editId}/`, bookData);
        alert("Book Updated Successfully!");
      } else {
        await API.post("add-book/", bookData);
        alert("Book Added Successfully!");
      }

      setForm(emptyForm);
      setEditId(null);
      setShowForm(false);

      await fetchBooks();

    } catch (error) {
      console.log("Save Book Error:", error);
      console.log("Error Response:", error.response?.data);

      alert(
        error.response?.data?.error ||
        "Book Save કરવામાં Error આવ્યો."
      );
    }
  };

  // Edit Book
  const handleEdit = (book) => {
    setForm({
      title: book.title || "",
      isbn: book.isbn || "",
      author_id: book.author_id ? String(book.author_id) : "",
      category_id: book.category_id ? String(book.category_id) : "",
      quantity: String(book.total_copies ?? ""),
      published_date: book.published_date || ""
    });

    setEditId(book.id);
    setShowForm(true);
  };

  // Delete Book
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await API.delete(`delete-book/${id}/`);

        alert("Book Deleted Successfully!");

        await fetchBooks();

      } catch (error) {
        console.log("Delete Book Error:", error);
        console.log("Error Response:", error.response?.data);

        alert(
          error.response?.data?.error ||
          "Book Delete કરવામાં Error આવ્યો."
        );
      }
    }
  };

  // Open Add Form
  const handleAdd = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(true);
  };

  return (
    <div>
      <div className="page-heading flex-heading">
        <div>
          <h2>Book Management</h2>
          <p>Manage all library books</p>
        </div>

        <button className="add-btn" onClick={handleAdd}>
          + Add New Book
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h3>{editId ? "Edit Book" : "Add New Book"}</h3>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Book Title"
              value={form.title}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="isbn"
              placeholder="ISBN"
              value={form.isbn}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="author_id"
              placeholder="Author ID"
              min="1"
              value={form.author_id}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="category_id"
              placeholder="Category ID"
              min="1"
              value={form.category_id}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="quantity"
              placeholder="Total Copies"
              min="1"
              value={form.quantity}
              onChange={handleChange}
              required
            />

            <label>Published Date</label>

            <input
              type="date"
              name="published_date"
              value={form.published_date}
              onChange={handleChange}
            />

            <button className="add-btn" type="submit">
              {editId ? "Update Book" : "Save Book"}
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={() => {
                setShowForm(false);
                setForm(emptyForm);
                setEditId(null);
              }}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      <div className="table-card">
        <h3>Book List</h3>

        {loading ? (
          <p>Loading Books...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Book Title</th>
                <th>ISBN</th>
                <th>Author</th>
                <th>Category</th>
                <th>Total Copies</th>
                <th>Available Copies</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td>{book.title}</td>
                  <td>{book.isbn}</td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                  <td>{book.total_copies}</td>
                  <td>{book.available_copies}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(book)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(book.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {books.length === 0 && !loading && (
                <tr>
                  <td colSpan="8">No books found.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Books;
