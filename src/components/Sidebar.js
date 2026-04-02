import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="bg-dark text-white p-3 vh-100">
      <h4>Admin</h4>
      <Link to="/dashboard" className="d-block text-white">Dashboard</Link>
      <Link to="/users" className="d-block text-white">Users</Link>
      <Link to="/reports" className="d-block text-white">Reports</Link>
    </div>
  );
}

export default Sidebar;