import Head from "next/head";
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
import { Navigation, Autoplay } from "swiper";
import "swiper/css";
import { Parallax } from "react-scroll-parallax";
import MySwiper from "@/components/MySwiperEight";
import Accordion from "@/components/ui/Accordion";
import BroFormModal from "@/components/ui/BroFormModal";

function RahejaClassique() {
  const accordionData = [
    {
      title: "Where is Raheja Classique Located?",
      content: (
        <div>
          <p>
            Located in the heart of Mumbai at Andheri West behind Infiniti Mall
            Andheri, The Raheja Classique Complex is perfectly suited for the
            comfort of a work-life balance that every person desires.
          </p>
        </div>
      ),
    },
    {
      title: "What is Life at Raheja Classique like?",
      content: (
        <div>
          <p>
            Raheja Classique is a magnificent multi-storeyed tower with
            exquisite 4 BHK & 3 BHK luxury flats in Andheri West. Its tall
            magnificent gates usher you into a designer landscape that delivers
            the ultimate luxury lifestyle on a platter. It gives you a reason to
            celebrate life & make incredible memories under its lush landscape.
            Every facet of this opulent property reflects a finer lifestyle. The
            grand entrance lobby and the elegant floor lobbies are a perfect
            precursor to the lavish apartments that await you. A multi-level
            security system makes it the safest haven for your family. Branded
            high-speed elevators whisk you to your lavish 4 BHK & 3 BHK luxury
            apartments.
          </p>
        </div>
      ),
    },
    {
      title:
        "What are the amenities provided in a home / Building at Raheja Classique?",
      content: (
        <div>
          <p>
            Raheja Classique homes range in size from approximately between 1200
            to 1600 square feet, have four or more bathrooms, gleaming flooring,
            designer fixtures in the bathrooms, and strategically positioned
            windows. Ample car parking beneath the podium and in the basement, a
            children&#39;s play area, close circuit security with intercom
            connection, a grand double height entrance lobby and high-speed
            lifts, including stretcher lifts, are also included.
          </p>
        </div>
      ),
    },
    {
      title: "Are there any OC homes available in Raheja Classique?",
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
      title: "Is there a Club membership available close to Raheja Classique?",
      content: (
        <div>
          <p>
            The membership is available (T&C Apply) at Classique Club, a posh
            private club close to Raheja Classique. The Classique Club is a
            sought-after club of International quality (T&C Apply) with
            cutting-edge facilities such as a 20-meter luxury pool that adds a
            classic finishing touch to the grandeur.
          </p>
        </div>
      ),
    },
    {
      title: "What are the key landmarks located near Raheja Classique? ",
      content: (
        <div>
          <p>
            Raheja Classique, offers you seamless connectivity to both the
            Western and Central suburbs of Mumbai by road, metro, and railway.
            Moreover, it is also located in close vicinity of major commercial
            hubs of Link Road, MIDC, Seepz, Chakala, and Andheri Kurla Road.
            Raheja Classique&#39;s strategic location thus perfectly addresses
            the demands of the fast-paced, new generation. It is conveniently
            situated near several commercial and retail centres and offers a
            variety of transport alternatives. The brief list is:
          </p>
          <h4>EDUCATION</h4>
          <p>Bombay Cambridge International School (7 km)</p>
          <p>Maneckji Cooper High School (6.5 km)</p>
          <p>Jankidevi Public School (2.2 km)</p>
          <p>Bhavan&#39;s College (3.2 km)</p>
          <p>Utpal Sanghvi Global School(4.9km)</p>
          <h4>HOSPITALS</h4>
          <p>Bellevue Hospital(1.6km)</p>
          <p>Kokilaben Dhirubhai Ambani Hospital (1.7 km)</p>
          <p>Criticare Hospital (4km)</p>
          <p>Nanavati Super Specialty Hospital (6.2 km)</p>
          <h4>RETAIL & COMMERCIAL HUB</h4>
          <p>Close to Infiniti Mall, Andheri West</p>
          <p>Laxmi Industrial Estate (1.4 Kms)</p>
          <p>Lokhandwala Market Road (1.9 Kms)</p>
          <p>Nirlon Knowledge Park (4.5 Kms)</p>
          <p>Andheri MIDC (7.8 Kms)</p>
          <h4>TRAVELS</h4>
          <p>Metro Station – Adjoining (0.5 km)</p>
          <p>Railway Station – Andheri (4.5 km)</p>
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
        <title>Raheja Classique - 3 BHK and 4 BHK Flats in Andheri West</title>
        <meta
          name="description"
          content="Raheja Classique Andheri West offers 3 BHK & 4 BHK flats (1200-1600 sq.ft) near Infinity Mall. Prime homes by top real estate developer K Raheja. Contact now!"
        />
        <meta
          name="keywords"
          content="homes, real estate, 2 bhk, k raheja, real estate builders, real estate developer, 2 bhk flats, raheja classique andheri west, 3bhk flat in andheri west, 3 bhk in andheri west, apartments in andheri west, flats near infinity mall andheri"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/raheja-classique-andheri-w"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Raheja Classique - 3 BHK and 4 BHK Flats in Andheri West"
        />
        <meta
          property="og:description"
          content="Raheja Classique Andheri West offers 3 BHK & 4 BHK flats (1200-1600 sq.ft) near Infinity Mall. Prime homes by top real estate developer K Raheja. Contact now!"
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/raheja-classique-andheri-w"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="6 minutes" />
      </Head>
      <BroFormModal
        proname="Raheja Classique"
        brochureurl="https://www.krahejarealty.com/brochure/raheja-classique/raheja-classique-brochure.pdf"
      />
      <MySwiper
        maintitle="Raheja Classique"
        subtitle="3 & 4 BHK Apartments"
        config="Andheri - West"
        oc="OC Received + No GST"
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/raheja-classique/webp/banner.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="raheja classique banner"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/raheja-classique/webp/banner1.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="raheja classique banner 1"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/ongoing/raheja-classique/webp/banner2.webp"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="raheja classique banner 2"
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
                Raheja Classique (Building&nbsp;#&nbsp;7)
                <br />
                <span>3 & 4 BHK Flats in Andheri West, Mumbai</span>
              </h2>
              <p>
                Located in the heart of Mumbai at Andheri West, The Raheja
                Classique is perfectly suited for the comfort of a work-life
                balance that every person desires. It offers seamless
                connectivity to Mumbai&#39;s Western and Central suburbs by
                road, metro, and railway. Moreover, it is near the major
                commercial hubs of Link Road. Raheja Classique&#39;s strategic
                location thus perfectly addresses the demands of the fast-paced,
                new generation.
              </p>
              <p>
                Raheja Classique (Building&nbsp;#&nbsp;7) is a magnificent
                multi-storeyed tower built on a podium, with ample car parking
                space below. It offers exquisite 3 and 4 BHK luxury flats in
                Andheri West. Its tall, magnificent gates usher you into a
                designer landscape that delivers the complex with ultimate
                luxury lifestyle on a platter. It gives you a reason to
                celebrate life and make incredible memories in its lush
                landscape. Every facet of this opulent property reflects a finer
                lifestyle. The grand entrance lobby and the elegant floor
                lobbies are a perfect precursor to the lavish apartments that
                await you. A multi-level security system makes it the safest
                haven for your family. Branded high-speed elevators whisk you to
                your lavish complex of 3 and 4 BHK luxury apartments.
              </p>
              <p>
                Each spacious 3 and 4 BHK flat at Raheja Classique (Building #
                7) is built to perfection with every detail to maximize space,
                luxury, and functionality. Be it the scintillating interiors of
                the spacious living room, elegant bedrooms, & well-planned
                kitchen. They are all designed to make a style statement.
              </p>
              <p>
                Celebrate luxurious living with an ensemble of exquisite luxury
                lifestyle amenities in the 3 and 4 BHK <a class="text-gold" href="https://www.krahejarealty.com/luxury-apartments-in-mumbai">luxury apartments</a>. It is
                also near all modern-day conveniences, like schools, educational
                institutions, banks, ATMs, malls, entertainment and recreation
                centers, and fine dining restaurants.
              </p>
              <p>
                Raheja Classique (Building&nbsp;#&nbsp;7), with its 3 and 4 BHK
                spacious flats in Andheri West, is thus an ideal place to live,
                as it combines the best of residential luxuries, conveniences,
                and connectivity.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="section proj_about2_sec bginsection">
        <div className="container_big">
          <div className="container_inner">
            <div className="proj_about2_inner">
              <div className="proj_about_left pc">
                <Parallax speed={-5} translateX={["-50px", "0px"]}>
                  <h3>
                    About{" "}
                    <span>Raheja&nbsp;Classique (Building&nbsp;#&nbsp;7)</span>
                  </h3>
                  <p>
                    Raheja Classique (Building&nbsp;#&nbsp;7), brought to you by
                    the distinguished <a href="https://www.krahejarealty.com/">K Raheja
                    Realty</a>, is a premium
                    residential project in one of Mumbai&#39;s most loved and
                    easily accessible areas of Andheri West. With its premium
                    3&4BHK luxury flats, this luxurious project is a perfect
                    fusion of thoughtful spaces, a privileged lifestyle, upscale
                    amenities, a strategic location, excellent connectivity, and
                    exceptional convenience. Its strategic location keeps you
                    well-connected all around the city by road, metro, and
                    railways, helping you live and build a quality life.
                  </p>
                  <p>
                    The excellent aesthetics conceived for Raheja Classique
                    (Building&nbsp;#&nbsp;7) are a manifestation of intricate
                    yet contemporary design and architecture. Its 3 and 4 BHK
                    spacious flats are a blissful utopia of comfort and serenity
                    in a buzzing city. The 3 and 4 BHK luxury flats at Raheja
                    Classique (Building&nbsp;#&nbsp;7) include each unit spread
                    across approx. 1200 - 1600 sq. ft. with 3 and 4 bedrooms and
                    4+ bathrooms uniquely designed, giving you the perfect
                    essence of luxury. This wonderfully crafted residential
                    complex is a gated community that provides
                  </p>
                  <p>
                    • ample parking space
                    <br />• high-speed elevators
                    <br />• stretcher elevators
                    <br />• a kid&#39;s play area
                    <br />• a palatial double-height entrance lobby, and
                    <br />• Classique Club Membership available (T & C apply)*
                  </p>
                  <p>
                    The Classique Club is a sought-after club of international
                    standard (T&nbsp;&&nbsp;C&nbsp;apply) with its
                    state-of-the-art facilities, including a 20-meter luxury
                    pool that gives that classic finishing touch to the
                    grandeur.
                  </p>
                </Parallax>
              </div>
              <div className="proj_about_left mob">
                <h3>
                  About{" "}
                  <span>Raheja&nbsp;Classique (Building&nbsp;#&nbsp;7)</span>
                </h3>
                <p>
                  Raheja Classique (Building&nbsp;#&nbsp;7), brought to you by
                  the distinguished K.&nbsp;Raheja&nbsp;Realty, is a premium
                  residential project in one of Mumbai&#39;s most loved and
                  easily accessible areas of Andheri West. With its premium
                  3&4BHK luxury flats, this luxurious project is a perfect
                  fusion of thoughtful spaces, a privileged lifestyle, upscale
                  amenities, a strategic location, excellent connectivity, and
                  exceptional convenience. Its strategic location keeps you
                  well-connected all around the city by road, metro, and
                  railways, helping you live and build a quality life.
                </p>
                <p>
                  The excellent aesthetics conceived for Raheja Classique
                  (Building&nbsp;#&nbsp;7) are a manifestation of intricate yet
                  contemporary design and architecture. Its 3 and 4 BHK spacious
                  flats are a blissful utopia of comfort and serenity in a
                  buzzing city. The 3 and 4 BHK luxury flats at Raheja Classique
                  (Building&nbsp;#&nbsp;7) include each unit spread across
                  approx. 1200 - 1600 sq. ft. with 3 and 4 bedrooms and 4+
                  bathrooms uniquely designed, giving you the perfect essence of
                  luxury. This wonderfully crafted residential complex is a
                  gated community that provides
                </p>
                <p>
                  • ample parking space
                  <br />• high-speed elevators
                  <br />• stretcher elevators
                  <br />• a kid&#39;s play area
                  <br />• a palatial double-height entrance lobby, and
                  <br />• Classique Club Membership available (T & C apply)*
                </p>
                <p>
                  The Classique Club is a sought-after club of international
                  standard (T&nbsp;&&nbsp;C&nbsp;apply) with its
                  state-of-the-art facilities, including a 20-meter luxury pool
                  that gives that classic finishing touch to the grandeur.
                </p>
              </div>

              <div className="proj_about_right pc">
                <Parallax speed={-5} translateX={["100px", "0px"]}>
                  <div className="half_img">
                    <Image
                      src="/img/residential-projects/ongoing/raheja-classique/webp/about.webp"
                      alt="About Raheja Classique"
                      fill
                      sizes="(max-width: 800px) 400px, 350px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="project_btn_container">
                    <div className="project_btn">
                      <a
                        href="https://www.youtube.com/embed/e1GTNYcql4Q"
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
                      {/* <a
                        href="/brochure/raheja-classique/raheja-classique-brochure.pdf"
                        download
                      >
                        <span className="btn_icn">
                          <FontAwesomeIcon icon={faDownload} />
                        </span>{" "}
                        <span>Download Brochure</span>
                      </a> */}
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
                    src="/img/residential-projects/ongoing/raheja-classique/webp/about.webp"
                    alt="About Raheja Classique"
                    fill
                    sizes="(max-width: 800px) 400px, 350px"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </div>
                <div className="project_btn_container">
                  <div className="project_btn">
                    <a
                      href="https://www.youtube.com/embed/e1GTNYcql4Q"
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
                      src="/img/residential-projects/ongoing/raheja-classique/webp/slider.webp"
                      className="slider_img"
                      alt="raheja classique swimming pool"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/raheja-classique/webp/slider1.webp"
                      className="slider_img"
                      alt="raheja classique tennis court"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide className="slide-animation__item-container">
                  <div className="img">
                    <img
                      src="/img/residential-projects/ongoing/raheja-classique/webp/slider2.webp"
                      className="slider_img"
                      alt="raheja classique club house"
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
                <div className="spec_content_left">
                  <Parallax speed={-5} translateX={["-100px", "0px"]}>
                    <div className="img-respon spec-img pc">
                      <Image
                        src="/img/residential-projects/ongoing/raheja-classique/webp/about1.webp"
                        alt="raheja classique club house"
                        fill
                        sizes="(max-width: 600px) 90vw, 563px"
                        style={{ objectFit: "cover", objectPosition: "center" }}
                      />
                    </div>
                  </Parallax>
                  <div className="img-respon spec-img mob">
                    <Image
                      src="/img/residential-projects/ongoing/raheja-classique/webp/about1.webp"
                      alt="raheja classique club house"
                      fill
                      sizes="((max-width: 600px) 90vw, 563px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                </div>
                <div className="spec_content_right pc">
                  <Parallax speed={-1} translateX={["50px", "0px"]}>
                    <h3>Specification </h3>
                    <ul>
                      <li>
                        <Image
                          src="/img/residential-projects/area.png"
                          width={20}
                          height={20}
                          alt="size"
                        />{" "}
                        <span>1200 - 1600(approx.) Sq Ft</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/bhk.png"
                          width={20}
                          height={20}
                          alt="bed"
                        />{" "}
                        <span>3 & 4 BHK</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/shower.png"
                          width={20}
                          height={20}
                          alt="shower"
                        />{" "}
                        <span>4+ Bathrooms</span>
                      </li>
                      <li>Oc Received. Gst Is Not Applicable</li>
                      <li>Ready Possession</li>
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
                        <span>
                          {" "}
                          Ample Car Parking Below the Podium & Basement
                        </span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Children&#39;s Play Area</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>
                          Close-circuit Security with Intercom Connection
                        </span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>Grand Double Height Entrance Lobby</span>
                      </li>
                      <li>
                        <Image
                          src="/img/residential-projects/star.png"
                          width={20}
                          height={20}
                          alt="star"
                        />{" "}
                        <span>
                          High-Speed Elevators, Including Stretcher Elevators
                        </span>
                      </li>
                    </ul>
                    <h4>Address</h4>
                    <p>
                      Off New Link Rd
                      <br />
                      Next to Infiniti Mall
                      <br />
                      Andheri – West
                      <br />
                      Mumbai - 400 058
                    </p>
                    <p className="locationlink">
                      <a
                        href="https://goo.gl/maps/3sLtGzFcoX4MWg3L6"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FontAwesomeIcon icon={faLocation} /> View on Google Map
                      </a>
                    </p>
                  </Parallax>
                </div>
                <div className="spec_content_right mob">
                  <h3>Specification </h3>
                  <ul>
                    <li>
                      <Image
                        src="/img/residential-projects/area.png"
                        width={20}
                        height={20}
                        alt="size"
                      />{" "}
                      <span>1200 - 1600(approx.) Sq Ft</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/bhk.png"
                        width={20}
                        height={20}
                        alt="bed"
                      />{" "}
                      <span>3 & 4 BHK</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/shower.png"
                        width={20}
                        height={20}
                        alt="shower"
                      />{" "}
                      <span>4+ Bathrooms</span>
                    </li>
                    <li>Oc Received. Gst Is Not Applicable</li>
                    <li>Ready Possession</li>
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
                      <span>
                        {" "}
                        Ample Car Parking Below the Podium & Basement
                      </span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Children&#39;s Play Area</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>
                        Close-circuit Security with Intercom Connection
                      </span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>Grand Double Height Entrance Lobby</span>
                    </li>
                    <li>
                      <Image
                        src="/img/residential-projects/star.png"
                        width={20}
                        height={20}
                        alt="star"
                      />{" "}
                      <span>
                        High-Speed Elevators, Including Stretcher Elevators
                      </span>
                    </li>
                  </ul>
                  <h4>Address</h4>
                  <p>
                    Off New Link Rd
                    <br />
                    Next to Infiniti Mall
                    <br />
                    Andheri – West
                    <br />
                    Mumbai - 400 058
                  </p>
                  <p className="locationlink">
                    <a
                      href="https://goo.gl/maps/3sLtGzFcoX4MWg3L6"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FontAwesomeIcon icon={faLocation} /> View on Google Map.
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
                  href="/img/residential-projects/ongoing/raheja-classique/floorplan.webp"
                  data-fancybox="Floorplan"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img
                    src="/img/residential-projects/ongoing/raheja-classique/floorplan.webp"
                    alt="raheja classique floorplan"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section faq_sec">
        <Image
          src="/img/residential-projects/ongoing/raheja-classique/banner2.webp"
          className="slider_img"
          fill
          sizes="(max-width: 600px) 100vw, 100vw"
          alt="residential projects ongoing raheja classique banner2"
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
                <span>Raheja Classique, Andheri West</span>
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
              <ul>
                <li>Vibgyor High School (3.9 km)</li>
                <li>Bombay Cambridge International School (7 km)</li>
                <li>Maneckji Cooper High School (6.5 km)</li>
                <li>Jankidevi Public School ( 2.2 km)</li>
                <li>Bhavan&#39;s College (3.2 km)</li>
                <li>Utpal Sanghvi Global School(4.9km).</li>
              </ul>
            </div>
            <div className="con_box">
              <Image
                src="/img/residential-projects/conec/hospital.png"
                width={80}
                height={80}
                alt="Hospitals"
              />
              <h3>Hospitals</h3>
              <ul>
                <li>Bellevue Hospital(1.6km)</li>
                <li>Kokilaben Dhirubhai Ambani Hospital (1.7 km)</li>
                <li>Criticare Hospital (4km)</li>
                <li>Nanavati Super Specialty Hospital (6.2 km)</li>
              </ul>
            </div>
            <div className="con_box">
              <Image
                src="/img/residential-projects/conec/retail.png"
                width={80}
                height={80}
                alt="Mall"
              />
              <h3>Retail & Commercial Hub</h3>
              <ul>
                <li>Close to Infiniti Mall, Andheri West</li>
                <li>Laxmi Industrial Estate (1.4 Kms)</li>
                <li>Lokhandwala Market Road (1.9 Kms)</li>
                <li>Nirlon Knowledge Park (4.5 Kms)</li>
                <li>Andheri MIDC (7.8 Kms)</li>
              </ul>
            </div>

            <div className="con_box">
              <Image
                src="/img/residential-projects/conec/travel.png"
                width={80}
                height={80}
                alt="train"
              />
              <h3>Travels</h3>
              <ul>
                <li>Metro Station – Adjoining (0.5 km)</li>
                <li>Railway Station – Andheri (4.5 km)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RahejaClassique;
