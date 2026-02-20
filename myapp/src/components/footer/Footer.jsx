import React from "react";
import scss from "./Footer.module.scss";
import img from "../../assets/ph_instagram-logo.png";
import img2 from "../../assets/Vector.png";
const Footer = () => {
  return (
    <div>
      <div id={scss.footer}>
        <div className="container">
          <div className={scss.footer}>
            <div className={scss.foot}>
              <h3>OFFERS AND TRENDS</h3>
              <h1>Newsletter Application</h1>
              <br />
              <p>
                Enter your email address and let us notify you <br /> about news
                and discounts...
              </p>
              <br />
              <div className={scss.btn}>
                <input type="text" />
                <button>SIGN UP</button>
              </div>
            </div>
            <div className={scss.foot2}>
              <h2>STAY UP TO DATE</h2>
              <h1>Follow Us</h1>
              <p>
                Become part of our friends on social networks and <br /> find
                out first about the discounts and novelties that <br /> we
                announce...
              </p>
              <div className={scss.iconF}>
                <img src={img} alt="" />
                <img src={img2} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
