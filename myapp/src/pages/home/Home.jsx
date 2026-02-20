import React, { useEffect, useState } from "react";
import scss from "./Home.module.scss";
import img from "../../assets/Line 1.png";
import { useProduct } from "../../context/MainContext";

const Home = () => {
  const { readProduct, data } = useProduct();
  const [index, setIndex] = useState(0);

  const visibleSlides = 3;

  useEffect(() => {
    readProduct();
  }, []);

  const nextSlide = () => {
    if (index < data.length - visibleSlides) {
      setIndex(index + 1);
    }
  };

  const prevSlide = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <div id={scss.home}>
      <div className="home">
        <div className={scss.text}>
          <div className={scss.hed}>
            <img src={img} alt="" />
          </div>
          <h1>NEW IN ENSCENT</h1>
          <div className={scss.hed3}>
            <img src={img} alt="" />
          </div>
        </div>

        <div className={scss.sliderWrapper}>
          <button
            className={scss.prev}
            onClick={prevSlide}
            disabled={index === 0}
          >
            ←
          </button>

          <div className={scss.viewport}>
            <div
              className={scss.track}
              style={{
                transform: `translateX(-${index * (100 / visibleSlides)}%)`,
              }}
            >
              {data.map((item, idx) => (
                <div className={scss.slide} key={idx}>
                  <img src={item.img} alt={item.name} />
                  <h4>{item.name}</h4>
                  <h4>{item.brand}</h4>
                </div>
              ))}
            </div>
          </div>

          <button
            className={scss.next}
            onClick={nextSlide}
            disabled={index >= data.length - visibleSlides}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
