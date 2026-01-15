// import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Image from "next/image";
import { Parallax } from "react-scroll-parallax";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox.css";
import { SwiperSlide } from "swiper/react";
import MySwiper from "@/components/MySwiperEight";
import Head from "next/head";

function RetreatHotel() {
  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>
          The Retreat Hotel & Convention Centre by K Raheja Realty
        </title>
        <meta
          name="description"
          content="Experience luxury at The Retreat Hotel & Convention Centre by Raheja construction company, escape on Madh Island from Mumbai's fast life. Contact us."
        />
        <meta
          name="keywords"
          content="hotels, hotel in mumbai, best hotels, the retreat hotel & convention centre mumbai, the retreat hotel, retreat hotel, retreat hotel mumbai, luxury hotels, hotels india"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/the-retreat-hotel-convention-centre-mumbai"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="The Retreat Hotel & Convention Centre by K Raheja Realty"
        />
        <meta
          property="og:description"
          content="Experience luxury at The Retreat Hotel & Convention Centre by Raheja construction company, escape on Madh Island from Mumbai's fast life. Contact us."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/the-retreat-hotel-convention-centre-mumbai"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="3 minutes" />
      </Head>
      <MySwiper
        maintitle="The Retreat Hotel & Convention Centre, Mumbai"
        subtitle="A deluxe 5-star tranquil beachfront luxury hotel"
        config=""
        oc=""
      >
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/retreat/banner.webp"
            alt="The Retreat Hotel & Convention Centre Banner 1"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/retreat/banner1.webp"
            alt="The Retreat Hotel & Convention Centre Banner 2"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/retreat/banner2.webp"
            alt="The Retreat Hotel & Convention Centre swimming pool 2"
          />
        </SwiperSlide>
      </MySwiper>
      <div className="section about_page2 pb20-m">
        <div className="container">
          <div className="container_inner">
            <div className="col_50 abt-txt">
              <h2>
                The Retreat Hotel & Convention Centre, <span>Mumbai</span>
              </h2>
              <div className="img mob">
                <img
                  src="/img/hospitality/retreat/about1.jpg"
                  alt="The Retreat Hotel & Convention Centre Aerial View"
                />
              </div>
              <p>
                Located at Madh Island is a hidden refuge, rejuvenating and
                peaceful- The Retreat Hotel & Convention Centre, Mumbai. Owned
                and operated by the renowned <a href="https://www.krahejarealty.com/">K Raheja Realty</a>, it is a tranquil
                5-star deluxe luxury hotel overlooking the beach amidst the
                grilling, fast-paced life of Mumbai city - that prioritises
                environmental and cultural sustainability. Immerse yourself in
                the sweeping vistas of the ocean for an exquisite experience of
                rejuvenation and relaxation in the magnificence of nature.
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-1} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/retreat/about1.jpg"
                    alt="The Retreat Hotel & Convention Centre 1"
                  />
                </div>
              </Parallax>
            </div>
          </div>
          <div className="container_inner hos_col">
            <div className="col_50 img-50 pc">
              <Parallax speed={-1} translateX={["-200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/retreat/gallery/11.webp"
                    alt="The Retreat Hotel & Convention Centre 2"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/hospitality/retreat/gallery/11.webp"
                  alt="The Retreat Hotel & Convention Centre 2"
                />
              </div>
            </div>
            <div className="col_50 abt-txt">
              <p>
                The Retreat Hotel & Convention Centre, Mumbai, has the finest
                luxury at your disposal with handpicked amenities of sheer class
                that redefine elegance. The luxury hotel is home to 145
                tastefully appointed pool/ beach and palm view rooms and a host
                of suites – ranging from the comfortable Superior suites to the
                luxurious Deluxe suites to the opulent Presidential suites.
              </p>
              <p>
                Keeping things pure, its restaurants use fresh produce from
                nearby farms so that you can enjoy sumptuous and exquisite local
                and international cuisines with the most fresh seasonal produce.
                The luxury hotel offers unique dining options like a la carte
                meals at Tangerine Café – 24-hour coffee shop, authentic Chinese
                cuisine at the Oriental Bowl, a specialty restaurant cum bar,
                and a refreshing poolside open-air outlet to unwind during the
                day with picturesque views.
              </p>
            </div>
          </div>
          <div className="container_inner hos_col reverse">
            <div className="col_50 abt-txt">
              <p>
                The panoramic views at The Retreat Hotel & Convention Center
                offer a scenic setting for your bespoke events. Whether it&#39;s
                an intimate party, celebrating festive gatherings, a memorable
                wedding, or a successful corporate event, The Convention Center
                promises exceptionally tailored events with extensive choices
                and flexibility in hosting unforgettable experiences and
                conventions.
              </p>
              <p>
                The Retreat Hotel & Convention Center is also a unique wellness
                destination known for its thoughtful health club. Our ultimate
                goal is to guide you towards a lasting sense of well-being
                through nurturing treatments. Our tranquil setting is home to
                deeply transformative experiences for the mind, body, and soul.
                Whenever you need to get rid of the blues, head to The Retreat,
                where comfort, convenience, and luxury meet!
              </p>
              <p>
                The Retreat Hotel & Convention Center is the perfect luxury
                hotel for those seeking spiritual and recreational delights. Few
                places revere nature&#39;s gifts as we do, so The Retreat Hotel
                & Convention Center is an amazing place to be, naturally!
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-1} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/retreat/gallery/15.webp"
                    alt="The Retreat Hotel & Convention Centre 3"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/hospitality/retreat/gallery/15.webp"
                  alt="The Retreat Hotel & Convention Centre 3"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section tile-gallery-sec bginsection">
        <div className="container-big">
          <div className="container_inner">
            <h2>Gallery</h2>
          </div>
          <div className="container_inner">
            <div className="tile-gallery light-box-gallery">

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/1.webp"
                    data-fancybox="The Retreat Hotel & Convention Centre wedding mandap"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/1.webp" alt="The Retreat Hotel & Convention Centre wedding mandap" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/2.webp"
                    data-fancybox="The Retreat Hotel & Convention Centre family swimming pool"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/2.webp" alt="The Retreat Hotel & Convention Centre family swimming pool" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/3.webp"
                    data-fancybox="The Retreat Hotel & Convention Centre gallery 3"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/3.webp" alt="The Retreat Hotel & Convention Centre gallery 3" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/4.webp"
                    data-fancybox="The Retreat Hotel & Convention Centre gallery 4"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/4.webp" alt="The Retreat Hotel & Convention Centre gallery 4" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/5.webp"
                    data-fancybox="The Retreat Hotel & Convention Centre wedding photography next to swimming pool"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/5.webp" alt="The Retreat Hotel & Convention Centre wedding photography next to swimming pool" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/6.webp"
                    data-fancybox="The Retreat Hotel & Convention Centre gallery 6"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/6.webp" alt="The Retreat Hotel & Convention Centre gallery 6" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/7.webp"
                    data-fancybox="The Retreat Hotel & Convention Centre gallery 7"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/7.webp" alt="The Retreat Hotel & Convention Centre gallery 7" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/8.webp"
                    data-fancybox="The Retreat Hotel & Convention Centre food by the swimming pool"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/8.webp" alt="The Retreat Hotel & Convention Centre food by the swimming pool" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/9.webp"
                    data-fancybox="The Retreat Hotel & Convention Centre gallery 9"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/9.webp" alt="The Retreat Hotel & Convention Centre gallery 9" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/10.webp"
                    data-fancybox="The Retreat Hotel & Convention Centre gallery 10"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/10.webp" alt="The Retreat Hotel & Convention Centre gallery 10" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/11.webp"
                    data-fancybox="The Retreat Hotel & Convention Centre night view by pool side"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/11.webp" alt="The Retreat Hotel & Convention Centre night view by pool side" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/12.webp"
                    data-fancybox="The Retreat Hotel & Convention Centre gallery 12"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/12.webp" alt="The Retreat Hotel & Convention Centre gallery 12" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/13.jpg"
                    data-fancybox="The Retreat Hotel & Convention Centre swimming pool 1"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/13.jpg" alt="The Retreat Hotel & Convention Centre swimming pool 1" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/14.jpg"
                    data-fancybox="The Retreat Hotel & Convention Centre gallery 14"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/14.jpg" alt="The Retreat Hotel & Convention Centre gallery 14" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/retreat/gallery/15.webp"
                    data-fancybox="The Retreat Hotel & Convention Centre gallery 15"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/retreat/gallery/15.webp" alt="The Retreat Hotel & Convention Centre gallery 15" />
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

export default RetreatHotel;
