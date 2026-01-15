import React from "react";
import styles from "./tstSlider.module.css";

const Slider = (props) => {
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    const intervalId = setInterval(() => {
      setActiveIndex(
        activeIndex === props.images.length - 1 ? 0 : activeIndex + 1
      );
    }, props.interval);

    return () => {
      clearInterval(intervalId);
    };
  }, [activeIndex, props.images.length, props.interval]);

  const handleNextSlide = () => {
    setActiveIndex(activeIndex === images.length - 1 ? 0 : activeIndex + 1);
  };

  return (
    <div className="slider_banner proj_banner">
      <div className={styles.slider}>
        {props.images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Slide ${index}`}
            className={`${styles.slide} ${
              index === activeIndex ? styles.active : ""
            }`}
          />
        ))}
        <button onClick={handleNextSlide} className={styles.nextButton}>
          Next
        </button>
      </div>
      <div className="cover_bg"></div>
      <div className="banner_content">
        <h1>{props.maintitle}</h1>
        <h3>{props.subtitle}</h3>
        <h3>{props.config}</h3>
        <h3>{props.oc}</h3>
      </div>
    </div>
  );
};

export default Slider;
