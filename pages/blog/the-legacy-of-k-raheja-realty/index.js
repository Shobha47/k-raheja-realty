import InnerImageBanner from "@/components/ui/InnerImageBanner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FacebookShareButton, LinkedinShareButton } from "react-share";
import BlogSidemenu from "@/components/ui/BlogSidemenu";
import Head from "next/head";

function TheLegacy() {
  return (
    <div className="page_main blogs_main_page">
      <Head>
        <meta name="robots" content="noindex" />
        <title>
          The Legacy of K Raheja Realty: 65 Years of Excellence and Innovation
        </title>
        <meta
          name="description"
          content="Discover the remarkable legacy of K Raheja Realty, a trusted and renowned developer with a 65-year history of excellence in Mumbai and Pune. Explore their iconic landmarks, commitment to quality, and diverse portfolio in housing, hospitality, and retail. Experience the passion and dedication that have made K Raheja Realty a name synonymous with supreme lifestyles and modern living experiences."
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/blog/the-legacy-of-k-raheja-realty"
        />
      </Head>
      <InnerImageBanner
        imgurl="/img/blog/blog12.jpg"
        maintitle="The Legacy of K Raheja Realty"
        subtitle=""
        alttags="The Legacy of K Raheja Realty"
      />
      <div className="section blogs_list_sec">
        <div className="blog_list_container">
          <div className="box-post">
            <div className="blog-post">
              <h1 className="heading-1">The Legacy of K Raheja Realty</h1>
              <div className="box-data">
                <div className="data no-caps">February 21, 2022</div>
              </div>
              <div className="rich-cms">
                <p>
                  Founded in 1956, K Raheja Realty has established a name
                  that&#39;s synonymous with trust and quality, standing tall
                  with a legacy of 65 glorious years of excellence, inspiration,
                  and passion. We have been dotting the skyline of Mumbai, Pune,
                  Chennai, Bangalore, and Coimbatore with iconic landmarks that
                  stand the test of time. We are committed to fulfilling the
                  dreams of our residents by creating supreme lifestyles and
                  modern living experiences. K Raheja Realty, a renowned
                  developer in Mumbai & Pune, has successfully ventured into
                  housing, hospitality and retail, with a richly diversified
                  portfolio in urban developments.
                </p>
                <p>
                  With humble beginnings, we&#39;ve evolved to become one of
                  India&#39;s leading real estate developers. Led by the Real
                  Estate visionary, Mr. Sandeep Raheja, K Raheja Realty has
                  completed 2000 residential, industrial, and commercial
                  projects. We believe in developing a long-lasting relationship
                  with our customers, joint venture partners, vendors,
                  employees, and all those associated with us. In such a
                  competitive environment, it is because of this belief that our
                  company – K Raheja Realty has built excellent brand equity
                  over the last 65 years.
                </p>
                <p>
                  A home is for life. With this in mind, we provide our
                  consumers with a lifestyle that is built to last and is of
                  high quality. All of our housing complexes are designed to
                  offer world-class facilities in a clean and green environment.
                  Every amenity and lifestyle feature we offer is crafted to
                  meet international standards. As esteemed property builders in
                  Mumbai& Pune, we understand that our customers are at the
                  heart of our business, and we make sure that we tick all the
                  boxes of aspirational investment and make their dream of
                  owning a perfect home come true. K Raheja Realty is one of the
                  most trusted and promising developers in Mumbai& Pune.
                </p>
                <p>
                  If you are looking forward to owning a thoughtful space for
                  your business or ready possession homes with a trusted and
                  reputable developer just not in the Mumbai or Pune cities but
                  across states. In that case, we await your presence in our
                  family. Because with K Raheja Realty, you can achieve luxury
                  for a lifetime and rely on us entirely.
                </p>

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
            </div>
            <div className="sticky-icon">
              <BlogSidemenu />
              <div className="text-block-13">SHARE THIS ARTICLE</div>
              <div className="icon fb w-embed">
                <FacebookShareButton url="https://www.krahejarealty.com/blog/the-legacy-of-k-raheja-realty">
                  <FontAwesomeIcon icon={faFacebookF} />
                </FacebookShareButton>

                 <LinkedinShareButton url="https://www.krahejarealty.com/blog/the-legacy-of-k-raheja-realty">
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

export default TheLegacy;
