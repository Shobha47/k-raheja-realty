import InnerImageBanner from "@/components/ui/InnerImageBanner";
import ExploreMoreBtn from "@/components/ui/ExploreMoreBtn";
import { Parallax } from "react-scroll-parallax";
import { SwiperSlide } from "swiper/react";
import MySwiper from "@/components/MySwiperEight";
import Head from "next/head";
import Image from "next/image";

function Hospitality() {
  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>
          Hospitality Sector by Real Estate Developers - K Raheja
        </title>
        <meta
          name="description"
          content="K Raheja Realty, developer of luxury hotels in India, is redefining hospitality sophistication by partnering with Marriott and Hilton brands. Call now."
        />
        <meta
          name="keywords"
          content="hotels, hotel in mumbai, best hotels, courtyard by marriott chennai, the retreat hotel & convention centre mumbai, jw marriott mumbai, marriott mumbai, conrad pune, jw marriott juhu, hospitality industry, luxury hotels, hotels india, the carlton kodaikanal, ramada plaza palm grove mumbai, ramada plaza mumbai"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/hospitality"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Hospitality Sector by Real Estate Developers - K Raheja" />
        <meta
          property="og:description"
          content="K Raheja Realty, developer of luxury hotels in India, is redefining hospitality sophistication by partnering with Marriott and Hilton brands. Call now."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/hospitality"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="7 minutes" />
      </Head>
      {/* <InnerImageBanner
        imgurl="/img/hospitality/banner.jpg"
        maintitle="Hospitality"
        subtitle="Elevating the standards of the Indian hospitality industry"
      /> */}
      <MySwiper
        maintitle="Hospitality"
        subtitle="Elevating the standards of the Indian hospitality industry"
        config=""
        oc=""
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/hospitality/webp/banner.webp"
            alt="hospitality banner 1"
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
            src="/img/hospitality/webp/banner1.webp"
            alt="hospitality banner 2"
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
            src="/img/hospitality/webp/banner2.webp"
            alt="hospitality banner 3"
            fill
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
      </MySwiper>
      <div className="section">
        <div className="container">
          <div className="container_inner">
            <h2 className="main-title">Hospitality</h2>
            <p>
              K Raheja Realty envisions elevating the standards of the Indian
              hospitality industry to match international standards and
              redefining its sophistication with a focus on luxury with the
              development of luxury hotels in various cities in India. All
              luxury hotels and resorts by our Group have become global icons of
              Indian hospitality. They have let you experience family-friendly
              luxury in an utterly unique holiday environment that delights and
              inspires you. All our luxury hotels and resorts have
              picture-perfect locations, palatial designs, splendid
              architecture, sumptuous and meticulously appointed accommodations,
              exquisite sophistication, and award-winning service.
            </p>
            <p>
              Our Group boasts some of India&#39;s most prestigious and
              captivating luxury hotels and resorts. Whether it is The Conrad
              Pune, the grandeur of the Carlton - Kodaikanal, the worldliness of
              The Ramada Plaza Palm Grove, lean luxe hotels like The Retreat
              Hotel & Convention Centre, Mumbai, or the exclusivity of J.W.
              Marriott in Juhuand Courtyard by Marriott in Chennai, each of our
              luxury hotels and resorts has a class of its own with exceptional
              hospitality.
            </p>
          </div>
        </div>
      </div>
      <div className="section about_page2 hospitality_main">
        <div className="container">
          <div className="container_inner">
            <div className="col_50 abt-txt">
              <h3>
                The Conrad, <span>Pune</span>
              </h3>
              <div className="img mob">
                <img src="/img/hospitality/webp/1.webp" alt="conard pune" />
              </div>
              <p>
                Pune is known for its rich cultural history and has emerged as
                the hub of information technology, attracting domestic and
                international business travelers and companies. The Conrad Pune,
                K&nbsp;Raheja&nbsp;Realty is an opulent luxury hotel amidst
                idyllic settings that makes the most tasteful global travelers
                feel at home. It is a sophisticated and refined testament to the
                high standards and service amenities. Here you will find the
                timeless elegance of a luxury hotel comparable to the best in
                the world and the warm authenticity of Indian hospitality.
              </p>
              <ExploreMoreBtn linkurl="/conrad-pune" linktext="Read More" />
              <ExploreMoreBtn
                linkurl="/events/conrad-pune"
                linktext="Latest Events"
                linktarget=""
              />
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["100px", "0px"]}>
                <div className="img">
                  <img src="/img/hospitality/webp/1.webp" alt="conard pune" />
                </div>
              </Parallax>
            </div>
          </div>
          <div className="container_inner hos_col contact-flex contact-flex-reverse">
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["-100px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/webp/2.webp"
                    alt="Courtyard by Marriott"
                  />
                </div>
              </Parallax>
            </div>

            <div className="col_50 abt-txt">
              <h3>
                Courtyard by Marriott, <span>Chennai</span>
              </h3>
              <div className="img mob">
                <img
                  src="/img/hospitality/webp/2.webp"
                  alt="Courtyard by Marriott"
                />
              </div>
              <p>
                Courtyard by Marriott, Chennai is a contemporary retreat and
                luxury hotel for today&#39;s business and leisure travelers in
                India&#39;s ultra-modern city of Chennai and the capital of
                Tamil Nadu. This expansive luxury hotel by K Raheja Realty
                brings people traveling from across the globe closer to the
                technology-driven heart of the city. Located in Anna Salai, the
                arterial road in the town near the AG-DMS metro station gives
                easy access to the airport and keeps you close to the
                high-profile IT hub and neighboring areas like T. Nagar, Pondy
                Bazar, ValluvarKottam, Marina Beach, and more.
              </p>
              <ExploreMoreBtn
                linkurl="/courtyard-by-marriott-chennai"
                linktext="Read More"
              />
            </div>
          </div>
          <div className="container_inner hos_col">
            <div className="col_50 abt-txt">
              <h3>
                The Carlton, <span>Kodaikanal</span>
              </h3>
              <div className="img mob">
                <img
                  src="/img/hospitality/webp/3.webp"
                  alt="The Carlton, Kodaikanal"
                />
              </div>
              <p>
                The Carlton Kodaikanal is a slice of paradise that fuses
                unimaginable luxury with the bounty of space and the generosity
                of time to do as much (or as little) as your holiday heart
                desires. Cradled in a part of pristine nature sprawling over
                acres of green space that promises an exquisite experience of
                hospitality, The Carlton Kodaikanal, our stunning unspoiled and
                naturally immaculate luxury hotel is more than a backdrop;
                it&#39;s your home for as long as you choose to linger. Relax,
                catch up, and unwind with some much-needed rest as you lay in
                the lap of nature by the banks of the shimmering Kodai Lake.
              </p>
              <ExploreMoreBtn
                linkurl="/the-carlton-kodaikanal"
                linktext="Read More"
              />
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["100px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/webp/3.webp"
                    alt="The Carlton, Kodaikanal"
                  />
                </div>
              </Parallax>
            </div>
          </div>
          <div className="container_inner hos_col contact-flex contact-flex-reverse">
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["-100px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/webp/4.webp"
                    alt="The Retreat Hotel & Convention Centre, Mumbai"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 abt-txt">
              <h3>
                The Retreat Hotel & Convention Centre, <span>Mumbai</span>
              </h3>
              <div className="img mob">
                <img
                  src="/img/hospitality/webp/4.webp"
                  alt="The Retreat Hotel & Convention Centre, Mumbai"
                />
              </div>
              <p>
                Located at Madh Island is a hidden refuge, rejuvenating and
                peaceful- The Retreat Hotel & Convention Centre, Mumbai. Owned
                and operated by the renowned K Raheja Realty, it is a deluxe
                5-star tranquil beachfront luxury hotel amidst the grilling,
                fast-paced life of Mumbai city that prioritizes environmental
                and cultural sustainability. Immerse yourself in sweeping vistas
                of the ocean in an exquisite experience of rejuvenation &
                relaxation in the magnificence of nature. The Retreat Hotel &
                Convention Centre, Mumbai, has the finest luxury at your
                disposal with handpicked amenities of sheer class that redefine
                elegance.
              </p>
              <ExploreMoreBtn
                linkurl="/the-retreat-hotel-convention-centre-mumbai"
                linktext="Read More"
              />
            </div>
          </div>
          <div className="container_inner hos_col">
            <div className="col_50 abt-txt">
              <h3>
                Ramada Plaza Palm Grove, <span>Mumbai</span>
              </h3>
              <div className="img mob">
                <img
                  src="/img/hospitality/webp/5.webp"
                  alt="Ramada Plaza Palm Grove, Mumbai"
                />
              </div>
              <p>
                Offering easy access to the city center and a short drive from
                premier business areas, Ramada Plaza by Wyndham Palm Grove is a
                tranquil luxury hotel for business or leisure travelers that
                delivers an experience, ambiance, and service that is warm,
                welcoming, professional, and passionate.
              </p>
              <p>
                Standing majestically on the shoreline of Juhu Beach, this
                luxury hotel at a picturesque location provides luxurious &
                pleasant accommodations with generous & well-equipped
                workstations. With a beautiful and contemporary facade, it is
                furnished with 115 palatial rooms, well-appointed business
                spaces, and an opulent rooftop (a popular venue for weddings);
                Ramada Plaza Palm Grove is an urban retreat that welcomes you to
                luxurious living. There&#39;s something for everyone at our
                luxury hotel, including eclectic dining featuring local and
                international cuisine and a plethora of unique experiences.
              </p>
              <ExploreMoreBtn
                linkurl="/ramada-plaza-palm-grove-mumbai"
                linktext="Read More"
              />
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["100px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/webp/5.webp"
                    alt="Ramada Plaza Palm Grove, Mumbai"
                  />
                </div>
              </Parallax>
            </div>
          </div>
          <div className="container_inner hos_col contact-flex contact-flex-reverse">
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["-100px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/hospitality/webp/6.webp"
                    alt="J.W. Marriott, Mumbai"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 abt-txt">
              <h3>
                J.W. Marriott, <span>Mumbai</span>
              </h3>
              <div className="img mob">
                <img
                  src="/img/hospitality/webp/6.webp"
                  alt="J.W. Marriott, Mumbai"
                />
              </div>
              <p>
                Cradled in the heart of the city along the beach, offering
                breathtaking views of the sea, is a short drive from the
                airport; J.W. Marriott is a 5-star luxury hotel considered the
                landmark in Mumbai. It underlines the superlative architectural
                & contemporary aspects of Mumbai city&#39;s cosmopolitan culture
                & modernism.
              </p>
              <ExploreMoreBtn
                linkurl="/j-w-marriott-mumbai"
                linktext="Read More"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hospitality;
