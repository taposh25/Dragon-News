import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../pages/Home";
import CategoryNews from "../pages/CategoryNews";

const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeLayout,
        children:[
            {index: true, Component: Home},
            
            {path: "/category/:id",
            loader: ()=>fetch("/news.json"),
             Component: CategoryNews },

        ]
    },
    {
        path: "auth",
        element: <h2>Auth Layout</h2>,
    },
    {
        path: "News",
        element: <h2>News Layout</h2>,
    },
    {
        path: "/*",
        element: <h2>Error 404</h2>
    },
]);

export default router