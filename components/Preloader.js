import { useEffect, useRef } from "react";
import FlagAnimation from "@/components/rakhi-animation.json";
import Image from "next/image";
import dynamic from 'next/dynamic';

const Lottie = dynamic(() => import('lottie-web'), { ssr: false });

const Preloader = () => {
  const animationContainerRef = useRef(null); // Create a ref to hold the animation container

  useEffect(() => {
    // Check if the animation is already loaded in the container
    if (!animationContainerRef.current) {
      // Load the animation only if it hasn't been loaded yet
      const container = document.querySelector('#react-logo');
      animationContainerRef.current = container; // Save the container reference

      if (container) {
        Lottie.loadAnimation({
          container: container,
          animationData: FlagAnimation,
        });
      }
    }
  }, []); // Empty dependency array ensures this effect runs only once

  return (
    <div className="preloader">
      <Image
        src="/img/logo.png"
        width={200}
        height={38}
        alt="k. raheja realty"
      />
      <div className="react-loader-outer">
        <div id="react-logo" />
      </div>
      <span>Raksha Bandhan - The&nbsp;Festival of Sibling&nbsp;Bond</span>
    </div>
  );
};

export default Preloader;
