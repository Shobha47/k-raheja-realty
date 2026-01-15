import InnerImageBanner from "@/components/ui/InnerImageBanner";
import { Parallax } from "react-scroll-parallax";
import { SwiperSlide } from "swiper/react";
import MySwiper from "@/components/MySwiperEight";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox.css";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";

function InfinityBuilding() {
  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>
          Infinity IT Park, Malad East - Commercial Property in Mumbai
        </title>
        <meta
          name="description"
          content="Infinity IT Park, Malad East by K Raheja is a prime commercial building with proposed SEZ, ideal for IT & ITES in Mumbai’s top commercial real estate projects."
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/infinity-it-park-malad-east-commercial-property"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Infinity IT Park, Malad East - Commercial Property in Mumbai"
        />
        <meta
          property="og:description"
          content="Infinity IT Park, Malad East by K Raheja is a prime commercial building with proposed SEZ, ideal for IT & ITES in Mumbai’s top commercial real estate projects."
        />
        <meta
          name="keywords"
          content="commercial building, k raheja, infinity it park, commercial real estate, infinity it park malad east"
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/infinity-it-park-malad-east-commercial-property"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="2 minutes" />
      </Head>
      {/* <InnerImageBanner
        imgurl="/img/commercial/ongoing/infinity-it-building/banner.jpg"
        maintitle="Infinity IT Park, Goregaon East"
        subtitle="This massive 2.25 million square feet commercial building is a master plan for all your business ventures"
      /> */}
      <MySwiper
        maintitle="Infinity IT&nbsp;Park, Malad&nbsp;East"
        subtitle="This massive 2.25 million square feet commercial building is a master plan for all your business ventures"
        config=""
        oc=""
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-b1.webp"
            alt="infinity it building banner 1"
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
            src="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-b2.webp"
            alt="infinity it building banner 2"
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
            src="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-b3.webp"
            alt="infinity it building banner 3"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
      </MySwiper>
      <div className="section bginsection">
        <div className="container">
          <div className="container_inner">
            <h2 className="main-title">
              INFINITY IT&nbsp;PARK <span>MALAD&nbsp;EAST</span>
            </h2>
            <p>
              At K Raheja Realty, we believe in creating spaces that are
              examples of outstanding work-life balance. Infinity IT Park, at
              Goregaon East, is one marquee address that does the job perfectly.
              It makes your work-life balance the envy for all. This massive
              2.25 million-square-foot commercial building is a master plan for
              all your business ventures. Aimed at revolutionizing workspaces in
              Mumbai, our future-ready office spaces are a class apart, with
              every service and every amenity one could ask for in a <a href="https://www.krahejarealty.com/commercial-ongoing-projects">commercial
              building</a>.
            </p>
          </div>
        </div>
      </div>
      <div className="section about_page2">
        <div className="container">
          <div className="container_inner">
            <div className="col_50 abt-txt">
              <h3>
                TOP COMMERCIAL BUILDING IN <span>MALAD EAST, MUMBAI</span>
              </h3>
              <p>
                Infinity IT Park is a high-performance commercial building
                designed with the choicest entrepreneurial facilities for a
                strong workforce. We have instilled best practices in design,
                technology, safety systems, and sustainability at the core of
                our future-ready office spaces.
              </p>
              <p>
                Situated in the heart of Mumbai&#39;s Western Suburb, it offers
                exceptional connectivity throughout the city. Since you are well
                connected, it allows you to manage your work-life balance better
                and a few shades wealthier, a few shades happier.
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["100px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-ab1.webp"
                    alt="infinity it building 1"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-parka-ab1.webp"
                  alt="infinity it building 1"
                />
              </div>
            </div>
          </div>
          <div className="container_inner hos_col reverse">
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["-100px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-ab2.webp"
                    alt="infinity it building 2"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-ab2.webp"
                  alt="infinity it building 2"
                />
              </div>
            </div>
            <div className="col_50 abt-txt">
              <p>
                A plethora of hi-tech IT Park facilities and amenities and
                uninterrupted 24×7 operations make Infinity IT Park by <a class="text-gold" href="https://www.krahejarealty.com/">K Raheja
                Realty</a> the best choice among future-ready office spaces in 
                Mumbai.
              </p>
              <p>
                Our strategic location, future-ready infrastructure, and
                excellent commuting facilities have made{" "}
                <a class="text-gold" href="/interface-it-park">Infinity IT Park</a> the
                preferred choice for renowned companies like Kotak Mahindra
                Bank, Kotak Insurance, Kotak Prime, TCS, Tata AIG, BNP Paribas,
                Emphasis, and many more, witnessing a galore of monumental
                triumphs.
              </p>
            </div>
          </div>
          <div className="container_inner hos_col">
            <div className="col_50 abt-txt">
              <h3>
                Key <span>highlights</span>
              </h3>
              <div className="key_highlights">
                <ul>
                  <li>Ready possession with Building OC Received</li>
                  <li>Impressive double-height entrance lobby</li>
                  <li>
                    Large floor plate design to enable maximum light penetration
                    and space utilization
                  </li>
                  <li>Double glaze glass front facade with ACP cladding</li>
                  <li>
                    Exclusive campus with separate gated compound for each
                    Building
                  </li>
                  <li>Situated near upcoming Metro Station</li>
                  <li>It has excellent infrastructure</li>
                  <li>Option available for Built-to-suit</li>
                </ul>
              </div>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["100px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-ab3.webp"
                    alt="infinity it building 3"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-ab3.webp"
                  alt="infinity it building 3"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section tile-gallery-sec">
        <div className="container-big">
          <div className="container_inner">
            <h3>Gallery</h3>
          </div>
          <div className="container_inner">
            <div className="tile-gallery light-box-gallery">

              <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-g1.webp"
                  data-fancybox="infinity it building gallery 1"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-g1.webp" alt="infinity it building gallery 1" />
                </a>
              </div>
            </div>

              <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-g2.webp"
                  data-fancybox="infinity it building gallery 2"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-g2.webp" alt="infinity it building gallery 2" />
                </a>
              </div>
            </div>

              <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-g3.webp"
                  data-fancybox="infinity it building gallery 3"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/commercial/ongoing/infinity-it-building/comm-infinity-it-park-g3.webp" alt="infinity it building gallery 3" />
                </a>
              </div>
            </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InfinityBuilding;
