// import InnerImageBanner from "@/components/ui/InnerImageBanner";
import { SwiperSlide } from "swiper/react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import "swiper/css";
import "swiper/css/pagination";
import MySwiper from "@/components/MySwiperEight";
import Head from "next/head";
import Image from "next/image";

function ComOngoing() {
  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>
          Infinity & Interface: K Raheja’s Malad Commercial Spaces
        </title>
        <meta
          name="description"
          content="K Raheja Realty is reshaping Mumbai’s commercial real estate with projects like Infinity IT Park Malad East and Interface IT Park Malad West. Contact us today!"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/commercial-ongoing-projects"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          name="keywords"
          content="commercial building, k raheja, commercial real estate, infinity it park malad east, interface it park, interface it park malad west"
        />
        <meta
          property="og:title"
          content="Infinity & Interface: K Raheja’s Malad Commercial Spaces"
        />
        <meta
          property="og:description"
          content="K Raheja Realty is reshaping Mumbai’s commercial real estate with projects like Infinity IT Park Malad East and Interface IT Park Malad West. Contact us today!"
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/commercial-ongoing-projects"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
      </Head>
      {/* <InnerImageBanner
        imgurl="/img/commercial/ongoing/infinity-it-building/banner.jpg"
        maintitle="Ongoing Commercial Projects"
        subtitle=""
      /> */}
      <MySwiper
        maintitle="Ongoing Commercial Projects"
        subtitle=""
        config=""
        oc=""
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/commercial/ongoing/infinity-it-building/banner.webp"
            alt="commercial projects banner"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/commercial/ongoing/banner1.webp"
            alt="commercial projects banner"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/commercial/ongoing/banner.webp"
            alt="commercial projects banner"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
      </MySwiper>
      <div className="section new_projects_sec">
        <div className="container_inner">
          <div className="container">
            <div className="container_inner">
              <h2>
                Ongoing <span>Commercial&nbsp;Projects</span>
              </h2>
            </div>
          </div>
        </div>
        <div className="container_inner">
          <div className="chalets-wrapp">
            <div className="chalets-item animation-done">
              <div className="chalets-item__img img-cover">
                <Link href="/infinity-it-park-malad-east-commercial-property">
                  <Image
                    src="/img/commercial/ongoing/infinity-it-building/about1.webp"
                    alt="Infinity IT Park"
                    priority={true}
                    fill
                    sizes="(max-width: 600px) 70vw, 25vw"
                    style={{
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                </Link>
              </div>
              <h3 className="chalets-item__name h3 fade-overflow">
                <Link href="/infinity-it-park-malad-east-commercial-property">
                  Infinity IT Park
                  <span>Malad East</span>
                </Link>
              </h3>
              <div className="chalets-item__key text-overhead">
                <Link href="/infinity-it-park-malad-east-commercial-property">
                  <span>
                    Top Commercial Building In Malad&nbsp;East, Mumbai
                  </span>
                </Link>
              </div>
              <div className="chalets-item__text">
                <Link href="/infinity-it-park-malad-east-commercial-property">
                  <p>
                    Infinity IT Park is a high-performance commercial building
                    designed with the choicest entrepreneurial facilities for a
                    strong workforce.
                  </p>
                </Link>
                <Link
                  href="/infinity-it-park-malad-east-commercial-property"
                  className="discover-m"
                >
                  <span>
                    <span>Discover</span>
                    <span>
                      <FontAwesomeIcon icon={faArrowRight} />
                    </span>
                  </span>
                </Link>
              </div>
              <div className="chalets-hover shadow-wrapp">
                <div className="chalets-hover__img img-cover">
                  <Link href="/infinity-it-park-malad-east-commercial-property">
                    <Image
                      src="/img/commercial/ongoing/infinity-it-building/about1.webp"
                      alt="Infinity IT Park"
                      priority={true}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />
                  </Link>
                </div>
                <div className="chalets-hover__content">
                  <Link href="/infinity-it-park-malad-east-commercial-property">
                    <div className="chalets-hover__name h3">
                      Infinity IT Park
                    </div>
                  </Link>
                  <Link
                    href="/infinity-it-park-malad-east-commercial-property"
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
                      <span>Discover</span>
                      <span>Discover</span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="chalets-item animation-done">
              <div className="chalets-item__img img-cover">
                <Link href="/interface-it-park-malad-west">
                  <Image
                    src="/img/commercial/ongoing/interface-it-park/about1.webp"
                    alt="Interface IT Park (IT-14)"
                    priority={true}
                    fill
                    sizes="(max-width: 600px) 70vw, 25vw"
                    style={{
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                </Link>
              </div>
              <h3 className="chalets-item__name h3 fade-overflow">
                <Link href="/interface-it-park-malad-west">
                  Interface IT Park (IT-14)
                  <span>Malad West</span>
                </Link>
              </h3>
              <div className="chalets-item__key text-overhead">
                <Link href="/interface-it-park-malad-west">
                  <span>FUTURE-READY OFFICE SPACES</span>
                </Link>
              </div>
              <div className="chalets-item__text">
                <Link href="/interface-it-park-malad-west">
                  <p>
                    Interface IT Park, developed by K Raheja Realty, proudly
                    stands as a testament to excellence in one of Mumbai&#39;s
                    highly sought-after areas, Malad West
                  </p>
                </Link>
                <Link
                  href="/interface-it-park-malad-west"
                  className="discover-m"
                >
                  <span>
                    <span>Discover</span>
                    <span>
                      <FontAwesomeIcon icon={faArrowRight} />
                    </span>
                  </span>
                </Link>
              </div>
              <div className="chalets-hover shadow-wrapp">
                <div className="chalets-hover__img img-cover">
                  <Link href="/interface-it-park-malad-west">
                    <Image
                      src="/img/commercial/ongoing/interface-it-park/about1.webp"
                      alt="Interface IT Park (IT-14)"
                      priority={true}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />
                  </Link>
                </div>
                <div className="chalets-hover__content">
                  <div className="chalets-hover__name h3">
                    <Link href="/interface-it-park-malad-west">
                      Interface IT Park (IT-14)
                    </Link>
                  </div>
                  <Link
                    href="/interface-it-park-malad-west"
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
                      <span>Discover</span>
                      <span>Discover</span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section cp_test">
        <div className="container">
          <div className="container_inner">
            <Link href="/commercial-completed-projects" className="cp-btn">
              <h3>
                Completed Projects <span>&#8594;</span>
              </h3>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ComOngoing;
