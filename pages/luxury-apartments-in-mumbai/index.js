import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import BlogSlider from "@/components/ui/BlogSlider";
import "swiper/css";
import "swiper/css/pagination";
import Head from "next/head";
import Accordion from "@/components/ui/Accordion";

function LuxuryApartments() {
  const accordionData = [
    {
      title: "What amenities are included in luxury apartments?",
      content: (
        <div>
          <p>
            K Raheja Realty&#39;s luxury apartments are equipped with modern
            amenities, including high-speed internet, intercom facilities, video
            door phones, swimming pools, gyms, gardens, and outdoor play areas.
          </p>
        </div>
      ),
    },
    {
      title: "Where are K Raheja Realty's luxury apartments located?",
      content: (
        <div>
          <p>
            K Raheja Realty&#39;s luxury apartments are located in some of the
            most prestigious neighborhoods in Mumbai i.e. Malad East and West.
          </p>
        </div>
      ),
    },
    {
      title: "What sizes of apartments are available?",
      content: (
        <div>
          <p>
            K Raheja Realty offers a wide range of apartment sizes to cater to
            the needs of families, singles, and couples.
          </p>
        </div>
      ),
    },
    {
      title: "What is the price range of luxury apartments?",
      content: (
        <div>
          <p>
            The price range for K Raheja Realty&#39;s luxury apartments varies
            depending on the size, location, and amenities of the apartment.
          </p>
        </div>
      ),
    },
    {
      title: "What is the customer service like at K Raheja Realty?",
      content: (
        <div>
          <p>
            K Raheja Realty prides itself on exceptional customer service and is
            committed to providing its residents with a hassle-free living
            experience.
          </p>
        </div>
      ),
    },
    {
      title: "Is there security in luxury apartments?",
      content: (
        <div>
          <p>
            K Raheja Realty&#39;s buildings are designed with state-of-the-art
            security systems to ensure that its residents feel safe and secure.
          </p>
        </div>
      ),
    },
    {
      title: "What are the sizes of luxury apartments available at K Raheja Realty properties in Mumbai?",
      content: (
        <div>
          <p>
            You can find <b>luxury flats in Mumbai</b> in diverse sizes such as 2, 3, and 4 BHK across the different residential projects by K Raheja Realty. 
        Raheja Residency, Malad East offers 2 BHK apartments; Raheja Interface Heights, Malad West offers 2 and 3 BHK homes, and Raheja Classique, 
        Andheri West offers 3 and 4 BHK flats in Mumbai.
          </p>
        </div>
      ),
    },
        {
      title: "Which locations are ideal for buying luxury apartments in Mumbai?",
      content: (
        <div>
          <p>
           Malad and Andheri are counted among the top residential areas in Mumbai due to their outstanding social infrastructure, 
          connectivity, proximity to business hubs and key landmarks, safety and cultural diversity, etc. among other factors.
          </p>
        </div>
      ),
    },
        {
      title: "How can I find out the pricing details of luxury flats for sale in Mumbai by K Raheja Realty?",
      content: (
        <div>
          <p>
            If you wish to get in-depth information about the pricing details of our Mumbai-based luxury flats, contact the K Raheja Realty sales team and book an 
          appointment as per your convenience. Our experienced sales professionals will share their expert insights to help you make well-informed home-buying decisions 
          as per your budgets and needs. Write to us at <a className="text-gold" href="mailto:sales@krahejarealty.com">sales@krahejarealty.com</a> or give us a ring   
          on <a className="text-gold" href="tel:+919324802546">+91 9324802546</a> / <a className="text-gold" href="tel:912261313131">+91 22 61313131</a> to get in touch
          </p>
        </div>
      ),
    },
  ];

  const swiperRef = useRef(null);

  const handleMouseEnter = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.stop();
    }
  };

  const handleMouseLeave = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.start();
    }
  };

  const [readMore, setReadMore] = useState(false);

  const extraContent = (
    <div className="extra-content">
    <p className="pb50">
       
      </p>
      <p>
       Every property we develop serves as an oasis of opulence and comfort within the city&#39;s cluttered confines, housing some of the finest <b>apartments 
    for sale</b> in prime locations. Be it the world-class amenities or high-end features, these <b>luxury flats in Mumbai</b> are equipped with the best of offerings to 
      grant you the premium lifestyle you desire. Come, witness the grandeur of superior craftsmanship, quality, and design with our <b>luxury apartments in Mumbai.</b>  
      </p> 
        <h2 className="main-title">K Raheja Realty&#39;s <span>Luxury Properties in Mumbai</span></h2>
        <ul className="number-points">
        <li> <h3>Raheja Residency</h3>

        <p>Placed in the coveted neighbourhood of Dindoshi near Film City 
        Road, <a className="text-gold" href="https://www.krahejarealty.com/raheja-residency-malad-east">Raheja Residency</a> is an exquisite residential project 
        where the creme de la creme of the city reside. Comprising elegant <b>high rise apartments</b> looking over breathtaking views, this 
          complex is a sanctuary of luxury and comfort designed for your ultimate convenience. From top-of-the-line amenities within the 
            property to the infrastructure and connectivity of the area, residents of Raheja Residency truly lead an incomparable lifestyle.
        </p>

          <p>Malad East | 1 & 2 BHK ready-to-move flats | OC-received | 710+ sq. ft. (approx)</p>
          </li>

           <li> <h3>Raheja Interface Heights</h3>

        <p>Some of the <b>most luxurious apartments in Mumbai</b> can be discovered in gated communities 
          like <a className="text-gold" href="https://www.krahejarealty.com/raheja-interface-heights-malad-west">Raheja Interface Heights</a>. The property includes the finest array of 
          modern amenities and 24x7 security while being surrounded by the picturesque beauty of natural environs. The well-connected location of these 
            impeccable <b>luxury flats</b> further makes Raheja Interface Heights an enviable address that only a select few are privileged to call their home. Whether commuting to work or stepping 
              out for leisure or more, all facilities are within your easy reach.</p>

          <p>Malad West | 2 & 3 BHK ready-to-move flats | OC-received | 720+ sq. ft. (approx)</p>
          </li>

          <li>
          <h3>Raheja Classique</h3>
          <p><a className="text-gold" href="https://www.krahejarealty.com/raheja-classique-andheri-w" >Raheja Classique</a> by K Raheja Realty is a spectacular <b>luxury building </b> 
          with the finest <b>Mumbai high rise apartments </b>under its roof.  
          These spacious flats come with functional yet aesthetically pleasing designs, impressive features and amenities, open spaces, lush greenery, and much more. 
          It is a spectacular gated community filled with all possible conveniences within and around the complex for its residents. Located close to important 
          commercial hubs and city landmarks, this property is the ultimate dream home of many.</p>
     
            <p> Andheri West | 3 & 4 BHK ready-to-move flats | OC-received | 1,200 sq. ft. (approx) </p>
            </li>
            </ul>
            <h2>Explore the Variety of Luxurious Amenities Offered</h2>
            
            <ul className="ame">
              <li>
                <Image
                  src="/img/residential-projects/star.png"
                  width={20}
                  height={20}
                  alt="star"
                />{" "}
                <span>Grand Entrance / Double Height Lobby</span>
              </li>
              <li>
                <Image
                  src="/img/residential-projects/star.png"
                  width={20}
                  height={20}
                  alt="star"
                />{" "}
                <span>Ample Car Parking</span>
              </li>
              <li>
                <Image
                  src="/img/residential-projects/star.png"
                  width={20}
                  height={20}
                  alt="star"
                />{" "}
                <span>Clubhouse OC-Received</span>
              </li>
              <li>
                <Image
                  src="/img/residential-projects/star.png"
                  width={20}
                  height={20}
                  alt="star"
                />{" "}
                <span>Large Landscaped Public Garden / Complex Garden</span>
              </li>
              <li>
                <Image
                  src="/img/residential-projects/star.png"
                  width={20}
                  height={20}
                  alt="star"
                />{" "}
                <span>Designer Fittings in Bathroom</span>
              </li>
              <li>
                <Image
                  src="/img/residential-projects/star.png"
                  width={20}
                  height={20}
                  alt="star"
                />{" "}
                <span>Swimming Pool</span>
              </li>
              <li>
                <Image
                  src="/img/residential-projects/star.png"
                  width={20}
                  height={20}
                  alt="star"
                />{" "}
                <span>Restaurant</span>
              </li>
              <li>
                <Image
                  src="/img/residential-projects/star.png"
                  width={20}
                  height={20}
                  alt="star"
                />{" "}
                <span>Multipurpose Room</span>
              </li>
              <li>
                <Image
                  src="/img/residential-projects/star.png"
                  width={20}
                  height={20}
                  alt="star"
                />{" "}
                <span>Banquet Hall</span>
              </li>
              <li>
                <Image
                  src="/img/residential-projects/star.png"
                  width={20}
                  height={20}
                  alt="star"
                />{" "}
                <span>Well-Equipped Gym</span>
              </li>
              <li>
                <Image
                  src="/img/residential-projects/star.png"
                  width={20}
                  height={20}
                  alt="star"
                />{" "}
                <span>Kid&#39;s Play Zone</span>
              </li>
              <li>
                <Image
                  src="/img/residential-projects/star.png"
                  width={20}
                  height={20}
                  alt="star"
                />{" "}
                <span>Closed Circuit Security With Intercom Connection</span>
              </li>
              <li>
                <Image
                  src="/img/residential-projects/star.png"
                  width={20}
                  height={20}
                  alt="star"
                />{" "}
                <span>High-Speed Elevators</span>
              </li>
        </ul>

       <h2 className="main-title">The Best of <span>Mumbai Luxury Real Estate:</span> Our Residential Locations and Their Advantages</h2>
       <h3>Malad East and West </h3>
       <p>The tranquil suburb of Malad, an important station on the Mumbai local railway&#39;s western line, is among the most sought-after residential areas 
       for homebuyers seeking <b>luxury flats</b>. Both Malad East and Malad West are considered excellent neighbourhoods offering the <b> best apartments in Mumbai</b>. 
       Famed for the presence of premium residential projects, commercial hubs, retail centres, top-tier educational institutions, and healthcare 
       establishments, Malad’s infrastructure is rather exceptional. Moreover, it is also well-connected to other areas of the city through 
       critical roadways and public transport modes including the metro.</p>

      <h3>Andheri West</h3>
      <p>Andheri West is another elite residential neighbourhood within the suburbs, home to fantastic gated communities offering <b>luxury flats for sale in Mumbai</b>. 
      It is known for its vast open spaces and large customisable land plots. With a rapidly developing infrastructure, proximity to business centres and industrial hubs, 
      and a thriving social and entertainment scene, the locality has everything you need just a stone&#39;s throw away. Furthermore, 
      it features a robust transportation network and boasts great connectivity to other regions of the city through roadways as well as the railways.</p>

      <h2 className="main-title">The Perks of Living in <span>Luxury Flats in Mumbai</span> by K Raheja Realty </h2>
      <ul className="number-points">
       <li> <h3>Holistic Lifestyle</h3>
      <p><b>Luxury apartments in India</b>, particularly in densely populated cities like Mumbai, must emphasise on creating a wholesome living environment for the holistic 
      well-being of residents. K Raheja Realty has developed some of <b>Mumbai&#39;s most luxurious apartments</b>, laden with a variety of essential and premium amenities 
      catering to a 
      holistic lifestyle. Going beyond superficial grandeur, these homes feature sustainable designs, 
      functional layouts to allow maximum natural light and ventilation, and are dotted with open green spaces on the premises.</p>
        </li>
     <li> <h3>Locational Benefits</h3>
      <p>One of the most significant hallmarks of premium residential properties is the location they are placed in. 
      Residents of K Raheja Realty&#39;s <b>luxury apartments in Mumbai</b> enjoy a multitude of locational advantages due to their strategic placement.
      Be it the culturally vibrant neighbourhoods, strong social infrastructure, abundance of recreational facilities, and connectivity and transportation 
      options, our projects are based in the choicest areas to ensure you experience all-round convenience for a luxury living experience unlike any other. </p>
        </li>
      <li><h3>Natural Surroundings</h3>
      <p>In an urban concrete jungle, having pockets of nature and wide green spaces around residential properties is of utmost significance. 
      Whether it is landscaped public gardens in the vicinity or a lush complex garden within the premises, every luxury project by K Raheja Realty in 
      Mumbai is consciously planned to maintain harmony with nature. Moreover, our exceptional <b>high rise apartments</b> offer 
      brilliant vistas of natural surroundings, granting you the soothing calmness you crave amid the city&#39;s hustle and bustle. </p>  
     </li>
     <li> 
      <h3>Impressive Infrastructure</h3>
      <p><a className="text-gold" href="https://www.krahejarealty.com/">K Raheja Realty&#39;s</a> <b>luxury apartments in Mumbai</b> are the perfect place to reside for 
      families, with a variety of infrastructural facilities available for people of all ages. 
      From the presence of leading schools, colleges, and hospitals to shopping malls, entertainment venues and recreational spaces, the social infrastructure around our 
      residential complexes is extremely well-developed. Besides, 
      these localities are also well-connected by road and rail to other parts of Mumbai, making commuting a breeze for the residents. </p> 
     </li>
     <li> 
      <h3>Safety and Privacy</h3>
      <p>When looking for <b>luxury flats for sale in Mumbai</b>, the safety of the residential neighbourhood is a pivotal aspect to take into consideration. 
      While our residential projects are situated in prime areas known for being safe and family-friendly, we also ensure a heightened level of security on the premises 
      through round-the-clock CCTV surveillance and a vigilant security staff. 
      In addition, these gated communities offer the privacy and exclusivity you desire with all the conveniences and luxuries at your doorstep. </p>  
 </li>
        </ul> 
    </div>
  );

  const linkName = readMore ? "Read Less" : "Read More";
  
  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>Discover Luxury Living with K Raheja Realty in Mumbai.</title>
        <meta
          name="description"
          content="K Raheja Realty is India&#39;s most renowned real estate developer
              that offers luxury apartments in Mumbai."
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/luxury-apartments-in-mumbai"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Discover Luxury Living with K Raheja Realty in Mumbai." />
        <meta
          property="og:description"
          content="K Raheja Realty is India&#39;s most renowned real estate developer
              that offers luxury apartments in Mumbai."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/luxury-apartments-in-mumbai"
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
      <InnerImageBanner
        imgurl="/img/extra/luxury-apartments-in-mumbai.webp"
        maintitle="Luxury Apartments in Mumbai - K Raheja Realty"
        subtitle=""
        alttags="Luxury Apartments in Mumbai - K Raheja Realty"
      />
      <div className="section">  
        <div className="container">
          <div className="container_inner">
          <h1 className="home-font">
              Exploring Mumbai&#39;s Exclusive Luxury Apartments 
          </h1>
            <p>
              K Raheja Realty is India&#39;s most renowned real estate developer
              that offers luxury apartments in Mumbai. If you are looking for a
              lavish and comfortable lifestyle, K Raheja Realty is the perfect
              choice for you! These luxury flats are designed to provide the
              ultimate living experience with state-of-the-art amenities,
              high-end finishes, and top-of-the-line appliances. The luxury
              homes by K Raheja Realty are built to meet the highest standards
              of quality, design, and craftsmanship. The interiors are elegantly
              designed with premium materials and finishes, creating a warm and
              welcoming ambiance. These luxury homes are equipped with the
              latest technology and modern amenities such as a clubhouse,
              swimming pool, gymnasium, and landscaped gardens.
            </p>
            <p>
              K Raheja Realty&#39;s luxury apartments in Mumbai offer a
              lifestyle that is beyond compare. The strategic location of these
              apartments ensures easy connectivity to all major parts of the
              city, including commercial hubs like{" "}
              <Link href="/infinity-it-park-malad-east-commercial-property">
                Infinity IT Park
              </Link>{" "}
              and Mindspace, shopping centers like Infiniti Mall, entertainment
              destinations like NESCO, and the International Airport. The
              apartments also provide a peaceful and serene environment, away
              from the hustle and bustle of the city. In conclusion, if you are
              looking for luxury apartments in Mumbai, K Raheja Realty is the
              ideal choice. With our commitment to quality, design, and customer
              satisfaction, K Raheja Realty offers the perfect blend of luxury,
              comfort, and convenience.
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
                    alt="interface heights"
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
                      alt="interface heights"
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
                    alt="Raheja Residency"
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
                      alt="Raheja Residency"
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
                      alt="Raheja Classique Bldg. 3 & 5"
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
                      alt="Raheja Estate"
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
                      alt="Raheja Green"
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
                      alt="Raheja Heights"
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
      <div className="section">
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

      <div className="section pt0">
           <div className="container">
                        <p>As a reputed <a className="text-gold" href="https://www.krahejarealty.com/">real estate developer</a> in India, K Raheja Realty is a 
                        prominent player in Mumbai&#39;s property market offering exceptional <b>luxury apartments</b> across different residential projects. </p>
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

export default LuxuryApartments;
