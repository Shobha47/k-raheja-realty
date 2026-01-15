import InnerImageBanner from "@/components/ui/InnerImageBanner";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import Head from "next/head";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";

function CommercialCompleted() {
  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>
          Commercial Projects & IT Parks by K Raheja Realty
        </title>
        <meta
          name="description"
          content="K Raheja Realty a top real estate developer and builder in Mumbai, offers a wide range of commercial properties, complexes, and offices. Contact us."
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/commercial-completed-projects"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Commercial Projects & IT Parks by K Raheja Realty" />
        <meta
          property="og:description"
          content="K Raheja Realty a top real estate developer and builder in Mumbai, offers a wide range of commercial properties, complexes, and offices. Contact us."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/commercial-completed-projects"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="1 minute" />
      </Head>
      <InnerImageBanner
        imgurl="/img/commercial/completed/banner.jpg"
        maintitle="Completed Commercial Projects"
        subtitle=""
        alttags="commercial property malad east"
      />
      <div className="section completed_sec">
        <div className="container">
          <div className="container_inner">
            <h2>
              Completed <span>Commercial&nbsp;Projects</span>
            </h2>
            <Swiper
              modules={[Navigation, Autoplay]}
              slidesPerView="auto"
              slideToScroll={1}
              navigation={{
                prevEl: ".btn_pre",
                nextEl: ".btn_nxt",
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              className="pro_slider"
            >
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/commercial/completed/infinity4-me.webp"
                      alt="infinity 4, malad east"
                      fill
                      sizes="(max-width: 600px) 100vw, 500px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Malad East</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Infinity 4</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/commercial/completed/Infinity21-me.webp"
                      alt="infinity 21, malad east"
                      fill
                      sizes="(max-width: 600px) 100vw, 500px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Malad East</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Infinity 21</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/commercial/completed/plamspring-center-mw.webp"
                      alt="palmspring centre, malad west"
                      fill
                      sizes="(max-width: 600px) 100vw, 500px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Malad West</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Palmspring Centre</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/commercial/completed/interface-mw.webp"
                      alt="interface, malad west"
                      fill
                      sizes="(max-width: 600px) 100vw, 500px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Malad West</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Interface</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/commercial/completed/interface7-mw.webp"
                      alt="interface 7, malad west"
                      fill
                      sizes="(max-width: 600px) 100vw, 500px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Malad West</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Interface 7</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/commercial/completed/interface16-mw.webp"
                      alt="interface 16, malad west"
                      fill
                      sizes="(max-width: 600px) 100vw, 500px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Malad West</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Interface 16</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/commercial/completed/raheja-plaza-ghatkopar.webp"
                      alt="raheja plaza, ghatkopar east"
                      fill
                      sizes="(max-width: 600px) 100vw, 500px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Ghatkopar East</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Raheja Plaza</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <div className="slider__nav">
                <div className="slider__nav-button mr-16">
                  <a className="btn_pre">
                    <FontAwesomeIcon icon={faArrowLeft} />
                  </a>
                </div>
                <div className="slider__nav-button">
                  <a className="btn_nxt">
                    <FontAwesomeIcon icon={faArrowRight} />
                  </a>
                </div>
              </div>
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CommercialCompleted;
