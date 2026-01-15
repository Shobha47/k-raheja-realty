import Image from "next/image";
import { Parallax } from "react-scroll-parallax";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox.css";
import { SwiperSlide } from "swiper/react";
import MySwiper from "@/components/MySwiperEight";
import Head from "next/head";

function RamadaPlaza() {
  return (
    <div className="page_main">
      <Head>
        <meta name="robots" content="noindex" />
        <title>
          Best Luxury Hotel in Mumbai - Ramada Plaza Palm Grove, Mumbai by K
          Raheja Realty
        </title>
        <meta
          name="description"
          content="Ramada Plaza Palm Grove in Mumbai is among the luxury hotels in India. K Raheja Realty are developers and owners of luxury hotels all over India"
        />
        <meta
          name="keywords"
          content="hotels, hotel in mumbai, best hotels, ramada hotel, ramada mumbai, luxury hotels, hotels india, ramada plaza palm grove mumbai, ramada plaza mumbai"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/ramada-plaza-palm-grove-mumbai"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Ramada Plaza Palm Grove, Mumbai" />
        <meta
          property="og:description"
          content="Ramada Plaza Palm Grove in Mumbai is among the luxury hotels in India. K Raheja Realty are developers and owners of luxury hotels all over India"
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/ramada-plaza-palm-grove-mumbai"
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
      <MySwiper
        maintitle="Ramada Plaza by Wyndham Palm&nbsp;Grove, Mumbai"
        subtitle="A tranquil luxury hotel for business or leisure travelers"
        config=""
        oc=""
      >
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/ramada/banner.webp"
            alt="ramada plaza banner 1"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/ramada/banner1.webp"
            alt="ramada plaza room"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/ramada/banner2.webp"
            alt="ramada plaza banner 3"
          />
        </SwiperSlide>
      </MySwiper>
      <div className="section about_page2">
        <div className="container">
          <div className="container_inner">
            <div className="col_50 abt-txt">
              <h2>
                Ramada Plaza <span>by Wyndham Palm Grove, Mumbai</span>
              </h2>
              <div className="img mob">
                <img
                  src="/img/hospitality/ramada/about1.webp"
                  alt="ramada plaza 1"
                />
              </div>
              <p>
                Offering easy access to the city center and a short drive from
                premier business areas, Ramada Plaza by Wyndham Palm Grove
                Mumbai is a tranquil luxury hotel for business or leisure
                travelers that delivers an experience, ambiance, and service
                that are warm, welcoming, professional, and passionate.
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-1} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/ramada/about1.webp"
                    alt="ramada plaza 1"
                  />
                </div>
              </Parallax>
            </div>
          </div>
          <div className="container_inner hos_col">
            <div className="col_50 img-50 pc">
              <Parallax speed={-1} translateX={["-200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/ramada/about2.webp"
                    alt="ramada plaza bar and dining"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/hospitality/ramada/about2.webp"
                  alt="ramada plaza bar and dining"
                />
              </div>
            </div>
            <div className="col_50 abt-txt">
              <p>
                Standing majestically on the shoreline of Juhu Beach, this
                luxury hotel in a picturesque location provides luxurious and
                pleasant accommodations with generous and well-equipped
                workstations. With a beautiful and contemporary facade, it is
                furnished with 115 guest rooms, well-appointed business spaces,
                and an opulent rooftop (a popular venue for weddings); Ramada
                Plaza by Wyndham Palm Grove Mumbai is an urban retreat that
                welcomes you to luxurious living. There&#39;s something for
                everyone at our luxury hotel, including eclectic dining
                featuring local and international cuisine and a plethora of
                unique experiences.
              </p>
            </div>
          </div>
          <div className="container_inner hos_col reverse">
            <div className="col_50 abt-txt">
              <p>
                Savor your taste buds with diverse, delicious, and memorable
                dining options at the best fine dining eateries like the
                Oriental Bowl, enjoy freshly brewed coffee at the Tangerine Café
                – the 24-hour multi-cuisine coffee shop or relax and loosen up
                with signature drinks at the Shooter&#39;s Bar.
              </p>
              <p>
                Raise your delight quotient a few notches higher with serene
                ocean views, keep up with your fitness goals at our fully
                equipped gymnasium, or get pampered with a makeover at
                Reflections- A unisex salon. Etch the best memories of the city
                at our seaside luxury hotel- Ramada Plaza by Wyndham Palm Grove
                Mumbai
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/ramada/about3.webp"
                    alt="ramada plaza reception"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/hospitality/ramada/about3.webp"
                  alt="ramada plaza reception"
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
                    href="/img/hospitality/ramada/gallery1.webp"
                    data-fancybox="ramada plaza swimming pool"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/ramada/gallery1.webp" alt="ramada plaza swimming pool" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/ramada/gallery2.webp"
                    data-fancybox="ramada plaza dining hall"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/ramada/gallery2.webp" alt="ramada plaza dining hall" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/ramada/gallery3.webp"
                    data-fancybox="ramada plaza lobby"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/ramada/gallery3.webp" alt="ramada plaza lobby" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/ramada/gallery4.webp"
                    data-fancybox="ramada plaza dining hall 2"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/ramada/gallery4.webp" alt="ramada plaza dining hall 2" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/ramada/gallery5.jpg"
                    data-fancybox="ramada plaza gallery 5"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/ramada/gallery5.jpg" alt="ramada plaza gallery 5" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/ramada/gallery6.jpg"
                    data-fancybox="ramada plaza conference hall"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/ramada/gallery6.jpg" alt="ramada plaza conference hall" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/ramada/gallery7.jpg"
                    data-fancybox="ramada plaza gallery 7"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/ramada/gallery7.jpg" alt="ramada plaza gallery 7" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/ramada/gallery8.jpg"
                    data-fancybox="ramada plaza sea view"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/ramada/gallery8.jpg" alt="ramada plaza sea view" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/ramada/gallery9.webp"
                    data-fancybox="ramada plaza gym treadmill"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/ramada/gallery9.webp" alt="ramada plaza gym treadmill" />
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

export default RamadaPlaza;
