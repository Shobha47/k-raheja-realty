import React from "react";
import { Swiper } from "swiper/react";
import { Autoplay } from "swiper";
import SwiperGL from "@/components/swiper-gl.esm";
import "swiper/css";
import "swiper/css/autoplay";

export default function MySwiper(props) {
  const swiperParameters = {
    modules: [Autoplay, SwiperGL],
    effect: "gl",
    a11y: { enabled: false },
    observeParents: true,
    autoplay: { enabled: true, delay: 2000, disableOnInteraction: false },
    threshold: 3,
    initialSlide: 1,
    watchSlidesProgress: true,
    loop: true,
    speed: 2000,
    observer: true,
    slidesPerGroupAuto: false,
    onBeforeInit(swiper) {
      swiper.params.gl = { shader: "slices" };
    },
  };
  
  // Determine the background class based on the prop
  const coverBgClass = props.useAltBg ? "cover_bg_t" : "cover_bg";

  // Dynamically apply the correct class for desktop or mobile
  const swiperClass = props.className; // 'pc' or 'mob'
  
  return (
    <div className={`swiper-banner proj_banner ${swiperClass}`}>
      <Swiper {...swiperParameters}>{props.children}</Swiper>
      <div className={coverBgClass}></div>
      <div className="banner_content">
        <h1>{props.maintitle}</h1>
        <h2>{props.subtitle}</h2>
        <h2>{props.config}</h2>
        <h2>{props.oc}</h2>
      </div>
    </div>
  );
}
