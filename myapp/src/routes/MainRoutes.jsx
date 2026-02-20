import React from "react";
import Home from "../pages/home/Home";
import Product from "../pages/product/Product";
import About from "../pages/about/About";
import Login from "../pages/login/Login";
import Order from "../pages/order/Order";
import { Route, Routes } from "react-router-dom";
import Add from "../pages/add/Add";
import AddProduct from "../pages/addProduct/AddProduct";

const MainRoutes = () => {
  const routes = [
    {
      link: "/",
      element: <Home />,
    },

    {
      link: "/about",
      element: <About />,
    },

    {
      link: "/login",
      element: <Login />,
    },
    {
      link: "/order",
      element: <Order />,
    },
    {
      link: "/product",
      element: <AddProduct />,
    },
    {
      link: "/add",
      element: <Add />,
    },
  ];
  return (
    <div>
      <Routes>
        {routes.map((item) => (
          <Route path={item.link} element={item.element} />
        ))}
      </Routes>
    </div>
  );
};

export default MainRoutes;
