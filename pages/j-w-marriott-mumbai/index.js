// import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Image from "next/image";
import { Parallax } from "react-scroll-parallax";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox.css";
import { SwiperSlide } from "swiper/react";
import MySwiper from "@/components/MySwiperEight";
import Head from "next/head";

function JwMarriott() {
  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>
          J.W. Marriott - Luxury Hotel in Mumbai by Raheja Realty
        </title>
        <meta
          name="description"
          content="Indulge in opulence at J.W. Marriott, the epitome of luxury in Mumbai by K Raheja Realty. Unmatched elegance and world-class hospitality await."
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/j-w-marriott-mumbai"
        />
        <meta
          name="keywords"
          content="hotels, hotel in mumbai, best hotels, jw marriott mumbai, marriott mumbai, jw marriott juhu, luxury hotels, hotels india, marriott juhu"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="J.W. Marriott - Luxury Hotel in Mumbai by Raheja Realty"
        />
        <meta
          property="og:description"
          content="Indulge in opulence at J.W. Marriott, the epitome of luxury in Mumbai by K Raheja Realty. Unmatched elegance and world-class hospitality await."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/j-w-marriott-mumbai"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="2 minutes" />
      </Head>
      {/* <InnerImageBanner
        imgurl="/img/hospitality/jw-marriott/banner.jpg"
        maintitle="J.W. Marriott, Mumbai"
        subtitle="A palm-lined refuge for a blissful escape perfectly placed along the glittering Arabian Sea"
      /> */}
      <MySwiper
        maintitle="J.W. Marriott, Juhu"
        subtitle="A palm-lined refuge for a blissful escape perfectly placed along the glittering Arabian Sea"
        config=""
        oc=""
      >
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/jw-marriott/banner.webp"
            alt="J.W. Marriott, Juhu - banner 1"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/jw-marriott/banner1.webp"
            alt="J.W. Marriott, Juhu swimming pool"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/jw-marriott/banner2.webp"
            alt="J.W. Marriott, Juhu lavish swimming pool view"
          />
        </SwiperSlide>
      </MySwiper>
      <div className="section about_page2">
        <div className="container">
          <div className="container_inner">
            <div className="col_50 abt-txt">
              <h2>
                J.W. Marriott, <span>Juhu</span>
              </h2>
              <div className="img mob">
                <img
                  src="/img/hospitality/jw-marriott/about1.jpg"
                  alt="J.W. Marriott, Juhu 1"
                />
              </div>
              <p>
                Cradled in the heart of the city along the beach, offering
                breathtaking views of the sea, is a short drive from the
                airport; J.W. Marriott is a <a class="text-gold" href="https://www.krahejarealty.com/hospitality">5-star luxury hotel</a> considered a
                landmark in Mumbai. It underlines the superlative architectural
                and contemporary aspects of Mumbai city&#39;s cosmopolitan
                culture and modernism.
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/jw-marriott/about1.jpg"
                    alt="J.W. Marriott, Juhu 1"
                  />
                </div>
              </Parallax>
            </div>
          </div>
          <div className="container_inner hos_col">
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["-200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/jw-marriott/about2.webp"
                    alt="J.W. Marriott, Juhu 2"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/hospitality/jw-marriott/about2.webp"
                  alt="J.W. Marriott, Juhu 2"
                />
              </div>
            </div>
            <div className="col_50 abt-txt">
              <p>
                J.W. Marriott Juhu has 355 stylish rooms and suites, and every
                bit of it is sprinkled with superlative luxury. The magnificent
                views,  <a class="text-gold" href="https://www.krahejarealty.com/hospitality">world-class hospitality</a>, and services give you an
                impeccable staying experience. Connoisseurs of food can dive
                into fine dining experiences with outlets like Dashanzi- Asian
                cuisine; Lotus Café- all-day dining, Saffron-Indian Cuisine; and
                Reflections- the sea-facing bar.
              </p>
            </div>
          </div>
          <div className="container_inner hos_col reverse">
            <div className="col_50 abt-txt">
              <p>
                J.W. Marriott Juhu is fully equipped with a state-of-the-art
                fitness center and a saltwater pool. Guests can also enjoy
                rejuvenating massages and signature spa sessions at the Quan
                Spa.
              </p>
              <p>
                Frequented by celebrities and Bollywood luminaries, our eloquent
                luxury hotel J. W. Marriott, Juhu, is a palm-lined refuge for a
                blissful escape, perfectly placed along the glittering Arabian
                Sea.
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/jw-marriott/about3.jpg"
                    alt="J.W. Marriott, Juhu 3"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/hospitality/jw-marriott/about3.jpg"
                  alt="J.W. Marriott, Juhu 3"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section tile-gallery-sec bginsection">
        <div className="container-big">
          <div className="container_inner">
            <h2>Gallery</h2>
          </div>
          <div className="container_inner">
            <div className="tile-gallery light-box-gallery">

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/jw-marriott/gallery1.webp"
                    data-fancybox="J.W. Marriott, Juhu galllery 1"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/jw-marriott/gallery1.webp" alt="J.W. Marriott, Juhu galllery 1" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/jw-marriott/gallery2.jpg"
                    data-fancybox="J.W. Marriott, Juhu galllery 2"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/jw-marriott/gallery2.jpg" alt="J.W. Marriott, Juhu galllery 2" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/jw-marriott/gallery3.jpg"
                    data-fancybox="J.W. Marriott, Juhu dining"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/jw-marriott/gallery3.jpg" alt="J.W. Marriott, Juhu dining" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/jw-marriott/gallery4.jpg"
                    data-fancybox="J.W. Marriott, Juhu galllery 4"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/jw-marriott/gallery4.jpg" alt="J.W. Marriott, Juhu galllery 4" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/jw-marriott/gallery5.jpg"
                    data-fancybox="J.W. Marriott, Juhu galllery 5"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/jw-marriott/gallery5.jpg" alt="J.W. Marriott, Juhu galllery 5" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/jw-marriott/gallery6.jpg"
                    data-fancybox="J.W. Marriott, Juhu bedroom"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/jw-marriott/gallery6.jpg" alt="J.W. Marriott, Juhu bedroom" />
                  </a>
                </div>
                </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JwMarriott;
