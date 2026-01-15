import Image from "next/image";
import { Swiper } from "swiper/react";
import { EffectFlip, Autoplay, Zoom } from "swiper";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

function ProImageBanner(props) {
  return (
    <>
      <div className="slider_banner proj_banner">
        <Swiper
          // install Swiper modules
          modules={[Autoplay, EffectFlip]}
          effect={"flip"}
          loop={true}
          slidesPerView={1}
          flipEffect={{
            slideShadows: true,
            limitRotation: true,
            rotate: 30,
            stretch: 10,
            depth: 200,
            modifier: 2,
            speed: 600, // Adjust the speed to slow down or speed up the flip effect
          }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            speed: 1000,
          }}
        >
          {props.children}
        </Swiper>
        <div className="cover_bg"></div>
        <div className="banner_content">
          <h1>{props.maintitle}</h1>
          <h2>{props.subtitle}</h2>
          <h2>{props.config}</h2>
          <h2>{props.oc}</h2>
        </div>
      </div>
    </>
  );
}

export default ProImageBanner;
