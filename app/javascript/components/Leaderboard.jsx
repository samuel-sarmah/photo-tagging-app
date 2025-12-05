import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Leaderboard = () => {
    const [leaders, setLeaders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/v1/leaderboard")
            .then((response) => {
                if (response.ok) {
                    return response.json();
                }
                throw new Error("Failed to fetch leaderboard");
            })
            .then((data) => {
                setLeaders(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const formatTime = (ms) => {
        const minutes = Math.floor(ms / 60000).toString().padStart(2, "0");
        const seconds = Math.floor((ms / 1000) % 60).toString().padStart(2, "0");
        const milliseconds = (ms % 1000).toString().padStart(3, "0");
        return `${minutes}:${seconds}:${milliseconds}`;
    };

    const getMedal = (index) => {
        if (index === 0) return "Gold";
        if (index === 1) return "Silver";
        if (index === 2) return "Bronze";
        return `#${index + 1}`;
    };

    return (
        <div className="container py-5">
            <div className="text-center mb-5">
                <h1 className="display-4">Leaderboard</h1>
                <p className="lead text-muted">Top Waldo hunters ranked by wins and best times</p>
            </div>

            {loading ? (
                <div className="text-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : leaders.length > 0 ? (
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <table className="table table-hover">
                            <thead className="table-dark">
                                <tr>
                                    <th>Rank</th>
                                    <th>Player</th>
                                    <th>Wins</th>
                                    <th>Best Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leaders.map((leader, index) => (
                                    <tr key={leader.username}>
                                        <td className="fs-5">{getMedal(index)}</td>
                                        <td className="fw-bold">{leader.username}</td>
                                        <td>{leader.wins}</td>
                                        <td>{formatTime(leader.best_time)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="text-center">
                    <p className="text-muted">No winners yet. Be the first to find Waldo!</p>
                </div>
            )}

            <div className="text-center mt-4">
                <Link to="/challenges" className="btn btn-primary me-2">
                    Play Now
                </Link>
                <Link to="/" className="btn btn-outline-secondary">
                    Home
                </Link>
            </div>
        </div>
    );
};

export default Leaderboard;
