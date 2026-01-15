import InnerImageBanner from "@/components/ui/InnerImageBanner";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Head from "next/head";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";

function ResidentialCompleted() {
  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>
          Residential Projects in Mumbai & Pune - K Raheja Realty
        </title>
        <meta
          name="description"
          content="Completed Residential Projects of K Raheja Realty - Raheja Heights, Raheja Estate, Raheja Green, Raheja Nest, Raheja Gardens and many more."
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/residential-completed-projects"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Residential Projects in Mumbai & Pune - K Raheja Realty" />
        <meta
          property="og:description"
          content="Completed Residential Projects of K Raheja Realty - Raheja Heights, Raheja Estate, Raheja Green, Raheja Nest, Raheja Gardens and many more."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/residential-completed-projects"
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
        imgurl="/img/residential-projects/completed/banner.webp"
        maintitle="Completed Residential&nbsp;Projects"
        subtitle=""
        alttags="Completed Residential Projects"
      />
      <div className="section completed_sec">
        <div className="container">
          <div className="container_inner">
            <h2>
              Completed <span>Residential&nbsp;Projects</span>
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
              loop={true}
              className="pro_slider"
            >
              {/* <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <img src="/img/residential-projects/completed/palmspring-centre-malad-w.jpg" />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Malad West</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Palm Spring</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide> */}
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/residential-projects/completed/raheja-classique-aw.webp"
                      alt="Raheja Classique Building 3 and 5"
                      fill
                      sizes="(max-width: 600px) 100vw, 500px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Andheri West</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Raheja Classique</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/residential-projects/completed/raheja-heights-mw.webp"
                      alt="Interface Heights Malad West"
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
                      <h3>Interface Heights</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/residential-projects/completed/raheja-heights-me.webp"
                      alt="Raheja Heights"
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
                      <h3>Raheja Heights</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/residential-projects/completed/raheja-garden-pune.webp"
                      alt="Raheja Gardens"
                      fill
                      sizes="(max-width: 600px) 100vw, 500px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Pune</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Raheja Gardens</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/residential-projects/completed/palm-court-club-mw.webp"
                      alt="Palm Court Club"
                      fill
                      sizes="(max-width: 600px) 100vw, 500px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Malad (West)</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Palm Court Club</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/residential-projects/completed/raheja-easte-be.webp"
                      alt="Raheja Estate"
                      fill
                      sizes="(max-width: 600px) 100vw, 500px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Borivali East</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Raheja Estate</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/residential-projects/completed/plamspring-mw.webp"
                      alt="Palm Spring malad west"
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
                      <h3>Palm Spring</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <Image
                      src="/img/residential-projects/completed/rahejaa-garden-be.webp"
                      alt="Raheja Green"
                      fill
                      sizes="(max-width: 600px) 100vw, 500px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Borivali East</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Raheja Green</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              {/* <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <img src="/img/residential-projects/completed/raheja-plaza-ghatkopar-e.jpg" />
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
              </SwiperSlide> */}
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

export default ResidentialCompleted;
