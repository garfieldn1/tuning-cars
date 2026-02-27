import React from "react";
import { useRoutes } from "react-router-dom";
import Home from "./pages/Home/Home"
import Gallery from './pages/gallery/Gallery'
import Modifications from './pages/modifications/Modifications'
import Stats from './pages/stats/Stats'
import Error from './pages/Error/Error'

export const Routes = () => {
    const PublicRoute = [
        {
            children: [
                { path: "/", element: <Home /> },
                { path: "*", element: <Error /> },
                { path: "/Gallery", element: <Gallery /> },
                { path: "Modifications", element: <Modifications /> },
                { path: "Stats", element: <Stats /> },
            ],
        },
    ];

    return useRoutes(PublicRoute);
};
