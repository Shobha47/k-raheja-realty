// import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Image from "next/image";
import { Parallax } from "react-scroll-parallax";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox.css";
import { SwiperSlide } from "swiper/react";
import MySwiper from "@/components/MySwiperEight";
import Head from "next/head";
import Link from "next/link";

function ConordPune() {
  return (
    <div className="page_main">
      <Head>
        <title>Conrad Pune - Luxury 5 Star Hotel in Koregaon Park, Pune</title>
        <meta
          name="description"
          content="Luxury Hotel in Pune having restaurants like Al Di La (Rooftop Restaurant) Coriander Kitchen, Koji, Masu, Zeera, Kabana, and Pune Sugar Box ."
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/conrad-pune"
        />
        <meta
          name="keywords"
          content="hotels, best hotels, conrad pune, luxury hotels, hotels india, the conrad pune, the conrad hotel pune"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Conrad, Pune" />
        <meta
          property="og:description"
          content="Luxury Hotel in Pune having restaurants like Al Di La (Rooftop Restaurant) Coriander Kitchen, Koji, Masu, Zeera, Kabana, and Pune Sugar Box ."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/conrad-pune"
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
        maintitle="Conrad, Pune"
        subtitle="An opulent luxury hotel amidst idyllic settings"
        config=""
        oc=""
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/conard/banner.webp"
            alt="Conrad Pune"
            fill
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>

        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/conard/banner1.webp"
            alt="Conrad Pune Enterance"
            fill
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/conard/banner2.webp"
            alt="Conrad Pune Dining Area and Bar"
            fill
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
      </MySwiper>
      {/* <InnerImageBanner
        imgurl="/img/hospitality/conard/banner.jpg"
        maintitle="Conrad, Pune"
        subtitle="An opulent luxury hotel amidst idyllic settings"
      /> */}
      <div className="section about_page2 pb20-m">
        <div className="container">
          <div className="container_inner">
            <div className="col_50 abt-txt">
              <h2>
                The Conrad, <span>Pune</span>
              </h2>
              <div className="img mob">
                <img
                  src="/img/hospitality/conard/about1.jpg"
                  alt="Conrad Pune lobby 3"
                />
              </div>
              <p>
                Pune is known for its rich cultural history and has emerged as
                the hub of information technology, attracting domestic and
                international business travelers and companies. The Conrad Pune,
                K{" "}
                <Link href="/residential-ongoing-projects">Raheja Realty</Link>{" "}
                is an opulent luxury hotel amidst idyllic settings that makes
                the most tasteful global travelers feel at home. It is a
                sophisticated and refined testament to the high standards and
                service amenities. Here you will find the timeless elegance of a
                luxury hotel comparable to the best in the world and the warm
                authenticity of Indian hospitality.
              </p>
              <p>Our luxury hotel, The Conrad, includes</p>
              <p>
                • 351 deluxe rooms and suites that are among the largest in the
                city
              </p>
              <p>• 20 lavish suites</p>
              <p>• A majestic pillar-less 8,000 sq ft. grand ballroom</p>
              <p>• 7 meeting spaces displaying regal aesthetics</p>
              <p>
                • State-of-art Wedding Studio that is supported by AI for
                one-stop solution for wedding requirements
              </p>
              <p>
                • 7 trendy dining venues are among the city&#39;s favourites,
                including AlDiLa, a gorgeous rooftop restaurant that gives
                breathtaking vistas of the beautiful city of Pune.
              </p>
              <p>
                • Dedicated rejuvenation floor with outdoor
                temperature-controlled pool, 24-hour fitness centre,
                full-service Conrad spa and salon
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/conard/about1.jpg"
                    alt="Conrad Pune lobby 3"
                  />
                </div>
              </Parallax>
            </div>
          </div>
          <div className="container_inner hos_col">
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["-200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/conard/about2.jpg"
                    alt="Conrad Pune Meeting Hall"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/hospitality/conard/about2.jpg"
                  alt="Conrad Pune Meeting Hall"
                />
              </div>
            </div>
            <div className="col_50 abt-txt">
              <p>
                At Conrad Pune, there are no guests, just families returning
                home, so we tailor-make every moment, creating comfortable and
                sophisticated experiences with the utmost discretion, where
                thoughtfulness and attention to detail are part of our daily
                activities.
              </p>
              <p>
                The Conrad Pune represents Pune&#39;s rich culture and heritage
                in its unconventional design; the interiors and exteriors take
                you on short journeys through the city&#39;s local pride. Our
                luxury hotel has award-winning dining facilities like Zeera- the
                Indian speciality restaurant known for its wholesome Indian
                cuisine; AlDiLa – Pune&#39;s highest rooftop restaurant- the
                Resto Bar, a perfect spot to make successful business deals a
                reality; Koji-serving the most versatile range of Chinese,
                Japanese and Thai cuisines; live the nightlife Masu style-a chic
                bar under Conrad Pune&#39;s roof; keep it easy breezy & cool
                with Kabana- a unique poolside café, Pune Sugar Box- delightful
                delicatessen that is also a lobby lounge.
              </p>
            </div>
          </div>
          <div className="container_inner hos_col">
            <div className="col_50 abt-txt">
              <p>
                The Conrad Pune effortlessly blends the majestic grandeur of a
                palace with the unmatched comfort and convenience of a holiday
                experience that will thrill every guest. Make the best of your
                stay at The Conrad Pune with a quick rejuvenation session at
                Conrad Spa, a quick workout at the fitness centre, or a
                refreshing swim in the only outdoor temperature-controlled pool
                in Pune. Whatever your reason for visiting The Conrad Pune, it
                promises to be your partner in living it up to the best in
                India.
              </p>
              <p>
                Our mission at Conrad, Pune, is to deliver excellence -and
                nothing less- from the beginning to the end of your stay with
                us.
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/conard/about3.webp"
                    alt="Bar counter"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/hospitality/conard/about3.webp"
                  alt="Bar counter"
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
              {/* <div className="title-gallery-col">
                <div className="gallery-img">
                  <Image
                    src="/img/hospitality/conard/gallery1.jpg"
                    className="slider_img"
                    fill
                    sizes="100vw"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </div>
              </div>
              <div className="title-gallery-col">
                <div className="gallery-img">
                  <Image
                    src="/img/hospitality/conard/gallery2.jpg"
                    className="slider_img"
                    fill
                    sizes="100vw"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </div>
              </div>
              <div className="title-gallery-col">
                <div className="gallery-img">
                  <Image
                    src="/img/hospitality/conard/gallery3.jpg"
                    className="slider_img"
                    fill
                    sizes="100vw"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </div>
              </div> */}

              <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/hospitality/conard/gallery4.jpg"
                  data-fancybox="Conrad Pune swimming pool night view"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/hospitality/conard/gallery4.jpg" alt="Conrad Pune swimming pool night view" />
                </a>
              </div>
            </div>

              <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/hospitality/conard/gallery5.webp"
                  data-fancybox="Conrad Pune dining area"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/hospitality/conard/gallery5.jpg" alt="Conrad Pune dining area" />
                </a>
              </div>
            </div>

              <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/hospitality/conard/gallery6.jpg"
                  data-fancybox="gallery9"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/hospitality/conard/gallery6.jpg" alt="gallery9" />
                </a>
              </div>
            </div>

              <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/hospitality/conard/gallery7.jpg"
                  data-fancybox="Conrad Pune Breakfast Buffet"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/hospitality/conard/gallery7.jpg" alt="Conrad Pune Breakfast Buffet" />
                </a>
              </div>
            </div>

              <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/hospitality/conard/gallery8.jpg"
                  data-fancybox="conrad pune banquet hall"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/hospitality/conard/gallery8.jpg" alt="conrad pune banquet hall" />
                </a>
              </div>
            </div>

              <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/hospitality/conard/gallery9.jpg"
                  data-fancybox="gallery5"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/hospitality/conard/gallery9.jpg" alt="gallery5" />
                </a>
              </div>
            </div>

            <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/hospitality/conard/gallery10.jpg"
                  data-fancybox="gallery6"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                   <img src="/img/hospitality/conard/gallery10.jpg" alt="gallery6" />
                </a>
              </div>
            </div>

            <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/hospitality/conard/gallery11.jpg"
                  data-fancybox="gallery7"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                   <img src="/img/hospitality/conard/gallery11.jpg" alt="gallery7" />
                </a>
              </div>
            </div>

            <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/hospitality/conard/gallery12.jpg"
                  data-fancybox="gallery8"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                   <img src="/img/hospitality/conard/gallery12.jpg" alt="gallery8" />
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

export default ConordPune;
