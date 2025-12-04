import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const ChallengeGame = () => {
    const params = useParams();
    const navigate = useNavigate();
    const [challenge, setChallenge] = useState([]);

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

    return (
        <div className="">
            div.hero
        </div>
    )
}

export default ChallengeGame;