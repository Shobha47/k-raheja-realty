import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Head from "next/head";
import Link from "next/link";

function SiteMap() {
  return (
    <div className="page_main">
      <Head>
        {" "}
        <title>K Raheja Realty Privacy Policy</title>
        <meta
          name="description"
          content="K Raheja Realty's Policy outlines their commitment to privacy, outlining their handling of personal information and ensuring data security. Contact us now."
        />
        <link rel="canonical" href="https://www.krahejarealty.com/site-map" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="K Raheja Realty Privacy Policy" />
        <meta
          property="og:description"
          content="K Raheja Realty's Policy outlines their commitment to privacy, outlining their handling of personal information and ensuring data security. Contact us now."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/site-map"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
      </Head>
      <InnerImageBanner
        imgurl="/img/sitemap.jpg"
        maintitle="Site Map"
        subtitle=""
        alttags="Site Map"
      />
      <div className="section">
        <div className="container">
          <div className="container_inner">
            <div className="sitemap_details">
              <div className="sitemap-col">
                <h2>Important Links</h2>
                <ul>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <Link href="/about-us-k-raheja-realty">About Us</Link>
                  </li>
                  <li>
                    <Link href="/testimonials">Testimonials</Link>
                  </li>
                  <li>
                    <Link href="/cp-testimonials">
                      Channel Partner - Testimonials
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact-us">Contact</Link>
                  </li>
                  <li>
                    <Link href="/blogs">Blogs</Link>
                  </li>
                  <li>
                    <Link href="/retail">Retail</Link>
                  </li>
                </ul>
              </div>

              <div className="sitemap-col">
                <h2>Residential Projects</h2>
                <ul>
                  <li>
                    <Link href="/raheja-classique-andheri-w">
                      Raheja Classique, Andheri West
                    </Link>
                  </li>
                  <li>
                    <Link href="/raheja-interface-heights-malad-west">
                      Raheja Interface Heights, Malad West
                    </Link>
                  </li>
                  <li>
                    <Link href="/raheja-residency-malad-east">
                      Raheja Residency, Malad East
                    </Link>
                  </li>
                  <li>
                    <Link href="/raheja-gardens-wanwadi-pune">
                      Raheja Gardens, Wanwadi Pune
                    </Link>
                  </li>
                </ul>
                <h2>Commercial Projects</h2>
                <ul>
                  <li>
                    <Link href="/infinity-it-park-malad-east-commercial-property">
                      Infinity It Park
                    </Link>
                  </li>
                  <li>
                    <Link href="/interface-it-park-malad-west">
                      Interface IT Park
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="sitemap-col">
                <h2>All Projects</h2>
                <ul>
                  <li>
                    <Link href="/residential-ongoing-projects">
                      Ongoing Residential Projects
                    </Link>
                  </li>
                  <li>
                    <Link href="/commercial-ongoing-projects">
                      Ongoing Commercial Projects
                    </Link>
                  </li>
                  <li>
                    <Link href="/residential-completed-projects">
                      Completed Residential Projects
                    </Link>
                  </li>
                  <li>
                    <Link href="/commercial-completed-projects">
                      Completed Commercial Projects
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="sitemap-col">
                <h2>Useful Links</h2>
                <ul>
                  <li>
                    <Link href="/nri-guidelines">NRI Guidelines</Link>
                  </li>
                  <li>
                    <Link href="/buying-property">Buying Property</Link>
                  </li>
                  <li>
                    <Link href="/social-responsibility">
                      Social Responsibility
                    </Link>
                  </li>
                  <li>
                    <Link href="/tax-benefits">Tax Benefits</Link>
                  </li>
                  <li>
                    <Link href="/awards-media">Awards & Media</Link>
                  </li>
                  <li>
                    <Link href="/privacy-policy">Privacy Policy</Link>
                  </li>
                </ul>
              </div>
              <div className="sitemap-col">
                <h2>Hospitality</h2>
                <ul>
                  <li>
                    <Link href="/conrad-pune">The Conrad, Pune</Link>
                  </li>
                  <li>
                    <Link href="/courtyard-by-marriott-chennai">
                      Courtyard by Marriott, Chennai
                    </Link>
                  </li>
                  <li>
                    <Link href="/the-carlton-kodaikanal">
                      The Carlton, Kodaikanal
                    </Link>
                  </li>
                  <li>
                    <Link href="/the-retreat-hotel-convention-centre-mumbai">
                      The Retreat Hotel & Convention Centre, Mumbai
                    </Link>
                  </li>
                  <li>
                    <Link href="/ramada-plaza-palm-grove-mumbai">
                      Ramada Plaza Palm Grove, Mumbai
                    </Link>
                  </li>
                  <li>
                    <Link href="/j-w-marriott-mumbai">
                      J.W. Marriott, Mumbai
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="sitemap-col">
                <h2>Related Searches</h2>
                <ul>
                  <li>
                    <Link href="/2-bhk-flat-in-mumbai">
                      2 BHK Flats in Mumbai
                    </Link>
                  </li>
                  <li>
                    <Link href="/flats-in-malad">Flats in Malad</Link>
                  </li>
                  <li>
                    <Link href="/luxury-apartments-in-mumbai">
                      Luxury Apartments in Mumbai
                    </Link>
                  </li>
                  <li>
                    <Link href="/raheja-interface-heights-malad-west">
                      3 BHK Flats in Malad West
                    </Link>
                  </li>
                  <li>
                    <Link href="/raheja-residency-malad-east">
                      2 BHK Flats in Malad East
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SiteMap;
