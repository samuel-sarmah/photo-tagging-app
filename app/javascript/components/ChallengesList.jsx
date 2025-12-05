import React, { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"

const ChallengesList = () => {
    const navigate = useNavigate();
    const [challenges, setChallenges] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const url = "/api/v1/challenges/";
        fetch(url)
            .then((response) => {
                if (response.ok) {
                    return response.json();
                }
                throw new Error("Network Response was not OK.");
            })
            .then((response) => {
                setChallenges(response);
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
                navigate("/");
            });
    }, []);

    const allChallenges = challenges.map((challenge, index) => (
        <div key={challenge.id} className="col-md-6 col-lg-4">
            <div className="card mb-4">
                <img 
                    src={challenge.image_url} 
                    alt={challenge.title} 
                    className="card-img-top"
                />
                <div className="card-body">
                    <h5 className="card-title">{challenge.title}</h5>
                    <Link to={`/challenge/${challenge.id}`} className="btn custom-button">
                        Complete Challenge
                    </Link>
                </div>
            </div>
        </div>
    ));

    const noChallenge = (
        <div className="vw-100 vh-50 d-flex align-items-center justify-content-center">
            <h4>
                No Challenges here. Let's get you <Link to="/">back home</Link>
            </h4>
        </div>
    );

    const loadingSpinner = (
        <div className="vw-100 vh-50 d-flex align-items-center justify-content-center">
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );

    return (
        <>
            <section className="jumbotron jumbotron-fluid text-center">
                <div className="container py-5">
                    <h1 className="display-4">Waldo on A Journey Around The World</h1>
                    <p className="lead text-muted">
                        Here's a couple of places where our notorious and famous Waldo has been spotted. 
                        Just like you may have already discovered, he's hiding somewhere in plain sight, 
                        help us locate him.
                    </p>
                </div>
            </section>
            <div className="py-5">
                <main className="container">
                    <div className="text-end mb3">
                        <Link to="/" className="btn custom-button">
                            Home
                        </Link>                        
                    </div>
                    <div className="row">
                        {loading ? loadingSpinner : challenges.length > 0 ? allChallenges : noChallenge}
                    </div>                    
                </main>                
            </div>
        </>
    )
};


export default ChallengesList;