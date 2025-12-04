import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ImageClick from "./ImageClick";

const ChallengeGame = () => {
    const params = useParams();
    const navigate = useNavigate();
    const [challenge, setChallenge] = useState({});
    const [timer, setTimer] = useState(0);
    const [result, setResult] = useState(null);
    const [username, setUsername] = useState("");
    const [showModal, setShowModal] = useState(false)
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        const url = `/api/v1/challenges/${params.id}`;
        fetch(url)
            .then((response) => {
                if (response.ok) {
                    return response.json();
                }
                throw new Error("Network response was not OK!")
            })
            .then ((response) => setChallenge(response))
            .catch(() => navigate("/challenges"));
    }, [params.id]);

    useEffect(() => {
        let intervalId;

        if (isPlaying) {
            // setInterval runs this function 10ms
            intervalId = setInterval(() => {
                setTimer(prev => prev + 10);
            }, 10)
        }

        // cleanup: stop interval when component unmounts or isPlaying changes
        return () => clearInterval(intervalId);
    }, [isPlaying])

    const handleImageClick = (x, y) => {
        // POST to API to check if click was correct
        fetch(`/api/v1/challenges/${params.id}/attempts`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                attempt: {
                    click_x: x,
                    click_y: y,
                    time_taken: timer // Send the current timer value
                }
            })            
        })
        .then(res => res.json())
        .then(data => {
            if (data.is_correct) {
                setIsPlaying(false);  // Stop timer!
                setResult("success");
            } else {
                setResult("miss");
            }
        })
    }

    

    return (
        <div className="container py-4">
            {!isPlaying ? (
                // Pre-game: blurred image with overlay
                <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
                    <img 
                        src={challenge.image_url} 
                        alt={challenge.title}
                        style={{ 
                            filter: 'blur(20px)', 
                            maxWidth: '100%',
                            maxHeight: '80vh',
                            objectFit: 'contain'
                        }}
                    />
                    <div style={{ 
                        position: 'absolute', 
                        top: '50%', 
                        left: '50%', 
                        transform: 'translate(-50%, -50%)',
                        textAlign: 'center',
                        background: 'rgba(255, 255, 255, 0.95)',
                        padding: '2rem 3rem',
                        borderRadius: '1rem',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
                    }}>
                        <h2 className="mb-3">{challenge.title}</h2>
                        <p className="text-muted mb-4">{challenge.description}</p>
                        <button 
                            onClick={() => setIsPlaying(true)} 
                            className="btn btn-primary btn-lg"
                        >
                            Start Challenge
                        </button>
                    </div>
                </div>
            ) : (
                // Game screen - timer running, image clickable
                <>
                    <div className="text-center mb-3">
                        <div className="timer h3">{formatTime(timer)}</div>
                        {result === "miss" && (
                            <div className="alert alert-warning mt-2">
                                Not quite! Keep looking for Waldo...
                            </div>
                        )}
                    </div>
                    <div className="d-flex justify-content-center">
                        <ImageClick
                            imageUrl={challenge.image_url}
                            onImageClick={handleImageClick}
                        />
                    </div>
                    {result === "success" && (
                        <div className="text-center mt-4">
                            <div className="alert alert-success">
                                🎉 You found Waldo! Time: {formatTime(timer)}
                            </div>
                            <Link to="/challenges" className="btn btn-primary">
                                Try Another Challenge
                            </Link>
                        </div>
                    )}
                </>
            )}
        </div>
    )
}

const formatTime = (timer) => {
    const minutes = Math.floor(timer / 60000).toString().padStart(2, "0");
    const seconds = Math.floor((timer / 1000) % 60).toString().padStart(2, "0");
    const milliseconds = (timer % 1000).toString().padStart(3, "0");

    return (
        <div>
           <div>{minutes} : <span>{seconds}</span> : <span>{milliseconds}</span> </div>
        </div>
    )
}

export default ChallengeGame;