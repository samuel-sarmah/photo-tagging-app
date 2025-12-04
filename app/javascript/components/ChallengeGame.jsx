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
            .then(res => res.json())
            .then(data => {
                if (data.is_correct) {
                    setIsPlaying(false);  // Stop timer!
                    setResult("success");
                } else {
                    setResult("miss");
                }
            })
        })
    }

    

    return (
        <>
            <ImageClick
                imageUrl={challenge.image_url}
                onImageClick={handleImageClick}
            />
        </>
    )
}

// const formatTime = (timer) => {
//     const minutes = Math.floor(timer / 60000).toString().padStart(2, "0");
//     const seconds = Math.floor((timer / 1000) % 60).toString().padStart(2, "0");
//     const milliseconds = (timer % 1000).toString().padStart(3, "0")
// }

export default ChallengeGame;