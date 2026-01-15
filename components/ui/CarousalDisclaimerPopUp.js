import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import MySwiper from "@/components/MySwiperEight";
import DisclaimerSlider  from "./DisclaimerSlider"
import DisclaimerSliderMob  from "./DisclaimerSliderMob"
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";

const CarsoulDisclaimerPopup = () => {
  const [visible, setVisible] = useState(false); // Initially hidden

  useEffect(() => {
    // Check if the current route is "/thankyou"
    if (window.location.pathname === "/thankyou") {
      setVisible(false);
    } else {
      setVisible(true);
    }
  }, []);

  // useEffect(() => {
  //   if (window.location.pathname !== "/thankyou") {
  //     const timer = setTimeout(() => {
  //       setVisible(true);
  //     }, 2000);

  //     return () => clearTimeout(timer);
  //   }
  // }, []);

  const handleAccept = () => {
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="disclaimer-popup">
      <div className="disclaimer-content">
     
        <div className="disclaimer-pc">
      <DisclaimerSlider setVisible={setVisible}/>
    </div>
    
    <div className="disclaimer-mob">
      <DisclaimerSliderMob setVisible={setVisible}/>
    </div>
              
        <div className="disclaimer-icon">
          <FontAwesomeIcon onClick={handleAccept} icon={faXmark} />
        </div>
      </div>
    </div>
  );
};

export default CarsoulDisclaimerPopup;
