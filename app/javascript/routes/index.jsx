import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Home from "../components/Home";
import ChallengesList from "../components/ChallengesList";

const routes = [
    {
        path: '/',
        element: <Home />
    },
   {
    path: '/challenges', element: <ChallengesList />
   }
]

const router = createBrowserRouter(routes)

export default router;