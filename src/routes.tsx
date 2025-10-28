import { createBrowserRouter } from "react-router";
import Main from "./pages/main";
import Home from "./pages/home/home";
import Mall from "./pages/mall/mall";
import User from "./pages/user/user";
import PageOne from "./pages/other/pageOne";
import PageTwo from "./pages/other/pageTwo";
import Login from "./pages/login/login";

const router = createBrowserRouter([
    {
        path: "/",
        Component: Main,
        children: [
            { index: true, Component: Home },
            {
                path: "home",
                Component: Home
            },
            {
                path: "mall",
                Component: Mall
            },
            {
                path: "user",
                Component:User
            },
            {
                path: "other",
                children: [
                    { index: true, Component:PageOne },
                    { path: "pageOne", Component: PageOne },
                    { path: "pageTwo", Component: PageTwo },
                ],
            },
        ],
    },
    {
        path:'/login',
        Component:Login
    }
]);

export default router;