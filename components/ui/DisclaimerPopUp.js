import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";

const DisclaimerPopup = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Check if the current route is "/thankyou"
    if (window.location.pathname === "/thankyou") {
      setVisible(false);
    } else {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="disclaimer-popup">
      <div className="disclaimer-content"> 
        <Image className="disclaimer-pc" 
            src="img/Akshaya_Tritiya_Web_Banner.webp"
            alt="Disclaimer-Popup"
            loading="lazy"
              width={900}
              height={506}
                layout="intrinsic"
        />
  <Image className="disclaimer-mob" 
            src="img/Akshaya_Tritiya_Mob_Banner.webp"
            alt="Disclaimer-Popup"
            width={300}
            height={400}
            loading="lazy"

        />
           
        <div className="disclaimer-icon">
          <FontAwesomeIcon onClick={handleAccept} icon={faXmark} />
        </div>
      </div>
    </div>
  );
};

export default DisclaimerPopup;
