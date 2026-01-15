// import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Head from "next/head";
import { useState } from "react";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faL } from "@fortawesome/free-solid-svg-icons";
import { Parallax } from "react-scroll-parallax";
// import BrochureModal from "@/components/ui/txtModal";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import BlogSlider from "@/components/ui/BlogSlider";
import Image from "next/image";
import MySwiper from "@/components/MySwiperEight";

function AboutUs() {
  const accordionData = [
    {
      title: "Pioneering Spirit",
      content: (
        <div>
          <p>
            We pride ourselves to be pioneers and thought leaders that introduce
            new concepts and thought processes in modern living, the latest
            construction and design technologies that deliver exceptional
            quality to exceed customer expectations every single time.
          </p>
        </div>
      ),
    },
    {
      title: "Integrated and Thoughtful Design",
      content: `Our master planning begins with a holistic approach, but with a
      big-picture view. We conceptualize a theme and the mix of uses we believe
      are best suited to that particular site. We then refine our plans to
      achieve sensible, timeless designs with architectural elements that work
      in harmony.`,
    },
    {
      title: "Product Diversity",
      content: `Through years of experience in master planning and development, 
      we at K&nbsp;Raheja&nbsp;Realty have amply demonstrated our ability to successfully 
      execute best-in-class projects, irrespective of their scale and magnitude, 
      across a wide spectrum of residential, commercial, and mixed-use projects.`,
    },
    {
      title: "Distinctively Engaging Amenities",
      content: `We carefully curate a thoughtful mix of amenities that complement 
      the surrounding environment to create a self-sufficient ecosystem that 
      fulfills the needs of its residents and businesses.`,
    },
    {
      title: "Transit-Oriented Locations",
      content: `We at K&nbsp;Raheja&nbsp;Realty believe that location and access to key 
      transportation modes are of prime importance for the success of any project, 
      as they can sustain life at all hours. Accessibility considerations are always 
      at the forefront of any project that we envisage.`,
    },
    {
      title: "Commitment to Quality",
      content: `With an unwavering commitment to quality, we endeavor to build projects 
      that endure for years and enhance your living experience with harmony, 
      happiness, and appreciation value.`,
    },
    {
      title: "Strategic Partnerships",
      content: `Rooted in family values, sustaining strong partnerships is fundamental 
      to our identity. We have a history of forging successful, long-partnerships and 
      strategic alliances with a vast network of industry experts that include the best 
      of architects, design consultants, and other talents that allows us to leverage 
      their expertise with our execution capabilities.`,
    },
    {
      title: "Transparency",
      content: `We are fair, and honest in each and every aspect of our business. 
      This has earned us credibility, respect, and sustained growth over the years.`,
    },
    {
      title: "Superior Execution Skills",
      content: `We have in-built strong processes and superior 
      execution skills that ensure shorter execution cycles 
      and high quality in all our developments.`,
    },
    {
      title: "Customer-Centric Focus",
      content: `Our unwavering customer service orientation has enabled us to create 
      happy customer experiences and build lasting customer relationships for decades.`,
    },
    {
      title: "Passion",
      content: `We are passionate about accelerating progress through our endeavors 
      and this desire drives us to excel, and deliver the best-in-class projects every time.`,
    },
    {
      title: "Resolve",
      content: `We follow through on our commitments and are constantly learning and 
      evolving as a team.`,
    },
    {
      title: "Our People",
      content: `At K&nbsp;Raheja&nbsp;Realty, we place a strong emphasis on employing and retaining 
      the very best in human capital. We have a team of highly motivated, skilled, and 
      creative workforce that embodies our values, maintains the highest degree of integrity, 
      and brings a diverse set of experiences and expertise to our business. Our people operate 
      in a safe and supportive work environment, with compassion towards our customers as 
      well as our business, and contribute responsibly to our society as a whole.`,
    },
    {
      title: "Diversity",
      content: `We recognize and fully appreciate that diverse skills, knowledge, backgrounds, 
      and opinions are essential to building a great team and consequently greater neighborhoods.`,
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
      <p>
        The Infiniti Mall at Andheri (West) is a landmark development in Mumbai,
        giving an elevated shopping experience, entertainment, food, and games.
        The Infiniti Mall at Malad (West) is one of the most elite destinations
        in the western suburbs for people of all ages looking for a truly
        international shopping and leisure experience. It is the only mall in
        India with an indoor 360-degree roller coaster ride.
      </p>
      <p>
        Sandeep Raheja, an instrumental figure in the K&nbsp;Raheja Realty
        Group, has also played a crucial role in the group&#39;s foray into the
        upscale hospitality sector. Under his leadership, notable projects such
        as The Conrad in Pune, The Carlton in Kodaikanal, Ramada Plaza by
        Wyndham Palm Grove in Mumbai, The Retreat Hotel & Convention Centre in
        Mumbai, J.W. Marriott in Juhu, Mumbai, and Courtyard by Marriott in
        Chennai have been brought to fruition.
      </p>
      <p>
        Sandeep Raheja&#39;s visionary approach has revolutionized the
        hospitality landscape in India, setting new benchmarks and redefining
        the essence of sophistication. Emphasizing opulence rather than mere
        fulfillment of basic requirements, he has crafted exceptional hotel
        spaces that amalgamate the graciousness of Indian hospitality with
        world-class services. These awe-inspiring establishments epitomize the
        fusion of traditional warmth and impeccable hospitality, elevating
        India&#39;s hospitality industry to unprecedented heights.
      </p>
      <p>
        Each hospitality development is in an idyllic setting that makes global
        travelers feel at home while offering a blissful escape for the locals
        off for a vacation. Excellent service ensures that the stay is smooth
        and stress-free with the hotel&#39;s thoughtful amenities. The approach
        of each K&nbsp;Raheja&nbsp;Realty Group luxury hotel towards global
        travelers is holistic. It focuses on offering a lifestyle that does not
        compromise with their purpose of visit, health, or leisure. It is all
        about inspiring discovery, productivity, and relaxation while offering a
        home-like experience. Moreover, they let you enjoy sumptuous and
        exquisite local and international cuisines with the freshest seasonal
        produce.
      </p>
      <p>
        Sandeep Raheja also dedicates a significant amount of his time and
        resources towards K&nbsp;Raheja&nbsp;Realty&#39;s philanthropic
        initiatives, as we firmly believe that the purpose of our corporate
        social responsibility is to focus on having a positive impact on the
        social order by promoting sustainable growth and to give back to the
        community as much as possible by fulfilling the moral and ethical
        responsibilities towards our society. And we do this by contributing
        towards the socio-economic development of the nation, by believing in
        the more significant causes of education, health care, and employment
        for the benefit of the society, working towards its progress, and by
        helping make it a better place to live.
      </p>
      <p>
        At K&nbsp;Raheja&nbsp;Realty, a strong foundation is the basis of every
        successful edifice. Our CSR initiatives in education are all about
        inculcating the correct values, cultures, and standards from the
        grass-root level in our students. When students get involved at an
        impressionable age, they set a transformational foundation for their
        lives ahead and create social capital for the country. By imparting
        social entrepreneurship skills to young people, we play a significant
        role in our students&#39; holistic development, allowing them to
        contribute to the development of their communities. These skills prove
        beneficial to them and are fundamental to becoming future leaders who
        create value for society and the country.
      </p>
      <p>
        Our educational initiatives include the colleges built under the Sheila
        Gopal Raheja Academia umbrella. Sandeep Raheja has promoted these
        charitable initiatives in his endeavour towards building a better India
        by empowering young minds with international standard education to
        foster their growth. For this, he has set up the Sheila Raheja Institute
        of Hotel Management, Bandra (E); The Sheila Raheja School of Business
        Management & Research, Bandra (E); L. S. Raheja School of Art, Worli;
        and the LS Raheja School of Architecture, Bandra (E).
      </p>
      <p>
        At K&nbsp;Raheja&nbsp;Realty, we understand the concerns of increasing
        healthcare needs in the country and the limited access to good
        healthcare, especially in marginalized communities. SL Raheja Hospital-
        a Fortis Associate is a healthcare initiative that fills the gap between
        individuals and quality healthcare by ensuring easy access. It is a
        170-bed hospital located in Mumbai and one of K&nbsp;Raheja Realty
        Group&#39;s charitable endeavors that constantly focuses on improving
        healthcare with an emphasis on evolving the healthcare needs of
        individuals.
      </p>
    </div>
  );

  const linkName = readMore ? "Read Less" : "Read More";

  const handleSlideChangeTransitionEnd = (swiper) => {
    const slides = swiper.slides;
    for (let i = 0; i < slides.length; i++) {
      const slide = slides[i];
      const leftImage = slide.querySelector(".left-image");
      const rightImage = slide.querySelector(".right-image");
      leftImage.style.animation = "none";
      rightImage.style.animation = "none";
      // eslint-disable-next-line no-unused-expressions
      leftImage.offsetHeight; // trigger reflow
      // eslint-disable-next-line no-unused-expressions
      rightImage.offsetHeight; // trigger reflow
      leftImage.style.animation = null;
      rightImage.style.animation = null;
    }
  };

  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>About K&nbsp;Raheja Realty - Mr. Sandeep Raheja and Team</title>
        <meta
          name="description"
          content="K&nbsp;Raheja Realty is a prominent and esteemed real estate development company.  Mr. Sandeep Raheja, the driving force behind K&nbsp;Raheja Realty company&#039;s success"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/about-us-k-raheja-realty"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="About K&nbsp;Raheja Realty - Mr. Sandeep Raheja and Team"
        />
        <meta
          property="og:description"
          content="K&nbsp;Raheja Realty is a prominent and esteemed real estate development company.  Mr. Sandeep Raheja, the driving force behind K&nbsp;Raheja Realty company&#039;s success"
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/about-us-k-raheja-realty"
        />
        <meta property="og:site_name" content="K&nbsp;Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="5 minutes" />
      </Head>
      {/* <BrochureModal /> */}
      {/* <InnerImageBanner
        imgurl="/img/about/banner.jpg"
        maintitle="About Us"
        subtitle="66 Years of Experience across multiple asset classes in real estate"
      /> */}
      <MySwiper
        maintitle="About K&nbsp;Raheja&nbsp;Realty"
        subtitle="68 Years of Experience across multiple asset classes in real estate"
        config=""
        oc=""
      >
        <SwiperSlide>
          <Image
            className="swiper-slide-image swiper-gl-image"
            src="/img/about/about-banner1n.webp"
            alt="about K&nbsp;Raheja realty banner"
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
            src="/img/about/banner1.webp"
            alt="about K&nbsp;Raheja realty banner 2"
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
            src="/img/about/about-banner3n.webp"
            alt="about K&nbsp;Raheja realty banner 3"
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
            src="/img/about/about-banner4n.webp"
            alt="about K&nbsp;Raheja realty banner 4"
            fill
            sizes="(max-width: 600px) 100vw, 100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </SwiperSlide>
      </MySwiper>
      <div className="section bginsection">
        <div className="container">
          <div className="container_inner">
            <h2 className="main-title">
              Story of <span>K&nbsp;Raheja&nbsp;Realty</span>
            </h2>
            <p>
              With a passion for excellence and a vision to exceed our
              customers&#39; expectations every time, we at
              K&nbsp;Raheja&nbsp;Realty Group have delivered exemplary projects
              over decades ahead of their time in planning, scale, and form.
            </p>
            <p>
              K&nbsp;Raheja&nbsp;Realty, headquartered in Mumbai, has been one
              of the most prolific real estate developers across all asset
              classes in Mumbai since 1956. We have been pioneers of the
              multi-dimensional real estate developer concept in India. We are
              among the best real estate developers in India. We offer in-house
              expertise that spans every aspect of the real estate equation. We
              are a close-knit, vertically integrated real estate development
              company. Our mantra of Global Expertise, Local Focus, and Trusted
              Partners has earned us an impeccable reputation of trust and
              dependability.
            </p>
          </div>
        </div>
      </div>
      <div className="section about_page2">
        <div className="container">
          <div className="container_inner reverse">
            <div className="col_50 abt-txt">
              <p>
                Our progressive site acquisition policies, insightful
                identification of areas with outstanding potential, exceptional
                architecture & design, superior quality, and timely delivery of
                projects characterize all <a class="text-gold" href="https://www.krahejarealty.com/">K Raheja
                Realty</a> properties.
                We view each project as an opportunity to envision and create an
                extraordinary place to live or work. We strive to create
                exceptional environments that deliver what matters most to our
                discerning customers and those who live and work there. By
                paying close attention to the finer details, we work to create
                the best possible community. Our communities go beyond bricks
                and mortar to ensure long-term success and sustainability. It
                takes a formidable combination of thoughtful planning, spirited
                creativity, research, deep consumer insights, flexibility, and
                innovative approaches to deliver exceptional designs that
                differentiate our communities.
              </p>
              <p>
                With an immaculate and untainted track record of over 68 years,
                we have grown to become India&#39;s leading real estate
                developers, with expertise across multiple asset classes. <a class="text-gold" href="https://www.krahejarealty.com/">K Raheja
                Realty</a> has a strong presence nationwide, including
                cities like Mumbai, Pune, Chennai, Bangalore, and Coimbatore. <a class="text-gold" href="https://www.krahejarealty.com/">K Raheja
                Realty</a> has completed over 2000 successful projects,
                covering over 20 million square feet of development. Our
                customers span domestic and international markets, including
                individuals, multinational and national business conglomerates,
                professional organizations, government agencies, and highly
                revered professionals.
              </p>
            </div>
            <div className="col_50 img-50 pc">
              <Parallax speed={-1} translateX={["250px", "0px"]}>
                <div className="img home-about-img">
                  <Image
                    src="/img/about/about.webp"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    alt="K&nbsp;Raheja Realty about us"
                    style={{
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img home-about-img">
                <Image
                  src="/img/about/about.webp"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  alt="K&nbsp;Raheja Realty about us"
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
              </div>
            </div>
          </div>
          <div className="container_inner">
            <div className="col_50 img-50 pc">
              <Parallax speed={-1} translateX={["-100px", "0px"]}>
                <div className="img about-img2">
                  <Image
                    src="/img/about/abou2t.webp"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    alt="K&nbsp;Raheja Realty about us 2"
                    style={{
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_50 img-50 mob">
              <div className="img about-img2">
                <Image
                  src="/img/about/abou2t.webp"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  alt="K&nbsp;Raheja Realty about us 2"
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
              </div>
            </div>
            <div className="col_50">
              <p>
                <a class="text-gold" href="https://www.krahejarealty.com/">K Raheja
                Realty</a> has a fast-growing portfolio of
                trend-setting properties in the luxury segments. We have been
                evolving continuously, and the real estate fraternity and our
                clients respect us for crafting impeccable projects with luxury
                in mind but engineered with the environment at heart.
              </p>
              <p>
                With his immense experience, Sandeep Raheja continues to lead
                the <a class="text-gold" href="https://www.krahejarealty.com/">K Raheja
                Realty</a> Group opportunistically by setting
                new standards in design, craftsmanship, inspired lifestyles, and
                the ability to take on projects of significant scale and
                complexity and, more importantly, deliver them on time.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="section leadership bginsection">
        <div className="container">
          <div className="container_inner">
            <h2 className="main-title">Our Leaders</h2>
            <p>
              Behind every company&#39;s growth are its leaders&#39; passion,
              commitment, and strong beliefs. At K&nbsp;Raheja&nbsp;Realty, our
              leadership team, spearheaded by Sandeep Raheja, has set exacting
              standards of excellence. His drive, foresight, enterprising
              spirit, entrepreneurial skills, and astute business acumen have
              given K&nbsp;Raheja Realty Group the confidence to tackle any
              challenge. Each passing day has enabled K&nbsp;Raheja&nbsp;Realty
              to grow by leaps and bounds. Keeping pace with changing consumer
              expectations and emerging trends, we have introduced concepts to
              the market, which include self-contained townships, IT parks,
              Hospitality and super malls.
            </p>
          </div>
        </div>
      </div>
      <div className="section leadership2 bginsection">
        <div className="container">
          <div className="container_inner">
            <div className="col_30 pc">
              <Parallax translateX={["-100px", "0px"]}>
                <div className="img about-sandeep-img">
                  <Image
                    src="/img/about/sandeep-raheja.webp"
                    fill
                    sizes="(max-width: 400px) 90vw, (max-width: 600px) 60vw, 30vw"
                    alt="Sandeep Raheja"
                    style={{
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                </div>
              </Parallax>
            </div>
            <div className="col_30 mob-flex">
              <div className="img about-sandeep-img">
                <Image
                  src="/img/about/sandeep-raheja.webp"
                  fill
                  sizes="(max-width: 400px) 98vw, (max-width: 400px) 90vw, (max-width: 600px) 60vw, 30vw"
                  alt="Sandeep Raheja"
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
              </div>
            </div>
            <div className="col_70 padding-top">
              <h3 className="sandeep">
                Sandeep Raheja
                <br />
                <span>Chairman, K&nbsp;Raheja Realty</span>
              </h3>
              <h4></h4>
              <p>
                Sandeep Raheja has led the K&nbsp;Raheja&nbsp;Realty&nbsp;Group
                for over 30 years. He holds a degree in Architecture from The
                Academy of Architecture, Mumbai. He leads
                K&nbsp;Raheja&nbsp;Realty by managing the group&#39;s
                operations, expansions, and strategy while also actively
                engaging in the K&nbsp;Raheja&nbsp;Realty&nbsp;Group&#39;s
                innumerable philanthropic initiatives.
              </p>
              <p>
                Under his leadership, the company has become a real estate
                powerhouse with a responsible business ethos. He has built
                residential townships in and around Mumbai and played an
                integral role in shaping Mumbai&#39;s skyline. His pioneering
                foresight was responsible for making the K&nbsp;Raheja Realty
                Group, one of the first developers in India, to foray into the
                commercial sector by successfully launching Infiniti Malls at
                Andheri (West) and Malad (West).
              </p>
              <div className="container_inner">
                <div className="explore-btn">
                  <a
                    onClick={() => {
                      setReadMore(!readMore);
                    }}
                  >
                    <span>
                      <FontAwesomeIcon icon={faArrowRight} />
                    </span>{" "}
                    {linkName}
                  </a>
                </div>
              </div>
              {readMore && extraContent}
            </div>
          </div>
        </div>
      </div>
      <div className="section mission_vision_sec">
        <div className="container">
          <div className="container_inner">
            <div className="mission_row">
              <div className="col_50 img-50 pc">
                <Parallax translateX={["-200px", "0px"]}>
                  <div className="img mission-img">
                    <Image
                      src="/img/about/ab-mission.webp"
                      fill
                      sizes="(max-width: 600px) 90vw, (max-width: 800px) 70vw, 50vw"
                      alt="Our Mission"
                      style={{
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />
                  </div>
                </Parallax>
              </div>
              <div className="col_50">
                <h3>Mission</h3>
                <p>
                  At our real estate company, fulfilling dreams is not just a
                  business; it&#39;s our mission. We aim to help our clients
                  achieve their dreams of owning a home, building wealth through
                  real estate, and creating a better future for themselves and
                  their families.
                </p>
                <p>
                  We are dedicated to providing exceptional service and value to
                  all our clients, whether they are first-time home buyers or
                  seasoned investors. We understand that buying or selling a
                  property is a significant decision, and we are committed to
                  making the process as smooth and stress-free as possible.
                </p>
                <p>
                  Our team of experienced professionals is passionate about real
                  estate and committed to staying up-to-date with the latest
                  industry trends and best practices. We take pride in our
                  ability to provide our clients with expert advice,
                  personalized attention, and customized solutions that meet
                  their unique needs and goals.
                </p>
                <p>
                  Our mission is to be the go-to real estate company for anyone
                  looking to achieve their dreams of home ownership, financial
                  security, and a better future. Let us help you make your
                  dreams a reality today.
                </p>
              </div>
              <div className="col_50 img-50 mob">
                <div className="img mission-img">
                  <Image
                    src="/img/about/ab-mission.webp"
                    fill
                    sizes="(max-width: 600px) 90vw, (max-width: 800px) 70vw, 50vw"
                    alt="Our Mission"
                    style={{
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="mission_row">
              <div className="col_50 mission_txt_less">
                <h3>Vision</h3>
                <p>
                  At K&nbsp;Raheja Realty, we are committed to turning visionary
                  ideas into reality by designing spaces people are proud to
                  call home. We focus on creating living spaces that meet our
                  customer&#39;s needs and exceed their expectations, resulting
                  in an unparalleled urban living experience.
                </p>
                <p>
                  We aspire to be one of India&#39;s most admired realty brands,
                  known for our innovative designs, superior quality, and
                  unwavering commitment to customer satisfaction. Our
                  experienced professionals deliver excellence in every aspect
                  of our business, from design and construction to customer
                  service and after-sales support.
                </p>
                <p>
                  We understand the importance of creating spaces that look
                  beautiful and function effectively, adding value to the lives
                  of our customers. We aim to build lasting customer
                  relationships based on trust, transparency, and a shared
                  passion for quality living.
                </p>
                <p>
                  With our focus on innovation and customer-centric approach, we
                  are confident that K&nbsp;Raheja&nbsp;Realty will continue to
                  lead the way in the real estate industry and positively impact
                  millions of people&#39;s lives.
                </p>
              </div>
              <div className="col_50 img-50">
                <div className="img pc">
                  <Parallax translateX={["200px", "0px"]}>
                    <div className="vision-img">
                      <Image
                        src="/img/about/ab-vision.webp"
                        fill
                        sizes="(max-width: 600px) 90vw, (max-width: 800px) 70vw, 50vw"
                        alt="Our Vision"
                        style={{
                          objectFit: "cover",
                          objectPosition: "center",
                        }}
                      />
                    </div>
                  </Parallax>
                </div>
                <div className="img mob">
                  <div className="vision-img">
                    <Image
                      src="/img/about/ab-vision.webp"
                      fill
                      sizes="(max-width: 600px) 90vw, (max-width: 800px) 70vw, 50vw"
                      alt="Our Vision"
                      style={{
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section values_sec values_slider_sec bginsection">
        <div className="container">
          <div className="container_inner">
            <h2 className="main-title">Our Values</h2>
            <p>
              Despite our phenomenal growth as a company,{" "}
              <b>K&nbsp;Raheja&nbsp;Realty</b> has always stayed true to the
              values of its founder
            </p>
          </div>
        </div>
        <div
          className="value_slider_inner pc"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <Swiper
            ref={swiperRef}
            modules={[Autoplay, Navigation]}
            navigation
            loop={true}
            autoplay={{ delay: 5000 }}
            speed={200}
            className="mySwiperNew"
            onSlideChangeTransitionEnd={handleSlideChangeTransitionEnd}
          >
            <SwiperSlide>
              <div className="slide-content">
                <div className="left-image">
                  <img
                    src="/img/about/values/slider/integrityLeft.webp"
                    alt="Our values slider - Integrity"
                  />
                </div>
                <div className="right-image">
                  <img
                    src="/img/about/values/slider/integrityRight.webp"
                    alt="Our values slider - Integrity"
                  />
                  {/* <div className="value-slide-content">
                    <h2>Integrity</h2>
                    <p>
                      At the core as a real estate developer, we firmly believe
                      transparency & honesty are cornerstones to building
                      long-lasting relationships.
                    </p>
                  </div> */}
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slide-content">
                <div className="left-image">
                  <img
                    src="/img/about/values/slider/innovationLeft.webp"
                    alt="Our values slider - Innovation"
                  />
                </div>
                <div className="right-image">
                  <img
                    src="/img/about/values/slider/innovationRight.webp"
                    alt="Our values slider - Innovation"
                  />
                  {/* <div className="value-slide-content">
                    <h2>Innovation</h2>
                    <p>
                      We regard it as true that dream homes become reality with
                      a mindset of innovation & transformation.
                    </p>
                  </div> */}
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slide-content">
                <div className="left-image">
                  <img
                    src="/img/about/values/slider/teamworkLeft.webp"
                    alt="Our values slider - Teamwork"
                  />
                </div>
                <div className="right-image">
                  <img
                    src="/img/about/values/slider/teamworkRight.webp"
                    alt="Our values slider - Teamwork"
                  />
                  {/* <div className="value-slide-content">
                    <h2>Team Work</h2>
                    <p>
                      We work and create an environment that fosters personal &
                      professional development for all who are a part of the K
                      Raheja Realty family.
                    </p>
                  </div> */}
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slide-content">
                <div className="left-image">
                  <img
                    src="/img/about/values/slider/sustainabilityLeft.webp"
                    alt="Our values slider - Sustainability"
                  />
                </div>
                <div className="right-image">
                  <img
                    src="/img/about/values/slider/sustainabilityRight.webp"
                    alt="Our values slider - Sustainability"
                  />
                  {/* <div className="value-slide-content">
                    <h2>Sustainability</h2>
                    <p>
                      We seek to attain and facilitate growth that sustains & is
                      an example of positive impact on all levels.
                    </p>
                  </div> */}
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slide-content">
                <div className="left-image">
                  <img
                    src="/img/about/values/slider/qualityLeft.webp"
                    alt="Our values slider - Quality Focus"
                  />
                </div>
                <div className="right-image">
                  <img
                    src="/img/about/values/slider/qualityRight.webp"
                    alt="Our values slider - Quality Focus"
                  />
                  {/* <div className="value-slide-content">
                    <h2>Quality Focus</h2>
                    <p>
                      Our aim is to be a trusted developer, providing a quality
                      living spaces through proficient, customer-centric
                      approach.
                    </p>
                  </div> */}
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slide-content">
                <div className="left-image">
                  <img
                    src="/img/about/values/slider/communityLeft.webp"
                    alt="Our values slider - Community"
                  />
                </div>
                <div className="right-image">
                  <img
                    src="/img/about/values/slider/communityRight.webp"
                    alt="Our values slider - Community"
                  />
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slide-content">
                <div className="left-image">
                  <img
                    src="/img/about/values/slider/individualityLeft.webp"
                    alt="Our values slider - Celebrating individuality"
                  />
                </div>
                <div className="right-image">
                  <img
                    src="/img/about/values/slider/individualityRight.webp"
                    alt="Our values slider - Celebrating individuality"
                  />
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slide-content">
                <div className="left-image">
                  <img
                    src="/img/about/values/slider/corporateLeft.webp"
                    alt="Our values slider - Goood corporate citizenship"
                  />
                </div>
                <div className="right-image">
                  <img
                    src="/img/about/values/slider/corporateRight.webp"
                    alt="Our values slider - Goood corporate citizenship"
                  />
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
        <div className="value_slider_inner mob about-us-value">
          <Swiper
            modules={[Autoplay, Navigation]}
            navigation
            loop={true}
            autoplay={{ delay: 5000 }}
            speed={200}
          >
            <SwiperSlide>
              <div className="img">
                <img
                  src="/img/about/values/slider/integrity-m.webp"
                  alt="Our values, mobile slider - Integrity"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="img">
                <img
                  src="/img/about/values/slider/innovation-m.webp"
                  alt="Our values, mobile slider - Innovation"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="img">
                <img
                  src="/img/about/values/slider/teamwork-m.webp"
                  alt="Our values, mobile slider - Teamwork"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="img">
                <img
                  src="/img/about/values/slider/sustainability-m.webp"
                  alt="Our values, mobile slider - Sustainability"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="img">
                <img
                  src="/img/about/values/slider/quality-m.webp"
                  alt="Our values, mobile slider - Quality Focus"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="img">
                <img
                  src="/img/about/values/slider/community-m.webp"
                  alt="Our values, mobile slider - Community"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="img">
                <img
                  src="/img/about/values/slider/individuality-m.webp"
                  alt="Our values, mobile slider - Celebrating individuality"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="img">
                <img
                  src="/img/about/values/slider/corporate-m.webp"
                  alt="Our values, mobile slider - Goood corporate citizenship"
                />
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>

      <div className="section">
        <div className="container">
          <div className="container_inner">
            <h2>Blogs</h2>
          </div>
          <div className="container_inner">
            <div>
              <BlogSlider />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
