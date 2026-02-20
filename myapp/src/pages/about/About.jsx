import React from "react";
import scss from "./About.module.scss";
const About = () => {
  return (
    <div>
      <div className={scss.about}>
        <div className="container">
          <div className={scss.top}>
            <h2>About Us </h2>
            <br />
            <p>
              Welcome to our company! We are committed to delivering
              high-quality services and <br />
              <br /> products that meet the needs of our clients. <br /> Our
              team is made up of experienced professionals united by a shared
              goal: to provide <br /> innovative solutions and exceptional
              service.
            </p>
          </div>
          <div className={scss.top}>
            <h2>Our Mission</h2>
            <br />
            <hr />
            <p>
              We believe in building long-term relationships with our clients by
              offering reliable and <br /> effective solutions. Our mission is
              to lead our industry and inspire others to grow.
            </p>
          </div>
          <div className={scss.top}>
            <h2>Our Values </h2>
            <br />
            <hr />
            <p>
              ✔️ Quality — We strive for excellence in everything we do. <br />
              ✔️ Innovation — We value creative ideas and technological
              progress. <br />
              ✔️ Trust — Our work is built on honesty and transparency.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
