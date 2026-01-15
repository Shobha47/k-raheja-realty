// import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Image from "next/image";
import Head from "next/head";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faArrowLeft,
  faLeaf,
} from "@fortawesome/free-solid-svg-icons";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox.css";
import "swiper/css";
import "swiper/css/pagination";
import MySwiper from "@/components/MySwiperEight";

function Awards() {
  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>Awards &amp; Media - K Raheja Realty</title>
        <meta
          name="description"
          content="K Raheja Realty Awards &amp; Industry Expert&#039;s Recognitions | Glimpse of Media coverage and Publications of K Raheja Realty"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/awards-media"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Awards &amp; Media" />
        <meta
          property="og:description"
          content="K Raheja Realty Awards &amp; Industry Expert&#039;s Recognitions | Glimpse of Media coverage and Publications of K Raheja Realty"
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/awards-media"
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
      {/* <InnerImageBanner
        imgurl="/img/awards/banner.jpg"
        maintitle="Awards & Media"
        subtitle=""
      /> */}
      <MySwiper maintitle="Awards & Media" subtitle="" config="" oc="">
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/awards/banner.webp"
            alt="awards"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/awards/banner1.webp"
            alt="awards"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/awards/banner2.webp"
            alt="awards"
          />
        </SwiperSlide>
      </MySwiper>
      <div className="section awards-section">
        <div className="container">
          <div className="container_inner mb30 mb0-m">
            <h1>Awards</h1>
          </div>
  {/* <div className="container_inner">
            <div className="awards-col-2">
              <div className="img">
               
                    <a
                  href="/img/awards/1.jpg"
                  data-fancybox="Best Quality Assurance Award"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img
                  src="/img/awards/1.jpg"
                  alt="best quality assurance award"
                />
                </a>
              </div>
            </div>
            <div className="awards-col-2">
              <div className="img">
                 <a
                  href="/img/awards/2.jpg"
                  data-fancybox="Best Project Of The Year - Residential"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                <img src="/img/awards/2.jpg" alt="best project of the year - residential" />
                </a>   
              </div>
            </div>
          </div>*/}
  
  {/*Desktop Award Section */}
  <div className="container_inner pc">
            
            <div className="awards-col-4">
              <div className="img">
               
                    <a
                  href="/img/awards/new2-d.jpg"
                  data-fancybox="Ultra Luxury Residential Project Of The Year"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/awards/new2-d.jpg" alt="Ultra Luxury Residential Project Of The Year" />
                </a>
              </div>
            </div>
            <div className="awards-col-4">
              <div className="img">
                 <a
                  href="/img/awards/new1-d.jpg"
                  data-fancybox="Mid Day Maharashtra Gaurav Awards"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/awards/new1-d.jpg" alt="Mid Day Maharashtra Gaurav Awards" />
                </a>
              </div>
            </div>
            <div className="awards-col-4">
              <div className="img">
                 <a
                  href="/img/awards/awd5-d.webp"
                  data-fancybox="Retail Icons Of India"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/awards/awd5-d.webp" alt="Retail Icons Of India" />
                </a>
              </div>
            </div>  
             <div className="awards-col-4">
              <div className="img">
                 <a
                  href="/img/awards/awd1-d.webp"
                  data-fancybox="25 Years Of Grattitude"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/awards/awd1-d.webp" alt="25 Years Of Grattitude" />
                </a>
              </div>
            </div> 

            <div className="awards-col-4">
              <div className="img">
                 <a
                  href="/img/awards/awd2-d.webp"
                  data-fancybox="Tree Planting Award By BMC 2018"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/awards/awd2-d.webp" alt="Tree Planting Award By BMC 2018" />
                </a>
              </div>
            </div> 

            <div className="awards-col-4">
              <div className="img">
                 <a
                  href="/img/awards/awd3-d.webp"
                  data-fancybox="National Society Of The Friends Of The Trees"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                   <img src="/img/awards/awd3-d.webp" alt="National Society Of The Friends Of The Trees" />
                </a>
              </div>
            </div>

            <div className="awards-col-4">
              <div className="img">
                 <a
                  href="/img/awards/awd4-d.webp"
                  data-fancybox="Tree Planting Award By BMC 2017"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                   <img src="/img/awards/awd4-d.webp" alt="Tree Planting Award By BMC 2017" />
                </a>
              </div>
            </div>

            <div className="awards-col-4">
                <div className="img">
                   <a
                    href="/img/awards/awd6.webp"
                    data-fancybox="Hotel Conrad Pune"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/awards/awd6.webp" alt="Hotel Conrad Pune" />
                  </a>
                </div>
              </div> 
                      
               <div className="awards-col-4">
                  <div className="img">
                     <a
                      href="/img/awards/award-new11.webp"
                      data-fancybox="IIIA Awards"
                      fancybox-share="true"
                      buttons={["zoom", "share", "fullScreen", "download", "close"]}
                    >
                      <img src="/img/awards/award-new11.webp" alt="IIIA Awards" />
                    </a>
                  </div>
              </div> 
            <div className="awards-col-4">
              <div className="img">
               
                    <a
                  href="/img/awards/award-new9.webp"
                  data-fancybox="Best Quality Assurance Award"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img
                  src="/img/awards/award-new9.webp"
                  alt="Best Quality Assurance Award"
                />
                </a>
              </div>
            </div>
            <div className="awards-col-4">
              <div className="img">
                 <a
                  href="/img/awards/award-new10.webp"
                  data-fancybox="Best Project Of The Year - Residential"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                <img src="/img/awards/award-new10.webp" alt="Best Project Of The Year - Residential" />
                </a>   
              </div>
            </div>
            <div className="awards-col-4">
              <div className="img">
                 <a
                  href="/img/awards/award-new12.webp"
                  data-fancybox="15th Realty + Conclave & Excellence Awards 2023"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                <img src="/img/awards/award-new12.webp" alt="15th Realty + Conclave & Excellence Awards 2023" />
                </a>   
              </div>
            </div>
      </div> 
  
  {/*End Desktop Award Section */}
  
          {/* <div className="container_inner">
            <div className="awards-col-3">
              <div className="img">
                <img src="/img/awards/3.jpg" />
              </div>
            </div>
            <div className="awards-col-3">
              <div className="img">
                <img src="/img/awards/4.jpg" />
              </div>
            </div>
            <div className="awards-col-3">
              <div className="img">
                <img src="/img/awards/5.jpg" />
              </div>
            </div>
          </div> */}
  {/*Mobile Award Section */}
          <div className="container_inner mob">
            <Swiper
              modules={[Navigation, Autoplay]}
              slidesPerView="auto"
              slideToScroll={1}
              navigation={{
                prevEl: ".btn_pre3",
                nextEl: ".btn_nxt3",
              }}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
              }}

              className="pro_slider"
            >
             <SwiperSlide className="slider__card">
                <div className="img">
                  <a
                  href="/img/awards/new2-m.jpg"
                  data-fancybox="Ultra luxury residential project of the year"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]} >
                  <img src="/img/awards/new2-m.jpg" alt="Ultra luxury residential project of the year" />
                    </a>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="img">
                  <a
                  href="/img/awards/new1-m.jpg"
                  data-fancybox="Mid day maharashtra gaurav awards"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]} >
                  <img src="/img/awards/new1-m.jpg" alt="Mid day maharashtra gaurav awards" />
                    </a>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="img">
                  <a
                  href="/img/awards/awd5-d.webp"
                  data-fancybox="Retail icons of india"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]} >
                  <img src="/img/awards/awd5-d.webp" alt="Retail icons of india" />
                    </a>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="img">
                  <a
                  href="/img/awards/awd1-d.webp"
                  data-fancybox="25 Years of grattitude"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]} >
                  <img src="/img/awards/awd1-d.webp" alt="25 Years of grattitude" />
                    </a>
                </div>
              </SwiperSlide>
              
              
              <SwiperSlide className="slider__card">
                <div className="img">
                <a
                  href="/img/awards/awd2-m.webp"
                  data-fancybox="Tree planting award by BMC"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]} >
                  <img src="/img/awards/awd2-m.webp" alt="Tree planting award by BMC" />
                    </a>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="img">
                  <a
                  href="/img/awards/awd3-m.webp"
                  data-fancybox="National society of the friends of the trees"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]} >
                  <img src="/img/awards/awd3-m.webp" alt="National society of the friends of the trees" />
                    </a>   
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="img">
                  <a
                  href="/img/awards/awd4-m.webp"
                  data-fancybox="Tree planting award by BMC"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]} >
                  <img src="/img/awards/awd4-m.webp" alt="Tree planting award by BMC" />
                    </a>  
                </div>
              </SwiperSlide>

              <SwiperSlide className="slider__card">
                <div className="img">
                   <a
                  href="/img/awards/awd6.webp"
                  data-fancybox="Hotel conrad pune"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]} >
                  <img src="/img/awards/awd6.webp" alt="Hotel conrad pune" />
                    </a>
                </div>
              </SwiperSlide>

              
              <SwiperSlide className="slider__card">
                <div className="img">
                  <a
                  href="/img/awards/award-new9.webp"
                  data-fancybox="Best quality assurance award"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]} >
                  <img src="/img/awards/award-new9.webp" alt="Best quality assurance award" />
                    </a>  
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="img">
                   <a
                  href="/img/awards/award-new10.webp"
                  data-fancybox="Best project of the year - Residential"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/awards/award-new10.webp" alt="Best project of the year - Residential" />
                    </a>   
                </div>
              </SwiperSlide>

              <SwiperSlide className="slider__card">
                <div className="img">
                  <a
                  href="/img/awards/award-new11.webp"
                  data-fancybox="IIIA awards"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]} >
                  <img src="/img/awards/award-new11.webp" alt="IIIA awards" />
                    </a>
                </div>
              </SwiperSlide>
                    
              <SwiperSlide className="slider__card">
                <div className="img">
                   <a
                  href="/img/awards/award-new12.webp"
                  data-fancybox="15th Realty + Conclave & excellence awards 2023"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/awards/award-new12.webp" alt="15th Realty + Conclave & excellence awards 2023" />
                    </a>   
                </div>
              </SwiperSlide>

              <div className="slider__nav">
                <div className="slider__nav-button mr-16">
                  <a className="btn_pre btn_pre3">
                    <FontAwesomeIcon icon={faArrowLeft} />
                  </a>
                </div>
                <div className="slider__nav-button">
                  <a className="btn_nxt btn_nxt3">
                    <FontAwesomeIcon icon={faArrowRight} />
                  </a>
                </div>
              </div>
            </Swiper>
          </div>
          <div className="container_inner mt40 mt20-m mb30 mb20-m">
           
            <h1>
              Featured in <span>the news</span>
            </h1>
          </div>
          <div className="container_inner">
           
            <Swiper
              modules={[Navigation, Autoplay]}
              slidesPerView="auto"
              slideToScroll={1}
              navigation={{
                prevEl: ".btn_pre",
                nextEl: ".btn_nxt",
              }}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
              }}
              loop={false}
              breakpoints={{
                200: {
                  loop: true,
                },
                640: {
                  loop: false,
                },
              }}
              className="pro_slider"
            >
              <SwiperSlide className="slider__card">
                <Link
                  className="cards__item-link"
                  href="https://www.freepressjournal.in/analysis/outlook-for-residential-real-estate-in-the-post-pandemic-era"
                  target="_blank"
                >
                  <div className="cards__img">
                    <Image
                      src="/img/awards/news-1.webp"
                      fill
                      sizes="100vw"
                      alt="news"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards__title">
                      <h3>
                        Outlook for residential real estate in the post-pandemic
                        era
                      </h3>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <Link
                  className="cards__item-link"
                  href="https://www.mid-day.com/brand-media/article/key-points-to-be-considered-while-investing-in-real-estate-23240312"
                  target="_blank"
                >
                  <div className="cards__img">
                    <Image
                      src="/img/awards/news-2.webp"
                      fill
                      sizes="100vw"
                      alt="news"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards__title">
                      <h3>
                        Key points to be considered while investing in Real
                        Estate
                      </h3>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <Link
                  className="cards__item-link"
                  href="https://www.indiaretailing.com/2022/02/07/latest-news/the-scope-for-innovation-for-retail-shopping-experience-is-limitless-sandeep-raheja-chairman-k-raheja-realty/"
                  target="_blank"
                >
                  <div className="cards__img">
                    <Image
                      src="/img/awards/news-3.webp"
                      fill
                      sizes="100vw"
                      alt="news"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards__title">
                      <h3>
                        The scope for Innovation for Retail Shopping Experience
                        is Limitless&#39;: Sandeep Raheja, Chairman, K Raheja
                        Realty
                      </h3>
                    </div>
                  </div>
                </Link>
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

export default Awards;
