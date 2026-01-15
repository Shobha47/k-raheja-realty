// import InnerImageBanner from "@/components/ui/InnerImageBanner";
import { SwiperSlide } from "swiper/react";
import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";
import MySwiper from "@/components/MySwiperEight";
import ExploreMoreBtn from "@/components/ui/ExploreMoreBtn";
import Accordion from "@/components/ui/Accordion";

function ResOngoing() {

  const accordionData = [
    {
      title: "What factors should I consider before I invest in a residential project?",
      content: (
        <div>
          <p>
            The property&#39;s neighbourhood and community culture, locational aspects (including
            infrastructural facilities, connectivity, and transportation), the project developer&#39;s market
            reputation, the range of amenities offered, the apartment sizes and features, construction status
            etc. are some of the key factors you must consider before investing in any residential project. K
            Raheja Realty&#39;s ongoing residential projects offer only OC-received, ready-possession
            apartments. They are available in varying configurations, such as 4, 3, 2, or <a className="text-gold" href="https://www.krahejarealty.com/raheja-residency-malad-east">1 BHK flats</a>, for
            your diverse requirements and budgets.
          </p>
        </div>
      ),
    },
    {
      title: "Which are the best cities to buy a house in India?",
      content: (
        <div>
          <p>
            Whether you are looking for compact residences like 1 and <a className="text-gold" href="https://www.krahejarealty.com/raheja-interface-heights-malad-west">2 BHK homes</a> or larger ones like 3
            and 4 BHK flats, Mumbai and Pune are ideal cities to buy a house in India. Although there are
            various cities counted among the top residential property markets in India, these two stand out
            as some of the most popular ones among potential homebuyers. There are several ongoing as
            well as new upcoming residential projects in Mumbai and Pune to cater to the rising demand for
            housing across these cities. One of India&#39;s most revered developers, K Raheja Realty has
            ongoing residential projects in both these crucial markets.
          </p>
        </div>
      ),
    },
    {
      title: "What should I do if I need more information on K Raheja Realty’s ongoing residential projects?",
      content: (
        <div>
          <p>
               Our highly efficient sales professionals will be happy to be of service in case you are interested
               in learning more about any of our ongoing residential projects in Mumbai and Pune. Talk to us on
               <a className="text-gold" href="tel:+912261313131"> +91 22 61313131 </a> / 
               <a className="text-gold" href="tel:+919324802546"> +91 9324802546 </a> or send us a message on the email address        
               <a className="text-gold" href="mailto:sales@krahejarealty.com"> sales@krahejarealty.com</a> . You can also directly walk in to our sales office in Mumbai or Pune
               for enquiries during our open hours! Check out our <a className="text-gold" href="https://www.krahejarealty.com/contact-us">Contact Us</a> page for the addresses and
               other details.
          </p>
        </div>
      ),
    },
  ];

const [readMore, setReadMore] = useState(false);

  const extraContent = (
    <div className="extra-content">
    <p className="pb50">
       
      </p>
    
      <p>
         As a result, there is an escalating demand for housing in top cities such as Mumbai and Pune,
         making them some of the most highly sought-after <a className="text-gold" href="https://www.krahejarealty.com/about-us-k-raheja-realty">real estate</a> markets in India. Renowned
         developers like K Raheja Realty are stepping in to fulfil this ever-increasing demand with their
         ongoing or new residential projects, smartly envisioned to provide holistic living experiences
         despite the chaos and scarcity of space in crowded cities.
      </p>

         <h2>Why Does the Developer Matter When Buying a New Home?</h2>

        <p>
            Property markets across the country are saturated with innumerable developers striving to
            launch new residential projects in Mumbai and other major cities. Therefore, potential buyers
            may come across a plethora of options in their house-hunting endeavours. However, to find the
            perfect home of your dreams, it is essential to consider the reputation of the developer, their
            past projects, and their general track-record of delivery. When you buy from a reputed
            developer like K Raheja Realty, you can be rest assured of the quality and craftsmanship of
            your house as well as the attractiveness of the neighbourhood and location!
         </p>
         
      <h2 className="main-title">K Raheja Realty: The Residential <a className="text-gold" href="https://www.krahejarealty.com/">Real Estate Developer</a> With a Difference</h2>
         
      <p>
         All completed, upcoming, or ongoing residential projects by K Raheja Realty are designed
         keeping the absolute comfort and convenience of our esteemed clients in mind. So whether it is
         the high-quality construction, sustainable designs, architectural harmony with the surrounding
         nature, aesthetic appeal, functional flat layouts, top-of-the-line amenities, or the neighbouring
         infrastructural facilities, our luxury <b>homes</b> feature the very best of all. Besides, we only offer
         OC-received, <b>ready to move in</b> apartments for sale in Mumbai and Pune, ensuring that you can
         avail immediate possession of your property without facing any delays or hassles.
      </p>
            
      <h2>Top Cities to Explore K Raheja Realty&#39;s Residential Offerings</h2>
          
          <ul className="pointer">
            <li>
              <h3>Mumbai - The Financial Capital and Commercial Hub</h3>
                <p>
                  Mumbai is undoubtedly one of India&#39;s leading property markets, comprising several micro-
                  markets across the island city and the suburbs. Since it serves as the country&#39;s commercial and
                  financial capital, it is a flourishing business hub providing ample employment prospects. The
                  city&#39;s outstanding infrastructure, connectivity, and public transportation network make it even
                  more appealing to potential homebuyers. Furthermore, Mumbai&#39;s cosmopolitan culture and
                  vibrant atmosphere make it one of the best places to live in.
                </p>
                <p>
                  Tapping into this vast potential of the dream city, K Raheja Realty offers ready-possession flats
                  across different ongoing residential projects in Malad and Andheri - two coveted suburban
                  locations known for their thriving commercial and industrial hubs, retail developments, and
                  luxurious residences. In addition, the easy connectivity facilitated by the local railway, metro,
                  and critical roadways in these areas is icing on the cake!
                </p>
                    </li>
                    <li>
                <h3>Pune - The Cultural Hub and IT Nexus</h3>
                <p>
                  Over the recent years, Pune has made a mark for itself as one of India&#39;s key residential
                  markets. The allure of Pune lies in how it has effectively preserved its culture and historical
                  integrity even today, while consistently thriving through rapid infrastructural growth and the
                  information technology sector&#39;s boom. Considering the availability of lucrative job opportunities
                  and the city&#39;s rich heritage, it has emerged as a popular residential hub among potential
                  investors and buyers.
          
                </p>
            </li>
        </ul>
                  
      <h2 className="main-title">A Glimpse of Our <span>Ongoing Residential Projects</span> in Mumbai and Pune</h2>

        <ul className="number-points">
            <li>
                <h3>Raheja Residency, Malad East</h3>
                <p>
                  Raheja Residency, Malad East, is one of K Raheja Realty&#39;s new residential projects in Mumbai,
                  offering 1 and <b>2 BHK</b> luxury flats that are equipped with the finest amenities and modern
                  features. This high-rise residential complex is enveloped by lush greenery and is dotted with
                  wide open spaces, making it a peaceful oasis of comfort and luxury for residents. It is well-
                  connected to different areas via road and rail and is close to reputed hospitals, clinics, schools,
                  colleges, shopping malls, commercial hubs, etc.
                </p>
                <p>
                  1 &amp; <a className="text-gold" href="https://www.krahejarealty.com/raheja-interface-heights-malad-west">2 BHK flats</a> | 472-489 sq. ft. | Malad East, Mumbai | Ready-to-move (OC-received)
                </p>
            </li>
            <li>
                <h3>Raheja Classique, Andheri West</h3>
                <p>
                  Raheja Classique, Andheri West, is among our ongoing residential projects comprising 3 and 4
                  BHK luxury apartments in Mumbai. Since this project is completely built on a podium, it provides
                  plenty of parking space below the podium and the basement. Moreover, with multiple towers
                  sharing a common podium, there are sufficient open spaces throughout the complex. The
                  property features a slew of fantastic amenities including an <b>OC received</b> clubhouse, whose
                  membership is available for a limited period and only on invitation.
                </p>
                <p>
                    3 &amp; 4 BHK apartments | 1,200-1,600 sq. ft. (approx.) | Andheri West, Mumbai | Ready-to-move (OC-received)
                </p>
          </li>
          <li>
              <h3>Raheja Interface Heights, Malad West</h3>
              <p>
                  Raheja Interface Heights, Malad West, is another fantastic gated community conceptualised by
                  K Raheja Realty in Mumbai. A perfect blend of comfort and opulence, these luxury flats have
                  every facility and provision either within the complex itself or in its nearby vicinity, granting its
                  residents a lifestyle beyond the ordinary!
              </p>
              <p>
                2 &amp; 3* BHK apartments | 700-1,000 sq. ft. (approx.) | Malad West, Mumbai | Ready-to-move (OC-received)
              </p>
               <p>
                * Available at Interface Heights
              </p>
          </li>
          <li>
              <h3>Raheja Gardens, Wanwadi, Pune</h3>
              <p>
                  Raheja Gardens, Wanwadi, with its spectacular architecture, picturesque natural surroundings,
                  and high-end amenities is certainly one of the best ongoing residential projects in Pune.
                  Developed by K Raheja Realty, this property offers ultra-spacious 3 BHK apartments laden with
                  top-notch features. It is situated close to top healthcare establishments, educational institutions,
                  entertainment venues, and commercial zones. Enjoy the many benefits of Pune&#39;s rapidly
                  developing infrastructure at this enviable address, considered among the finest and most well-
                  connected neighbourhoods in the city.
              </p>
              <p>
                <b>3 BHK flats</b> | 1300 sq. ft. (approx.) | Wanwadi, Pune | Ready-to-move (OC-received)
              </p>
          </li>
      </ul>
                    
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
        <title>
          Raheja Homes Pune & Andheri | 1/2/3 BHK | OC Received
        </title>
        <meta
          name="description"
          content="Experience modern living at Raheja Residency Malad & Raheja Classique Andheri West. 1, 2, 3 BHK flats, ready to move in homes by top real estate developer."
        />
        <meta
          name="keywords"
          content="raheja garden pune, raheja garden wanwadi pune, flats in pune, raheja classique andheri west, raheja residency malad east, 3bhk flat in andheri west, 3 bhk in andheri west, apartments in andheri west, apartments in malad west, raheja gardens wanwadi pune maharashtra, raheja interface heights malad, apartments in malad east, raheja residency malad"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/residential-ongoing-projects"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Raheja Homes Pune & Andheri | 1/2/3 BHK | OC Received"
        />
        <meta
          property="og:description"
          content="Experience modern living at Raheja Residency Malad & Raheja Classique Andheri West. 1, 2, 3 BHK flats, ready to move in homes by top real estate developer."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/residential-ongoing-projects"
        />
        <meta property="og:site_name" content="K&nbsp;Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="1 minutes" />
      </Head>
      <MySwiper
        maintitle="Ongoing Residential&nbsp;Projects"
        subtitle=""
        config=""
        oc=""
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/webp/banner.webp"
            priority={true}
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="residential projects banner"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/webp/banner1.webp"
            priority={true}
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="residential projects banner 1"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/residential-projects/webp/banner2.webp"
            priority={true}
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            alt="residential projects banner 2"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
      </MySwiper>
      <div className="section new_projects_sec">
        <div className="container_inner">
          <div className="container">
            <div className="container_inner">
              <h2>
                Ongoing <span>Residential&nbsp;Projects</span>
              </h2>
            </div>
          </div>
        </div>
        <div className="container_inner">
          <div className="chalets-wrapp mt0-m">



            
            <div className="chalets-item animation-done">
              <div className="chalets-item__img img-cover">
                <Link href="/raheja-interface-heights-malad-west">
                  <Image
                    src="/img/residential-projects/webp/Interface-Heights.webp"
                    fill
                    sizes="(max-width: 600px) 75vw, 25vw"
                    alt="interface heights building"
                    style={{
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                </Link>
              </div>
              <h3 className="chalets-item__name h3 fade-overflow mt0-m">
                <Link href="/raheja-interface-heights-malad-west">
                  Raheja Interface Heights
                  <span>Malad West</span>
                </Link>
              </h3>
              <div className="chalets-item__key text-overhead">
                <Link href="/raheja-interface-heights-malad-west">
                  <span>2 & 3 BHK Apartments | 720+ Sq Ft</span>
                </Link>
              </div>
              <div className="chalets-item__text">
                <Link href="/raheja-interface-heights-malad-west">
                  <p>
                    The vision behind Raheja Interface Heights, an exquisite
                    residential complex at Malad West by K&nbsp;Raheja Realty,
                    is to give you the best of two worlds...
                  </p>
                </Link>
                <Link
                  href="/raheja-interface-heights-malad-west"
                  className="discover-m"
                >
                  <span>
                    <span>Discover</span>
                    <span>
                      <FontAwesomeIcon icon={faArrowRight} />
                    </span>
                  </span>
                </Link>
              </div>
            
              <div className="chalets-hover shadow-wrapp">
                <div className="chalets-hover__img img-cover">
                  <Link href="/raheja-interface-heights-malad-west">
                    <Image
                      src="/img/residential-projects/webp/Interface-Heights.webp"
                      fill
                      sizes="(max-width: 786px) 100vw, 50vw"
                      alt="interface heights building"
                      style={{
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />
                  </Link>
                </div>
                <div className="chalets-hover__content">
                  <div className="chalets-hover__name h3">
                    <Link href="/raheja-interface-heights-malad-west">
                      Raheja Interface Heights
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
                      <span>Discover</span>
                      <span>Discover</span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="chalets-item animation-done">
              <div className="chalets-item__img img-cover">
                <Link href="/raheja-residency-malad-east">
                  <Image
                    src="/img/home/res/raheja-residency.webp"
                    fill
                    sizes="(max-width: 600px) 75vw, 25vw"
                    alt="raheja residency building"
                    style={{
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                </Link>
              </div>
              <h3 className="chalets-item__name h3 fade-overflow mt0-m">
                <Link href="/raheja-residency-malad-east">
                  Raheja Residency
                  <span>Malad East</span>
                </Link>
              </h3>
              <div className="chalets-item__key text-overhead">
                <Link href="/raheja-residency-malad-east">
                  <span>1 & 2 BHK Apartments | 472+ Sq Ft</span>
                </Link>
              </div>
              <div className="chalets-item__text">
                <Link href="/raheja-residency-malad-east">
                  <p>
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
                    <span>Discover</span>
                    <span>
                      <FontAwesomeIcon icon={faArrowRight} />
                    </span>
                  </span>
                </Link>
              </div>
              <div className="chalets-hover shadow-wrapp">
                <div className="chalets-hover__img img-cover">
                  <Link href="/raheja-residency-malad-east">
                    <Image
                      src="/img/home/res/raheja-residency.webp"
                      fill
                      sizes="(max-width: 786px) 100vw, 50vw"
                      alt="raheja residency building"
                      style={{
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />
                  </Link>
                </div>
                <div className="chalets-hover__content">
                  <div className="chalets-hover__name h3">
                    <Link href="/raheja-residency-malad-east">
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
                      <span>Discover</span>
                      <span>Discover</span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
                          
             <div className="chalets-item animation-done">
              <div className="chalets-item__img img-cover">
                <Link href="/raheja-classique-andheri-w">
                  <Image
                    src="/img/residential-projects/webp/classique.webp"
                    priority={true}
                    fill
                    sizes="(max-width: 600px) 70vw, 25vw"
                    alt="K&nbsp;Raheja classique building"
                    style={{
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                  {/* <img src="img/home/res/raheja-claaique.webp" /> */}
                </Link>
              </div>
              <h3 className="chalets-item__name h3 fade-overflow mt0-m">
                <Link href="/raheja-classique-andheri-w">
                  Raheja Classique
                  <span>Andheri West</span>
                </Link>
              </h3>
              <div className="chalets-item__key text-overhead">
                <Link href="/raheja-classique-andheri-w">
                  <span>3 & 4 BHK Apartments | 1200+ Sq Ft</span>
                </Link>
              </div>
              <div className="chalets-item__text">
                <Link href="/raheja-classique-andheri-w">
                  <p>
                    Located in the heart of Mumbai at Andheri West, The Raheja
                    Classique is perfectly suited for the comfort of a work-life
                    balance that every person desires.
                  </p>
                </Link>
                <Link href="/raheja-classique-andheri-w" className="discover-m">
                  <span>
                    <span>Discover</span>
                    <span>
                      <FontAwesomeIcon icon={faArrowRight} />
                    </span>
                  </span>
                </Link>
              </div>
              <div className="chalets-hover shadow-wrapp">
                <div className="chalets-hover__img img-cover">
                  <Link href="/raheja-classique-andheri-w">
                    <Image
                      src="/img/residential-projects/webp/classique.webp"
                      priority={true}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      alt="K&nbsp;Raheja classique building"
                      style={{
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />
                  </Link>
                </div>
                <div className="chalets-hover__content">
                  <div className="chalets-hover__name h3">Raheja Classique</div>
                  <Link
                    href="/raheja-classique-andheri-w"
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
                      <span>Discover</span>
                      <span>Discover</span>
                    </span>
                  </Link>
                </div>
              </div>
            </div> 
                    
            <div className="chalets-item animation-done">
              <div className="chalets-item__img img-cover">
                <Link href="/raheja-gardens-wanwadi-pune">
                  <Image
                    src="/img/residential-projects/webp/Raheja-Gardens.webp"
                    fill
                    sizes="(max-width: 600px) 75vw, 25vw"
                    alt="raheja gardens building"
                    style={{
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                </Link>
              </div>
              <h3 className="chalets-item__name h3 fade-overflow mt0-m">
                <Link href="/raheja-gardens-wanwadi-pune">
                  Raheja Gardens
                  <span>Wanwadi, Pune</span>
                </Link>
              </h3>
              <div className="chalets-item__key text-overhead">
                <Link href="/raheja-gardens-wanwadi-pune">
                  <span>3 BHK Apartments | 950+ Sq Ft</span>
                </Link>
              </div>
              <div className="chalets-item__text">
                <Link href="/raheja-gardens-wanwadi-pune">
                  <p>
                    Ready Possession 3 BHK Luxury Flats in (Daffodils) Wanwadi,
                    Pune, at Raheja Gardens, is one of the most sought-after and
                    revered addresses...
                  </p>
                </Link>
                <Link
                  href="/raheja-gardens-wanwadi-pune"
                  className="discover-m"
                >
                  <span>
                    <span>Discover</span>
                    <span>
                      <FontAwesomeIcon icon={faArrowRight} />
                    </span>
                  </span>
                </Link>
              </div>
              <div className="chalets-hover shadow-wrapp">
                <div className="chalets-hover__img img-cover">
                  <Link href="/raheja-gardens-wanwadi-pune">
                    <Image
                      src="/img/residential-projects/webp/Raheja-Gardens.webp"
                      fill
                      sizes="(max-width: 786px) 100vw, 50vw"
                      alt="raheja gardens building"
                      style={{
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />
                  </Link>
                </div>
                <div className="chalets-hover__content">
                  <div className="chalets-hover__name h3">
                    <Link href="/raheja-gardens-wanwadi-pune">
                      Raheja Gardens
                    </Link>
                  </div>
                  <Link
                    href="/raheja-gardens-wanwadi-pune"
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
                      <span>Discover</span>
                      <span>Discover</span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section cp_test pb20-m">
        <div className="container">
          <div className="container_inner">
            <Link href="/residential-completed-projects" className="cp-btn">
              <h3>
                Completed Projects <span>&#8594;</span>
              </h3>
            </Link>
          </div>
        </div>
      </div>

      <div className="section pt0">
           <div className="container">
                  <h2 class="main-title">The Significance of New or <span>Ongoing Residential Projects</span> by Top Developers</h2>
                      <p>
                       Due to the wide range of opportunities that well-developed urban areas have in store for
                       citizens, hordes of people make the move to such locations every year in search of a better, more
                       enhanced lifestyle. 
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

export default ResOngoing;
