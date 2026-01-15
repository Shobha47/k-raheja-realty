import Image from "next/image";
import { ParallaxBanner } from "react-scroll-parallax";

function BrightBanner(props) {
  let parallaximg = props.imgurl;
  return (
    <div className="img-banner">
      <div className="mob">
        <Image
          src={props.imgurl}
          className="slider_img"
          fill
          alt={props.alttags}
          sizes="(max-width: 600px) 100vw, 100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div className="banner_content">
          <h1>{props.maintitle}</h1>
          <h3>{props.subtitle}</h3>
        </div>
      </div>
      <ParallaxBanner
        className="banner pc proj_banner"
        layers={[
          {
            image: props.imgurl,
            alt: props.alttags,
            translateY: [0, 0],
            scale: [1, 1.1, "easeOutCubic"],
            shouldAlwaysCompleteAnimation: true,
          },
          {
            speed: 100,
            children: (
              <div>
                <div className="banner_content">
                  <h1>{props.maintitle}</h1>
                  <h3>{props.subtitle}</h3>
                </div>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}

export default BrightBanner;
