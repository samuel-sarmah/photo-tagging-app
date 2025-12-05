import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Home from "../components/Home";
import ChallengesList from "../components/ChallengesList";
import ChallengeGame from "../components/ChallengeGame";
import Leaderboard from "../components/Leaderboard";

const routes = [
    {
        path: '/',
        element: <Home />
    },
    {
        path: '/challenges',
        element: <ChallengesList />
    },
    {
        path: '/challenge/:id',
        element: <ChallengeGame />
    },
    {
        path: '/leaderboard',
        element: <Leaderboard />
    }
]

const router = createBrowserRouter(routes)

export default router;