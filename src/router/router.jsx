import { createBrowserRouter } from "react-router";
import Register from "../auth/Register/Register";
import Login from "../auth/Login/Login";
import Product from "../Coponent/Product";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/Products",
    element: <Product />,
  },
]);

export default router;
