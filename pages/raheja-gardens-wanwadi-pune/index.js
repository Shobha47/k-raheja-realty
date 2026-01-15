import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faPlay,
  faArrowLeft,
  faDownload,
  faLocation,
} from "@fortawesome/free-solid-svg-icons";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Parallax } from "react-scroll-parallax";
import Accordion from "@/components/ui/Accordion";
import Head from "next/head";
import MySwiper from "@/components/MySwiperEight";
import BroFormModal from "@/components/ui/BroFormModal";

function RahejaGardens() {
  const accordionData = [
    {
      title: "Where is Raheja Gardens?",
      content: (
        <div>
          <p>
            Raheja Gardens located in Wanwadi, Pune having ready possession 3
            BHK Luxury Flats, is one of the most sought-after and revered
            addresses that lets you experience the city at its magnificent best.
            The flawless architecture of Raheja Gardens is a testimony to the
            unique magnificence of its surroundings.
          </p>
        </div>
      ),
    },
    {
      title: "What is Life at Raheja Gardens like?",
      content: (
        <div>
          <p>
            Step in at Raheja Gardens and enter a world of perfection. We
            understand your taste for the finer things of life, and we have
            created a world that upholds your eclectic taste for perfection at
            its core. Raheja Gardens is thus a reflection of your refined taste
            and evolved sense of aesthetics and is sure to bring you an
            experience of contentment, leaving you with a deep understanding of
            gratification. Raheja Gardens is a one- of -a kind project curated
            to offer you a life of luxury & keep you close to nature in its
            finest form. The swanky, Ready-to-move-in 3 BHK spacious flats at
            Raheja Gardens are a testament to the happiness of over 500
            families. Your pursuit for a perfect lifestyle ends here with its
            unparalleled standards of comforts & facilities burrowed in a
            surrounding with a picturesque view that is bound to leave your eyes
            dazzled each time with its grandeur and serenity.
          </p>
        </div>
      ),
    },
    {
      title:
        "What are the amenities provided in a home / Building at Raheja Gardens?",
      content: (
        <div>
          <p>
            Homes in Raheja Gardens are about 950 square feet in size, with two
            bathrooms, and shining floors. Raheja Gardens features a swimming
            pool, a baby pool, a game room, a playground, a jogging track, an
            open gym, a tennis court, and an amphitheatre.
          </p>
        </div>
      ),
    },
    {
      title: "Are there any OC homes available in Raheja Gardens?",
      content: (
        <div>
          <p>
            The complete building has received OC and all the flats are
            Ready-to-Move-in.
          </p>
        </div>
      ),
    },
    {
      title: "What are the key landmarks located near Raheja Gardens?",
      content: (
        <div>
          <p>
            Location is a huge advantage of living in Raheja Gardens, as it
            keeps you close to significant landmarks of the city, whether it is
            to healthcare facilities, education centers, commercial hubs, or
            entertainment zones. The ease of access & connectivity to all these
            places takes you closer to living life the modern way and yet
            finding peace and solace after a hard day&#39;s work in the hustle &
            bustle of the city. The brief list is:
          </p>
          <h4>HOSPITALS</h4>
          <p>Ruby Hall Clinic (1.1 Kms)</p>
          <p>Inamdar Hospital (2.3 Kms)</p>
          <p>Command Hospital (2.7 Kms)</p>
          <p>Lifeline Hospital (2.7 Kms)</p>
          <p>Satyanand Hospital (3.4 Kms)</p>

          <h4>COLLEGES</h4>
          <p>National Institute of Bank Management (NIBM) (1.8 Kms)</p>
          <p>Armed Forces Medical College (2.6 Kms)</p>
          <p>Sinhgad Academy of Engineering (3.7 Kms)</p>
          <p>Azam Campus (4.4 Kms)</p>
          <p>VEDA College (4.5 Kms)</p>

          <h4>Education</h4>
          <p>City International School (1 Km)</p>
          <p>Kendriya Vidyalaya – (2.7 Kms)</p>
          <p>Hutchings High School (3 Kms)</p>
          <p>St. Mary&#39;s School (3.8 Kms)</p>
          <p>Delhi Public School – (4.4 Kms)</p>
          <p>Bishop School – (4.6 Kms)</p>
          <p>St. Vincent&#39;s High School - (4.6 Kms)</p>
          <h4>RETAIL & COMMERCIAL HUB</h4>
          <p>Dorabjee&#39;s Supermarket (2.4 Kms)</p>
          <p>Royale Heritage Mall (3.6 Kms)</p>
          <p>Market Yard (4.4 Kms)</p>
          <p>Hadapsar Industrial Estate (4.6 Kms)</p>
          <p>Cyber City Magarpatta (7.7 Kms)</p>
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
          Raheja Gardens - 3 BHK Luxury Flats For Sale in Wanwadi Pune
        </title>
        <meta
          name="description"
          content="Ready possession 3 BHK luxury flats at Raheja Gardens Wanwadi Pune. Approx 1300 sq ft with 3 bathrooms by K Raheja, top real estate developer in Pune."
        />
        <meta
          name="keywords"
          content="homes, real estate, raheja residency, raheja garden pune, raheja garden wanwadi pune, k raheja, real estate builders, real estate developer, flats in pune, raheja gardens wanwadi pune maharashtra"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/raheja-gardens-wanwadi-pune"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Raheja Gardens - 3 BHK Luxury Flats For Sale in Wanwadi Pune"
        />
        <meta
          property="og:description"
          content="Ready possession 3 BHK luxury flats at Raheja Gardens Wanwadi Pune. Approx 1300 sq ft with 3 bathrooms by K Raheja, top real estate developer in Pune."
        />
        <meta
          property="og:url"
          content="ttps://www.krahejarealty.com/raheja-gardens-wanwadi-pune"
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
        proname="Raheja Gardens"
        brochureurl="https://www.krahejarealty.com/brochure/raheja-gardens/raheja-gardens-brochure.pdf"
      />
      <MySwiper
        maintitle="Raheja Gardens"
        subtitle="3 BHK Apartments"
        config="Wanwadi, Pune"
        oc=""
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/raheja-gardens/webp/banner.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="raheja gardens building"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/raheja-gardens/webp/banner1.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="residential projects ongoing raheja gardens banner 2"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/raheja-gardens/webp/banner2.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="residential projects ongoing raheja gardens banner 3"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/raheja-gardens/webp/banner3.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="residential projects ongoing raheja gardens banner 4"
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
                Raheja Gardens (Daffodils)
                <br />
                <span>3 BHK Luxury Flats In Wanwadi, Pune</span>
              </h2>
              {/* <p>
                <b>Starting @ 1.44 Cr+ In Wanowrie, Pune</b>
              </p> */}
              <p>
                Pune has been at the forefront of real estate investment in the
                past few years. Pune, a city synonymous with serenity and
                tranquility, has been transformed into a buzzing hub for all who
                seek an all-encompassing lifestyle.
              </p>
              <p>
                Ready Possession <a class="text-gold" href="https://www.krahejarealty.com/blog/flats-for-sale-in-pune">3 BHK Luxury Flats</a> in (Daffodils) Wanwadi,
                Pune, at Raheja Gardens, is one of the most sought-after and
                revered addresses that lets you experience the city at its
                magnificent best. The flawless architecture of Raheja Gardens is
                a testimony to the unique magnificence residential complex of
                its surroundings.
              </p>
              <p>
                Step into Raheja Gardens and enter a world of perfection. We
                understand your taste for the finer things of life, and we have
                created a world that upholds your eclectic taste for perfection
                at its core. Raheja Gardens is thus a reflection of your refined
                taste and evolved sense of aesthetics and is sure to bring you
                an experience of contentment, leaving you with a deep
                understanding of gratification. Raheja Gardens is a
                one-of-a-kind project curated to offer you a life of luxury and
                keep you close to nature in its finest form.
              </p>
              <p>
                The swanky, Ready-to-move-in <a class="text-gold" href="https://www.krahejarealty.com/blog/flats-for-sale-in-pune">3 BHK spacious flats</a> at Raheja
                Gardens (Daffodils) are a testament to the happiness of over 500
                families in the complex. Your pursuit for a perfect lifestyle
                ends here with its unparalleled standards of comforts and
                facilities, burrowed in a surrounding with a picturesque view
                that is bound to leave your eyes dazzled each time with its
                grandeur and serenity.
              </p>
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
                    About <span>Raheja Gardens (Daffodils), Wanwadi, Pune</span>
                  </h3>
                  <p>
                    Raheja Gardens (Daffodils), brought to you by the
                    distinguished K Raheja Realty, is located in Wanwadi, Pune.
                    It offers ready possession of <a class="text-gold" href="https://www.krahejarealty.com/blog/flats-for-sale-in-pune">3 BHK luxury apartments</a>
                    (Daffodils), with a bouquet of lifestyle amenities. Wanwadi
                    is one of the most developed areas of Pune that includes the
                    best residential properties in Pune, one of which is Raheja
                    Gardens.
                  </p>
                  <p>
                    Raheja Gardens is a vast and lavish residential complex with
                    ready possession of <a class="text-gold" href="https://www.krahejarealty.com/blog/flats-for-sale-in-pune">3 BHK luxury apartments</a> (Daffodils).
                    These ready-to-move-in <a class="text-gold" href="https://www.krahejarealty.com/blog/flats-for-sale-in-pune">3 BHK spacious flats</a> include approx.
                    1300 sq. Ft of space in each unit. It is the supreme
                    embodiment of beautiful architecture, a sprawling lifestyle,
                    resplendent features, and complete privacy.
                  </p>
                  <p>
                    A few amenities at Raheja Gardens include a swimming pool,
                    gymnasium, hall with indoor games, amphitheater, jogging
                    track, tennis court, Lush Green Garden and children&#39;s
                    play area. Location is a huge advantage of living in Raheja
                    Gardens, as it keeps you close to significant landmarks of
                    the city, whether it is to healthcare facilities, education
                    centers, commercial hubs, or entertainment zones. The ease
                    of access and connectivity to all these places takes you
                    closer to living life the modern way and yet finding peace
                    and solace after a hard day&#39;s work in the hustle and
                    bustle of the city.
                  </p>
                  <p>
                    The ready possession of <a class="text-gold" href="https://www.krahejarealty.com/blog/flats-for-sale-in-pune">3 BHK luxury apartments</a> at Raheja
                    Gardens (Daffodils) makes your body and soul experience
                    heightened bliss.
                  </p>
                </Parallax>
              </div>
              <div className="proj_about_left mob">
                <h3>
                  About <span>Raheja Gardens (Daffodils), Wanwadi, Pune</span>
                </h3>
                <p>
                  Raheja Gardens (Daffodils), brought to you by the
                  distinguished K Raheja Realty, is located in Wanwadi, Pune. It
                  offers ready possession of 3 BHK luxury apartments
                  (Daffodils), with a bouquet of lifestyle amenities. Wanwadi is
                  one of the most developed areas of Pune that includes the best
                  residential properties in Pune, one of which is Raheja
                  Gardens.
                </p>
                <p>
                  Raheja Gardens is a vast and lavish residential complex with
                  ready possession of 3 BHK luxury apartments (Daffodils). These
                  ready-to-move-in 3 BHK spacious flats include approx. 1300 sq.
                  Ft of space in each unit. It is the supreme embodiment of
                  beautiful architecture, a sprawling lifestyle, resplendent
                  features, and complete privacy.
                </p>
                <p>
                  A few amenities at Raheja Gardens include a swimming pool,
                  gymnasium, hall with indoor games, amphitheater, jogging
                  track, tennis court, Lush Green Garden and children&#39;s play
                  area. Location is a huge advantage of living in Raheja
                  Gardens, as it keeps you close to significant landmarks of the
                  city, whether it is to healthcare facilities, education
                  centers, commercial hubs, or entertainment zones. The ease of
                  access and connectivity to all these places takes you closer
                  to living life the modern way and yet finding peace and solace
                  after a hard day&#39;s work in the hustle and bustle of the
                  city.
                </p>
                <p>
                  The ready possession of 3 BHK luxury apartments at Raheja
                  Gardens (Daffodils) makes your body and soul experience
                  heightened bliss.
                </p>
              </div>
              <div className="proj_about_right pc">
                <Parallax speed={-5} translateX={["100px", "0px"]}>
                  <div className="half_img">
                    <Image
                      src="/img/residential-projects/ongoing/raheja-gardens/webp/about.webp"
                      alt="raheja gardens elevation"
                      fill
                      sizes="(max-width: 800px) 400px, 350px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="project_btn_container">
                    <div className="project_btn">
                      <a
                        href="https://www.youtube.com/embed/oIBh-bdR3r0"
                        data-fancybox="Project Video"
                      >
                        <span className="btn_icn">
                          <FontAwesomeIcon icon={faPlay} />
                        </span>{" "}
                        <span>Project Video</span>
                      </a>
                    </div>
                  </div>
                  <div className="project_btn_container">
                    <div className="project_btn">
                      <a className="modal-btn3">
                        <span className="btn_icn">
                          <FontAwesomeIcon icon={faDownload} />
                        </span>{" "}
                        <span>Download Brochure</span>
                      </a>
                    </div>
                  </div>
                </Parallax>
              </div>
              <div className="proj_about_right mob">
                <div className="half_img">
                  <Image
                    src="/img/residential-projects/ongoing/raheja-gardens/webp/about.webp"
                    alt="raheja gardens elevation"
                    fill
                    sizes="(max-width: 800px) 400px, 350px"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </div>
                <div className="project_btn_container">
                  <div className="project_btn">
                    <a
                      href="https://www.youtube.com/embed/oIBh-bdR3r0"
                      data-fancybox="Project Video23"
                    >
                      <span className="btn_icn">
                        <FontAwesomeIcon icon={faPlay} />
                      </span>{" "}
                      <span>Project Video</span>
                    </a>
                  </div>
                </div>
                <div className="project_btn_container">
                  <div className="project_btn">
                    <a className="modal-btn4">
                      <span className="btn_icn">
                        <FontAwesomeIcon icon={faDownload} />
                      </span>{" "}
                      <span>Download Brochure</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section proj_spec_sec bginsection">
        <div className="container_big">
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
                      src="/img/residential-projects/ongoing/raheja-gardens/webp/slider.webp"
                      className="slider_img"
                      alt="swimming pool"
                      // fill
                      // sizes="100vw"
                      // style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/raheja-gardens/webp/slider1.webp"
                      className="slider_img"
                      alt="landscaped garden"
                      // fill
                      // sizes="100vw"
                      // style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/raheja-gardens/webp/slider2.webp"
                      className="slider_img"
                      alt="landscaped garden"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/raheja-gardens/webp/slider3.webp"
                      className="slider_img"
                      alt="landscaped garden"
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
                    <div className="img-respon spec-img">
                      <Image
                        src="/img/residential-projects/ongoing/raheja-gardens/webp/about1.webp"
                        alt="swimming pool and clubhouse"
                        fill
                        sizes="(max-width: 800px) 90vw, 563px"
                        style={{ objectFit: "cover", objectPosition: "center" }}
                      />
                    </div>
                  </Parallax>
                </div>
                <div className="spec_content_left mob">
                  <div className="img-respon spec-img">
                    <img
                      src="/img/residential-projects/ongoing/raheja-gardens/webp/about1.webp"
                      alt="swimming pool and clubhouse"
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
                        <span>1300 (Approx.) Sq Ft</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/bhk.png"
                          width={20}
                          height={20}
                          alt="bed"
                        />{" "}
                        <span>3 BHK</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/shower.png"
                          width={20}
                          height={20}
                          alt="shower"
                        />{" "}
                        <span>3 Bathrooms</span>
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
                        <span>Lush Green Gardens</span>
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
                        <span>Baby Pool</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Gymnasium</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Hall with Indoor Games</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Children Play Area</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Jogging Track</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Open Gymnasium</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Tennis Court</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Amphi-theatre</span>
                      </li>
                    </ul>
                    <h4>Address</h4>
                    <p>
                      Wanwadi, Pune
                      <br />
                      Maharashtra 411040, India
                    </p>
                    <p className="locationlink">
                      <a
                        href="https://goo.gl/maps/LNo6uy5ykoaSCoCM8"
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
                      <span>1300 (Approx.) Sq Ft</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/bhk.png"
                        width={20}
                        height={20}
                        alt="bed"
                      />{" "}
                      <span>3 BHK</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/shower.png"
                        width={20}
                        height={20}
                        alt="shower"
                      />{" "}
                      <span>3 Bathrooms</span>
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
                      <span>Lush Green Gardens</span>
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
                      <span>Baby Pool</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Gymnasium</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Hall with Indoor Games</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Children Play Area</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Jogging Track</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Open Gymnasium</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Tennis Court</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Amphi-theatre</span>
                    </li>
                  </ul>
                  <h4>Address</h4>
                  <p>
                    Wanwadi, Pune
                    <br />
                    Maharashtra 411040, India
                  </p>
                  <p className="locationlink">
                    <a
                      href="https://goo.gl/maps/LNo6uy5ykoaSCoCM8"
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
                    <a
                      href="/img/residential-projects/ongoing/raheja-gardens/floorplan1.webp"
                      data-fancybox="Floorplan"
                      // fancybox-share="true"
                      // buttons={[
                      //   "zoom",
                      //   "share",
                      //   "fullScreen",
                      //   "download",
                      //   "close",
                      // ]}
                    >
                      <img
                        src="/img/residential-projects/ongoing/raheja-gardens/floorplan1.webp"
                        alt="Raheja Gardens Floorplan 1"
                      />
                    </a>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="single_floorplan">
                    <a
                      href="/img/residential-projects/ongoing/raheja-gardens/floorplan2.webp"
                      data-fancybox="raheja gardens floorplan 2"
                      // fancybox-share="true"
                      // buttons={[
                      //   "zoom",
                      //   "share",
                      //   "fullScreen",
                      //   "download",
                      //   "close",
                      // ]}
                    >
                      <img
                        src="/img/residential-projects/ongoing/raheja-gardens/floorplan2.webp"
                        alt="raheja gardens floorplan 2"
                      />
                    </a>
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
      <div className="section faq_sec">
        <Image
          src="/img/residential-projects/ongoing/raheja-gardens/banner.webp"
          className="slider_img"
          fill
          alt="residential projects ongoing raheja gardens banner"
          sizes="(max-width: 600px) 100vw, 100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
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
        </div>
      </div>
      <div className="section con_sec">
        <div className="container_inner">
          <div className="container">
            <div className="container_inner">
              <h2>
                Key Landmarks Located Near
                <br />
                <span>Raheja Gardens, Wanwadi, Pune</span>
              </h2>
            </div>
          </div>
          <div className="con_outer">
            <div className="con_box">
              <img
                src="/img/residential-projects/conec/hospital.png"
                alt="Hospitals"
              />
              <h3>Hospitals</h3>
              <ul>
                <li>Ruby Hall Clinic (1.1 Kms)</li>
                <li>Inamdar Hospital (2.3 Kms)</li>
                <li>Command Hospital (2.7 Kms)</li>
                <li>Lifeline Hospital (2.7 Kms)</li>
                <li>Satyanand Hospital (3.4 Kms)</li>
              </ul>
            </div>
            <div className="con_box">
              <img
                src="/img/residential-projects/conec/college.png"
                alt="Colleges"
              />
              <h3>Colleges</h3>
              <ul>
                <li>National Institute Of Bank Management (NIBM) (1.8 Kms)</li>
                <li>Armed Forces Medical College (2.6 Kms)</li>
                <li>Sinhgad Academy Of Engineering (3.7 Kms)</li>
                <li>Azam Campus (4.4 Kms)</li>
                <li>VEDA College (4.5 Kms)</li>
              </ul>
            </div>
            <div className="con_box">
              <img
                src="/img/residential-projects/conec/school.png"
                alt="Education"
              />
              <h3>Education</h3>
              <ul>
                <li>City International School (1 Km)</li>
                <li>Kendriya Vidyalaya – (2.7 Kms)</li>
                <li>Hutchings High School (3 Kms)</li>
                <li>St. Mary&#39;s School (3.8 Kms)</li>
                <li>Delhi Public School – (4.4 Kms)</li>
                <li>Bishop School – (4.6 Kms)</li>
                <li>St. Vincent&#39;s High School - (4.6 Kms)</li>
              </ul>
            </div>
            <div className="con_box">
              <img
                src="/img/residential-projects/conec/retail.png"
                alt="Retail & Commercial Hub"
              />
              <h3>Retail & Commercial Hub</h3>
              <ul>
                <li>Dorabjee&#39;s Supermarket (2.4 Kms)</li>
                <li>Royale Heritage Mall (3.6 Kms)</li>
                <li>Market Yard (4.4 Kms)</li>
                <li>Hadapsar Industrial Estate (4.6 Kms)</li>
                <li>Cyber City Magarpatta (7.7 Kms)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RahejaGardens;
