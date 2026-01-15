import { useInView } from "react-intersection-observer";
import Image from "next/image";

const GrayscaleToColor = ({ colorImage, alttag }) => {
  const [ref, inView] = useInView({
    triggerOnce: false, // Remove triggerOnce to allow repeated transitions
    rootMargin: "0px 0px -50% 0px", // Adjust rootMargin as per your requirement
  });

  const transitionDuration = 0.6; // Define the duration of the grayscale to color transition (in seconds)

  const getFilterValue = () => {
    // Calculate the grayscale percentage based on the inView status
    return inView ? "grayscale(0%)" : "grayscale(100%)";
  };

  return (
    <div ref={ref} className="grayscale-to-color">
      <Image
        src={colorImage}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        alt={alttag}
        style={{
          objectFit: "cover",
          objectPosition: "center",
          filter: getFilterValue(),
          transition: `filter ${transitionDuration}s ease`,
        }}
      />
      {/* <img
        src={colorImage}
        alt="Image"
        style={{
          filter: getFilterValue(),
          transition: `filter ${transitionDuration}s ease`,
        }}
      /> */}
      <style jsx>{`
        .grayscale-to-color {
          width: 100%;
          height: 100%;
          position: relative;
        }
        .grayscale-to-color img {
          width: 100%;
          height: auto;
        }
      `}</style>
    </div>
  );
};

export default GrayscaleToColor;
