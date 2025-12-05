import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
    return (
    <div className="vw-100 vh-100 primary-color d-flex align-items-center justify-content-center">
        <div className="jumbotron jumbotron-fluid bg-transparent">
            <div className="container secondary-color">
                <h1 className="display-4">Where's Waldo?</h1>
                <p className="lead">
                    It's time to find the world's most elusive traveling hero! <b>Waldo</b> wants to wander across the moon and he needs your help 
                    to get there. Search for him amidst scores of people in a multitude of detailed
                    settings. Will he be standing near the carrousel at the fairground?
                    But wait, is that him poking his head out of a manhole or hiding in the 
                    back of the truck? Is he racing through the streets of the city in a sports car or
                    dodging traffic as a pedestrian? <b>Where is Waldo?</b>
                </p>
                <p className="lead">
                    Find out as the various games and scenes challenge your power of observation
                    and split-second timing. And time is of the essence in this captivating adventure
                    game where incorrect guessing steals valuable time from the clock. Start the countdown
                    for the moon and keep your eyes peeled for <b>Waldo!</b>
                </p>
                <hr className="my-4" />
                <Link to="/challenges" className="btn btn-lg custom-button me-3">
                    Start Game
                </Link>
                <Link to="/leaderboard" className="btn btn-lg btn-outline-light">
                    🏆 Leaderboard
                </Link>
            </div>
        </div>
    </div>
    );
}