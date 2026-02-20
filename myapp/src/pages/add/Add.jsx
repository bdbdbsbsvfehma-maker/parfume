import React, { useState } from "react";
import scss from "./Add.module.scss";
import Img from "../../assets/upload.png";
import { useProduct } from "../../context/MainContext";

const Add = () => {
  const { addProduct } = useProduct();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");
  const [brand, setBrand] = useState("");

  const handleClick = () => {
    const newTask = {
      name: name,
      brand: brand,
      price: price,
      img: img,
      id: Date.now(),
    };
    addProduct(newTask);
  };
  return (
    <div>
      <div id={scss.add}>
        <div className={scss.add}>
          <div className="container">
            <div className={scss.add}>
              <div className={scss.hed}>
                <h1>PRODUCT INFORMATION</h1>
              </div>
              <div className={scss.start}>
                <div className={scss.inp}>
                  <div className={scss.addText}>
                    <h2>PRODUCT NAME:</h2>
                    <h2>PRODUCT PRICE:</h2>
                    <h2>PRODUCT DESCRIPTION:</h2>
                    <h2>PRODUCT BRAND:</h2>
                    <h2>NO.OF BATCHES AVAILABLE:</h2>
                  </div>
                  <div className={scss.addInp}>
                    <input
                      type="text"
                      onChange={(e) => setName(e.target.value)}
                    />
                    <input
                      type="text"
                      onChange={(e) => setPrice(e.target.value)}
                    />
                    <input type="text" />
                    <input
                      type="text"
                      onChange={(e) => setBrand(e.target.value)}
                    />
                    <input
                      type="text"
                      onChange={(e) => setImg(e.target.value)}
                    />
                  </div>
                </div>

                <div className={scss.addFin}>
                  <div className={scss.tt}>
                    <h2>UPLOAD PRODUCT IMAGE:</h2>
                  </div>
                  <div className={scss.t1}>
                    <img src={Img} alt="" />
                  </div>
                  <button onClick={handleClick}>PREVIEW PRODUCT</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={scss.add}>
          <div className={scss.hed}>
            <h1>PRODUCT INFORMATION</h1>
          </div>
          <div className={scss.start}>
            <div className={scss.inp}>
              <div className={scss.addText}>
                <h2>PRODUCT NAME:</h2>
                <h2>PRODUCT PRICE:</h2>
                <h2>PRODUCT DESCRIPTION:</h2>
                <h2>PRODUCT BRAND:</h2>
                <h2>NO.OF BATCHES AVAILABLE:</h2>
              </div>
              <div className={scss.addInp}>
                <input type="text" onChange={(e) => setName(e.target.value)} />
                <input type="text" onChange={(e) => setPrice(e.target.value)} />
                <input type="text" />
                <input type="text" onChange={(e) => setBrand(e.target.value)} />
                <input type="text" onChange={(e) => setImg(e.target.value)} />
              </div>
            </div>

            <div className={scss.addFin}>
              <div className={scss.tt}>
                <h2>UPLOAD PRODUCT IMAGE:</h2>
              </div>
              <div className={scss.t1}>
                <img src={Img} alt="" />
              </div>
              <button onClick={handleClick}>PREVIEW PRODUCT</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    // </div>
    // </div>
  );
};

export default Add;
