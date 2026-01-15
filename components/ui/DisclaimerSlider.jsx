import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';
import { useRouter } from "next/router";
import Image from "next/image";

const DisclaimerSlider = ({ setVisible }) => {
  const router = useRouter();

   const handleRedirectWest = () => {
    setVisible(false); // Close the popup
    router.push("/raheja-interface-heights-malad-west"); // Redirect
  };

  const handleRedirectEast = () => {
    setVisible(false); // Close the popup
    router.push("/raheja-residency-malad-east"); // Redirect
  };
  
  return (
    <div className="disclaimer-about-slider">
      <Swiper
        // install Swiper modules
        modules={[Autoplay, Pagination]}
        loop={true}
        pagination={{ clickable: true }} // Optimizes pagination rendering
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        //lazy={true} // Enable lazy loading
      >
        <SwiperSlide>
          <div onClick={handleRedirectEast} style={{ cursor: "pointer"  }}>
          <Image 
            src="/img/premium-tower-t-web-june.webp" // Path to your color image in the public folder
            alt="About K&nbsp;Raheja Realty"
            width={900}
            height={506}
            priority
            loading="eager" // ✅ explicitly
          />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div onClick={handleRedirectWest} style={{ cursor: "pointer" }}>
          <Image
            src="/img/interface-heights-web-june.webp" // Path to your color image in the public folder
            alt="About K&nbsp;Raheja Realty"
            width={900}
            height={506}
            
          />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default React.memo(DisclaimerSlider);
