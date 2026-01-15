import { Swiper } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import "swiper/css";

function EventSlider(props) {
  return (
    <div>
      <Swiper
        modules={[Navigation, Autoplay]}
        slidesPerView="auto"
        slideToScroll={1}
        loop={true}
        navigation={{
          prevEl: ".btn_pre_pre",
          nextEl: ".btn_nxt_nxt",
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        className="pro_slider"
      >
        {props.children}

        <div className="slider__nav">
          <div className="slider__nav-button mr-16">
            <a className="btn_pre btn_pre_pre">
              <FontAwesomeIcon icon={faArrowLeft} />
            </a>
          </div>
          <div className="slider__nav-button">
            <a className="btn_nxt btn_nxt_nxt">
              <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>
        </div>
      </Swiper>
    </div>
  );
}

export default EventSlider;
