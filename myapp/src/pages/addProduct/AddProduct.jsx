import React, { useEffect } from "react";
import scss from "./AddProduct.module.scss";
import { useProduct } from "../../context/MainContext";

const Products = () => {
  const { readProduct, data, deleteProduct, addOrder } = useProduct();

  useEffect(() => {
    readProduct();
  }, []);

  return (
    <div>
      <div id={scss.products}>
        {/* <div className="container"> */}
        <div className={scss.start}>
          <div className={scss.products}>
            <div className={scss.type}>
              <h1>CATEGORY</h1>
              <ul>
                <li>MALE PERFUMES</li>
                <li>FEMALE PERFUMES</li>
                <li>UNISEX</li>
              </ul>
              <div className={scss.price}>
                <h1>PRICE</h1>
                <input type="range" />
                <div className={scss.input}>
                  <h3>Price:0-25.000</h3>
                  <h3>Filter</h3>
                </div>
              </div>
              <div className={scss.brand}>
                <h1>BRAND</h1>
                <ul>
                  <li>DIOR</li>
                  <li>VERSACE</li>
                  <li>PRADA</li>
                  <li>TOM FORD</li>
                </ul>
              </div>
              <div className={scss.type}>
                <h1>TYPE</h1>
                <ul>
                  <li>ELIXIR</li>
                  <li>COLOGNE</li>
                  <li>PERFUME</li>
                  <li>EAU DE TOILETTE</li>
                </ul>
              </div>
            </div>
          </div>
          <div className={scss.product}>
            {data.map((item, idx) => (
              <div className={scss.name} key={idx}>
                <img src={item.img} alt="" />
                <h4>{item.name}</h4>
                <h4>{item.brand}</h4>
                <h5>{item.price}$</h5>
                <div className={scss.btn}>
                  <button onClick={() => deleteProduct(item._id)}>
                    Delete
                  </button>
                  <button onClick={() => addOrder(item)}>ADD TO BASKET</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    // </div>
  );
};

export default Products;
