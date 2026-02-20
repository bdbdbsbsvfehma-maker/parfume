import React, { useEffect } from "react";
import scss from "./Product.module.scss";
import img1 from "../../assets/price range.png";
import { useProduct } from "../../context/MainContext";

const Product = () => {
  const { readProduct, data, deleteProduct, addOrder } = useProduct();

  useEffect(() => {
    readProduct();
  }, []);

  return (
    <div>
      <div id={scss.product}>
        <div className={scss.product}>
          <div className={scss.top1}>
            <h2>CATEGORY</h2>

            <ul>
              <li>MALE PERFUMES</li>
              <li>FEMALE PERFUMES</li>
              <li>UNISEX</li>
            </ul>
          </div>

          <div className={scss.top1}>
            <h2>PRICE</h2>
            <img src={img1} alt="" />
            <div className={scss.te}>
              <h4>Price: 0–25.000</h4>
              <h3>Filter</h3>
            </div>
          </div>

          <div className={scss.top1}>
            <h2>BRAND</h2>
            <ul>
              <li>DIOR</li>
              <li>VERSACE</li>
              <li>PRADA</li>
              <li>TOM FORD</li>
            </ul>
          </div>

          <div className={scss.top1}>
            <h2>TYPE</h2>
            <ul>
              <li>ELIXIR</li>
              <li>COLOGNE</li>
              <li>PERFUME</li>
              <li>EAU DE TOILETTE</li>
            </ul>
          </div>
        </div>

        <div className={scss.product}>
          {data.map((item) => (
            <div className={scss.name} key={item.id}>
              <img src={item.img} alt={item.name || ""} />
              <h4>{item.name}</h4>
              <h4>{item.brand}</h4>
              <h5>{item.price}$</h5>

              <div className={scss.btn}>
                <button onClick={() => deleteProduct(item._id)}>Delete</button>

                <button onClick={() => addOrder(item)}>ADD TO BASKET</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Product;
