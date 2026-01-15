import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Link from "next/link";
import { useState } from "react";
import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import BlogSlider from "@/components/ui/BlogSlider";
import "swiper/css";
import "swiper/css/pagination";
import Accordion from "@/components/ui/Accordion";
import Head from "next/head";

function FlatsinMalad() {
  const accordionData = [
    {
      title: "Are the flats in Malad equipped with modern amenities?",
      content: (
        <div>
          <p>
            Yes, the flats in Malad are equipped with modern amenities, such as
            Raheja Residency, Raheja Interface Heights, and Raheja Classique.
            These properties offer amenities such as a clubhouse, swimming pool,
            gymnasium, and landscaped gardens to provide a luxurious living
            experience.
          </p>
        </div>
      ),
    },
    {
      title: "What is the price range of flats in Malad?",
      content: (
        <div>
          <p>
            The price of flats in Malad varies depending on the size of the
            apartment and the location. However, there are flats available in
            different price ranges, ensuring that everyone can find a suitable
            home within your budget.
          </p>
        </div>
      ),
    },
    {
      title: "How is the connectivity of flats in Malad?",
      content: (
        <div>
          <p>
            Malad is a well-connected locality, and the flats offer easy access
            to all the essential amenities. The properties are located close to
            major roads and highways, making it easy to commute to different
            parts of the city.
          </p>
        </div>
      ),
    },
    {
      title: "Are the flats in Malad located in a safe and secure environment?",
      content: (
        <div>
          <p>
            Yes, the flats in Malad are located in a safe and secure
            environment, with round-the-clock security and CCTV surveillance to
            ensure the safety of the residents.
          </p>
        </div>
      ),
    },
    {
      title: "Is it a good investment to buy a flat in Malad?",
      content: (
        <div>
          <p>
            Yes, buying a flat in Malad is an excellent investment option,
            considering the area&#39;s rapid development and the increasing
            demand for properties. K Raheja Realty offers high-quality
            properties, making it a reliable choice for investors.
          </p>
        </div>
      ),
    },
        {
      title: "Is it a good idea to invest in flats in Malad?",
      content: (
        <div>
          <p>
            Yes, it is a good idea to invest in <b>Malad flats for sale </b>since the area has great connectivity, an excellent social infrastructure, 
            and a strong public transportation network. The rapid growth of its commercial sector also makes it a lucrative residential real estate hotspot. 
            If you are seeking high returns on your property investments, you must consider buying from a reliable developer like K Raheja Realty. 
            To make smart home buying decisions, stay tuned to the <a className="text-gold" href="https://www.krahejarealty.com/blogs">blog </a>page 
            of our website for comprehensive and informative articles about the real estate sector.
          </p>
        </div>
      ),
    },

    {
      title: "What kind of modern amenities can you expect with flats in Malad Mumbai?",
      content: (
        <div>
          <p>
            <b>Flats in Malad </b>by K Raheja Realty come with a variety of necessary and luxurious amenities, such as an OC-received clubhouse, 
            ample car parking space, banquet hall, swimming pool, children’s play zone, well-equipped gymnasium, complex garden / landscaped public 
            garden, etc. (Please Note: The individual assortment of amenities provided may differ across our two properties - Raheja Residency, 
            Malad East, and Raheja Interface Heights, Malad West.)
          </p>
        </div>
      ),
    },

     {
      title: "Are Malad East and Malad West safe residential neighbourhoods?",
      content: (
        <div>
          <p>
            Yes, both Malad East and Malad West are safe residential neighbourhoods, ideal for families with young children and senior citizens. 
            Furthermore, residing in residential complexes like Raheja Residency, Malad East, or Raheja Interface Heights, Malad West, can give 
            you an extra sense of safety, privacy, and exclusivity because of their robust on-premise security measures.
          </p>
        </div>
      ),
    },

    {
      title: "Is Malad well-connected to other areas of Mumbai?",
      content: (
        <div>
          <p>
            Yes, Malad offers superior connectivity to other areas of Mumbai via both road and rail. It is a  key local station on Mumbai&#39;s Western 
            Railway line, which connects it to different parts of the city. The Mumbai Metro line 2A and line 7 have additionally improved Malad&#39;s connectivity 
            within the suburbs. The Western Express Highway (WEH), Jogeshwari-Vikhroli Link Road, and Swami Vivekananda Road are crucial roadways near Malad, 
            enabling convenient access to various locations. The ongoing Goregaon-Mulund Link Road project (expected to be completed by 2028) will further 
            enhance Malad&#39;s connectivity and accessibility.

          </p>
        </div>
      ),
    },

    {
      title: "How can I know the price of a 3 or 2 BHK in Malad by K Raheja Realty?",
      content: (
        <div>
          <p>
           You can call us on <a className="text-gold" href="tel: +919324802546">+91 9324802546 </a>/ 
          <a className="text-gold" href="tel: +912261313131">+91 2261313131 </a> or email us at <a className="text-gold" href="mailto: sales@krahejarealty.com">sales@krahejarealty.com </a>                 
          to contact K Raheja Realty’s sales 
          team and book an appointment. Our knowledgeable sales professionals will answer all your queries related to the price of our 2 BHK apartments 
          in Malad East at Raheja Residency, or 3 or <b>2 BHK flats in Malad West </b>at Raheja Interface Heights, in detail. 
          </p>
        </div>
      ),
    },
  ];

  const [readMore, setReadMore] = useState(false);

  const extraContent = (
    <div className="extra-content">
    <p className="pb100">
       
      </p>
    <h2 className="main-title">Our Residential Projects in Malad, Mumbai</h2>
    <h3>Raheja Residency, Malad East</h3>
    <p>If you are interested in buying a <b>1 and 2 BHK in Malad</b>, look no further than Raheja Residency, Malad East. These luxury apartments 
        are complemented with superior features and a bouquet of impressive amenities for residents to enjoy. The flats boast aesthetically 
        appealing designs and functional layouts, thereby allowing ample sunlight and fresh air to flow throughout the house. Moreover, 
        these homes offer incredible views of nature - from the scenic landscaped public garden in the property&#39;s vicinity to the exquisite 
        mountain vistas that serve as its backdrop.
    </p>
    <p>1 & 2 BHK apartments | Ready-to-move (OC-received) | 472+ sq. ft. (approx)
     </p>

      <h3>Raheja Interface Heights, Malad West</h3>
      <p>Gated communities are the embodiment of upscale urban living, replete with complete exclusivity and privacy that is rare to find in a 
          bustling city like Mumbai. Raheja Interface Heights by K Raheja Realty is one such premium gated community offering 3 
            and <a className="text-gold" href="https://www.krahejarealty.com/raheja-interface-heights-malad-west">2 BHK flats in Malad West</a>. Laden with a host of high-end amenities 
            on premises and the best infrastructural facilities in close proximity, this residential complex with its world-class architecture 
            is a unique world unto itself, where timeless luxury blends seamlessly with modern convenience.
      </p>
        <p>2 & 3 BHK apartments | Ready-to-move (OC-received) | 720+ sq. ft. (approx)</p>

      <h2 className="main-title">5 Key Advantages of Buying a <span>Flat in Prime Location </span>like Malad</h2>
      <ul className="number-points">
          <li><h3>Infrastructure, Connectivity, and Accessibility</h3>
              <p>The main reason why <b>Malad flats for sale</b> are always in huge demand is due to the region&#39;s strategic placement. 
                  Through the local railway, metro, and roadways including the Western Express Highway among others, Malad boasts convenient access 
                  to other suburbs and the island city. Every facility and provision is within your reach here. Be it respected educational institutions 
                  and healthcare centres or popular shopping malls like the Infiniti Mall, Malad West, and recreational community spaces - the area has it all. 
               </p>
          </li>
          <li><h3>Thriving Commercial Hub</h3>
              <p>A large segment of potential buyers searching for <b>flats in Malad </b>happen to be working professionals whose offices lie in 
                  the business and industrial zones along the Andheri-Borivali belt. Malad itself is a flourishing commercial hub, bolstered by 
                  the presence of renowned workspaces such as the Infinity IT Park, Malad East, and Interface IT Park, Malad West. Thus, living 
                  in a Malad-based residential property like Raheja Residency, Malad East, or Raheja Interface Heights, Malad West, can significantly 
                  cut your daily travel time short.
              </p>
          </li>
          <li><h3>Surrounded by Nature Reserves</h3>
              <p>The real allure of <b>flats in Malad Mumbai</b> is due to the area&#39;s lush green pockets and picturesque natural surroundings, 
                  which provide some much-needed tranquillity to residents amid the rapid urbanisation and development. The Sanjay Gandhi National 
                  Park in Borivali and the Aarey Milk Colony in Goregaon are a few critical nature reserves close to Malad, making it an extremely 
                  attractive destination for eco-conscious homebuyers.
               </p>   
          </li>
          <li><h3>Neighbourhood and Community</h3>
              <p>Malad is a vibrant neighbourhood famed for its overall safety and family-friendly environment, suitable for all age groups. Besides, 
                when you buy a 3 or <b>2 BHK in Malad </b>from a trusted developer like K Raheja Realty, you can expect an additional level of safety 
                on the property premises with vigilant security personnel and 24x7 CCTV surveillance. The resident communities in the area are made 
                up of people belonging to different cultural backgrounds, a beautiful representation of Mumbai&#39;s rich diversity and cosmopolitan vibe.
               </p>
          </li>
          <li><h3>High Appreciation Potential</h3>
              <p>Thanks to its various locational benefits and upcoming infrastructure projects, the demand for <b>flats in Malad </b>keeps 
                 escalating year after year. Therefore, whether you invest in <b>2 BHK flats in Malad East</b>, or 3 or <b>2 BHK flats in Malad West</b>, 
                  the chances of these propertie&#39;s resale and rental values appreciating in the long term are rather high, ensuring you derive good ROI.
              </p>   
          </li>
       </ul>

        <h2 className="main-title">Available Configurations of K Raheja Realty&#39;s <span>Flats in Malad Mumbai</span></h2>
        <h3>2 BHK in Malad</h3>
        <p>2 BHK flats are a highly preferred housing option in Mumbai, perfect for young working professionals, couples, and small families. 
            Whether you are seeking a <b>2 BHK in Malad</b> East or Malad West, K Raheja Realty has you covered with its fantastic residential 
            projects in the area. Both Raheja Residency in Malad East and Raheja Interface Heights in Malad West offer impeccable 2 BHK luxury 
            homes that will please your refined tastes.
        </p>

        <h3>3 BHK in Malad</h3>
        <p>3 BHK flats are spacious enough to accommodate bigger family units comprising families with senior citizens, young couples, and kids. 
            They are also ideal for smaller family units, since the extra rooms can be used as guest bedrooms for the occasions when you have more 
            people staying over at your place. If you are looking for a 3 BHK luxury <b>flat in prime location </b>like Malad, Raheja Interface 
            Heights in Malad West should be your top choice.
        </p>
              
    </div>
  );

  const linkName = readMore ? "Read Less" : "Read More";
  
  return (
    <div className="page_main">
      <Head>
        {" "}
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>Flats in Malad East and Malad West - K Raheja Realty</title>
        <meta
          name="description"
          content="K Raheja Realty offers top-notch flats in Malad East & West, showcasing the finest flats in the area. Call now."
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/flats-in-malad"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Flats in Malad East and Malad West - K Raheja Realty"
        />
        <meta
          property="og:description"
          content="K Raheja Realty offers top-notch flats in Malad East & West, showcasing the finest flats in the area. Call now."
        />
        <meta
          property="keywords"
          content="property in malad, best flats in malad"
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/flats-in-malad"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="5 minutes" />
      </Head>
      <InnerImageBanner
        imgurl="/img/extra/flats-in-malad.webp"
        maintitle="Flats in Malad"
        subtitle=""
        alttags="flats in malad"
      />
      <div className="section"> {/* className="section about_page_sec" */}
        <div className="container">
          <div className="container_inner">
            <h2>
              Flats in Malad, Mumbai by K&nbsp;Raheja&nbsp;Realty:
              The&nbsp;Perfect&nbsp;Choice for Your&nbsp;Dream&nbsp;Home
            </h2>
            <p>
              If you&#39;re looking for a perfect blend of luxury and comfort in
              one of the most sought-after locations in Mumbai, Malad is the
              place to be. And K Raheja Realty is here to help you find the best
              flats in Malad to suit your needs and budget. Whether you&#39;re
              looking for a flat in Malad West or Malad East, K Raheja Realty
              has a range of options to choose from. Their properties are
              designed with utmost care, keeping in mind the latest trends and
              modern-day living requirements. And the best part? You can find
              Malad flats for sale at a reasonable price point, making it an
              ideal investment opportunity.
            </p>
            <p>
              If you&#39;re looking for a flat in Malad West, you can explore
              Raheja Interface Heights. The flats are located in some of the
              most prime locations in the area and offer easy access to all the
              essential amenities. From{" "}
              <Link href="/raheja-interface-heights-malad-west">
                2 BHK to spacious 3 BHK flats
              </Link>
              , K Raheja Realty has something to suit every budget and
              requirement. On the other hand, if you&#39;re looking for a flat
              in Malad East, Raheja Residency has some amazing options for you.
              Our 2 BHK flats are designed with the utmost care, ensuring that
              you get a comfortable and luxurious lifestyle.
            </p>
            <p>
              Buying a flat in Malad is an excellent investment option,
              considering the area&#39;s rapid development and the increasing
              demand for properties. And when you choose K Raheja Realty, you
              can rest assured that you&#39;re investing in a property that is
              not only built with the highest quality materials but also backed
              by a reputed brand name.
            </p>
            <p>
              So if you&#39;re looking for flats in Malad, Mumbai, K Raheja
              Realty should be your first choice. The properties are designed to
              cater to all your needs and offer a lifestyle that is nothing
              short of exceptional. Contact K Raheja Realty today to explore
              their range of Malad flats for sale and find your dream home.
            </p>
          </div>
        </div>
      </div>
      <div className="section new_projects_sec"> 
        <div className="container_inner">
          <div className="container">
            <div className="container_inner">
              <h2 className="home-font">
                Ongoing <span className="home-font">Residential Projects</span>
              </h2>
            </div>
          </div>
        </div>
        <div className="container_inner">
          <div className="chalets-wrapp">
            <div className="chalets-item animation-done">
              <div className="chalets-item__img img-cover">
                <Link href="/raheja-interface-heights-malad-west">
                  <img
                    src="img/home/res/interface-heights.webp"
                    alt="Raheja Interface Heights, Malad West"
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
                    residential complex at Malad West by K Raheja Realty, is to
                    give you the best of two worlds.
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
                    <img
                      src="img/home/res/interface-heights.webp"
                      alt="Raheja Interface Heights, Malad West"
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
                  <img
                    src="img/home/res/raheja-residency.webp"
                    alt="Raheja Residency, Malad East"
                  />
                </Link>
              </div>
              <h3 className="chalets-item__name h3 fade-overflow">
                <Link className="home-font" href="/raheja-residency-malad-east">
                  Raheja Residency
                  <span className="home-font">Malad East</span>
                </Link>
              </h3>
              <div className="chalets-item__key text-overhead">
                <Link href="/raheja-residency-malad-east">
                  <span className="home-font">
                    1 & 2 BHK Apartments | 472+ Sq Ft
                  </span>
                </Link>
              </div>
              <div className="chalets-item__text">
                <Link href="/raheja-residency-malad-east">
                  <p className="home-font">
                    Splendid and magnificent in every way, RAHEJA RESIDENCY 
                    Tower &#039;T&#039;, brought to you by the renowned K&nbsp;Raheja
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
                    <img
                      src="img/home/res/raheja-residency.webp"
                      alt="Raheja Residency, Malad East"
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
          </div>
        </div>
      </div>
      <div className="section completed_sec">
        <div className="container">
          <div className="container_inner">
            <h2>
              Completed <span>Residential Projects</span>
            </h2>
            <Swiper
              modules={[Navigation, Autoplay]}
              slidesPerView="auto"
              slideToScroll={1}
              navigation={{
                prevEl: ".btn_pre",
                nextEl: ".btn_nxt",
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              className="pro_slider"
            >
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <img
                      src="/img/residential-projects/completed/raheja-classique-bldg-3-5-andheri-w.webp"
                      alt="Raheja Classique Bldg. 3 & 5, Andheri West"
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Andheri West</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Raheja Classique Bldg. 3 & 5</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <img
                      src="/img/residential-projects/completed/raheja-estate-borivali-e.webp"
                      alt="Raheja Estate, Borivali East"
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Borivali East</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Raheja Estate</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <img
                      src="/img/residential-projects/completed/raheja-green-borivali-e.webp"
                      alt="Raheja Green, Borivali East"
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Borivali East</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Raheja Green</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="slider__card">
                <div className="cards__item-link">
                  <div className="cards__img">
                    <img
                      src="/img/residential-projects/completed/raheja-heights-malad-e.webp"
                      alt="Raheja Heights, Malad East"
                    />
                  </div>
                  <div className="cards__content">
                    <div className="cards_upper">
                      <div className="cards__caption">
                        <p>Malad East</p>
                      </div>
                    </div>
                    <div className="cards__title">
                      <h3>Raheja Heights</h3>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <div className="slider__nav">
                <div className="slider__nav-button mr-16">
                  <a className="btn_pre">
                    <FontAwesomeIcon icon={faArrowLeft} />
                  </a>
                </div>
                <div className="slider__nav-button">
                  <a className="btn_nxt">
                    <FontAwesomeIcon icon={faArrowRight} />
                  </a>
                </div>
              </div>
            </Swiper>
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
      <div className="section faq_sec">
        <div className="container">
          <div className="container_inner">
            <h2>FAQ&#39;s</h2>
          </div>
          <div className="container_inner">
            <div className="accordion">
              {accordionData.map(({ title, content }) => (
                <Accordion titleac={title} contentac={content} key={title} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="section pt2-m0">
           <div className="container">
                  <h1 className="main-title">
                  Discover <span>Malad Flats for Sale</span> by K Raheja Realty
                </h1>
                <p>As a prominent suburb with a rapidly growing infrastructure, Malad is among the most sought-after residential areas for 
                    your dream home in Mumbai. Depending upon your budget and requirements, there is a wide range of <b>flats in Malad </b>for you to choose from. 
                    K Raheja Realty offers the finest <a className="text-gold" href="https://www.krahejarealty.com/raheja-residency-malad-east">2 BHK flats in Malad East </a>as 
                    well as 2 and <a className="text-gold" href="https://www.krahejarealty.com/raheja-interface-heights-malad-west">3 BHK flats in Malad West</a>, the 
                    perfect contemporary homes amalgamating comfort with style. Nestled amid 
                   breathtaking naturescapes, these splendid apartments comprise all the modern amenities essential for a holistic lifestyle.
                  </p>         
                        <div className="container_inner">
                        <div className="explore-btn read-more-btn-h">
                          <a
                            onClick={() => {
                              setReadMore(!readMore);
                            }}
                          >
                           
                            {linkName}
                          </a>
                        </div>
                      </div>
                      {readMore && extraContent}
                </div>
         </div>

                        
    </div>
  );
}

export default FlatsinMalad;
