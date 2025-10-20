import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../pages/Home";
import CategoryNews from "../pages/CategoryNews";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRoutes from "../Provider/PrivateRoutes";
import NewsDetails from "../pages/NewsDetails";
import Loading from "../pages/Loading";


const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeLayout,
        children:[
            {index: true, Component: Home},
            
            {path: "/category/:id",
            loader: ()=>fetch("/news.json"),
             Component: CategoryNews, 
             hydrateFallbackElement: Loading,
            
            },
        

        ]
    },
    {
        path: "auth",
        Component: AuthLayout,
        children:[
            {path: "/auth/login", Component: Login },
            {path: "/auth/register", Component: Register}
        ]
    },
    {
        path: "/news-details/:id",
        loader: ()=>fetch("/news.json"),

        element: <PrivateRoutes>
            <NewsDetails></NewsDetails>
        </PrivateRoutes>,
         hydrateFallbackElement: Loading,
    },
    {
        path: "/*",
        element: <h2>Error 404</h2>
    },
]);

export default router