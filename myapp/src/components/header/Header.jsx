import React from "react";
import scss from "./Header.module.scss";
import { NavLink } from "react-router-dom";
import img1 from "../../assets/enscent-logo__1_-removebg-preview 1.png";
import img2 from "../../assets/user.png";
import img3 from "../../assets/heart.png";
import img4 from "../../assets/shopping-cart.png";

const Header = () => {
  return (
    <div>
      <div id={scss.header}>
        <div className="container">
          <div className={scss.header}>
            <div className={scss.header_nav}>
              <div className={scss.hedIcon}>
                <img src={img1} alt="" />
              </div>
              <div className={scss.text}>
                <NavLink to="/">
                  <h3>HOME</h3>
                </NavLink>

                <NavLink to="/product">
                  <h3>PRODUCT</h3>
                </NavLink>

                <NavLink to="/about">
                  <h3>ABOUT</h3>
                </NavLink>

                <NavLink to="/add">
                  <h3>ADD</h3>
                </NavLink>
              </div>
              <div className={scss.header_icons}>
                <NavLink to="/login">
                  <img src={img2} alt="" />
                </NavLink>

                <NavLink to="/addProduct">
                  <img src={img3} alt="" />
                </NavLink>

                <NavLink to="/order">
                  <img src={img4} alt="" />
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
