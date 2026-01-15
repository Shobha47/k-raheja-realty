import Head from "next/head";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faPlay,
  faArrowLeft,
  faDownload,
  faLocation,
  faArrowsUpDownLeftRight,
} from "@fortawesome/free-solid-svg-icons";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import "swiper/css";
import { Parallax } from "react-scroll-parallax";
import Accordion from "@/components/ui/Accordion";
import MySwiper from "@/components/MySwiperEight";
import BroFormModal from "@/components/ui/BroFormModal";
import { ElfsightWidget } from "react-elfsight-widget";
import Link from "next/link";

function InterfaceHeights() {
  const accordionData = [
    {
      title: "How is the lifestyle at Raheja Interface Heights?",
      content: (
        <div>
          <p>
            The residents of Raheja Interface Heights lead an unmatched holistic lifestyle full of comfort,
            convenience, and luxury. This gated community offers modern 2 &amp; <b>3 BHK flats </b>* with superior
            features and amenities. It is located in a posh locality where essential infrastructural facilities
            like schools, colleges, hospitals, clinics, retail establishments, IT parks, and commercial hubs
            are within easy reach. The property has access to various public transport modes such as
            buses, taxis, auto-rickshaws, metro, local railway, etc. It makes your daily commutes hassle-free.
          </p>
        </div>
      ),
    },
    {
      title: "Is GST applicable on the homes for sale at Raheja Interface Heights?",
      content: (
        <div>
          <p>
            No. GST is not applicable on the homes for sale at Premium Tower G, Raheja Interface
            Heights, as it is an <b>OC received</b> project with <b>RTMI</b> flats. This is one of the most significant
            advantages of buying a ready-possession apartment in Mumbai.
          </p>
        </div>
      ),
    },
    {
      title: "What kind of security systems are in place at Raheja Interface Heights?",
      content: (
        <div>
          <p>
            Raheja Interface Heights is a premium gated community project situated in the family-friendly
            Malad West neighbourhood. The property has tight safety systems in place, such as the round-
            the-clock presence of security staff and continuous CCTV surveillance in all the common areas.
            The security personnel diligently monitor all the entry/exit points. Furthermore, all the homes
            have intercom connections and video door phones for maximum safety.
          </p>
        </div>
      ),
    },
    {
      title: "What are the key landmarks located near Raheja Interface Heights?",
      content: (
        <div>
          <p>
            Raheja Interface Heights offers 3* &amp; <b>2BHK flats in Malad West</b>, a well-connected area with
            robust infrastructure. You can find several leading educational institutions, healthcare centres,
            retail establishments, and commercial hubs in the project’s close proximity. Some of the key
            landmarks nearby the property include Infiniti Mall, Interface IT Park, the Metro and local railway
            station, Western Express Highway, etc.
          </p>
        </div>
      ),
    },
    {
      title: "Is there a sample flat available for viewing at Raheja Interface Heights?",
      content: (
        <div>
          <p>
            Yes, there are sample flats available for viewing at Premium Tower G, Raheja Interface Heights.
            Clients and potential homebuyers can directly visit our sales office in Mumbai for more details
            about the same. Walk-ins are always welcome, so you can drop by for enquiries at any time
            during our open hours. The OC-received property has 2 &amp; 3* BHK homes with flower beds that
            offer lovely views of the podium garden or the lush green mangroves in the vicinity. These
            spacious homes also come with high-quality features and finishes.
          </p>
        </div>
      ),
    },
    {
      title: "Can NRIs invest or purchase a home in Raheja Interface Heights?",
      content: (
        <div>
          <p>
            Yes. A 3* or <a href="https://www.krahejarealty.com/raheja-residency-malad-east">2 BHK in Malad</a> at Raheja Interface Heights can be an excellent investment option
            for Non-Resident Indians (NRIs) who wish to buy property in their motherland. This project is
            developed by <b>K Raheja Realty</b>, one of India&#39;s best <b>real estate</b> developers with a reputable
            legacy of over 68 years. These homes are equipped with top-notch features and amenities.
            Besides, the property is situated in a sought-after location in Mumbai with superb connectivity
            and a well-developed infrastructure. Therefore, it has a great appreciation potential and can
            help NRI clients earn high ROI in the long run.
          </p>
          <p>
            NRIs will surely enjoy a rewarding property investment experience with <b>K Raheja Realty</b>. We
            provide virtual site tours over video call so that you can explore the property from any location
            across the globe. You can connect with our sales team to schedule your appointment for a
            virtual tour. Furthermore, our in-house experts can assist you with all legal/financial aspects
            involved in the homebuying process, making your NRI investment journey smooth and stress-
            free.
          </p>
              
          <p><span className="footnote">* Available at Interface Heights.</span></p>
        </div>
      ),
    },
  ];
  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>
          K Raheja 2BHK Malad West | RTMI Flats | OC Received
        </title>
        <meta
          name="description"
          content="Raheja Interface Heights Malad West offers RTMI 2 & 3 BHK flats (700–1000 sq ft) with OC received. Buy 2BHK in Malad by real estate builder K Raheja Realty."
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/raheja-interface-heights-malad-west"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="K Raheja 2BHK Malad West | RTMI Flats | OC Received"
        />
        <meta
          property="og:description"
          content="Raheja Interface Heights Malad West offers RTMI 2 & 3 BHK flats (700–1000 sq ft) with OC received. Buy 2BHK in Malad by real estate builder K Raheja Realty."
        />
        <meta
          name="keywords"
          content="homes, real estate, k raheja, real estate builders, real estate developer, 2 bhk in malad, apartments in malad west, 3 bhk in malad west, 2 bhk for sale in malad west, 2bhk flat in malad west, raheja interface height"
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/raheja-interface-heights-malad-west"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="5 minutes" />
      </Head>
      <BroFormModal
        proname="Raheja Interface Heights"
        brochureurl="https://www.krahejarealty.com/brochure/interface-heights/E-Brochure-Raheja_Interface_Heights.pdf"
      />
      <MySwiper
        maintitle="Raheja Interface Heights"
        subtitle="2 & 3* BHK Apartments"
        config="Malad - West"
        oc=""
        className="pc"
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-banner7.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="Raheja Interface Heights Buildings"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
            <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-banner6.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="Raheja Interface Heights Buildings"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-banner1.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="Raheja Interface Heights Buildings"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-banner2.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="Raheja Interface Heights Club House"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-banner5.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="Raheja Interface Heights Garden"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
            <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-banner4.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="Raheja Interface Heights Garden"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
            <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-banner3.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="Raheja Interface Heights Garden"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
      </MySwiper>

      <MySwiper
        maintitle="Raheja Interface Heights"
        subtitle="2 & 3* BHK Apartments"
        config="Malad - West"
        oc=""
        className="mob"
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-banner-mob1.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="Raheja Interface Heights Buildings"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
            <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-banner-mob2.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="Raheja Interface Heights Buildings"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-banner-mob3.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="Raheja Interface Heights Buildings"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-banner-mob4.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="Raheja Interface Heights Club House"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-banner-mob5.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="Raheja Interface Heights Garden"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-banner-mob6.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="Raheja Interface Heights Garden"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
      </MySwiper>
            
      <div className="section proj_about1_sec">
        <div className="container">
          <div className="container_inner">
            <div className="proj_abot_inner">
              <h2>  
                 READY POSSESSION 2 & 3* BHK IN MALAD WEST 
                <br />
                <span>A LUXURY RESIDENTIAL COMPLEX</span>
              </h2>
              <p>
                  Holding pride of place in the coveted suburbs of Malad West is Raheja Interface Heights, a
                  luxury residential complex developed by <a href="https://www.krahejarealty.com/">K Raheja Realty</a>. Comprising multiple high-rise towers
                  boasting impressive architecture and top-of-the-line facilities, this exquisite project has
                  everything you seek in contemporary urban homes.
              </p>
              <p>
                The newly launched OC-received, 20-storey building at Raheja Interface Heights offers
                exceptional 2 &amp; 3* BHK <a href="https://www.krahejarealty.com/blog/under-construction-vs-ready-to-move-flats-in-mumbai-know-the-difference">ready to move in</a> flats equipped with premium features and an array of
                superior amenities. Offering enchanting views of the picturesque podium garden and the natural
                landscape, these apartments are undoubtedly the best place in Mumbai one can call their
                home. With easy access to the best of social infrastructure and transportation options, Raheja
                Interface Heights, Malad West, brings the entire world to your doorstep!
              </p>
              <p>
                The new Premium Tower G is a part of the exclusive gated community of Raheja Interface
                Heights in Malad West. Meticulously designed to make every aspect of your daily life highly
                convenient with all essential facilities within your instant reach, this family-friendly property is
                perfect for residents of all ages. At this esteemed address, children can frolic around freely with
                friends while adults can partake in a range of social activities to bond with their neighbours. With
                a vigilant security staff guarding the premises 24x7 and round-the-clock CCTV surveillance in all
                common areas, you can be rest assured about your family&#39;s safety at this residence. After all,
                what can be more peaceful and comforting than this?
              </p>
              <p>
                What sets Raheja Interface Heights in Malad West apart from most other properties in the area
                is the wide assortment of amenities its 3* &amp; <a href="https://www.krahejarealty.com/residential-ongoing-projects">2 BHK flats</a> come with. From essential amenities
                that add comfort and joy to your daily lives to luxurious provisions that rejuvenate your mind,
                body, and soul - Raheja Interface Heights has the best of all worlds. Embrace a holistic lifestyle
                that few people are lucky enough to witness in the chaotic metropolis of Mumbai by purchasing
                your dream home in this one-of-a-kind project. Raheja Interface Heights by <b>K Raheja Realty</b> is
                a unique residential destination where everyday living feels like an exotic vacation!
              </p>

              
                  
            </div>

<div className="project_btn_container ">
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
                      <Link
                        href="/video/k-raheja-g-building-new.mp4"
                        target="_blank"
                        rel="nofollow"
                      >
                        <span className="btn_icn">
                          <FontAwesomeIcon icon={faArrowsUpDownLeftRight} />
                        </span>{" "}
                        <span>Walkthrough</span>
                      </Link>
                    </div>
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
                    About <span>Raheja Interface Heights</span>
                  </h3>
                  <p>
                    The moment you walk into the grand entrance lobby at Raheja Interface Heights, you will feel as
                    though you&#39;ve been transported to a regal palace. With a continuously manned reception area,
                    comfy sofas to lounge about, and shiny flooring, among other features, this lobby offers a fine
                    glimpse into the lavish lifestyle that awaits you inside the tower&#39;s luxury apartments. First
                    impressions certainly matter, and Raheja Interface Heights will definitely vow you with its
                    grandeur right from when you take your first step inside this dreamy residence!
                  </p>
                  <p>
                    Regarding connectivity and convenience, Raheja Interface Heights has all modern-day
                    amenities like the best educational institutions, malls, transport facilities, entertainment zones,
                    healthcare facilities, banks, ATMs, &amp; commercial hubs in its close vicinity.
                  </p>
                  <p>
                    Raheja Interface Heights thus has the most exquisite 3* &amp; <b>2 BHK</b> ready-to-move-in flats in one
                    of Mumbai&#39;s most desirable locations and elite residential complexes.
                  </p>
                </Parallax>
              </div>
              <div className="proj_about_left mob">
                <h3>
                  About <span>Raheja Interface Heights</span>
                </h3>
                <p>
                  The moment you walk into the grand entrance lobby at Raheja Interface Heights, you will feel as
                  though you&#39;ve been transported to a regal palace. With a continuously manned reception area,
                  comfy sofas to lounge about, and shiny flooring, among other features, this lobby offers a fine
                  glimpse into the lavish lifestyle that awaits you inside the tower&#39;s luxury apartments. First
                  impressions certainly matter, and Raheja Interface Heights will definitely vow you with its
                  grandeur right from when you take your first step inside this dreamy residence!
                </p>
                <p>
                  Regarding connectivity and convenience, Raheja Interface Heights has all modern-day
                  amenities like the best educational institutions, malls, transport facilities, entertainment zones,
                  healthcare facilities, banks, ATMs, &amp; commercial hubs in its close vicinity.
                </p>
                <p>
                  Raheja Interface Heights thus has the most exquisite 3* &amp; <b>2 BHK</b> ready-to-move-in flats in one
                  of Mumbai&#39;s most desirable locations and elite residential complexes.
                </p>
              </div>
              <div className="proj_about_right_g pc">
                <Parallax speed={-5} translateX={["100px", "0px"]}>
                  <div className="half_img_g">
                    <Image
                      src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-about.webp"
                      alt="about raheja interface heights"
                      fill
                      sizes="(max-width: 800px) 400px, 350px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                          
                </Parallax>
              </div>
              <div className="proj_about_right mob">
                <div className="half_img_g">
                  <Image
                    src="/img/residential-projects/ongoing/interface-heights/building-g/g-building-about.webp"
                    alt="about raheja interface heights"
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

                    
{/*<div className="container_inner pc">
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
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider1.webp"
                      className="slider_img"
                      alt="swimming pool"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider2.webp"
                      className="slider_img"
                      alt="entrance lobby"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider3.webp"
                      className="slider_img"
                      alt="clubhouse restaurant"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider4.webp"
                      className="slider_img"
                      alt="clubhouse carrom"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider5.webp"
                      className="slider_img"
                      alt="clubhouse pool table"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider6.webp"
                      className="slider_img"
                      alt="air hockey"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider7.webp"
                      className="slider_img"
                      alt="clubhouse restaurant"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider8.webp"
                      className="slider_img"
                      alt="happy family"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider9.webp"
                      className="slider_img"
                      alt="clubhouse"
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


                        
    


                        <div className="container_inner mob">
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
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider-mob1.webp"
                      className="slider_img"
                      alt="swimming pool"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider-mob2.webp"
                      className="slider_img"
                      alt="entrance lobby"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider-mob3.webp"
                      className="slider_img"
                      alt="clubhouse restaurant"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider-mob4.webp"
                      className="slider_img"
                      alt="clubhouse carrom"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider-mob5.webp"
                      className="slider_img"
                      alt="clubhouse pool table"
                    />
                  </div>
                </SwiperSlide>
                        <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider-mob6.webp"
                      className="slider_img"
                      alt="clubhouse pool table"
                    />
                  </div>
                </SwiperSlide>
                        <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider-mob7.webp"
                      className="slider_img"
                      alt="clubhouse pool table"
                    />
                  </div>
                </SwiperSlide>
                        <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/interface-heights/buinding-g/slider-mob8.webp"
                      className="slider_img"
                      alt="clubhouse pool table"
                    />
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div> */}

     <div className="container_inner pc">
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
              {[
                {
                  src: "/img/residential-projects/ongoing/interface-heights/building-g/slider2.webp",
                  alt: "Well-Equipped Gym",
                  caption: "Well-Equipped Gym"
                },
                {
                  src: "/img/residential-projects/ongoing/interface-heights/building-g/slider4.webp",
                  alt: "Restaurant",
                  caption: "Restaurant"
                },
                {
                  src: "/img/residential-projects/ongoing/interface-heights/building-g/slider5.webp",
                  alt: "Swimming Pool",
                  caption: "Swimming Pool"
                },
                {
                  src: "/img/residential-projects/ongoing/interface-heights/building-g/slider6.webp",
                  alt: "Squash Court",
                  caption: "Squash Court"
                },
                {
                  src: "/img/residential-projects/ongoing/interface-heights/building-g/slider7.webp",
                  alt: "Podium Garden",
                  caption: "Podium Garden"
                },
                {
                  src: "/img/residential-projects/ongoing/interface-heights/building-g/slider8.webp",
                  alt: "Indoor Play Area",
                  caption: "Indoor Play Area"
                },
                {
                  src: "/img/residential-projects/ongoing/interface-heights/building-g/slider11.webp",
                  alt: "Grand Entrance Lobby",
                  caption: "Grand Entrance Lobby"
                },
                {
                  src: "/img/residential-projects/ongoing/interface-heights/building-g/slider10.webp",
                  alt: "Clubhouse",
                  caption: "Clubhouse"
                },
              ].map((slide, index) => {
                const imageName = slide.src.split("/").pop(); // Get just the filename
            
                return (
                  <SwiperSlide className="slide-animation__item-container" key={index}>
                    <div className="swiper-image">
                      <img src={slide.src} className="slider_img w-full" alt={slide.alt} />
            
                        {/* Image name in top-left */}
                    {/*  <div className="image-name-overlay">{imageName}</div>*/}
                      
                        {/* Bottom caption */}
                    {/* <div className="image-caption-overlay">{slide.caption}</div>*/}
                    
                                    {/* Bottom overlay with caption centered and image name on the left */}
                      <div className="swiper-bottom-overlay">
                        <div className="image-name-left">Actual Image</div>
                        <div className="amenities-title">{slide.caption}</div>
                      </div>
                    
                    </div>
                  </SwiperSlide>
                );
              })}
            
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
                                                                                                        
          <div className="container_inner mob">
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
                {[
                  {
                    src: "/img/residential-projects/ongoing/interface-heights/building-g/slider-mob1.webp",
                    alt: "Clubhouse",
                  },
                  {
                    src: "/img/residential-projects/ongoing/interface-heights/building-g/slider-mob3.webp",
                    alt: "Well-Equipped Gym",
                  },
                  {
                    src: "/img/residential-projects/ongoing/interface-heights/building-g/slider-mob4.webp",
                    alt: "Restaurant",
                  },
                  {
                    src: "/img/residential-projects/ongoing/interface-heights/building-g/slider-mob5.webp",
                    alt: "Swimming Pool",
                  },
                  {
                    src: "/img/residential-projects/ongoing/interface-heights/building-g/slider-mob9.webp",
                    alt: "Grand Entrance Lobby",
                  },
                  {
                    src: "/img/residential-projects/ongoing/interface-heights/building-g/slider-mob7.webp",
                    alt: "Podium Garden",
                  },
                  {
                    src: "/img/residential-projects/ongoing/interface-heights/building-g/slider-mob8.webp",
                    alt: "Indoor Play Area",
                  },
                ].map((slide, index) => {
                  const imageName = slide.src.split("/").pop();
          
                  return (
                    <SwiperSlide className="slide-animation__item-container" key={index}>
                      <div className="img">
                        <img src={slide.src} className="slider_img" alt={slide.alt} />
          
                        {/* Bottom overlay */}
                        <div className="swiper-bottom-overlay">
                          <div className="image-name-left">Actual Image</div>
                          <div className="amenities-title">{slide.alt}</div>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>
                        
          <div className="container_big">
            <div className="container_inner">
              <div className="spec_content medium-pt-128">
                <div className="spec_content_left pc">
                  <Parallax speed={-5} translateX={["-100px", "0px"]}>
                    <div className="img-respon spec-img">
                      <Image
                        src="/img/residential-projects/ongoing/interface-heights/building-g/about2.webp"
                        alt="Clubhouse and swimming pool"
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
                      src="/img/residential-projects/ongoing/interface-heights/building-g/about2.webp"
                      alt="Clubhouse and swimming pool"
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
                        <span>700 - 950 (Approx.) Sq Ft</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/bhk.png"
                          width={20}
                          height={20}
                          alt="bed"
                        />{" "}
                        <span>2 & 3* BHK</span>
                      </li>
                    </ul>
                    <h4>Amenities</h4>
                    <ul className="amenities_list">
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Grand Entrance Lobby</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Clubhouse</span>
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
                        <span>Well-Equipped Gym</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Podium Raised Garden</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Ample Parking Space (under the podium raised garden & stilt)</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Banquet Hall</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Multipurpose Room</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Indoor Play Area</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Restaurant</span>
                      </li>
                    </ul>
                    <h4>Address</h4>
                    <p>
                      Off New Link Rd, behind Infiniti Mall
                      <br />
                      Malad (West), Mumbai - 400064
                    </p>
                    <p className="locationlink">
                      <a
                        href="https://goo.gl/maps/TXsrSPwmUQGUrYpaA"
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
                      <span>700 - 950 (Approx.) Sq Ft</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/bhk.png"
                        width={20}
                        height={20}
                        alt="bed"
                      />{" "}
                     <span>2 & 3* BHK</span>
                    </li>
                  </ul>
                  <h4>Amenities</h4>
                  <ul className="amenities_list">
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Grand Entrance Lobby</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Clubhouse</span>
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
                      <span>Well-Equipped Gym</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Podium Raised Garden</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Ample Parking Space (under the podium raised garden & stilt)</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Banquet Hall</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Multipurpose Room</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Indoor Play Area</span>
                    </li>
                    <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Restaurant</span>
                      </li>
                  </ul>
                  <h4>Address</h4>
                  <p>
                    Off New Link Rd, behind Infiniti Mall
                    <br />
                    Malad (West), Mumbai - 400064
                  </p>
                  <p className="locationlink">
                    <a
                      href="https://goo.gl/maps/TXsrSPwmUQGUrYpaA"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FontAwesomeIcon icon={faLocation} /> View on Google Map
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
            <h3>Floor Plan</h3>
          </div>
          <div className="container_inner">
            <div className="floorplan_outer">
              <div className="single_floorplan">
                <a
                  href="/img/residential-projects/ongoing/interface-heights/building-g/FloorPlanGBuilding.jpg"
                  data-fancybox="Floorplan"
                  // fancybox-share="true"
                  // buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img
                    src="/img/residential-projects/ongoing/interface-heights/building-g/FloorPlanGBuilding.jpg"
                    alt="Raheja Interface Heights Floor Plan"
                  />
                </a>
              </div>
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
                  href="/brochure/interface-heights/EC-Raheja_Interface_Heights.pdf"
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
{/*
      <div className="section google_reviews">
        <div className="container">
          <ElfsightWidget
            widgetId="85bfb848-5fab-42f6-a3ce-46f47f8b5510"
            lazy
            modern
          />
        </div>
      </div>*/}
      <div className="section">
        <div className="container">
          <div className="container_inner">
            <h2>FAQ&#39;s</h2>
          </div>
          <div className="container_inner">
            <div className="accordion">
              {accordionData.map(({ title, content }) => (
                <Accordion titleac={title} contentac={content} key={title} />
              ))}
            </div>
          </div>
                    {/*<span className="footnote">(*Available at Interface Heights)</span>*/}
        </div>   
      </div>
      <div className="section con_sec">
        <div className="container_inner">
          <div className="container">
            <div className="container_inner">
              <h2>
                KEY LANDMARKS NEAR Premium Tower G,
                <br />
                <span>Raheja Interface Heights</span>
              </h2>
            </div>
          </div>
          <div className="con_outer">
            <div className="con_box">
              <Image
                src="/img/residential-projects/conec/school.png"
                width={80}
                height={80}
                alt="Schools"
              />
              <h3>Schools</h3>
              <ul>
                <li>Shri Balaji International School (1.9 Kms)</li>
                <li>Ryan International School (2.3 Kms)</li>
                <li>Orchid International School (2.6 Kms)</li>
                <li>Witty International School (2.6 Kms)</li>
                <li>Billabong High International School (3.8 Kms)</li>
              </ul>
              
            </div>
            <div className="con_box">
              <Image
                src="/img/residential-projects/conec/college.png"
                width={80}
                height={80}
                alt="Colleges"
              />
              <h3>Colleges</h3>
              <ul>
                <li>KG Mittal College (1.5 Kms)</li>
                <li>Vidya Vikas Universal College (1.8 Kms)</li>
                <li>Dalmia College (2.4 Kms)</li>
                <li>Ghanshyamdas Saraf College (2.4 Kms)</li>
                <li>Atharva College (3 Kms)</li>
              </ul>
            </div>
            <div className="con_box">
              <Image
                src="/img/residential-projects/conec/hospital.png"
                width={80}
                height={80}
                alt="Colleges"
              />
              <h3>HEALTHCARE EXCELLENCE</h3>
              <ul>
                <li>Zenith Hospital (1.9 Kms)</li>
                <li>Lifeline Multispeciality Hospital (3 Kms)</li>
                <li>Surana Hospital And Research Centre (3 Kms)</li>
                <li>Thunga Hospital (3.1 Kms)</li>
                <li>Kapadia Multispeciality Hospital (4.2 Kms)</li>
              </ul>
            </div>
            <div className="con_box">
              <Image
                src="/img/residential-projects/conec/retail.png"
                width={80}
                height={80}
                alt="Retail & Commercial Hubs"
              />
              <h3>Retail & Commercial Hubs</h3>
                <ul>
                  <li>Infiniti Mall (500 m)</li>
                  <li>Interface IT Park (500 m)</li>
                  <li>Mindspace (1 Km)</li>
                  {/* <li>Evershine Mall (1.2 Kms)</li> */}
                  <li>D Mart (850 m)</li>
                  {/* <li>Inorbit Mall (1.9 Kms)</li> */}
                </ul>
            </div>
                  </div>

                  <div className="con_outer">
            <div className="con_box">
              <Image
                src="/img/residential-projects/conec/travel.png"
                width={80}
                height={80}
                alt="train"
              />
              <h3>SEAMLESS ACCESS</h3>
              <ul>
                <li>Western Express Highway (5.2 Kms)</li>
                <li>Metro (850 m)</li>
                <li>Railway (2.6 kms)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InterfaceHeights;
