import Image from "next/image";
import { ParallaxBanner } from "react-scroll-parallax";

function InnerImageBanner(props) {
  let parallaximg = props.imgurl;
  return (
    <div className="img-banner">
      <div className="mob">
        <Image
          src={props.imgurl}
          className="slider_img"
          fill
          sizes="(max-width: 600px) 100vw, 100vw"
          alt={props.alttags}
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div className="cover_bg"></div>
        <div className="banner_content">
          <h1>{props.maintitle}</h1>
          <h2>{props.subtitle}</h2>
        </div>
      </div>
      <ParallaxBanner
        className="banner pc proj_banner"
        alt={props.alttags}
        layers={[
          {
            image: props.imgurl,
            translateY: [0, 0],
            scale: [1, 1.1, "easeOutCubic"],
            shouldAlwaysCompleteAnimation: true,
            alt: props.alttags,
          },
          {
            speed: 100,
            children: (
              <div>
                <div className="cover_bg"></div>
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

export default InnerImageBanner;
