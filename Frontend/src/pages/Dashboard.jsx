
function Dashboard() {
  const stats = [
    {
      title: "Total Books",
      number: "500",
      icon: "📚",
      color: "blue"
    },
    {
      title: "Total Students",
      number: "250",
      icon: "👨‍🎓",
      color: "green"
    },
    {
      title: "Issued Books",
      number: "120",
      icon: "📕",
      color: "orange"
    },
    {
      title: "Returned Books",
      number: "80",
      icon: "📗",
      color: "purple"
    }
  ];

  return (
    <div>
      <div className="page-heading">
        <h2>Dashboard</h2>
        <p>Overview of your library system</p>
      </div>

      <div className="stats-container">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div>
              <p>{item.title}</p>
              <h2>{item.number}</h2>
            </div>

            <div className={`stat-icon ${item.color}`}>
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="table-card">
        <h3>Recent Books</h3>

        <table>
          <thead>
            <tr>
              <th>Book ID</th>
              <th>Book Name</th>
              <th>Author</th>
              <th>Category</th>
              <th>Quantity</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>101</td>
              <td>Rich Dad Poor Dad</td>
              <td>Robert Kiyosaki</td>
              <td>Finance</td>
              <td>10</td>
            </tr>

            <tr>
              <td>102</td>
              <td>Atomic Habits</td>
              <td>James Clear</td>
              <td>Self Help</td>
              <td>15</td>
            </tr>

            <tr>
              <td>103</td>
              <td>The Alchemist</td>
              <td>Paulo Coelho</td>
              <td>Novel</td>
              <td>8</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
