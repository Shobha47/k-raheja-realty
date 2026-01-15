import Image from "next/image";
import { Parallax } from "react-scroll-parallax";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox.css";
import { SwiperSlide } from "swiper/react";
import Head from "next/head";
import MySwiper from "@/components/MySwiperEight";

function CarltonKodaikanal() {
  return (
    <div className="page_main">
      <Head>
        <meta name="robots" content="noindex" />
        <title>
          Best Luxury Hotel in Kodaikanal - The Carlton, Kodaikanal by K Raheja
          Realty
        </title>
        <meta
          name="description"
          content="The Carlton Hotel in Kodaikanal is among the luxury 5-star hotels in India. K Raheja Realty are developers and owners of luxury hotels all over India"
        />
        <meta
          name="keywords"
          content="hotels, best hotels, hotel in kodaikanal, carlton hotel, carlton kodai, the carlton kodaikanal, luxury hotels, hotels india"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/the-carlton-kodaikanal"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="The Carlton, Kodaikanal" />
        <meta
          property="og:description"
          content="The Carlton Hotel in Kodaikanal is among the luxury 5-star hotels in India. K Raheja Realty are developers and owners of luxury hotels all over India"
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/the-carlton-kodaikanal"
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
      <MySwiper
        maintitle="The Carlton, Kodaikanal"
        subtitle="A slice of paradise, that fuses unimaginable luxury with the bounty of space and the generosity of time"
        config=""
        oc=""
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/carlton/banner.webp"
            alt="The Carlton, Kodaikanal Aerial View 2"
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
            src="/img/hospitality/carlton/banner1.webp"
            alt="The Carlton, Kodaikanal - Banner 2"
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
            src="/img/hospitality/carlton/banner2.webp"
            alt="The Carlton, Kodaikanal - Banner 3"
            fill
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
      </MySwiper>
      <div className="section about_page2 pb20-m">
        <div className="container">
          <div className="container_inner">
            <div className="col_50 abt-txt">
              <h2>
                The Carlton, <span>Kodaikanal</span>
              </h2>
              <div className="img mob">
                <img
                  src="/img/hospitality/carlton/about1.jpg"
                  alt="The Carlton, Kodaikanal 1"
                />
              </div>
              <p>
                The Carlton Kodaikanal is a slice of paradise that fuses
                unimaginable luxury with the bounty of space and the generosity
                of time to do as much (or as little) as your holiday heart
                desires. Cradled in a part of pristine nature sprawling over
                acres of green space that promises an exquisite experience of
                hospitality, The Carlton Kodaikanal, our stunning, unspoiled,
                and naturally immaculate luxury hotel, is more than a backdrop;
                it&#39;s your home for as long as you choose to linger. Relax,
                catch up, and unwind with some much-needed rest as you lay in
                the lap of nature by the banks of the shimmering Kodai Lake.
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-1} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/carlton/about1.jpg"
                    alt="The Carlton, Kodaikanal 1"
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
                    src="/img/hospitality/carlton/about2.webp"
                    alt="The Carlton, Kodaikanal 2"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/hospitality/carlton/about2.webp"
                  alt="The Carlton, Kodaikanal 2"
                />
              </div>
            </div>
            <div className="col_50 abt-txt">
              <p>
                An epitome of beauty and colonial charm – our luxury hotel, The
                Carlton Kodaikanal, provides a luxury stay like no other. It has
                an idyllic setting where time slows and surrendering to the
                indulgence of serene nature is effortless. It is your holiday
                home with terrace gardens overlooking a dazzling stretch of the
                lake, enhancing an experience of perfect peace, calm, luxury,
                and exclusivity.
              </p>
              <p>
                The spacious and affluent accommodation is a hallmark of The
                Carlton Kodaikanal, boasting 91 stylish and comfortable rooms,
                including two suites and three charming private cottages,
                besides opulent banquet halls and outdoor venues. The Carlton
                Kodaikanal is designed to accommodate your idea of luxury, the
                way you see, feel, and enjoy it. Our luxurious offerings are
                balanced with a strong commitment to sustainability.
              </p>
            </div>
          </div>
          <div className="container_inner hos_col">
            <div className="col_50 abt-txt">
              <p>
                Our luxury hotel accommodates cuisines that are a generous mix
                of fine dining and buffet meals, location-inspired food, and
                comfort food at the Silver Oak, The Hearth & the End of The
                Road.
              </p>
              <p>
                Set high in the hills of Kodaikanal, our luxury hotel, The
                Carlton, attracts elite travelers and tourists. The stay is
                complemented by an array of amenities like professionally
                managed activities that include cycling, boating, trekking,
                horse riding, and more, adding the perfect notch of thrill to
                the relaxing and calm holiday.
              </p>
              <p>
                Coupled with our immaculate setting and bespoke experiences,
                what makes the heart of our paradise home is our hospitality and
                authentic care of each guest steeped in our culture.
              </p>
              <p>
                The Carlton, Kodaikanal, promises a sensation of escape, where
                incredible memories are made for a lifetime!
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-1} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/carlton/about3.webp"
                    alt="The Carlton, Kodaikanal 3"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/hospitality/carlton/about3.webp"
                  alt="The Carlton, Kodaikanal 3"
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
                    href="/img/hospitality/carlton/gallery/1.webp"
                    data-fancybox="The Carlton, Kodaikanal children playground"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/1.webp" alt="The Carlton, Kodaikanal children playground" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/2.webp"
                    data-fancybox="The Carlton, Kodaikanal gallery 2"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/2.webp" alt="The Carlton, Kodaikanal gallery 2" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/3.webp"
                    data-fancybox="The Carlton, Kodaikanal full view"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/3.webp" alt="The Carlton, Kodaikanal full view" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/4.webp"
                    data-fancybox="The Carlton, Kodaikanal bar"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/4.webp" alt="The Carlton, Kodaikanal bar" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/5.webp"
                    data-fancybox="The Carlton, Kodaikanal gallery 5"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/5.webp" alt="The Carlton, Kodaikanal gallery 5" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/6.webp"
                    data-fancybox="The Carlton, Kodaikanal cottage garden lawn"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/6.webp" alt="The Carlton, Kodaikanal cottage garden lawn" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/7.webp"
                    data-fancybox="The Carlton, Kodaikanal gallery 7"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/7.webp" alt="The Carlton, Kodaikanal gallery 7" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/8.webp"
                    data-fancybox="The Carlton, Kodaikanal gallery 8"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/8.webp" alt="The Carlton, Kodaikanal gallery 8" />
                  </a>
                </div>
                </div>
                      
                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/9.jpg"
                    data-fancybox="The Carlton, Kodaikanal aerial view"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/9.jpg" alt="The Carlton, Kodaikanal aerial view" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/10.webp"
                    data-fancybox="The Carlton, Kodaikanal gallery 10"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/10.webp" alt="The Carlton, Kodaikanal gallery 10" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/11.webp"
                    data-fancybox="The Carlton, Kodaikanal cabana"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/11.webp" alt="The Carlton, Kodaikanal cabana" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/12.webp"
                    data-fancybox="The Carlton, Kodaikanal gallery 12"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/12.webp" alt="The Carlton, Kodaikanal gallery 12" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/13.webp"
                    data-fancybox="The Carlton, Kodaikanal gallery 13"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/13.webp" alt="The Carlton, Kodaikanal gallery 13" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/14.webp"
                    data-fancybox="The Carlton, Kodaikanal lake view"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/14.webp" alt="The Carlton, Kodaikanal lake view" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/15.webp"
                    data-fancybox="The Carlton, Kodaikanal banquet hall"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/15.webp" alt="The Carlton, Kodaikanal banquet hall" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/16.jpg"
                    data-fancybox="The Carlton, Kodaikanal gallery 16"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/16.jpg" alt="The Carlton, Kodaikanal gallery 16" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/17.webp"
                    data-fancybox="The Carlton, Kodaikanal inside cottage room"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/17.webp" alt="The Carlton, Kodaikanal inside cottage room" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/hospitality/carlton/gallery/18.webp"
                    data-fancybox="The Carlton, Kodaikanal gallery 18"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/hospitality/carlton/gallery/18.webp" alt="The Carlton, Kodaikanal gallery 18" />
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

export default CarltonKodaikanal;
