import React, { useEffect, useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

import { getPosts, getComments } from "../api/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend
);

function Reports() {
    const [postsData, setPostsData] = useState([]);
    const [commentsData, setCommentsData] = useState([]);

    useEffect(() => {
        async function fetchData() {
            const posts = await getPosts();
            const comments = await getComments();

            // Sample data
            setPostsData(posts.data.slice(0, 5));
            setCommentsData(comments.data.slice(0, 5));
        }

        fetchData();
    }, []);

    // Bar Chart Data
    const barData = {
        labels: postsData.map((p) => `Post ${p.id}`),
        datasets: [
            {
                label: "Posts",
                data: postsData.map((p) => p.id),
                backgroundColor: "rgba(54, 162, 235, 0.6)",
            },
        ],
    };

    // Pie Chart Data
    const pieData = {
        labels: commentsData.map((c) => `Comment ${c.id}`),
        datasets: [
            {
                data: commentsData.map((c) => c.id),
                backgroundColor: [
                    "#ff6384",
                    "#36a2eb",
                    "#ffce56",
                    "#4bc0c0",
                    "#9966ff",
                ],
            },
        ],
    };

    return (
        <div className="d-flex">
            <Sidebar />

            <div className="flex-grow-1">
                <Navbar />

                <div className="container mt-4">
                    <h2 className="mb-4">Reports</h2>

                    <div className="row">

                        <div className="col-md-6 mb-4">
                            <div className="card p-3 shadow-sm">
                                <h5>Posts Overview</h5>
                                <Bar data={barData} />
                            </div>
                        </div>


                        <div className="col-md-6 mb-4">
                            <div className="card p-3 shadow-sm">
                                <h5>Comments Distribution</h5>
                                <Pie data={pieData} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Reports;