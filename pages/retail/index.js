// import InnerImageBanner from "@/components/ui/InnerImageBanner";
import { Parallax } from "react-scroll-parallax";
import MySwiper from "@/components/MySwiperEight";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox.css";
import { SwiperSlide } from "swiper/react";
import Head from "next/head";
import Image from "next/image";
import ExploreMoreBtn from "@/components/ui/ExploreMoreBtn";

function Retail() {
  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>
          Infiniti Mall at Malad and Andheri by K Raheja Realty
        </title>
        <meta
          name="description"
          content="K Raheja Realty, a top builder in Mumbai, offers shopping experiences with top brands and restaurants at Infiniti Mall in Malad and Andheri. Call now."
        />
        <meta
          name="keywords"
          content="shopping mall, infiniti mall mumbai, infiniti mall andheri, infiniti mall malad west, mall in mumbai, mall malad, andheri west mall, mall andheri, k raheja realty, retail projects"
        />
        <link rel="canonical" href="https://www.krahejarealty.com/retail" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Infiniti Mall at Malad and Andheri by K Raheja Realty" />
        <meta
          property="og:description"
          content="K Raheja Realty, a top builder in Mumbai, offers shopping experiences with top brands and restaurants at Infiniti Mall in Malad and Andheri. Call now."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/retail"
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
        maintitle="Retail"
        subtitle="Infiniti Mall – Andheri and Infiniti Mall – Malad, divisions of K Raheja Realty, have become iconic malls in Mumbai"
        config=""
        oc=""
      >
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/retail/webp/R-Banner 1.webp"
            alt="Retail Gallery 1"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/retail/webp/R-Banner 2.webp"
            alt="Retail Gallery 2"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/retail/webp/R-Banner 3.webp"
            alt="Retail Gallery 3"
          />
        </SwiperSlide>
      </MySwiper>
      {/* <InnerImageBanner
        imgurl="/img/retail/banner.jpg"
        maintitle="Retail"
        subtitle="Infiniti – Andheri, and Infiniti – Malad, divisions of K Raheja Realty, have become iconic malls in Mumbai"
      /> */}
      <div className="section ">
        <div className="container">
          <div className="container_inner">
            <h2 className="main-title">Retail</h2>
            <p>
              They are Mumbai&#39;s best retail, entertainment, and lifestyle
              destination that constantly surprise visitors with their vibrant
              mix of retail entertainment and food concepts.
            </p>
          </div>
        </div>
      </div>
      <div className="section about_page2">
        <div className="container">
          <div className="container_inner contact-flex contact-flex-reverse">
            <div className="col_50 abt-txt">
              <h3>
                Infiniti Mall, <span>Malad&nbsp;West</span>
              </h3>
              <div className="img mob mt10-m mb15-m">
                <img
                  src="/img/retail/webp/malad-west-1.webp"
                  alt="Infinity Mall, Malad West"
                />
              </div>
              <p>
                Infiniti Mall is one of the <a class ='text-gold' href="https://www.krahejarealty.com/events/infiniti-mall-malad">best malls in Mumbai</a> and the most
                elite destination for visitors of all age groups looking for an
                international standard shopping, entertainment and food options
                under one roof. It has entertainment, fashion, game arenas and
                the largest food court and the best of the restaurants with
                finger-licking food options comparable to the best in the world.
              </p>
              <p>
                Located in one of Mumbai&#39;s most thriving and buzzing
                locations, Malad West, Infiniti Mall is an ideal retail mix with
                a good fusion of innovation and technology that features wide,
                open spaces for relaxation and entertainment and a full calendar
                of exciting festivals and events that will draw both locals and
                foreign visitors. Also one can find a wide array of food options
                to choose from. Moreover, it is strategically ensconced in the
                coveted neighboring localities of Kandivali, Borivali, and
                Goregaon.
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/retail/webp/malad-west-1.webp"
                    alt="Infiniti Mall, Malad West"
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
                    src="/img/retail/webp/malad-west-2.webp"
                    alt="Infiniti Mall, Malad West 2"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/retail/webp/malad-west-2.webp"
                  alt="Infiniti Mall, Malad West 2"
                />
              </div>
            </div>
            <div className="col_50 abt-txt">
              <p>
                Best of the retail, food and beverage brands for shoppers and
                fun seekers, Infiniti Mall is Mumbai&#39;s best retail,
                entertainment and lifestyle destination, consisting of endless
                retail stores, eateries, and amusement options. Each space leads
                intuitively into the next, creating an enjoyable shopping
                experience.
              </p>
              <p>
                The mall also houses a 950-seater multi-cuisine food court
                spread across 35,000 sq. ft. with more than 40 dining and café
                selections.
              </p>
              <p>
                Infiniti: Malad is the first mall in India to have a 360-degree
                roller coaster ride for children and adults alike in the
                air-conditioned mall&#39;s closed confines.
              </p>
              <p>
                Infiniti Mall also has PVR Cinemas, India&#39;s leading movie
                multiplex, which offers the ultimate experience of watching
                movies in the comfort of reclining chairs and digital screens.
              </p>
              <p>
                Infiniti Mall has Bounce Inc. - India&#39;s largest indoor
                trampoline park and adrenaline playground facility catering to
                customers ranging from pre-school kids and school groups to
                families and elite sports athletes.
              </p>
              <p>
                Filled with something that delights everyone, Infiniti Mall,
                Malad West, is one of the most prominent and Mumbai&#39;s best
                retail, entertainment, and lifestyle destinations.
              </p>
              <ExploreMoreBtn
                linkurl="/events/infiniti-mall-malad"
                linktext="Latest Events"
                linktarget=""
              />
            </div>
          </div>
          <div className="container_inner hos_col contact-flex contact-flex-reverse">
            <div className="col_50 abt-txt">
              <h3>
                Infiniti Mall, <span>Andheri&nbsp;West</span>
              </h3>
              <div className="img mob mt10-m mb15-m">
                <img
                  src="/img/retail/webp/andheri-west-1.webp"
                  alt="Infiniti Mall, Andheri West 1"
                />
              </div>
              <p>
                K Raheja Realty launched its first mall, the Infiniti Mall, at
                Andheri West in 2004. It was among the first few malls in Mumbai
                and turned out to be one of the landmarks that revolutionized
                how the city shopped. It is Mumbai&#39;s best retail,
                entertainment, and lifestyle destination and gives the city a
                taste of a genuinely international shopping and entertainment
                experience in addition to food, fun, and games.
              </p>
              <p>
                Located conveniently on the Link Road near the Lokhandwala
                Complex, Infiniti Mall is a shopper&#39;s paradise that hosts
                over 65 leading Indian and international brand stores. It is
                Mumbai&#39;s best retail, entertainment, and lifestyle
                destination, that most visitors visit. Here, you can browse
                through flagship stores and exclusive concepts and products
                while enjoying personalized service from the moment you arrive.
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-5} translateX={["200px", "0px"]}>
                <div className="img">
                  <img
                    src="/img/retail/webp/andheri-west-1.webp"
                    alt="Infiniti Mall, Andheri West 1"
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
                    src="/img/retail/webp/andheri-west-2.webp"
                    alt="Infiniti Mall, Andheri West 2"
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img">
                <img
                  src="/img/retail/webp/andheri-west-2.webp"
                  alt="Infiniti Mall, Andheri West 2"
                />
              </div>
            </div>
            <div className="col_50 abt-txt">
              <p>
                Take a break or finish your shopping spree by indulging in a
                premium dining experience at the Food Court, with an exceptional
                blend of culinary concepts offering the finest flavors.
              </p>
              <p>
                And the fun doesn&#39;t stop there! Head to the 6-screen
                multiplex - PVR Icon and watch all the latest blockbusters as
                you enjoy cinema as it should be.
              </p>
              <p>
                Find fun, games, and adventure for the entire family at every
                turn at the Family Entertainment-Fun City.
              </p>
              <p>
                Infiniti Mall, Andheri, offers a wide range of dining
                experiences, entertainment, and leisure attractions, making it a
                complete family destination for families to enjoy a day of super
                fun, frolic, and shopping. It is indeed <a class ='text-gold' href="https://www.krahejarealty.com/events/infiniti-mall-malad">Mumbai&#39;s best mall</a>.
          
                  </p>
            </div>
          </div>
        </div>
      </div>
      <div className="section tile-gallery-sec bginsection">
        <div className="container-big">
          <div className="container_inner">
            <h2>
              Gallery <span>Infiniti Mall, Andheri</span>
            </h2>
          </div>
          <div className="container_inner"> {/* className="container_inner pc" to hide this image section for mob and remove pc from classname to show on mob */}
            <div className="tile-gallery light-box-gallery">            

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/andheri-g1.webp"
                    data-fancybox="Infiniti Mall, Andheri, Gallery 1"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/andheri-g1.webp" alt="Infiniti Mall, Andheri, Gallery 1" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/andheri-g2.webp"
                    data-fancybox="Infiniti Mall, Andheri, Gallery 2"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/andheri-g2.webp" alt="Infiniti Mall, Andheri, Gallery 2" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/andheri-g3.webp"
                    data-fancybox="Infiniti Mall, Andheri, Gallery 3"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/andheri-g3.webp" alt="Infiniti Mall, Andheri, Gallery 3" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/andheri-g4.webp"
                    data-fancybox="Infiniti Mall, Andheri, Gallery 4"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/andheri-g4.webp" alt="Infiniti Mall, Andheri, Gallery 4" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/andheri-g5.webp"
                    data-fancybox="Infiniti Mall, Andheri, Gallery 5"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/andheri-g5.webp" alt="Infiniti Mall, Andheri, Gallery 5" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/andhri-g6.webp"
                    data-fancybox="Infiniti Mall, Andheri, Gallery 6"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/andhri-g6.webp" alt="Infiniti Mall, Andheri, Gallery 6" />
                  </a>
                </div>
                </div>

            </div>
          </div>
          <div className="container_inner">
            <br />
            <br />
            <h2>
              Gallery <span>Infiniti Mall, Malad</span>
            </h2>
          </div>
          <div className="container_inner">
            <div className="tile-gallery light-box-gallery">

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/malad-g1.webp"
                    data-fancybox="Infiniti Mall, Malad, Gallery 1"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/malad-g1.webp" alt="Infiniti Mall, Malad, Gallery 1" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/malad-g2.webp"
                    data-fancybox="Infiniti Mall, Malad, Gallery 2"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/malad-g2.webp" alt="Infiniti Mall, Malad, Gallery 2" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/malad-g2 (1).webp"
                    data-fancybox="Infiniti Mall, Malad, Gallery 3"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/malad-g2 (1).webp" alt="Infiniti Mall, Malad, Gallery 3" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/malad-g4.webp"
                    data-fancybox="Infiniti Mall, Malad, Gallery 4"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/malad-g4.webp" alt="Infiniti Mall, Malad, Gallery 4" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/malad-g5.webp"
                    data-fancybox="Infiniti Mall, Malad, Gallery 5"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/malad-g5.webp" alt="Infiniti Mall, Malad, Gallery 5" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/malad-g6.webp"
                    data-fancybox="Infiniti Mall, Malad, Gallery 6"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/malad-g6.webp" alt="Infiniti Mall, Malad, Gallery 6" />
                  </a>
                </div>
                </div>

            </div>
          </div>
          <div className="container_inner">
            <br />
            <br />
            <h2>
              Gallery <span>Events</span>
            </h2>
          </div>
          <div className="container_inner">
            <div className="tile-gallery light-box-gallery">

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-1.webp"
                    data-fancybox="Events Gallery 1"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-1.webp" alt="Events Gallery 1" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-2.webp"
                    data-fancybox="Events Gallery 2"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-2.webp" alt="Events Gallery 2" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-3.webp"
                    data-fancybox="Events Gallery 3"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-3.webp" alt="Events Gallery 3" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-4.webp"
                    data-fancybox="Events Gallery 4"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-4.webp" alt="Events Gallery 4" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-5.webp"
                    data-fancybox="Events Gallery 5"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-5.webp" alt="Events Gallery 5" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-6.webp"
                    data-fancybox="Events Gallery 6"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-6.webp" alt="Events Gallery 6" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-7.webp"
                    data-fancybox="Events Gallery 7"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-7.webp" alt="Events Gallery 7" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-8.webp"
                    data-fancybox="Events Gallery 8"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-8.webp" alt="Events Gallery 8" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-9.webp"
                    data-fancybox="Events Gallery 9"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-9.webp" alt="Events Gallery 9" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-10.webp"
                    data-fancybox="Events Gallery 10"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-10.webp" alt="Events Gallery 10" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-11.webp"
                    data-fancybox="Events Gallery 11"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-11.webp" alt="Events Gallery 11" />
                  </a>
                </div>
                </div>
                      
                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-12.webp"
                    data-fancybox="Events Gallery 12"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-12.webp" alt="Events Gallery 12" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-13.webp"
                    data-fancybox="Events Gallery 13"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-13.webp" alt="Events Gallery 13" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-14.webp"
                    data-fancybox="Events Gallery 14"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-14.webp" alt="Events Gallery 14" />
                  </a>
                </div>
                </div>

                <div className="awards-col-3">
                <div className="img">
                   <a
                    href="/img/retail/webp/event-15.webp"
                    data-fancybox="Events Gallery 15"
                    fancybox-share="true"
                    buttons={["zoom", "share", "fullScreen", "download", "close"]}
                  >
                    <img src="/img/retail/webp/event-15.webp" alt="Events Gallery 15" />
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

export default Retail;
