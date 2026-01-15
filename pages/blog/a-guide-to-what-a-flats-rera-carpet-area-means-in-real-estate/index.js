import InnerImageBanner from "@/components/ui/InnerImageBanner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FacebookShareButton, LinkedinShareButton } from "react-share";
import BlogSidemenu from "@/components/ui/BlogSidemenu";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Accordion from "@/components/ui/Accordion";

function ReraCarpetGuide() {
  function addProductJsonLd() {
    return {
      __html: `{
         "@context": "https://schema.org",
  "@type": "BlogPosting",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.krahejarealty.com/blog/a-guide-to-what-a-flats-rera-carpet-area-means-in-real-estate"
  },
  "headline": "Know what RERA Carpet Area Means | K Raheja Realty",
  "description": "Understand what RERA carpet area means and its importance in real estate. K Raheja Realty helps you get proper insights into such concepts. Call us now!",
  "image": "https://www.krahejarealty.com/img/blog/RERA-carpet-area.webp",  
  "author": {
    "@type": "Organization",
    "name": "K Raheja Realty",
    "url": "https://www.krahejarealty.com/"
  },  
  "publisher": {
    "@type": "Organization",
    "name": "K Raheja Realty",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.krahejarealty.com/img/logo.png"
    }
  },
  "datePublished": ""
      }`,
    };
  }

  const accordionData = [
    {
      title: "What is RERA Carpet Area in flat, and what does it include/exclude?",
      content: (
        <div>
          <p>
            Knowing what RERA <b>carpet area means</b> is necessary for all homebuyers and investors.
            According to Section 2 (k) of the RERA Act (2016), RERA carpet area can be defined as the
            net usable floor area of an apartment, excluding the area covered by the external walls, area
            under services shafts, exclusive balcony or verandah area and exclusive open terrace area,
            but includes the area covered by the internal partition walls of the apartment.
          </p>
        </div>
      ),
    },
    {
      title: "How can I calculate a flats RERA carpet area?",
      content: (
        <div>
          <p>
            The below formula is used to calculate the RERA carpet area of an apartment:
          </p>
          <p>
            RERA Carpet Area = Net usable floor area of an apartment (excluding the external wall
            area, area under service shafts, exclusive open terrace area, exclusive balcony, verandah
            area) + Area of the Internal Partition Walls of the Apartment.
          </p>
        </div>
      ),
    },
    {
      title: "Is it legally required for real estate developers to specify the apartment’s RERA carpet area?",
      content: (
        <div>
          <p>
            Yes, all real estate developers have to provide complete information about their projects as
            mandated by RERA regulations, including <b>what is RERA carpet area in flat</b> they are
            selling.
          </p>
        </div>
      ),
    },
    {
      title: "Why should I be aware of what RERA carpet area means as a homebuyer?",
      content: (
        <div>
          <p>
            The RERA carpet area has standardised the business practices within the Indian real estate
            industry and boosted customer confidence. Understanding what RERA <b>carpet area means </b>
            and <b>what is RERA carpet area in flat</b> for sale is pivotal for homebuyers.
          </p>
        </div>
      ),
    },
  ];
  
  return (
    <div className="page_main blogs_main_page">
      <Head>
        <title>
          Know what RERA Carpet Area Means | K Raheja Realty
        </title>
        <meta
          name="description"
          content="Understand what RERA carpet area means and its importance in real estate. K Raheja Realty helps you get proper insights into such concepts. Call us now!"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/blog/a-guide-to-what-a-flats-rera-carpet-area-means-in-real-estate"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Know what RERA Carpet Area Means | K Raheja Realty"
        />
        <meta
          property="og:description"
          content="Understand what RERA carpet area means and its importance in real estate. K Raheja Realty helps you get proper insights into such concepts. Call us now!"
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/blog/a-guide-to-what-a-flats-rera-carpet-area-means-in-real-estate"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Written by" />
        <meta name="twitter:data1" content="admin" />
        <meta name="twitter:label2" content="Est. reading time" />
        <meta name="twitter:data2" content="5 minutes" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={addProductJsonLd()}
          key="product-jsonld"
        />
      </Head>
      <InnerImageBanner
        imgurl="/img/blog/RERA-carpet-area.webp"
        maintitle="A Guide to What a Flat&#039;s RERA Carpet Area Means in Real Estate"
        subtitle=""
        alttags="A Guide to What a Flat&#039;s RERA Carpet Area Means in Real Estate"
      />
      <div className="section blogs_list_sec">
        <div className="blog_list_container">
          <div className="box-post">
            <div className="blog-post">
              <h1 className="heading-1">
               A Guide to What a Flat&#039;s RERA Carpet Area Means in Real Estate
              </h1>
              <div className="box-data">
                <div className="data no-caps">November 13, 2024</div>
              </div>
              <div className="rich-cms">

                <p>
                  As a new homebuyer, there are several things one must consider, such as budget planning,
                  home loan arrangements, location, developer, apartment size, amenities, paperwork, legal
                  formalities, etc. In addition, you must have a proper understanding of different real estate
                  concepts to be an informed buyer. One such concept is a flat&#039;s RERA carpet area, which is
                  critical in real estate. This blog explains what RERA <b>carpet area means</b> and other relevant
                  information in detail.
                </p>

                <h1 className="main-title">Know <span>What is RERA Carpet Area in Flat</span> and its Significance</h1>
                    <br />
                    <h2 >Definition of RERA Carpet Area</h2>
                    
                <p >
                    Since the Real Estate Regulatory Authority&#39;s (RERA) introduction in 2016, a new
                    terminology known as &#039;RERA carpet area&#039; has emerged in the Indian real estate industry.
                    What <b>carpet area means</b> - as per the definition provided under RERA Act&#039;s Section 2 (k) - is
                    the net usable floor area of an apartment, excluding the area covered by the external walls,
                    area under services shafts, exclusive balcony or verandah area and exclusive open terrace
                    area, but includes the area covered by the internal partition walls of the apartment.
                </p>

                <p >
                    Ever since RERA came into effect, real estate developers must compulsorily disclose <b>what
                    is RERA carpet area in flat</b>. They can no longer use any other terminologies that may have
                    been used before to calculate the apartment size.
                </p>
                    
                <h1 className="main-title">RERA Carpet Area Inclusions:</h1>

                <ul className="square-ul">
                  <li>
                    Living room
                  </li>
                  <li>
                    Bedroom(s)
                  </li>
                  <li>
                    Toilet(s) &amp; Bathroom(s)
                  </li>
                  <li>
                    Kitchen &amp; Dining room
                  </li>
                  <li>
                    Other rooms, if any
                  </li>
                  <li>
                    The flat&#039;s internal partition walls
                  </li>
                </ul>

              <h1 className="main-title">RERA Carpet Area Exclusions:</h1>

                <ul className="square-ul">
                  <li>
                    Area of external walls
                  </li>
                  <li>
                    Utility areas - exclusive balcony/verandah area / exclusive open terrace area
                  </li>
                  <li>
                    The area under service shafts
                  </li>
                </ul>

              <h1 className="main-title">Formula for the Calculation of RERA Carpet Area</h1>
                    
                <p>
                  Now that you know what RERA <b>carpet area means</b>, the following is an easy formula to
                  calculate <b>what is RERA carpet area in flat</b>:
                </p>

                <p>
                  <i>RERA Carpet Area = Net usable floor area of an apartment (excluding the external wall
                  area, area under service shafts, exclusive open terrace area, exclusive balcony, verandah
                  area) + Area of the Internal Partition Walls of the Apartment.</i>
                </p>

              <h1 className="main-title">The Positive Impact of RERA Carpet Area</h1>

                <ul>
                  <li>
                    It has eliminated unnecessary confusion among homebuyers since there&#039;s only one
                    term to denote the apartment size. Aside from its inclusion of the internal wall area,
                    the RERA carpet area gives a close enough estimate of the flat’s usable area that will
                    be available to the occupants.
                  </li>
                  <li>
                    It has ensured uniformity in the real estate industry&#039;s practices.
                  </li>
                  <li>
                    It has made the Indian real estate market very transparent.
                  </li>
                  <li>
                    It has helped build increased confidence and trust among investors and buyers.
                  </li>
                  <li>
                    It has brought about fairness in property pricing.
                  </li>
                </ul>

              <h1 className="main-title">Key Things to Note About RERA Carpet Area:</h1>

                <ol>
                  <li>
                    Before you finalise a property, ensure that your developer has specified not just the
                    flat&#039;s configuration but also <b>what is RERA carpet area of flat</b> in the marketing
                    brochures as well as in the sales agreement and deed.
                  </li>
                  <li>
                    In <a href="https://www.krahejarealty.com/residential-ongoing-projects">ready-possession properties</a>, you won&#039;t find any discrepancies in the RERA carpet
                    area size of the apartment you buy, since you are given exactly what the developer
                    promises.
                  </li>
                </ol>

                <h1 className="main-title">
                 Conclusion
                </h1>
  
                <p>
                    This blog attempts to educate you about what RERA carpet area means, so that you can
                    gain more confidence as a buyer or investor. Understanding the concept thoroughly can give
                    you an edge over other prospective buyers in the market. For expert insights, <a href="https://www.krahejarealty.com/contact-us">get in touch </a>
                    with <a href="https://www.krahejarealty.com/">K Raheja Realty</a> - one of <a href="https://www.krahejarealty.com/about-us-k-raheja-realty">India&#039;s best real estate developers!</a>
                </p>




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
                                                                 <h4 className="pt50">Disclaimer</h4>
                <p className="blog-disclaimer">
                        The content of this blog is based on information available to the public for general use, and any references/sources 
                        if mentioned. While we take care to refer to reliable sources as far as possible, we do not claim any responsibility for 
                        the accuracy of the given information whatsoever. The article is to be used for general informational purposes only. 
                        Please note that it neither constitutes legal advice nor does it intend to. If any individual(s) take/s any decision 
                        based on the information in this article without verifying the genuineness of the facts, we expressly disown/disclaim 
                        any potential liability that may result due to the same. We encourage readers to get guidance separately pertaining to 
                        any specific information given herein.
                </p>
            </div>
            <div className="sticky-icon">
              <BlogSidemenu />
              <div className="text-block-13">SHARE THIS ARTICLE</div>
              <div className="icon fb w-embed">
                <FacebookShareButton url="https://www.krahejarealty.com/blog/live-a-luxurious-life-premium-2-bhk-flats-in-malad-east">
                  <FontAwesomeIcon icon={faFacebookF} />
                </FacebookShareButton>

                <LinkedinShareButton url="https://www.krahejarealty.com/blog/live-a-luxurious-life-premium-2-bhk-flats-in-malad-east">
                  <FontAwesomeIcon icon={faLinkedinIn} />
                </LinkedinShareButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReraCarpetGuide;
