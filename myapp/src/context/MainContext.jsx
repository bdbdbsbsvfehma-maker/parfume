// import React, { createContext, useContext, useState } from "react";

// const productContext = createContext();
// export const useProduct = () => useContext(productContext);

// const MainContext = ({ children }) => {
//   const [product, setProduct] = useState([]);
//   const [order, setOrder] = useState([]);

//   function addProduct(newProduct) {
//     let data = JSON.parse(localStorage.getItem("p")) || [];
//     data.push(newProduct);
//     localStorage.setItem("p", JSON.stringify(data));
//     readProduct();
//   }

//   function readProduct() {
//     let data = JSON.parse(localStorage.getItem("p")) || [];
//     setProduct(data);
//   }
//   function delProduct(id) {
//     let data = JSON.parse(localStorage.getItem("p")) || [];
//     data = data.filter((item) => item.id !== id);
//     localStorage.setItem("p", JSON.stringify(data));
//     readProduct();
//   }

//   //!

//   function addOrder(newOrder) {
//     let data = JSON.parse(localStorage.getItem("order")) || [];
//     data.push(newOrder);
//     localStorage.setItem("order", JSON.stringify(data));
//     readOrder();
//   }

//   function readOrder() {
//     let data = JSON.parse(localStorage.getItem("order")) || [];
//     setOrder(data);
//   }
//   function delOrder(id) {
//     let data = JSON.parse(localStorage.getItem("order")) || [];
//     data = order.filter((item) => item.id !== id);
//     localStorage.setItem("order", JSON.stringify(data));
//     readOrder();
//   }

//   const values = {
//     addProduct,
//     readProduct,
//     product,
//     delProduct,
//     addOrder,
//     readOrder,
//     delOrder,
//     order,
//   };
//   return (
//     <productContext.Provider value={values}>{children}</productContext.Provider>
//   );
// };

// export default MainContext;

import axios from "axios";
import { createContext, useState, useContext } from "react";

export const MainContext = createContext();

const API = "https://api-crud.elcho.dev/api/v1/e9146-031e6-70e7b/parfume";
const ORDER_API = "https://api-crud.elcho.dev/api/v1/53046-7743c-6943b/cart";

export default function MainContextProvider({ children }) {
  const [data, setData] = useState([]);
  const [order, setOrder] = useState([]);

  // Product functions
  async function addProduct(newProduct) {
    try {
      await axios.post(API, newProduct);
      readProduct();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }

  async function readProduct() {
    try {
      const { data } = await axios.get(API);
      setData(data.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }

  async function deleteProduct(id) {
    try {
      await axios.delete(`${API}/${id}`);
      readProduct();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }

  // Order functions
  async function addOrder(productId, quantity = 1) {
    try {
      const newOrder = { productId, quantity }; // Сервер күтүп жаткан формат
      console.log("ORDER SEND:", newOrder);
      await axios.post(ORDER_API, newOrder);
      readOrder();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }

  async function readOrder() {
    try {
      const { data } = await axios.get(ORDER_API);
      setOrder(data.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }

  async function deleteOrder(_id) {
    try {
      await axios.delete(`${ORDER_API}/${_id}`);
      readOrder();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }

  const value = {
    data,
    order,
    addProduct,
    readProduct,
    deleteProduct,
    addOrder,
    readOrder,
    deleteOrder,
  };

  return <MainContext.Provider value={value}>{children}</MainContext.Provider>;
}

export const useProduct = () => useContext(MainContext);
