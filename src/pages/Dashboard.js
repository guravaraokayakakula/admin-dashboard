import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import axios from "axios";

function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    posts: 0,
    comments: 0,
    albums: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [users, posts, comments, albums] = await Promise.all([
          axios.get("https://jsonplaceholder.typicode.com/users"),
          axios.get("https://jsonplaceholder.typicode.com/posts"),
          axios.get("https://jsonplaceholder.typicode.com/comments"),
          axios.get("https://jsonplaceholder.typicode.com/albums"),
        ]);

        setStats({
          users: users.data.length,
          posts: posts.data.length,
          comments: comments.data.length,
          albums: albums.data.length,
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="main-content flex-grow-1">
        <Navbar />

        <div className="container mt-4">
          <h2 className="mb-4 fw-bold">Dashboard</h2>

          {loading ? (
            <div className="text-center mt-5">
              <div className="spinner-border text-primary"></div>
            </div>
          ) : (
            <div className="row g-4">
              {/* Users Card */}
              <div className="col-md-3">
                <div className="card shadow-sm border-0 text-center p-4">
                  <h6 className="text-muted">Total Users</h6>
                  <h2 className="text-primary fw-bold">
                    {stats.users}
                  </h2>
                </div>
              </div>

              {/* Posts Card */}
              <div className="col-md-3">
                <div className="card shadow-sm border-0 text-center p-4">
                  <h6 className="text-muted">Total Posts</h6>
                  <h2 className="text-success fw-bold">
                    {stats.posts}
                  </h2>
                </div>
              </div>

              {/* Comments Card */}
              <div className="col-md-3">
                <div className="card shadow-sm border-0 text-center p-4">
                  <h6 className="text-muted">Total Comments</h6>
                  <h2 className="text-warning fw-bold">
                    {stats.comments}
                  </h2>
                </div>
              </div>

              {/* Albums Card */}
              <div className="col-md-3">
                <div className="card shadow-sm border-0 text-center p-4">
                  <h6 className="text-muted">Total Albums</h6>
                  <h2 className="text-danger fw-bold">
                    {stats.albums}
                  </h2>
                </div>
              </div>
            </div>
          )}

          {/* Extra Section (Professional Touch) */}
          <div className="mt-5">
            <h5 className="mb-3">Quick Overview</h5>
            <p className="text-muted">
              This dashboard displays real-time statistics of users,
              posts, comments, and albums fetched from APIs. It helps
              admins monitor system data efficiently.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;