import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Bills from "../pages/Bills";
import BillDetails from "../pages/BillDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import MyPayBills from "../pages/MyPayBills";
import NotFound from "../pages/NotFound";
import PrivateRoute from "./PrivateRoutes";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        errorElement: <NotFound />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/bills",
                element: <Bills />
            },

            {
                path: "/bill/:id",
                element: (
                    <PrivateRoute>
                        <BillDetails />
                    </PrivateRoute>
                ),
            },

            {
                path: "/login",
                element: <Login /> 
            },
            {
                path: "/register",
                element: <Register />
            },

            {
                path: "/mypaybills",
                element: (
                    <PrivateRoute>
                        <MyPayBills />
                    </PrivateRoute>
                ),
            },
        ],
    },
]);

export default router;
