
import Head from "next/head";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faPlay,
  faArrowLeft,
  faTrophy,
  faDownload,
  faLocation,
  faArrowsUpDownLeftRight,
} from "@fortawesome/free-solid-svg-icons";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper";
import "swiper/css";
import { Parallax } from "react-scroll-parallax";
import Accordion from "@/components/ui/Accordion";
import MySwiper from "@/components/MySwiperEight";
import BroFormModal from "@/components/ui/BroFormModal";
import { ElfsightWidget } from "react-elfsight-widget";
import Link from "next/link";
//import AKCModal from "@/components/ui/AKCModal";
 
function RahejaTowerT() {
  
  const accordionData = [
    {
      title: "Where can I find a 2 or 1 BHK near me for sale?",
      content: (
        <div>
          <p>
            If you are interested in buying a ready-to-move-in 2 or 1 BHK in Malad, the newly launched
            Tower &#39;T&#39; at Raheja Residency, Malad East, would be a good choice. It is located in the sought-
            after Dindoshi neighbourhood which has great infrastructure and is well-connected by road and
            rail. The property itself features top-of-the-line amenities which can help you lead a luxurious
            lifestyle. However, if you are looking for 3* or <b>2BHK flats in Malad West</b>, <a href="https://www.krahejarealty.com/raheja-interface-heights-malad-west">Raheja Interface
            Heights</a> is the perfect residential complex to discover your new home.
          </p>
              
          <p><span className="footnote">* Available at Interface Heights.</span></p>
        </div>
      ),
    },
    {
      title: "Is the construction of Tower ‘T’ at Raheja Residency complete?",
      content: (
        <div>
          <p>
            Yes, the construction of Tower &#39;T&#39; at <a href="https://www.krahejarealty.com/blog/benefits-of-owning-a-1-and-2-bhk-flat-in-mumbai-at-raheja-residency-malad-east">Raheja Residency Malad East</a> is complete. It is an OC-
            received building offering ready-possession 2 &amp; 1 BHK homes.
          </p>
        </div>
      ),
    },
    {
      title: "What is the 2 or 1 BHK flat in Mumbai price?",
      content: (
        <div>
          <p>
            At Raheja Residency&#39;s Tower &#39;T&#39; in Malad East, you can buy ready-possession 1 &amp; 2BHK
            homes starting from ₹ 1.35 cr. ++ (No GST).
          </p>
        </div>
      ),
    },
    {
      title: "Does the project include a clubhouse?",
      content: (
        <div>
          <p>
            Yes. Tower &#39;T&#39; has plenty of amenities for the residents to indulge in, including an OC-received clubhouse.
          </p>
        </div>
      ),
    },
    {
      title: "Is there a dedicated parking facility available at Tower ‘T’?",
      content: (
        <div>
          <p>     
            Yes, Tower &#39;T&#39; provides ample car parking space for its residents. This dedicated facility covers stilt + 3 levels.
          </p>
        </div>
      ),
    },
     {
      title: "What is the advantage of buying a flat in an OC-received project?",
      content: (
        <div>
          <p>
            OC stands for &#39;Occupancy Certificate&#39;. A project with <b>OC received</b> implies that the local
            municipal authority deems its construction complete and safe for occupation. Since Tower &#39;T&#39; at
            Raheja Residency is an OC-received property, you can avail immediate possession of your 2 or
            1 BHK apartment here. A ready-possession home means you can move into it without having to
            endure long waiting periods!
          </p>
        </div>
      ),
    },
    {
      title: "Why should I buy my dream 2 or 1 BHK flat in Mumbai with K Raheja Realty?",
      content: (
        <div>
          <p>
              K Raheja Realty is Mumbai&#39;s <a href="https://www.krahejarealty.com/about-us-k-raheja-realty">trusted property developer</a> with a towering legacy of over 68 years.
              Over the decades, we have delivered many successful projects which have met the needs of
              our clients efficiently, granting them the lifestyles they deserve. With Tower &#39;T&#39; at Raheja
              Residency, we strive to offer the best ready-to-move 2 &amp; 1 BHK homes in Mumbai crafted with
              your contemporary tastes in mind. <a href="https://www.krahejarealty.com/contact-us">Contact us</a> for more information!
          </p>
        </div>
      ),
    },
  ];
 
  return (
    <div className="page_main">
      <Head>
        <title>
           K Raheja 1 & 2 BHK Flats in Malad East | OC Received
        </title>
        <meta
          name="description"
          content="K Raheja Realty’s Raheja Residency Malad East offers OC received, ready to move in 1 BHK & 2 BHK flats. 2BHK in Malad by top builder K Raheja Realty."
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/raheja-residency-malad-east"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="K Raheja 1 & 2 BHK Flats in Malad East | OC Received"
        />
        <meta
          property="og:description"
          content="K Raheja Realty’s Raheja Residency Malad East offers OC received, ready to move in 1 BHK & 2 BHK flats. 2BHK in Malad by top builder K Raheja Realty."
        />
        <meta
          name="keywords"
          content="homes, real estate, raheja residency, k raheja, real estate builders, real estate developer, raheja residency malad east, 1 bhk flat in malad east, 2bhk malad east, apartments in malad east, 2bhk flats in malad east, residential projects in malad east"
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/raheja-residency-malad-east"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="9 minutes" />
      </Head>
      <BroFormModal
        proname="Raheja Residency"
        brochureurl="https://www.krahejarealty.com/brochure/raheja-residency/E-Brochure_Raheja_Residency.pdf"
      />
      <MySwiper
        maintitle=""
        subtitle=""
        config=""
        oc=""
        useAltBg={true} // Pass this prop to use 'cover_bg_t'
        className="pc"
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image pc"
            src="/img/residential-projects/ongoing/raheja-residency/tower-t/slider1.jpeg"
            fill
            sizes="100vw"
            alt="tower t"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
 
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image pc"
            src="/img/residential-projects/ongoing/raheja-residency/tower-t/slider2.webp"
            fill
            sizes="100vw"
            alt="raheja residency tower t"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image pc"
            src="/img/residential-projects/ongoing/raheja-residency/tower-t/slider3.webp"
            fill
            sizes="100vw"
            alt="raheja residency tower t"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
            <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image pc"
            src="/img/residential-projects/ongoing/raheja-residency/tower-t/slider4.webp"
            fill
            sizes="100vw"
            alt="raheja residency tower t"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
            <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image pc"
            src="/img/residential-projects/ongoing/raheja-residency/tower-t/slider5.webp"
            fill
            sizes="100vw"
            alt="raheja residency tower t"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
      </MySwiper> 

    <MySwiper
        maintitle=""
        subtitle=""
        config=""
        oc=""
        useAltBg={true} // Pass this prop to use 'cover_bg_t'
        className="mob"
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image mob"
            src="/img/residential-projects/ongoing/raheja-residency/tower-t/slider-mob1.webp"
            fill
            sizes="100vw"
            alt="tower t"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
 
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image mob"
            src="/img/residential-projects/ongoing/raheja-residency/tower-t/specification-tower-t.webp"
            fill
            sizes="100vw"
            alt="raheja residency tower t"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image mob"
            src="/img/residential-projects/ongoing/raheja-residency/tower-t/slider-mob3.webp"
            fill
            sizes="100vw"
            alt="raheja residency tower t"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
            <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image mob"
            src="/img/residential-projects/ongoing/raheja-residency/tower-t/slider-mob4.webp"
            fill
            sizes="100vw"
            alt="raheja residency tower t"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
            <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image mob"
            src="/img/residential-projects/ongoing/raheja-residency/tower-t/slider-mob5.webp"
            fill
            sizes="100vw"
            alt="raheja residency tower t"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
            <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image mob"
            src="/img/residential-projects/ongoing/raheja-residency/tower-t/about-tower-t.webp"
            fill
            sizes="100vw"
            alt="raheja residency tower t"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
      </MySwiper> 
 
{/*      <div className="vector">
            <img
              src="img/residential-projects/ongoing/raheja-residency/tower-t/malad-tower-t.png"
              alt="Tower T"
            />
      </div>*/}
 
      <div className="section proj_about1_sec">
        <div className="container">
          <div className="container_inner">
            <div className="proj_abot_inner">
              <h2 className="pc">
                READY-POSSESSION {" "}
                <br />
                 
                1 & <span>2 BHK IN MALAD EAST
                </span>
                  <br />
                  OVERLOOKING THE DREAM GARDEN
                <br />
                  OC-RECEIVED | ₹ 1.35++ CR (NO GST)
              </h2>

              <h2 className="mob mt40">
                READY-POSSESSION {" "}
                <br />
                <span> 
                   1 & 2 BHK IN MALAD EAST
                </span>
                <br />
                  OVERLOOKING THE DREAM GARDEN
                  OC-RECEIVED | 
                  <br />
                  ₹ 1.35++ CR (NO GST)
              </h2>
              <p>
                The elite locality of Malad East just got an upgrade with Tower &#39;T&#39; at Raheja Residency, a brand
                new premium 20-storey tower by K Raheja Realty! Your search for the perfect ready-to-move-in
                1 &amp; <b>2 BHK flats</b> in Mumbai concludes at this magnificent destination. The fully OC-received
                building has everything you seek in modern homes: a functional and aesthetically appealing
                design, exclusive amenities, wide open green spaces - including the picturesque Dream Garden
                on the podium level - and much more.
              </p>
 
              <p>
                Situated in the highly coveted Dindoshi area, Tower &#39;T&#39; is surrounded by the city&#39;s finest
                infrastructure - from top schools and colleges to reputed hospitals, malls, commercial hubs, etc.
                Furthermore, the neighbourhood&#39;s connectivity within the suburbs and the rest of the city is
                pretty impressive too. Come, experience the joys of high-end living in the heart of Mumbai&#39;s
                suburbs like never before at Raheja Residency - Tower &#39;T&#39;. All you have to do is buy and move
                in!
              </p>
 
              <p>
                This exceptional property is designed to infuse every single aspect of your life with maximum
                comfort, absolute elegance, complete security, and unlimited happiness. Our 2 &amp; 1 BHK homes
                for sale in Mumbai will grant you all the conveniences you expect from a modern luxury abode,
                bringing the world to your doorstep. So what are you waiting for? Connect with our sales experts
                and book the home of your dreams today!
              </p>
 
            <div className="proj_abot_inner pc">
              <h2 className="main-title mt40 mt0-m">EXPLORE THE BEST 2 & <span>1 BHK FLATS</span> IN MUMBAI AT MALAD EAST</h2> 
              <p>
                  Every 2 &amp; 1 BHK flat in Mumbai at Tower &#39;T&#39; - Raheja Residency, Malad East, is thoughtfully
                  designed to provide maximum functionality and help you make the most out of every square
                  foot. From the smart design plan that allows you to make optimal use of the entire space, to the
                  strategic placement of windows that let ample sunlight and air flow into the house – these flats
                  are indeed an excellent choice for homebuyers. Moreover, these homes are equipped with high-
                  quality features and premium finishes for the most opulent look and feel.
              </p> 
              <p>
                    Tower &#39;T&#39; at Raheja Residency is yet another outstanding example of <a className="text-gold" href="https://www.krahejarealty.com/">K Raheja Realty</a>&#39;s
                    profound architectural expertise. Understanding the modern homebuyer&#39;s dreams and desires,
                    we have crafted the perfect 2 &amp; 1 BHK apartments in Malad East - using cutting-edge
                    technologies and sustainable construction techniques. Overlooking the lush and expansive
                    Dream Garden, Premium Tower &#39;T&#39; is the most beautiful residential paradise in Mumbai. So, buy
                    a <b>ready to move in</b> home with us and get instant happiness through instant possession!
              </p>
 
            </div>   

            <div className="proj_abot_inner mob">
              <h2 className="main-title mt40 mt0-m">EXPLORE THE BEST 2 & <span>1 BHK FLATS</span> IN MUMBAI AT MALAD EAST</h2> 
              <p>
                  Every 2 &amp; 1 BHK flat in Mumbai at Tower &#39;T&#39; - Raheja Residency, Malad East, is thoughtfully
                  designed to provide maximum functionality and help you make the most out of every square
                  foot. From the smart design plan that allows you to make optimal use of the entire space, to the
                  strategic placement of windows that let ample sunlight and air flow into the house – these flats
                  are indeed an excellent choice for homebuyers. Moreover, these homes are equipped with high-
                  quality features and premium finishes for the most opulent look and feel.
              </p> 
              <p>
                    Tower &#39;T&#39; at Raheja Residency is yet another outstanding example of <a className="text-gold" href="https://www.krahejarealty.com/">K Raheja Realty</a>&#39;s
                    profound architectural expertise. Understanding the modern homebuyer&#39;s dreams and desires,
                    we have crafted the perfect 2 &amp; 1 BHK apartments in Malad East - using cutting-edge
                    technologies and sustainable construction techniques. Overlooking the lush and expansive
                    Dream Garden, Premium Tower &#39;T&#39; is the most beautiful residential paradise in Mumbai. So, buy
                    a <b>ready to move in</b> home with us and get instant happiness through instant possession!
              </p>
            </div>  
 
            <div className="project_btn_container">
              <div className="project_btn">
                <a
                  href="https://www.youtube.com/embed/N6A-uxTBvsY"
                  data-fancybox="Project Video"
                >
                  <span className="btn_icn">
                    <FontAwesomeIcon icon={faPlay} />
                  </span>{" "}
                  <span>Project Video</span>
                </a>
              </div>
              <div className="project_btn pc">
                <a className="modal-btn3">
                  <span className="btn_icn">
                    <FontAwesomeIcon icon={faDownload} />
                  </span>{" "}
                  <span>Download Brochure</span>
                </a>
              </div>
              <div className="project_btn mob">
                <a className="modal-btn4">
                  <span className="btn_icn">
                    <FontAwesomeIcon icon={faDownload} />
                  </span>{" "}
                  <span>Download Brochure</span>
                </a>
              </div>
              <div className="project_btn">
                <a
                  href="/img/residential-projects/ongoing/raheja-residency/awards.jpg"
                  data-fancybox="Awards"
                >
                  <span className="btn_icn">
                    <FontAwesomeIcon icon={faTrophy} />
                  </span>{" "}
                  <span>Awards</span>
                </a>
              </div>
              {/*
              <div className="project_btn">
                <Link
                  href="https://walkthrough.krahejarealty.com/raheja-residency/"
                  target="_blank"
                  rel="nofollow"
                >
                  <span className="btn_icn">
                    <FontAwesomeIcon icon={faArrowsUpDownLeftRight} />
                  </span>{" "}
                  <span>Walkthrough</span>
                </Link>
              </div>
              */}
            </div>
          </div>
        </div>
      </div>
    </div>    
              
      <div className="section1">
      <div className="container">
      <div className="container_inner">
      {/* <iframe
      src="https://www.youtube.com/embed/eDCiutJhHGs"
      title="video player"
      // frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
      ></iframe>*/}
      <div class="video_banner1">
      <div class="video_cover1"><video playsInline={true} muted={true} loop={true} controls={true}>
      <source src="/video/k-raheja-t-tower.mp4" type="video/mp4" />
      </video></div>
      
      </div>
      </div>
      </div>
      </div>
              
      <div className="section proj_about2_sec">
        <div className="container_big">
          <div className="container_inner">
            <div className="proj_about2_inner">
              <div className="proj_about_left pc">
                <Parallax speed={-5} translateX={["-50px", "0px"]}>
                  <h3>
                      ABOUT TOWER &#039;T&#039; - <span>RAHEJA RESIDENCY, MALAD EAST</span>
                  </h3>
                  <p>
                    The marvellous architecture of Raheja Residency&#39;s Tower &#39;T&#39; is sure to impress one and all the
                    moment they set eyes on the building. Every single aspect of this project reflects K Raheja
                    Realty&#39;s astute craftsmanship, presenting a well-planned home design ideal for your family&#39;s
                    contemporary lifestyle. Replete with world-class amenities and overlooking the verdant green
                    Dream Garden, this residential complex offers you a holistic living experience all day, every day!
                  </p>
                  <p>
                    Tower &#39;T&#39; at Raheja Residency is located at the prestigious address of Dindoshi in Malad East, a
                    family-friendly neighbourhood housing the city&#39;s crème de la crème. Besides, the gated
                    community offers an added layer of safety through round-the-clock CCTV surveillance and 24x7
                    security staff to maintain vigilance on the premises. Apart from the robust security, the area
                    boasts stupendous social infrastructure and convenient public transportation facilities via road,
                    the local rail, and the metro. All these factors make your 1 or <a href="https://www.krahejarealty.com/residential-ongoing-projects">2 BHK</a> at Raheja Residency&#39;s
                    Tower &#39;T&#39; the finest residence in Mumbai!
                  </p>
                </Parallax>
              </div>
              <div className="proj_about_left mob">
                <h3 className="custom-font">
                  ABOUT RAHEJA RESIDENCY TOWER &#039;T&#039;
                </h3>
                <p>
                    The marvellous architecture of Raheja Residency&#39;s Tower &#39;T&#39; is sure to impress one and all the
                    moment they set eyes on the building. Every single aspect of this project reflects K Raheja
                    Realty&#39;s astute craftsmanship, presenting a well-planned home design ideal for your family&#39;s
                    contemporary lifestyle. Replete with world-class amenities and overlooking the verdant green
                    Dream Garden, this residential complex offers you a holistic living experience all day, every day!
                  </p>
                  <p>
                    Tower &#39;T&#39; at Raheja Residency is located at the prestigious address of Dindoshi in Malad East, a
                    family-friendly neighbourhood housing the city&#39;s crème de la crème. Besides, the gated
                    community offers an added layer of safety through round-the-clock CCTV surveillance and 24x7
                    security staff to maintain vigilance on the premises. Apart from the robust security, the area
                    boasts stupendous social infrastructure and convenient public transportation facilities via road,
                    the local rail, and the metro. All these factors make your 1 or <a href="https://www.krahejarealty.com/residential-ongoing-projects">2 BHK</a> at Raheja Residency&#39;s
                    Tower &#39;T&#39; the finest residence in Mumbai!
                  </p>
              </div>
              <div className="proj_about_right_t pc">
                <Parallax speed={-5} translateX={["100px", "0px"]}>
                  <div className="half_img_t">
                    <Image
                      src="/img/residential-projects/ongoing/raheja-residency/tower-t/about-tower-t.webp"
                      alt="raheja residency - g wing"
                      fill
                      sizes="(max-width: 800px) 400px, 350px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                </Parallax>
              </div>
              <div className="proj_about_right mob">
                <div className="half_img">
                  <Image
                    src="/img/residential-projects/ongoing/raheja-residency/tower-t/about-tower-t.webp"
                    alt="raheja residency - g wing"
                    fill
                    sizes="(max-width: 800px) 400px, 350px"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section proj_spec_sec bginsection">
        <div className="container_big">
          <h3>
            AMENITIES
          </h3>
          <div className="container_inner">
            <div className="proj_spec_inner">
              <Swiper
                modules={[Navigation, Autoplay]}
                slidesPerView={1}
                slideToScroll={1}
                navigation={{
                  prevEl: ".btn_pre2",
                  nextEl: ".btn_nxt2",
                }}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                loop={true}
                className="proj_spec_slider"
              >
                <SwiperSlide>
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/raheja-residency/tower-t/amenities1.webp"
                      className="slider_img"
                      alt="family in bedroom"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/raheja-residency/tower-t/amenities2.webp"
                      className="slider_img"
                      alt="bedroom furniture"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/raheja-residency/tower-t/amenities3.webp"
                      className="slider_img"
                      alt="family picnic"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/raheja-residency/tower-t/amenities4.webp"
                      className="slider_img"
                      alt="family in living room"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/raheja-residency/tower-t/amenities5.webp"
                      className="slider_img"
                      alt="couple dining"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/raheja-residency/tower-t/amenities6.webp"
                      className="slider_img"
                      alt="couple in balcony"
                    />
                  </div>
                </SwiperSlide>
              <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/raheja-residency/tower-t/amenities7.webp"
                      className="slider_img"
                      alt="couple in balcony"
                    />
                  </div>
                </SwiperSlide>
 
                <div className="slider__nav--left">
                  <div className="slider__nav-button--circle mr-8">
                    <button className="btn_pre2">
                      <FontAwesomeIcon icon={faArrowLeft} />
                    </button>
                  </div>
                  <div className="slider__nav-button--circle">
                    <button className="btn_nxt2">
                      <FontAwesomeIcon icon={faArrowRight} />
                    </button>
                  </div>
                </div>
              </Swiper>
            </div>
          </div>
          <div className="container_big">
            <div className="container_inner">
              <div className="spec_content medium-pt-128">
                <div className="spec_content_left pc">
                  <Parallax speed={-5} translateX={["-100px", "0px"]}>
                    <div className="img-respon spec-img_t">
                      <Image
                        src="/img/residential-projects/ongoing/raheja-residency/tower-t/specification-tower-t.webp"
                        alt="raheja residency, g wing"
                        fill
                        sizes="(max-width: 800px) 90vw, 563px"
                        style={{ objectFit: "cover", objectPosition: "center" }}
                      />
                    </div>
                  </Parallax>
                </div>
                <div className="spec_content_left mob">
                  <div className="img-respon spec-img">
                    <Image
                      src="/img/residential-projects/ongoing/raheja-residency/tower-t/specification-tower-t.webp"
                      alt="raheja residency, g wing"
                      fill
                      sizes="(max-width: 800px) 90vw, 563px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                </div>
                <div className="spec_content_right pc">
                  <Parallax speed={-1} translateX={["50px", "0px"]}>
                    <h3>Specification</h3>
                    <ul>
                      <li>
                        <Image
                          src="/img/residential-projects/area.png"
                          width={20}
                          height={20}
                          alt="size"
                        />{" "}
                        <span>Rera Carpet Area - 472 to 489 sq. ft.</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/bhk.png"
                          width={20}
                          height={20}
                          alt="bed"
                        />{" "}
                        <span>1 & 2 BHK</span>
                      </li>
                    </ul>
                    <h4>Amenities</h4>
                    <ul className="amenities_list">
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="Double Height Lobby"
                        />{" "}
                        <span>Double-Height Lobby</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Large Podium Garden (Dream Garden)</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Clubhouse (OC-Received)</span>
                      </li>
                            <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Indoor Games Hall</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Children&#039;s Play Area</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Swimming Pool</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Well-Equipped Gymnasium</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Large Landscaped Public Garden</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Ample Car Parking (Stilt + 3 basement levels)</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Designer Bathroom Fittings</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>High-Quality Interior Finishes</span>
                      </li>
 
                    </ul>
                    <h4>Address</h4>
                    <p>
                      Raheja Residency Complex,
                      <br />
                      Off General Arun Kumar Vaidya Marg,
                      <br />
                      Dindoshi, Malad East,
                      <br />
                      Mumbai – 400 097
                  </p>
                    <p className="locationlink">
                      <a
                        href="https://goo.gl/maps/Wr6aQ2sCe3w151rp6"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FontAwesomeIcon icon={faLocation} /> View on Google Map
                      </a>
                    </p>
                  </Parallax>
                </div>
                <div className="spec_content_right mob">
                  <h3>Specification</h3>
                  <ul>
                    <li>
                      <Image
                        src="/img/residential-projects/area.png"
                        width={20}
                        height={20}
                        alt="size"
                      />{" "}
                      <span>Rera Carpet Area - 472 to 489 sq. ft.</span>
                    </li>
                    <li>
                        <Image
                          src="/img/residential-projects/bhk.png"
                          width={20}
                          height={20}
                          alt="bed"
                        />{" "}
                        <span>1 & 2 BHK</span>
                      </li>
                    </ul>
                    <h4>Amenities</h4>
                    <ul className="amenities_list">
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="Double Height Lobby"
                        />{" "}
                        <span>Double-Height Lobby</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Large Podium Garden (Dream Garden)</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Clubhouse (OC-Received)</span>
                      </li>
                            <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Indoor Games Hall</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Children&#039;s Play Area</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Swimming Pool</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Well-Equipped Gymnasium</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Large Landscaped Public Garden</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Ample Car Parking (Stilt + 3 basement levels)</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Designer Bathroom Fittings</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>High-Quality Interior Finishes</span>
                      </li>
                  </ul>
                  <h4>Address</h4>
                  <p>
                    Raheja Residency Complex,
                      <br />
                      Off General Arun Kumar Vaidya Marg,
                      <br />
                      Dindoshi, Malad East,
                      <br />
                      Mumbai – 400 097
                  </p>
                  <p className="locationlink">
                    <FontAwesomeIcon icon={faLocation} />{" "}
                    <a
                      href="https://goo.gl/maps/Wr6aQ2sCe3w151rp6"
                      target="_blank"
                      rel="noreferrer"
                    >
                      View on Google Map.
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section floorplan_sec">
        <div className="container">
          <div className="container_inner">
            <h3>EXPANSIVE LAYOUTS THAT SYMBOLIZE EFFICIENCY</h3>
          </div>
          <div className="container_inner">
            <div className="floorplan_outer">
              <Swiper
                // install Swiper modules
                modules={[Autoplay, Pagination]}
                slidesPerView={1}
                pagination
                autoplay={{
                  delay: 4000,
                  disableOnInteraction: false,
                  speed: 1000,
                }}
              >
                <SwiperSlide>
                  <div className="single_floorplan">
                    <span 
                      href="/img/residential-projects/ongoing/raheja-residency/tower-t/floorplan1.jpg"
                        data-fancybox="Floorplan"
                        >
                      <img className="modal-btn-s1"
                        src="/img/residential-projects/ongoing/raheja-residency/tower-t/floorplan1.jpg"
                        alt="Raheja Tower T Floorplan 1"
                      />
                    </span>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="single_floorplan">
                    <span
                       href="/img/residential-projects/ongoing/raheja-residency/tower-t/floorplan2.jpg"
                         data-fancybox="Floorplan"
                    >
                      <img className="modal-btn-s2"
                        src="/img/residential-projects/ongoing/raheja-residency/tower-t/floorplan2.jpg"
                        alt="Raheja Tower T Floorplan 2"
                      />
                    </span>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="single_floorplan">
                    <span 
                       href="/img/residential-projects/ongoing/raheja-residency/tower-t/floorplan3.jpg"
                         data-fancybox="Floorplan"
                    >
                      <img className="modal-btn-s3"
                        src="/img/residential-projects/ongoing/raheja-residency/tower-t/floorplan3.jpg"
                        alt="Raheja Tower T Floorplan 3"
                      />
                    </span>
                  </div>
                </SwiperSlide>
              </Swiper>
 
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="container">
          <div className="container_inner">
            <div className="project_btn_container">
              <div className="project_btn">
                <a
                  href="/brochure/raheja-residency/EC-Raheja_Residency.pdf"
                  download
                >
                  <span className="btn_icn">
                    <FontAwesomeIcon icon={faDownload} />
                  </span>{" "}
                  <span>Environment Clearance Certificate</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
 
      <div className="section">
        <div className="container">
          <div className="container_inner">
            <h2>FAQs</h2>
          </div>
          <div className="container_inner">   
            <div className="accordion">
              {accordionData.map(({ title, content }) => (
                <Accordion titleac={title} contentac={content} key={title} />
              ))}
            </div>
          </div>
        </div>
      </div> 
 
      <div className="section con_sec">
        <div className="container_inner">
          <div className="container">
            <div className="container_inner">
              <h2>
                KEY LANDMARKS LOCATED NEAR
                <br />
                <span>RAHEJA RESIDENCY - TOWER &#039;T&#039;</span>
              </h2>
            </div>
          </div>
                    
          <div className="con_outer">
            <div className="con_box">
              <Image
                src="/img/residential-projects/conec/school.png"
                width={80}
                height={80}
                alt="schools"
              />
              <h3>Education</h3>
              <ul className="key-points">
                <li>Ryan International (1.2 Kms)</li>
                <li>Gokuldham High School & Jr. College (1.5 Kms)</li>
                <li>Yashodham High School & Jr. College (1.8 Kms)</li>
                <li>Oberoi International School (2.3 Kms)</li>
                <li>Vibgyor High School (2.3 Kms)</li>
                <li>Atharva College (8 Kms)</li>
              </ul>
            </div>
            <div className="con_box">
              <Image
                src="/img/residential-projects/conec/retail.png"
                width={80}
                height={80}
                alt="mall"
              />
              <h3>Retail & Commercial Hub</h3>
              <ul className="key-points">
                <li>Infinity IT Park (0.6 Kms)</li>
                <li>Gokuldham Market (1.2 Kms)</li>
                <li>Oberoi Mall (2 Kms)</li>
                {/* <li>Evershine Mall (1.2 Kms)</li> */}
                <li>Nirlon Knowledge Park (4.8 Kms)</li>
                <li>NESCO (5.4 Kms)</li>
              </ul>
            </div>
            <div className="con_box">
              <Image
                src="/img/residential-projects/conec/hospital.png"
                width={80}
                height={80}
                alt="hospitals"
              />
              <h3>Healthcare</h3>
              <ul className="key-points">
                <li>Jagruti Hospital (0.7 km)</li>
                <li>Gokuldham Medical Centre (1.4 Kms)</li>
                <li>Sai Kripa Hospital & ICU (4.6 Kms)</li>
                <li>Suvidha Hospital (5.7 Kms)</li>
                <li>Vivanta Hospital (5.8 Kms)</li>
                <li>Kapadia Multispecialty Hospital (7.5 Kms)</li>
              </ul>
            </div>

            <div className="con_box">
              <Image
                src="/img/residential-projects/conec/travel.png"
                width={80}     
                height={80}
                alt="train"
              />
              <h3>Travel</h3>
              <ul className="key-points">
                <li>Proposed Goregaon-Mulund Link Road (GMLR) Flyover - (0.35 Kms)</li>
                <li>Western Express Highway (2.6 Kms)</li>
                <li>Aarey Metro Station (2.6 Kms)</li>
                <li>Dindoshi Metro Station (3 Kms)</li>
                <li>International Airport (13 Kms)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RahejaTowerT;
