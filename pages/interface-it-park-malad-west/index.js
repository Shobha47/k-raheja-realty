// import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Image from "next/image";
import { Parallax } from "react-scroll-parallax";
import { SwiperSlide } from "swiper/react";
import MySwiper from "@/components/MySwiperEight";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox.css";
import Head from "next/head";

function InfinityBuilding() {
  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>
          Interface IT Park, Malad West - Top Business Park in Mumbai
        </title>
        <meta
          name="description"
          content="Interface IT Park Malad West by K Raheja Realty offers prime commercial real estate for MNCs in IT, banking, media, insurance, and entertainment. Contact us."
        />
        <meta
          name="keywords"
          content="commercial building, k raheja, commercial real estate, interface it park, interface it park malad west"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/interface-it-park-malad-west"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Interface IT Park" />
        <meta
          property="og:description"
          content="Interface IT Park Malad West by K Raheja Realty offers prime commercial real estate for MNCs in IT, banking, media, insurance, and entertainment. Contact us."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/interface-it-park-malad-west"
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
        imgurl="/img/commercial/ongoing/interface-it-park/banner.jpg"
        maintitle="Interface IT Park (IT-14), Malad West"
        subtitle="A signature landmark for future-ready offices spaces"
      /> */}
      <MySwiper
        maintitle="Interface IT&nbsp;Park (IT-14), Malad&nbsp;West"
        subtitle="A signature landmark for future-ready offices spaces"
        config=""
        oc=""
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/commercial/ongoing/interface-it-park/comm-it-park-b1.webp"
            alt="interface it park banner 1"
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
            src="/img/commercial/ongoing/interface-it-park/comm-it-park-b2.webp"
            alt="interface it park banner 2"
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
            src="/img/commercial/ongoing/interface-it-park/comm-it-park-b3.webp"
            alt="interface it park 7"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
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
            <h2>
              Interface IT&nbsp;Park, <span>Malad&nbsp;West</span>
            </h2>
            <p>
              Interface IT Park, developed by K Raheja Realty, proudly stands as
              a testament to excellence in one of Mumbai&#39;s highly
              sought-after areas, Malad West. Comprising of four impressive IT
              buildings, this state-of-the-art complex exudes a professional
              aura, offering a distinguished environment for businesses to
              thrive.
            </p>
            <p>
              Interface IT Park is not just another business address but a
              signature landmark for future-ready office spaces. All its
              elements- be it planning, aesthetics, ambiance, amenities, or
              location- combine to create a compelling visual landscape
              that&#39;s truly captivating. Your productivity will soar with
              iconic architecture, internationally benchmarked functional
              design, and privileged comforts at Interface IT Park. The
              future-ready office spaces provide a world-class work ecosystem
              that lets you focus on what you do best-your business.
            </p>
          </div>
        </div>
      </div>
      <div className="section about_page2 bginsection">
        <div className="container">
          <div className="container_inner">
            <div className="col_50 abt-txt">
              <p>
                It&#39;s environmentally conscious building, congestion-free
                location, easy access to all kinds of conveniences, excellent
                connectivity by road and upcoming metro rail, and ample parking
                spaces make Interface IT Park one of the most sought-after
                commercial buildings in the vicinity.
              </p>
              <p>
                Interface IT Park is home to various reputed MNCs in IT/ITES,
                Banking, Financial Services, Media, Entertainment, Leisure &
                Insurance. MNCs like ICICI Prudential, Sony Pictures, Emirates,
                Globe-op, and Airtel are some of the world&#39;s most
                high-profile names to have experienced skyrocketing successes
                under the grand facade of this magnificent commercial building.
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["300px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/commercial/ongoing/interface-it-park/comm-it-park-intro.webp"
                    alt="interface it park 1"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/commercial/ongoing/interface-it-park/comm-it-park-intro.webp"
                  alt="interface it park 1"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="container-big">
          <div className="container_inner">
            <h2>Gallery</h2>
          </div>
          <div className="container_inner">
            <div className="tile-gallery light-box-gallery">

              <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/commercial/ongoing/interface-it-park/comm-it-park-g1.webp"
                  data-fancybox="interface it park 7 full view"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/commercial/ongoing/interface-it-park/comm-it-park-g1.webp" alt="interface it park 7 full view" />
                </a>
              </div>
            </div>

              <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/commercial/ongoing/interface-it-park/comm-it-park-g2.webp"
                  data-fancybox="interface it park 14 full view"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/commercial/ongoing/interface-it-park/comm-it-park-g2.webp" alt="interface it park 14 full view" />
                </a>
              </div>
            </div>

              <div className="awards-col-3">
              <div className="img">
                 <a
                  href="/img/commercial/ongoing/interface-it-park/comm-it-park-g3.webp"
                  data-fancybox="interface it park 3 full view"
                  fancybox-share="true"
                  buttons={["zoom", "share", "fullScreen", "download", "close"]}
                >
                  <img src="/img/commercial/ongoing/interface-it-park/comm-it-park-g3.webp" alt="interface it park 3 full view" />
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
