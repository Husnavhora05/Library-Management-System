
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">📚 Library</h2>

      <p className="menu-title">MAIN MENU</p>

      <NavLink to="/dashboard" className="menu-link">
        🏠 Dashboard
      </NavLink>

      <NavLink to="/books" className="menu-link">
        📖 Book Management
      </NavLink>

      <NavLink to="/students" className="menu-link">
        👨‍🎓 Student Management
      </NavLink>

      <p className="menu-title">TRANSACTIONS</p>

      <NavLink to="/issue-book" className="menu-link">
        📕 Issue Book
      </NavLink>

      <NavLink to="/return-book" className="menu-link">
        📗 Return Book
      </NavLink>

      <div className="sidebar-bottom">
        <NavLink to="/" className="menu-link">
          🚪 Logout
        </NavLink>
      </div>
    </div>
  );
}

export default Sidebar;
