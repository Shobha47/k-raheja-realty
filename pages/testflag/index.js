import React, { useEffect, useState } from "react";
import Preloader from "@/components/Preloader";
import Head from "next/head";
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

const Home = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time (remove this in your production code)
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);

  return (
    <div>
      {loading ? (
        <Preloader />
      ) : (
        /* Your actual content here */
        <h1></h1>
      )}
      {/* <Preloader /> */}
      <div className="page_main">
        <Head>
          <title>
            K Raheja Realty - Mumbai&#039;s Leading Real Estate Developer Group
          </title>
          <link rel="canonical" href="https://www.krahejarealty.com/" />
          <meta
            name="description"
            content="K Raheja Realty, a known leading real estate developer with a strong presence in Mumbai and Pune offers ready-to-move flats"
          />
          <meta
            property="og:title"
            content="K Raheja Realty - Mumbai&#039;s Leading Real Estate Developer Group"
          />
          <meta
            property="og:description"
            content="K Raheja Realty, a known leading real estate developer with a strong presence in Mumbai and Pune offers ready-to-move flats"
          />
          <meta property="og:url" content="https://www.krahejarealty.com/" />
          <meta property="og:site_name" content="K. Raheja Realty" />
          <meta
            property="article:publisher"
            content="https://www.facebook.com/krahejarealty"
          />
          <meta name="twitter:card" content="summary_large_image" />
          <meta
            name="twitter:title"
            content="K. Raheja Realty - Top Real Estate Developers &amp; Builders in India"
          />
          <meta
            name="twitter:description"
            content="One of India&#039;s leading real estate developers with a strong presence in Mumbai, Pune, Chennai, Bangalore, and Coimbatore and have successfully ventured into areas that range from Housing and Real Estate to Hospitality and the Retail Industry."
          />
          <meta name="twitter:label1" content="Est. reading time" />
          <meta name="twitter:data1" content="1 minute" />
        </Head>
        <VideoBanner />
        <div className="section home_about_sec">
          <div className="container">
            <div className="container_inner">
              <div className="col_50 abt-txt">
                <h1 className="home-font">
                  Story of
                  <br />
                  <span className="home-font">
                    <img src="/img/k-logo.png" alt="Klogo" /> Raheja Realty
                  </span>
                </h1>
                <p className="home-font">
                  With a passion for excellence and a vision to exceed our
                  customers&#39; expectations every time, we at K. Raheja Realty
                  Group, have delivered exemplary projects over decades ahead of
                  their time in planning, scale, and form. Every project we
                  undertake has been built on the tenet of innovation,
                  maintained its exceptional quality, and laid equal emphasis on
                  design, planning, ambiance, precision craftsmanship,
                  functional efficiency, and sustainability. All our projects
                  reflect a rare combination of aesthetics, luxury,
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
                            colorImage="/img/home/about.jpg" // Path to your color image in the public folder
                            alttag="About K. Raheja Realty"
                          />
                        </SwiperSlide>
                        <SwiperSlide>
                          <GrayscaleToColor
                            colorImage="/img/home/about2.jpg" // Path to your color image in the public folder
                            alttag="About K. Raheja Realty"
                          />
                        </SwiperSlide>
                        <SwiperSlide>
                          <GrayscaleToColor
                            colorImage="/img/home/about3.jpg" // Path to your color image in the public folder
                            alttag="About K. Raheja Realty"
                          />
                        </SwiperSlide>
                        <SwiperSlide>
                          <GrayscaleToColor
                            colorImage="/img/home/about4.jpg" // Path to your color image in the public folder
                            alttag="About K. Raheja Realty"
                          />
                        </SwiperSlide>
                        <SwiperSlide>
                          <GrayscaleToColor
                            colorImage="/img/home/about6.jpg" // Path to your color image in the public folder
                            alttag="About K. Raheja Realty"
                          />
                        </SwiperSlide>
                        <SwiperSlide>
                          <GrayscaleToColor
                            colorImage="/img/home/about7.jpg" // Path to your color image in the public folder
                            alttag="About K. Raheja Realty"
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
                          colorImage="/img/home/about.jpg" // Path to your color image in the public folder
                          alttag="About K. Raheja Realty"
                        />
                      </SwiperSlide>
                      <SwiperSlide>
                        <GrayscaleToColor
                          colorImage="/img/home/about2.jpg" // Path to your color image in the public folder
                          alttag="About K. Raheja Realty"
                        />
                      </SwiperSlide>
                      <SwiperSlide>
                        <GrayscaleToColor
                          colorImage="/img/home/about3.jpg" // Path to your color image in the public folder
                          alttag="About K. Raheja Realty"
                        />
                      </SwiperSlide>
                      <SwiperSlide>
                        <GrayscaleToColor
                          colorImage="/img/home/about4.jpg" // Path to your color image in the public folder
                          alttag="About K. Raheja Realty"
                        />
                      </SwiperSlide>
                      <SwiperSlide>
                        <GrayscaleToColor
                          colorImage="/img/home/about6.jpg" // Path to your color image in the public folder
                          alttag="About K. Raheja Realty"
                        />
                      </SwiperSlide>
                      <SwiperSlide>
                        <GrayscaleToColor
                          colorImage="/img/home/about7.jpg" // Path to your color image in the public folder
                          alttag="About K. Raheja Realty"
                        />
                      </SwiperSlide>
                    </Swiper>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="section new_projects_sec">
          <div className="container_inner">
            <div className="container">
              <div className="container_inner">
                <h2 className="home-font">
                  Ongoing{" "}
                  <span className="home-font">Residential Projects</span>
                </h2>
              </div>
            </div>
          </div>
          <div className="container_inner">
            <div className="chalets-wrapp">
              <div className="chalets-item animation-done">
                <div className="chalets-item__img img-cover">
                  <Link href="/raheja-classique-andheri-w">
                    <GrayscaleToColor
                      colorImage="/img/home/res/raheja-claaique.webp" // Path to your color image in the public folder
                      alttag="Raheja Classique, Andheri West"
                    />
                  </Link>
                </div>
                <h3 className="chalets-item__name h3 fade-overflow home-font">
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
                        src="/img/home/res/raheja-claaique.webp"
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
                <h3 className="chalets-item__name h3 fade-overflow">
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
                      residential complex at Malad West by K. Raheja Realty, is
                      to give you the best of two worlds...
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
                <h3 className="chalets-item__name h3 fade-overflow">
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
                      Splendid and magnificent in every way, RAHEJA RESIDENCY F,
                      G, H Wing, brought to you by the renowned K. Raheja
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
                <h3 className="chalets-item__name h3 fade-overflow">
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
        <div className="section">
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
      </div>
    </div>
  );
};

export default Home;
