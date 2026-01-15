// import Preloader from "@/components/Preloader";
import Head from "next/head";
import { useState } from "react";
import { useRef } from "react";
import VideoBanner from "@/components/ui/VideoBanner";
import Link from "next/link";
import ExploreMoreBtn from "@/components/ui/ExploreMoreBtn";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Parallax } from "react-scroll-parallax";
import "swiper/css";
import "swiper/css/pagination";
import BlogSlider from "@/components/ui/BlogSlider";
import GrayscaleToColor from "@/components/useGrayscaleToColor";
import Image from "next/image";
import TestimonialSlider from "@/components/ui/TestimonialSlider";
// import Canvas from "@/components/Canvas";
// import WebGLCanvas from "@/components/WebGLCanvas";
// import SlidingPopup from "@/components/SlidingPopup"; 

const HomePage = () => {
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   setTimeout(() => {
  //     setLoading(false);
  //   }, 3000);
  // }, []);

  const swiperRef = useRef(null);

  const handleMouseEnter = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.stop();
    }
  };

  const handleMouseLeave = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.start();
    }
  };

  const [readMore, setReadMore] = useState(false);

  const extraContent = (
    <div className="extra-content">
    <p className="pb50">
       
      </p>

      <p>
        Every space we build reflects a blend of astute craftsmanship, quality construction, aesthetics, 
        functionality, sustainability, and cutting-edge technologies. Under the visionary leadership of Mr. Sandeep Raheja, the company 
          has ventured into multiple real estate asset classes and continues to scale greater heights of success year after year.

      </p>
      <h2>DISCOVER OUR DIVERSE PORTFOLIO OF PROPERTIES</h2>
      <p>
        In addition to developing a range of exceptional residential properties, our group has also spread its wings across other property segments, 
        including commercial, retail, and hospitality. By developing an array of superior properties under these different asset classes, we have 
        expanded our portfolio to fulfil the varied requirements of property buyers and investors. 
        From <a className="text-gold" href="https://www.krahejarealty.com/luxury-apartments-in-mumbai">luxury apartments</a> and world-class workspaces 
        to popular retail centres and 5-star hotels and resorts, the <b>real estate developer</b> has several architectural masterpieces to its credit.

      </p>
      <h3>Residential</h3>
      <p>
        Under residential real estate, we offer ready-to-move-in <b>luxury apartments</b> in varying configurations across different projects, 
          equipped with high-end features and impressive amenities. These modern homes effectively cater to contemporary tastes and needs, 
          providing a holistic urban living experience filled with immense comforts and luxuries. Whether it is the location of these 
          <a className="text-gold" href="https://www.krahejarealty.com/residential-ongoing-projects"> residential projects</a>, the neighbourhood 
            and community, the surrounding infrastructure, or the connectivity and transportation options, we meticulously 
          consider every single element within and around the properties for your all-round convenience.
      </p>
      <h3>Commercial </h3>
      <p>
        As one of the <b>top realty companies in Mumbai</b>, our <b>commercial projects</b> include two state-of-the-art 
        IT (Information Technology) parks - Infinity IT Park, Malad East and Interface IT Park, Malad West. 
        These massive properties consist of future-ready office spaces complemented with numerous top-of-the-line 
        amenities and facilities, the construction meeting international benchmarks and quality parameters. 
        Designed for uninterrupted business operations, the OC-received buildings are home to the offices of many 
        reputed companies and multinational corporations from various sectors, including IT/ITES and BFSI, among others.

      </p>
      <h3>Retail</h3>
      <p>
          Infiniti Mall, Malad West and Infiniti Mall, Andheri West are divisions of <b>K Raheja Realty</b>, one of the <b>top realty 
          companies in Mumbai</b>. These malls have emerged as the city’s most popular destinations for shopping, dining, recreation, 
          leisure, and entertainment for locals and tourists alike. Featuring a wide range of retail brand stores, multi-cuisine restaurants, 
          kids’ entertainment zones, multiplexes, etc. as well as a line-up of exciting events, these shopping malls are the ultimate place to 
          unwind and indulge in family-friendly fun.
      </p>
      <h3>Hospitality</h3>
      <p>
        The luxury hotels and resorts developed by <b>K Raheja Realty</b>, a highly reputed <b>real estate developer</b>, are exemplary projects 
        that have redefined the landscape of the Indian hospitality sector. Magnificent designs, regal architecture, luxurious 
        accommodations, impeccable service, and picturesque locations characterise every single property. These sophisticated venues are 
        perfect for relaxed holidays, staycations, business conferences, grand wedding celebrations, and more events.
      </p>

      <h2>SOLID PRESENCE IN TOP INDIAN CITIES</h2>
      <p>Our group has established a strong presence as a leading <b>real estate developer</b> in major cities such as Mumbai and Pune, among others. 
          All the projects we have helmed across these locations strive to provide the finest experiences to our clients - be it our luxury 
          <b> residential projects</b>, <b>commercial projects </b>, hospitality projects, or retail developments. While unmatched quality, magnificent architecture, 
          and functional designs are the hallmarks of all our properties, we are also deeply committed to sustainable building practices in the projects 
          we undertake. Our contribution to sustainability initiatives in urban real estate construction has received widespread industry recognition 
          through a number of prestigious awards.
      </p> 

    <h2 className="main-title">
        ONGOING<span> RESIDENTIAL PROJECTS</span>
      </h2>

    <h3>Raheja Residency, Malad East</h3>
    <p><a className="text-gold" href="https://www.krahejarealty.com/raheja-residency-malad-east">Raheja Residency </a>is among the best residential properties in
            Mumbai’s prime suburban locale of Malad East. The neighbourhood 
        is home to an affluent community of residents, boasts fantastic infrastructure, and seamless connectivity by road, local railway, 
        and the metro. The high-rise building complex comprises lavish <b>luxury apartments</b>, open green spaces, and a host of splendid amenities 
        that make it a coveted place to own a home in. 
     </p>
    <h4 className="mb20">Features</h4>
     <ul className="features">
          <li>Configuration: 2 BHK flats</li>
          <li>Construction status: Ready to move (OC-received)</li>
          <li>Area: 710+ sq.ft. (approx)</li>
     </ul>

    <h3>Raheja Classique, Andheri West</h3>
    <p>Andheri is yet another sought-after residential market in Mumbai with its proximity to important landmarks and business hubs, 
      and <a className="text-gold" href="https://www.krahejarealty.com/raheja-classique-andheri-w">Raheja Classique </a>in 
          Andheri West is the perfect property to benefit from the various locational advantages of the region. 
          The gated community not only offers heightened security and a wide array of amenities within its premises, but also has all 
          necessary facilities in its immediate neighbourhood.
     </p>
    <h4 className="mb20">Features</h4>
     <ul className="features">
          <li>Configuration: 3 & 4 BHK flats</li>
          <li>Construction status: Ready to move (OC-received)</li>
          <li>Area: 1,200+ sq.ft. (approx)</li>
     </ul>  

    <h3>Raheja Interface Heights, Malad West</h3>
    <p>At <a className="text-gold" href="https://www.krahejarealty.com/raheja-interface-heights-malad-west">Raheja Interface Heights</a> in Malad West lies a world of unparalleled luxury, a self-sufficient gated community comprising tastefully 
      crafted homes for discerning homebuyers. Combining the cosy comforts of nature with the elegance of upscale living, this residential 
      complex is a place where you can find your calm within the urban chaos. From the poshest amenities to crucial infrastructural facilities, 
      everything you need is right at your doorstep at this address.
     </p>
    <h4 className="mb20">Features</h4>
     <ul className="features">
          <li>Configuration: 2 & 3 BHK flats</li>
          <li>Construction status: Ready to move (OC-received)</li>
          <li>Area: 720+ sq.ft. (approx)</li>
     </ul>  

       <h3>Raheja Gardens, Wanwadi, Pune</h3>
    <p>Raheja Gardens, Wanwadi, is one of the most outstanding <b>residential projects </b>in the culturally vibrant and rapidly 
        developing city of Pune. Nestled amid lush green environs, this property with its spectacular architecture and superior 
        amenities is a haven of peace and tranquillity. The residents of the <b>luxury apartments </b>at Raheja Gardens witness the 
        very best of urban living experiences that Pune has to offer, every single day.
     </p>
    <h4 className="mb20">Features</h4>
     <ul className="features">
          <li>Configuration: 3 BHK flats</li>
          <li>Construction status: Ready to move (OC-received)</li>
          <li>Area: 950+ sq.ft. (approx)</li>
     </ul>           
    </div>
  );

  const linkName = readMore ? "Read Less" : "Read More";

  return (
    <div>
      {/* {loading ? (
        <Preloader />
      ) : (
        <h1></h1>
      )} */}
      <div className="page_main">
        <Head>
          <title>
            K&nbsp;Raheja Realty - Mumbai&#039;s Leading Real Estate Developer
            Group
          </title>
          <link rel="canonical" href="https://www.krahejarealty.com/home-page" />
          <meta
            name="description"
            content="K&nbsp;Raheja Realty, a known leading real estate developer with a strong presence in Mumbai and Pune offers ready-to-move flats."
          />
          <meta
            property="og:title"
            content="K&nbsp;Raheja Realty - Mumbai&#039;s Leading Real Estate Developer Group"
          />
          <meta
            property="og:description"
            content="K&nbsp;Raheja Realty, a known leading real estate developer with a strong presence in Mumbai and Pune offers ready-to-move flats"
          />
          <meta property="og:url" content="https://www.krahejarealty.com/home-page" />
          <meta property="og:site_name" content="K&nbsp;Raheja Realty" />
          <meta
            property="article:publisher"
            content="https://www.facebook.com/krahejarealty"
          />
          <meta name="twitter:card" content="summary_large_image" />
          <meta
            name="twitter:title"
            content="K&nbsp;Raheja Realty - Top Real Estate Developers &amp; Builders in India"
          />
          <meta
            name="twitter:description"
            content="One of India&#039;s leading real estate developers with a strong presence in Mumbai, Pune, Chennai, Bangalore, and Coimbatore and have successfully ventured into areas that range from Housing and Real Estate to Hospitality and the Retail Industry."
          />
          <meta name="twitter:label1" content="Est. reading time" />
          <meta name="twitter:data1" content="1 minute" />
        </Head>
        {/* <WebGLCanvas /> */}
        <VideoBanner />
        <div className="mobile-banner">
          <Image
            src="/img/home/mobile-banner-img.webp"
            fill
            sizes="(max-width: 600px) 100vw"
            alt="About K Raheja Realty"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
            loading="eager"
          />
        </div>
        <div className="section home_about_sec rakshabandhan-bg">
          <div className="container">
            <div className="container_inner">
              <div className="col_50 abt-txt">
                <h1 className="main-title">
                  <div className="image-wrapper">
                    <Image src="/img/flute.png" alt="Happy Krishna Janmashtami" className="title-image" />
                  </div>
                  <span>2Story of</span> <br />{" "}
                  
                    {/* <img src="/img/k-logo.png" alttag="K" />  */}
                    <span>K&nbsp;Raheja Realty</span>
                </h1>
                <p>
                  With a passion for excellence and a vision to exceed our
                  customers&#39; expectations every time, we at K&nbsp;Raheja
                  Realty Group, have delivered exemplary projects over decades
                  ahead of their time in planning, scale, and form. Every
                  project we undertake has been built on the tenet of
                  innovation, maintained its exceptional quality, and laid equal
                  emphasis on design, planning, ambiance, precision
                  craftsmanship, functional efficiency, and sustainability. All
                  our projects reflect a rare combination of aesthetics, luxury,
                  affordability, and artistry at their best.
                </p>

                <ExploreMoreBtn
                  linkurl="/about-us-k-raheja-realty"
                  linktext="Explore More"
                />
              </div>
              <div className="col_50 img-50">
                <div className="img-slide pc">
                  <Parallax speed={-5} translateX={["200px", "0px"]}>
                    <div className="home-about-slider">
                      <Swiper
                        // install Swiper modules
                        modules={[Autoplay, Pagination]}
                        loop={true}
                        pagination={true}
                        slidesPerView={1}
                        autoplay={{
                          delay: 2000,
                          disableOnInteraction: false,
                        }}
                      >
                        <SwiperSlide>
                          <GrayscaleToColor
                            colorImage="/img/home/story1.webp" // Path to your color image in the public folder
                            alttag="About K&nbsp;Raheja Realty"
                          />
                        </SwiperSlide>
                        <SwiperSlide>
                          <GrayscaleToColor
                            colorImage="/img/home/story2.webp" // Path to your color image in the public folder
                            alttag="About K&nbsp;Raheja Realty"
                          />
                        </SwiperSlide>
                        <SwiperSlide>
                          <GrayscaleToColor
                            colorImage="/img/home/story3.webp" // Path to your color image in the public folder
                            alttag="About K&nbsp;Raheja Realty"
                          />
                        </SwiperSlide>
                        <SwiperSlide>
                          <GrayscaleToColor
                            colorImage="/img/home/story4.webp" // Path to your color image in the public folder
                            alttag="About K&nbsp;Raheja Realty"
                          />
                        </SwiperSlide>
                        <SwiperSlide>
                          <GrayscaleToColor
                            colorImage="/img/home/story5.webp" // Path to your color image in the public folder
                            alttag="About K&nbsp;Raheja Realty"
                          />
                        </SwiperSlide>
                        <SwiperSlide>
                          <GrayscaleToColor
                            colorImage="/img/home/story6.webp" // Path to your color image in the public folder
                            alttag="About K&nbsp;Raheja Realty"
                          />
                        </SwiperSlide>
                      </Swiper>
                    </div>
                  </Parallax>
                </div>
                <div className="img-slide mob">
                  <div className="home-about-slider">
                    <Swiper
                      // install Swiper modules
                      modules={[Autoplay, Pagination]}
                      loop={true}
                      pagination={true}
                      slidesPerView={1}
                      autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                      }}
                    >
                      <SwiperSlide>
                        <GrayscaleToColor
                          colorImage="/img/home/story1.webp" // Path to your color image in the public folder
                          alttag="About K&nbsp;Raheja Realty"
                        />
                      </SwiperSlide>
                      <SwiperSlide>
                        <GrayscaleToColor
                          colorImage="/img/home/story2.webp" // Path to your color image in the public folder
                          alttag="About K&nbsp;Raheja Realty"
                        />
                      </SwiperSlide>
                      <SwiperSlide>
                        <GrayscaleToColor
                          colorImage="/img/home/story3.webp" // Path to your color image in the public folder
                          alttag="About K&nbsp;Raheja Realty"
                        />
                      </SwiperSlide>
                      <SwiperSlide>
                        <GrayscaleToColor
                          colorImage="/img/home/story4.webp" // Path to your color image in the public folder
                          alttag="About K&nbsp;Raheja Realty"
                        />
                      </SwiperSlide>
                      <SwiperSlide>
                        <GrayscaleToColor
                          colorImage="/img/home/story5.webp" // Path to your color image in the public folder
                          alttag="About K&nbsp;Raheja Realty"
                        />
                      </SwiperSlide>
                      <SwiperSlide>
                        <GrayscaleToColor
                          colorImage="/img/home/story6.webp" // Path to your color image in the public folder
                          alttag="About K&nbsp;Raheja Realty"
                        />
                      </SwiperSlide>
                    </Swiper>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="section new_projects_sec rakshabandhan-bg">
          <div className="container_inner">
            <div className="container">
              <div className="container_inner">
                <h2 className="home-font">
                  <span>Ongoing{" "}
                  Residential Projects</span>
                </h2>
              </div>
            </div>
          </div>
          <div className="container_inner">
            <div className="chalets-wrapp mt0-m">
              <div className="chalets-item animation-done">
                <div className="chalets-item__img img-cover">
                  <Link href="/raheja-classique-andheri-w">
                    <GrayscaleToColor
                      colorImage="/img/home/res/raheja-claaique.jpg" // Path to your color image in the public folder
                      alttag="Raheja Classique, Andheri West"
                    />
                  </Link>
                </div>
                <h3 className="chalets-item__name h3 fade-overflow home-font mt0-m">
                  <Link
                    className="home-font"
                    href="/raheja-classique-andheri-w"
                  >
                    Raheja Classique
                    <span className="home-font">Andheri West</span>
                  </Link>
                </h3>
                <div className="chalets-item__key text-overhead">
                  <Link href="/raheja-classique-andheri-w">
                    <span className="home-font">
                      3 & 4 BHK Apartments | 1200+ Sq Ft
                    </span>
                  </Link>
                </div>
                <div className="chalets-item__text">
                  <Link href="/raheja-classique-andheri-w">
                    <p className="home-font">
                      Located in the heart of Mumbai at Andheri West, The Raheja
                      Classique is perfectly suited for the comfort of a
                      work-life balance that every person desires.
                    </p>
                  </Link>
                  <Link
                    href="/raheja-classique-andheri-w"
                    className="discover-m"
                  >
                    <span>
                      <span className="home-font">Discover</span>
                      <span>
                        <FontAwesomeIcon icon={faArrowRight} />
                      </span>
                    </span>
                  </Link>
                </div>
                <div className="chalets-hover shadow-wrapp">
                  <div className="chalets-hover__img img-cover">
                    <Link href="/raheja-classique-andheri-w">
                      <Image
                        src="/img/home/res/raheja-claaique.jpg"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        alt="Raheja Classique, Andheri West"
                        style={{
                          objectFit: "cover",
                          objectPosition: "center",
                        }}
                      />
                    </Link>
                  </div>
                  <div className="chalets-hover__content">
                    <div className="chalets-hover__name h3">
                      <span className="home-font">Raheja Classique</span>
                    </div>
                    <Link
                      href="/raheja-classique-andheri-w"
                      className="chalets-hover__link link-white link-arrow"
                    >
                      <svg
                        viewBox="0 0 20 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M13.1538 1L19 6.64706M19 6.64706L13.1538 13M19 6.64706L1.70392e-07 6.64706"
                          stroke="#0B0B0A"
                        ></path>
                      </svg>
                      <span className="link-arrow__text">
                        <span className="home-font">Discover</span>
                        <span className="home-font">Discover</span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="chalets-item animation-done">
                <div className="chalets-item__img img-cover">
                  <Link href="/raheja-interface-heights-malad-west">
                    <GrayscaleToColor
                      colorImage="/img/home/res/interface-heights.jpg" // Path to your color image in the public folder
                      alttag="Interface Heights, Malad West"
                    />
                  </Link>
                </div>
                <h3 className="chalets-item__name h3 fade-overflow mt0-m">
                  <Link
                    className="home-font"
                    href="/raheja-interface-heights-malad-west"
                  >
                    Raheja Interface Heights
                    <span className="home-font">Malad West</span>
                  </Link>
                </h3>
                <div className="chalets-item__key text-overhead">
                  <Link href="/raheja-interface-heights-malad-west">
                    <span className="home-font">
                      2 & 3 BHK Apartments | 720+ Sq Ft
                    </span>
                  </Link>
                </div>
                <div className="chalets-item__text">
                  <Link href="/raheja-interface-heights-malad-west">
                    <p className="home-font">
                      The vision behind Raheja Interface Heights, an exquisite
                      residential complex at Malad West by K&nbsp;Raheja Realty,
                      is to give you the best of two worlds...
                    </p>
                  </Link>
                  <Link
                    href="/raheja-interface-heights-malad-west"
                    className="discover-m"
                  >
                    <span>
                      <span className="home-font">Discover</span>
                      <span>
                        <FontAwesomeIcon icon={faArrowRight} />
                      </span>
                    </span>
                  </Link>
                </div>
                <div className="chalets-hover shadow-wrapp">
                  <div className="chalets-hover__img img-cover">
                    <Link href="/raheja-interface-heights-malad-west">
                      <Image
                        src="/img/home/res/interface-heights.jpg"
                        fill
                        sizes="100vw"
                        alt="Interface Heights, Malad West"
                        style={{
                          objectFit: "cover",
                          objectPosition: "center",
                        }}
                      />
                    </Link>
                  </div>
                  <div className="chalets-hover__content">
                    <div className="chalets-hover__name h3">
                      <Link href="/raheja-interface-heights-malad-west">
                        <span className="home-font">
                          Raheja Interface Heights
                        </span>
                      </Link>
                    </div>
                    <Link
                      href="/raheja-interface-heights-malad-west"
                      className="chalets-hover__link link-white link-arrow"
                    >
                      <svg
                        viewBox="0 0 20 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M13.1538 1L19 6.64706M19 6.64706L13.1538 13M19 6.64706L1.70392e-07 6.64706"
                          stroke="#0B0B0A"
                        ></path>
                      </svg>
                      <span className="link-arrow__text">
                        <span className="home-font">Discover</span>
                        <span className="home-font">Discover</span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="chalets-item animation-done">
                <div className="chalets-item__img img-cover">
                  <Link href="/raheja-residency-malad-east">
                    <GrayscaleToColor
                      colorImage="/img/home/res/raheja-residency.jpg" // Path to your color image in the public folder
                      alttag="Raheja Residency, Malad East"
                    />
                  </Link>
                </div>
                <h3 className="chalets-item__name h3 fade-overflow mt0-m">
                  <Link
                    className="home-font"
                    href="/raheja-residency-malad-east"
                  >
                    Raheja Residency
                    <span className="home-font">Malad East</span>
                  </Link>
                </h3>
                <div className="chalets-item__key text-overhead">
                  <Link href="/raheja-residency-malad-east">
                    <span className="home-font">
                      2 BHK Apartments | 710+ Sq Ft
                    </span>
                  </Link>
                </div>
                <div className="chalets-item__text">
                  <Link href="/raheja-residency-malad-east">
                    <p className="home-font">
                      Splendid and magnificent in every way, RAHEJA RESIDENCY G,
                      H Wing, brought to you by the renowned K&nbsp;Raheja
                      Realty, sets a new standard in well-defined lifestyles.
                    </p>
                  </Link>
                  <Link
                    href="/raheja-residency-malad-east"
                    className="discover-m"
                  >
                    <span>
                      <span className="home-font">Discover</span>
                      <span>
                        <FontAwesomeIcon icon={faArrowRight} />
                      </span>
                    </span>
                  </Link>
                </div>
                <div className="chalets-hover shadow-wrapp">
                  <div className="chalets-hover__img img-cover">
                    <Link href="/raheja-residency-malad-east">
                      <Image
                        src="/img/home/res/raheja-residency.jpg"
                        fill
                        sizes="100vw"
                        alt="Raheja Residency, Malad East"
                        style={{
                          objectFit: "cover",
                          objectPosition: "center",
                        }}
                      />
                    </Link>
                  </div>
                  <div className="chalets-hover__content">
                    <div className="chalets-hover__name h3">
                      <Link
                        className="home-font"
                        href="/raheja-residency-malad-east"
                      >
                        Raheja Residency
                      </Link>
                    </div>
                    <Link
                      href="/raheja-residency-malad-east"
                      className="chalets-hover__link link-white link-arrow"
                    >
                      <svg
                        viewBox="0 0 20 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M13.1538 1L19 6.64706M19 6.64706L13.1538 13M19 6.64706L1.70392e-07 6.64706"
                          stroke="#0B0B0A"
                        ></path>
                      </svg>
                      <span className="link-arrow__text">
                        <span className="home-font">Discover</span>
                        <span className="home-font">Discover</span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="chalets-item animation-done">
                <div className="chalets-item__img img-cover">
                  <Link href="/raheja-gardens-wanwadi-pune">
                    <GrayscaleToColor
                      colorImage="/img/home/res/raheja-gardens.jpg" // Path to your color image in the public folder
                      alttag="Raheja Gardens, Wanwadi, Pune"
                    />
                  </Link>
                </div>
                <h3 className="chalets-item__name h3 fade-overflow mt0-m">
                  <Link
                    className="home-font"
                    href="/raheja-gardens-wanwadi-pune"
                  >
                    Raheja Gardens
                    <span className="home-font">Wanwadi, Pune</span>
                  </Link>
                </h3>
                <div className="chalets-item__key text-overhead">
                  <Link href="/raheja-gardens-wanwadi-pune">
                    <span className="home-font">
                      3 BHK Apartments | 950+ Sq Ft
                    </span>
                  </Link>
                </div>
                <div className="chalets-item__text">
                  <Link href="/raheja-gardens-wanwadi-pune">
                    <p className="home-font">
                      Ready Possession 3 BHK Luxury Flats in (Daffodils)
                      Wanwadi, Pune, at Raheja Gardens, is one of the most
                      sought-after and revered addresses...
                    </p>
                  </Link>
                  <Link
                    href="/raheja-gardens-wanwadi-pune"
                    className="discover-m"
                  >
                    <span>
                      <span className="home-font">Discover</span>
                      <span>
                        <FontAwesomeIcon icon={faArrowRight} />
                      </span>
                    </span>
                  </Link>
                </div>
                <div className="chalets-hover shadow-wrapp">
                  <div className="chalets-hover__img img-cover">
                    <Link href="/raheja-gardens-wanwadi-pune">
                      <Image
                        src="/img/home/res/raheja-gardens.jpg"
                        fill
                        sizes="100vw"
                        alt="Raheja Gardens, Pune"
                        style={{
                          objectFit: "cover",
                          objectPosition: "center",
                        }}
                      />
                    </Link>
                  </div>
                  <div className="chalets-hover__content">
                    <div className="chalets-hover__name h3">
                      <Link
                        className="home-font"
                        href="/raheja-gardens-wanwadi-pune"
                      >
                        Raheja Gardens
                      </Link>
                    </div>
                    <Link
                      href="/raheja-gardens-wanwadi-pune"
                      className="chalets-hover__link link-white link-arrow"
                    >
                      <svg
                        viewBox="0 0 20 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M13.1538 1L19 6.64706M19 6.64706L13.1538 13M19 6.64706L1.70392e-07 6.64706"
                          stroke="#0B0B0A"
                        ></path>
                      </svg>
                      <span className="link-arrow__text">
                        <span className="home-font">Discover</span>
                        <span className="home-font">Discover</span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="section rakshabandhan-bg">
          <div className="container">
            <div className="container_inner">
              <h2 className="home-font"><span>Testimonials</span></h2>
            </div>
            <div className="container_inner">
              <div>
                <TestimonialSlider />
              </div>
            </div>
          </div>
        </div>
        <div className="section rakshabandhan-bg">
          <div className="container">
            <div className="container_inner">
              <h2 className="home-font">Blogs</h2>
            </div>
            <div className="container_inner">
              <div>
                <BlogSlider />
              </div>
            </div>
          </div>
        </div>

    <div className="section pt0">
           <div className="container">
                  <h1 className="main-title">
                  <div className="image-wrapper-sec">
                    <Image src="/img/flute.png" alt="Happy Krishna Janmashtami" className="title-image" />
                  </div>
                    <span>EXPLORE THE WORLD OF K RAHEJA REALTY: INDIA’S TRUSTED REAL ESTATE DEVELOPER</span>
                  </h1>
      <p>
       Among the various players in the Indian property market, <b>K Raheja Realty</b> is a revered <b>real estate developer </b>
       that stands a class apart thanks to its supreme legacy of over 67 years. We have always prioritised our clients’ 
       evolving expectations when conceptualising any project, which has enabled us to develop several outstanding 
        <a className="text-gold" href="https://www.krahejarealty.com/luxury-apartments-in-mumbai"> luxury apartments </a>and architectural landmarks through the decades. 
      </p>           
      <div className="container_inner">
      <div className="explore-btn read-more-btn-h">
                <a
                  onClick={() => {
                    setReadMore(!readMore);
                  }}
                >
                 
                  {linkName}
                </a>
            </div>
          </div>
        {readMore && extraContent}
           </div>
         </div>

        {/* <SlidingPopup /> */}
      </div>
      {/* <Canvas /> */}
    </div>
  );
};

export default HomePage;
