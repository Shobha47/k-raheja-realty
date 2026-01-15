import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Image from "next/image";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox.css";
import { Parallax } from "react-scroll-parallax";
import { SwiperSlide } from "swiper/react";
import MySwiper from "@/components/MySwiperEight";
import Head from "next/head";

function countryardChennai() {
  return (
    <div className="page_main">
      <Head>
        <title>
          Best Luxury Hotel in Chennai by K Raheja Realty
        </title>
        <meta
          name="description"
          content="Courtyard Marriott in Chennai is among the luxury hotels in India. K Raheja Realty are developers and owners of luxury hotels all over India"
        />
        <meta
          name="keywords"
          content="hotels, best hotels, courtyard by marriott chennai, best hotel in chennai, courtyard by marriott chennai, hotel chennai, luxury hotels, hotels india, marriott chennai"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/courtyard-by-marriott-chennai"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Best Luxury Hotel in Chennai by K Raheja Realty" />
        <meta
          property="og:description"
          content="Courtyard Marriott in Chennai is among the luxury hotels in India. K Raheja Realty are developers and owners of luxury hotels all over India"
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/courtyard-by-marriott-chennai"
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
        maintitle="Courtyard by Marriott, Chennai"
        subtitle="A contemporary retreat and luxury hotel"
        config=""
        oc=""
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/countryyard/banner.webp"
            alt="countryyard bar area"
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
            src="/img/hospitality/countryyard/banner1.webp"
            alt="countryyard banner2"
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
            src="/img/hospitality/countryyard/banner2.webp"
            alt="countryyard enterance"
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
        imgurl="/img/hospitality/countryyard/banner.jpg"
        maintitle="Courtyard by Marriott, Chennai"
        subtitle="A contemporary retreat and luxury hotel"
      /> */}
      <div className="section about_page2 pb20-m">
        <div className="container">
          <div className="container_inner">
            <div className="col_50 abt-txt">
              <h2>
                Courtyard by Marriott, <span>Chennai</span>
              </h2>
              <div className="img mob">
                <img
                  src="/img/hospitality/countryyard/about1.jpg"
                  alt="Courtyard by Marriott 1"
                />
              </div>
              <p>
                Courtyard by Marriott Chennai is a contemporary retreat for
                today&#39;s business and leisure traveler conveniently located
                in Anna Salai, the arterial road of the city, near AG-DMS Metro
                Station, which provides access to the airport in just 15
                minutes. Enjoy a day of shopping and sightseeing in the
                neighboring areas of T. Nagar, Pondy Bazar, Valluvar Kottam,
                Marina Beach, and more.
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/countryyard/about1.jpg"
                    alt="Courtyard by Marriott 1"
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
                    src="/img/hospitality/countryyard/about2.jpg"
                    alt="Courtyard by Marriott Bedroom"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/hospitality/countryyard/about2.jpg"
                  alt="Courtyard by Marriott Bedroom"
                />
              </div>
            </div>
            <div className="col_50 abt-txt">
              <p>
                Unpack and make yourself at home with our 242 modern hotel
                rooms, suites, and apartments. Thoughtful extras such as
                kitchenettes, complimentary Wi-Fi, marble bathrooms, and
                indulgent bedding are all designed to make your stay with us as
                comfortable as possible. Achieve success in our eight flexible
                meeting and conference venues, which have space for up to 200
                guests.
              </p>
            </div>
          </div>
          <div className="container_inner hos_col">
            <div className="col_50 abt-txt">
              <p>
                Dine on flavorsome international fare at our hotel&#39;s all-day
                dining restaurant and coffee shop, Paprika, or lounge at
                Rhapsody with signature cocktails and global bites. In the mood
                for some quick sweets and savories; grab a snack and beverage
                anytime at The Muffin Tree. Rejuvenate yourself with a calming
                treatment at our spa after an eventful day. Our aim is to
                inspire discovery, productivity, and relaxation while providing
                a home away from home during your stay with us.
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/countryyard/about3.jpg"
                    alt="Courtyard by Marriott 3"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/hospitality/countryyard/about3.jpg"
                  alt="Courtyard by Marriott 3"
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
                    href="/img/hospitality/countryyard/gallery1.jpg"
                    data-fancybox="countryyard gallery1"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/countryyard/gallery1.jpg" alt="countryyard gallery1" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/countryyard/gallery2.jpg"
                    data-fancybox="countryyard conference hall"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/countryyard/gallery2.jpg" alt="countryyard conference hall" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/countryyard/gallery3.jpg"
                    data-fancybox="countryyard hotel room 1"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/countryyard/gallery3.jpg" alt="countryyard hotel room 1" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/countryyard/gallery4.jpg"
                    data-fancybox="countryyard gallery4"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/countryyard/gallery4.jpg" alt="countryyard gallery4" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/countryyard/gallery5.webp"
                    data-fancybox="countryyard marriott enterance"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/countryyard/gallery5.jpg" alt="countryyard marriott enterance" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/countryyard/gallery6.jpg"
                    data-fancybox="countryyard lobby 1"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/countryyard/gallery6.jpg" alt="countryyard lobby 1" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/countryyard/gallery7.jpg"
                    data-fancybox="countryyard gallery7"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/countryyard/gallery7.jpg" alt="countryyard gallery7" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/countryyard/gallery8.jpg"
                    data-fancybox="countryyard banquet hall"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/countryyard/gallery8.jpg" alt="countryyard banquet hall" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/countryyard/gallery9.jpg"
                    data-fancybox="countryyard lobby 2"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/countryyard/gallery9.jpg" alt="countryyard lobby 2" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/countryyard/gallery10.jpg"
                    data-fancybox="countryyard desert counter"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/countryyard/gallery10.jpg" alt="countryyard desert counter" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/countryyard/gallery11.jpg"
                    data-fancybox="countryyard gallery11"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/countryyard/gallery11.jpg" alt="countryyard gallery11" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/countryyard/gallery12.jpg"
                    data-fancybox="countryyard gallery12"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/countryyard/gallery12.jpg" alt="countryyard gallery12" />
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

export default countryardChennai;
