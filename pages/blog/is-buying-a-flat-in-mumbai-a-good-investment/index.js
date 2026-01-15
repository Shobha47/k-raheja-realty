import InnerImageBanner from "@/components/ui/InnerImageBanner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FacebookShareButton, LinkedinShareButton } from "react-share";
import BlogSidemenu from "@/components/ui/BlogSidemenu";
import Head from "next/head";
import Link from "next/link";

function FlatInMumbai() {
  function addProductJsonLd() {
    return {
      __html: `{
         "@context": "https://schema.org",
  "@type": "BlogPosting",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.krahejarealty.com/blog/is-buying-a-flat-in-mumbai-a-good-investment"
  },
  "headline": "IS BUYING A FLAT IN MUMBAI A GOOD INVESTMENT",
  "description": "Multiple factors influence Mumbai's real estate market, impacting property prices. While the property's size, amenities, location, connectivity, infrastructural facilities and the developer's reputation are some of the obvious ones, we discuss some other responsible factors below.",
  "image": "https://www.krahejarealty.com/_next/image?url=%2Fimg%2Fblog%2Fblog18.jpg&w=3840&q=75",  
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
  return (
    <div className="page_main blogs_main_page">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>Is buying a flat in Mumbai a good investment?</title>
        <meta
          name="description"
          content="Dive into Mumbai&#39;s real estate trends, explore expert insights, and discover tips for making informed property investment decisions in our comprehensive blog."
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/blog/is-buying-a-flat-in-mumbai-a-good-investment"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Is buying a flat in Mumbai a good investment?"
        />
        <meta
          property="og:description"
          content="Dive into Mumbai&#39;s real estate trends, explore expert insights, and discover tips for making informed property investment decisions in our comprehensive blog."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/blog/is-buying-a-flat-in-mumbai-a-good-investment"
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
        <meta name="twitter:data2" content="10 minutes" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={addProductJsonLd()}
          key="product-jsonld"
        />
      </Head>
      <InnerImageBanner
        imgurl="/img/blog/blog18.jpg"
        maintitle="Is Buying a Flat in Mumbai a Good Investment?"
        subtitle=""
        alttags="Is Buying a Flat in Mumbai a Good Investment?"
      />
      <div className="section blogs_list_sec">
        <div className="blog_list_container">
          <div className="box-post">
            <div className="blog-post">
              {/* <h1 className="heading-1">
                Is buying a flat in Mumbai a good investment?
              </h1> */}
              <div className="box-data">
                <div className="data no-caps">February 04, 2022</div>
              </div>
              <div className="rich-cms">
                <p>
                  Considering the city&#39;s colossal growth and consistent
                  progress, buying a flat in Mumbai is undoubtedly a smart
                  investment option for property buyers and investors. Its
                  popularity as an investment destination in India has remained
                  strong despite the skyrocketing property prices here, thanks
                  to the favourable returns it generates. However, even if
                  Mumbai&#39;s real estate market is widely famed for its
                  profitability for investors, the ROI you get also depends on
                  your choice of developer and the lucrativeness of the
                  project&#39;s locality.
                </p>
                <p>
                  In this blog, we dive into everything you need to know about
                  the city&#39;s real estate ecosystem so you can embark on your
                  property investment journey armed with comprehensive
                  knowledge.
                </p>
                <h3>Brief Overview of Mumbai Real Estate Market</h3>
                <p>
                  Mumbai has a vast array of factors working in its favour and
                  contributing to its revered status as one of India&#39;s top
                  real estate markets. Home to a vibrant cosmopolitan culture
                  and a world- renowned entertainment industry, the city is also
                  a booming commercial hub and the country&#39;s financial
                  capital. For these reasons, many individuals keep moving here
                  regularly in search of golden opportunities that are hard to
                  find elsewhere. Therefore, to meet these demands, Mumbai has
                  witnessed a phenomenal rise in residential and commercial real
                  estate developments along with rapid infrastructural growth
                  over the decades.
                </p>
                <h4>Significance of Property Investment in Mumbai</h4>
                <p>
                  Due to the outstanding growth it has seen to date, Mumbai
                  holds immense potential for capital appreciation in the
                  future, making property investment in Mumbai rather
                  significant if you seek high returns and reliable outcomes.
                  The city&#39;s suburbs provide many more profitable micro-
                  markets for people to invest in while easing the burden on
                  mainland Mumbai&#39;s real estate market. Several real estate
                  developers have launched and continue undertaking various
                  residential projects in different areas, offering a vast pool
                  of choices among flats in Mumbai. These flats come in varying
                  configurations, comprise numerous features and amenities, and
                  are crafted to help meet the consumers&#39; needs and
                  expectations holistically.
                </p>
                    
                <h3>Factors Influencing Mumbai Real Estate</h3>
                <p className="mb0">
                  Multiple factors influence Mumbai&#39;s real estate market,
                  impacting property prices. While the property&#39;s size,
                  amenities, location, connectivity, infrastructural facilities
                  and the developer&#39;s reputation are some of the obvious
                  ones, we discuss some other responsible factors below.
                </p>

                <ul className="pointer-align">
                      <li>
                            <h3>
                              <b>Demand and Supply Dynamics</b>
                            </h3>
                            <p>
                              The value of a property usually shoots up in a locale where
                              the demand is much higher than the available inventory of
                              unsold units. This demand-supply equation plays a critical
                              role in Mumbai&#39;s real estate sector, where certain areas
                              witness a soaring demand for housing due to the overall
                              favorability of its address. If the supply is less than the
                              demand, it leads to an appreciable surge in the property
                              valuation.
                            </p>
                     </li>
                      <li>
                            <h3>
                              <b>Economic Growth and Employment Opportunities</b>
                            </h3>
                            <p>
                              The national economy&#39;s condition at a given time and the
                              market sentiment accompanying it affect property prices in
                              Mumbai considerably. Inflation and interest rates are a few of
                              the elements that real estate investors consider before
                              investing. Economic stability is paramount for the city&#39;s
                              real estate market to thrive. Since the economy&#39;s growth
                              creates increased employment opportunities for the population,
                              it also fuels the demand for real estate.
                            </p>
                      </li>
                      <li>
                          <h3>
                              <b>Infrastructure Development</b>
                            </h3>
                            <p>
                              The impact of a property&#39;s neighbourhood, the connectivity
                              of its location to key areas in and around the metropolis, its
                              surrounding social infrastructure and transportation
                              facilities on property values cannot be stressed enough. For
                              instance, if the property offers easy access to important
                              roadways and metro/local railway stations, its value is bound
                              to be higher. Infrastructure development in an area is a
                              significant determinant of real estate prices in Mumbai.
                            </p>
                      </li>
                  </ul>
                    
                <h2>Pros and Cons of Purchasing a Flat in Mumbai</h2>
                <p>
                  Similar to any other kind of investment, some risk is also
                  attached to real estate investments. Speaking of Mumbai
                  properties, there is a mix of various advantages and some
                  disadvantages that you must evaluate carefully to ensure your
                  home-buying decision yields excellent returns in the long run.
                  So, if you are considering buying a flat in Mumbai, you first
                  need to be fully aware of the benefits that can come your way
                  from a successful investment and the challenges you may face
                  in this endeavour.
                </p>

                <h4>Advantages of Mumbai Real Estate Investment</h4>
                <p className="mb0">
                  Investing in Mumbai real estate is not just a significant
                  financial move, but it is also a deep emotional investment in
                  itself. With meticulous research and careful planning, buying
                  a flat in Mumbai can be a gratifying pursuit with numerous
                  benefits. This city is known for creating endless
                  opportunities that have helped fulfil millions of dreams, so
                  owning a home here is the pinnacle of success for many.
                  Here&#39;s a look at some of the top advantages of real estate
                  investment in Mumbai:
                </p>

                <ul className="pointer-align">
                      <li>
                            <h3>
                              <b>Potential for High Returns</b>
                            </h3>
                            <p>
                              Properties in Mumbai boast a high appreciation value, implying
                              that their prices keep increasing over time. Therefore, when
                              you purchase a home in Mumbai, there is a high chance of
                              getting good long-term returns on your investment.
                            </p>
                     </li>
                      <li>
                            <h3>
                              <b>Status as a Financial Hub</b>
                            </h3>
                            <p>
                              Mumbai boasts a strategic placement on India&#39;s western
                              coast as an important port and gateway for global trade. Being
                              the nation&#39;s financial capital, it is a major commercial
                              hub with stupendous infrastructure and connectivity that spurs
                              business growth, attracts investments and boosts the economy.
                              Given the rapid urbanisation and economic progress,
                              investments in Mumbai&#39;s real estate market tend to
                              generate substantial returns.
                            </p>
                      </li>
                      <li>
                          <h3>
                              <b>Diverse Property Options</b>
                            </h3>
                            <p>
                              From bungalows and penthouses to flats or apartments,
                              Mumbai&#39;s real estate has diverse property options catering
                              to homebuyers&#39; varied requirements and budgets. If you
                              look at flats in Mumbai, you&#39;ll discover homes in the form
                              of 1 BHK, 2 BHK, 3 BHK and more. K Raheja Realty&#39;s
                              residential projects in Mumbai comprise the finest luxury
                              flats in Mumbai, equipped with all the amenities necessary in
                              a modern urban residence. Raheja Residency in Malad East
                              offers{" "}
                              <Link href="/raheja-interface-heights-malad-west">
                                2 BHK apartments
                              </Link>
                              , Raheja Interface Heights offers 2 and 3 BHK flats, and
                              <Link href="/raheja-classique-andheri-w"> Raheja Classique </Link>{" "}
                              in Malad provides 3 and 4 BHK homes.
                            </p>
                      </li>
                  </ul>
                    
                <h4>Challenges and Risks of Mumbai Property Investment</h4>
                <p className="mb0">
                  Now that you have a clear picture of the advantages, get an
                  insight into the risks. Some of the challenges of investing in
                  Mumbai real estate are as follows:
                </p>

                <ul className="pointer-align">
                      <li>
                            <h3>
                              <b>High Property Prices</b>
                            </h3>
                            <p>
                              Owing to limited land availability, rising population rate,
                              and high demand for real estate in Mumbai, the property prices
                              are also relatively high here compared to other cities.
                              Furthermore, the cost varies from locality to locality within
                              the city.
                            </p>
                     </li>
                      <li>
                            <h3>
                              <b>Market Volatility</b>
                            </h3>
                            <p>
                              The changing economic conditions, market demand,
                              infrastructure projects, and government policies have a
                              crucial impact on the real estate market in Mumbai. This
                              market volatility can trigger fluctuations in property prices,
                              affecting the returns you derive.
                            </p>
                      </li>
                      <li>
                          <h3>
                              <b>Regulatory Changes</b>
                            </h3>
                            <p>
                              All property investments in Mumbai have to follow certain
                              legal and regulatory norms. Modifications in government
                              policies, land acquisition laws and other regulatory changes
                              can impact the valuation of a property and ROI, too.
                            </p>
                      </li>
                  </ul>
                    
                <h3>Current Trends in Mumbai Real Estate</h3>
                <p>
                  As one of the fastest-growing real estate markets in the
                  nation, Mumbai is always on the radar of potential investors
                  looking for profitable returns. Following recent trends, the
                  city&#39;s property market will continue flourishing through
                  2023. Various factors have contributed to the growth seen in
                  the last few years, including favourable government policies,
                  population growth, increased spending capacities, and changing
                  homebuyer behaviour post-pandemic.
                </p>
                <h4>Emerging Neighbourhoods</h4>
                <p>
                  According to a recent report by real estate consultancy Knight
                  Frank India, most of the property sales as of May 2023 were in
                  the western suburbs of Mumbai, with Malad and Kandivali
                  witnessing maximum demand for housing. South Mumbai has also
                  experienced a massive demand for real estate this year. Apart
                  from these localities, micro-markets in suburbs like
                  Jogeshwari, Andheri West, and Borivali-Dahisar are also
                  catching up.
                </p>
                <h4>Popular Types of Properties</h4>
                <p>
                  There has been a rise in the number of{" "}
                  <Link href="/blog/the-impact-of-global-influences-on-mumbais-luxury-real-estate-market">
                    high-end and luxury residential projects in Mumbai
                  </Link>
                  , catering to the niche demands of NRIs and HNIs, who comprise
                  an exclusive market segment. These real estate developments
                  are situated in affluent areas and offer a selection of
                  luxurious amenities that appeal to their refined tastes.
                  Furthermore, Mumbai&#39;s luxury property market is
                  increasingly leaning towards sustainable construction and
                  adopting cutting-edge technology to create bespoke living
                  experiences on par with the best residences in the world.
                </p>
                <h4>Price Trends and Forecast</h4>
                <p>
                  Knight Frank India&#39;s report has also predicted an increase
                  of 5% in Mumbai&#39;s residential property prices in 2024.
                  This hike would put Mumbai on the list of top cities across
                  the globe, featuring a high appreciation of residential
                  prices. Concerning year-on-year price rise, it ranked sixth
                  compared to other cities globally. Mumbai also recorded a
                  remarkable 5.2% surge in real estate prices in the second
                  quarter of 2023.
                </p>
                <p>
                  The report highlights that underlying solid demand for
                  residential properties in Mumbai and limited supply due to the
                  pandemic are responsible for this price rise. The improvement
                  in Gross Domestic Product (GDP) figures is driving the growth
                  of Mumbai&#39;s luxury real estate market; other reasons are
                  the city&#39;s relative value and strategic investments in
                  infrastructure development projects. The projected continuity
                  of growth in Mumbai&#39;s residential property market will
                  offer lucrative opportunities for homebuyers and investors.
                </p>
                <h3>
                  Expert Insights and Advice From Real Estate Professionals&#39;
                  Perspectives
                </h3>
                <p>
                  According to global analytics company CRISIL, the Indian real
                  estate industry will grow further and be worth INR 65,000
                  crores by the following year, indicating that the sector will
                  continue thriving in 2024. Moreover, its contribution to
                  India&#39;s GDP is poised to be 13% by 2025.
                </p>
                <p>
                  In addition, leading market research &amp; management strategy
                  advisory firm IMARC has predicted a 9.2% CAGR (Compound Annual
                  Growth Rate) for the Indian real estate market over 2023-
                  2028, further attesting its upward growth trajectory. All
                  these are encouraging signs for individuals keen on investing
                  in real estate because residential property sales will
                  increase in India&#39;s top cities, including Mumbai.
                </p>
                <h4>Financial Advisors&#39; Recommendations</h4>
                <p className="mb0">
                  Buying a flat in Mumbai is a significant investment, but
                  staying consistently well-informed and financially disciplined
                  can help you realise your dream. In an article on Financial
                  Express, Mr Adhil Shetty - CEO of BankBazaar.com, has shared
                  some sound financial planning advice for potential real estate
                  investors, the gist of which is as follows:
                </p>

                <ul className="pointer-align">
                      <li>
                            <p>
                                Don&#39;t rely solely on your savings. Consult a financial
                                expert and explore investment options like Fixed/Recurring
                                Deposits, Mutual Funds, etc.
                            </p>
                     </li>
                      <li>
                            <p>
                                Analyse your monthly income and expenditures to set a
                                budget.
                            </p>
                      </li>
                      <li>
                          <p>
                              Build a down-payment fund and be prepared for other
                              out-of-pocket expenses associated with home buying, such as
                              stamp duty and registration costs, among additional charges.
                          </p>
                      </li>
                      <li>
                            <p>
                                Maintain a good credit score to increase your eligibility
                                for home loans.
                            </p>
                      </li>
                      <li>
                            <p>
                                Compare different home loans to narrow down your options.
                            </p>
                      </li>
                      <li>
                            <p>
                                Keep money aside for future EMI payments.
                            </p>
                      </li>
                  </ul>
                      
                  <h3>Tips for Successful Real Estate Investment in Mumbai</h3>
                  <p className="mb0">
                    Consider certain critical factors before buying a flat in
                    Mumbai for a successful real estate investment. Since you
                    will be investing a significant chunk of your hard-earned
                    savings into purchasing your dream home in the dream city,
                    make sure it is a step in the right direction through the
                    following tips:
                  </p>

                  <ul className="pointer-align">
                      <li>
                            <h3>
                              <b>Research and Due Diligence</b>
                            </h3>
                            <p>
                              A thorough research on the various neighbourhoods in Mumbai
                              and their micro-markets is a prerequisite for a fruitful
                              property investment. If you are looking at ready-to-move
                              properties, note the available housing units for sale in an
                              area, their price range, features of the apartment and the
                              project&#39;s amenities, among other aspects.
                            </p>
                            <p>
                              Due Diligence is essential in any property-buying venture.
                              It involves extensive examination of the project&#39;s
                              financial statements, legal documents and reports on the
                              property&#39;s physical condition as a potential buyer.
                              Obtaining accurate details and verified information can
                              instil confidence in your home-buying decision.
                            </p>
                            <p>
                              Get in touch with reputed builders in Mumbai with a trusted
                              legacy and check out their offerings, as such properties not
                              only offer exceptional homes with the best amenities and
                              locational advantages but also have all the necessary
                              approvals in place.
                            </p>
                     </li>
                      <li>
                            <h3>
                              <b>Budgeting and Financing</b>
                            </h3>
                            <p>
                              Property prices in Mumbai depend upon the popularity of a
                              location and the amenities offered by the real estate
                              developer while fluctuating as per the current demand in the
                              market. Moreover, additional expenses should be considered,
                              like stamp duty, registration fees, maintenance charges,
                              etc. Therefore, you must plan well and decide on a
                              home-buying budget that matches your financial capabilities.
                            </p>
                            <p>
                              Most people avail a home loan to buy a new house. If you
                              intend to follow the same path, your finances must be in
                              order, and you must have a good credit score to improve your
                              loan eligibility. You can navigate the process of home loan
                              applications under the advice of financial experts who can
                              guide you on how the loan can fit into your financial plan.
                            </p>
                      </li>
                      <li>
                          <h3>
                              <b>Choosing the Right Location</b>
                            </h3>
                            <p>
                              Budgetary considerations aside, the property&#39;s location
                              in Mumbai is a pivotal factor that can either be a
                              deal-maker or a deal-breaker. The connectivity of the
                              address, ease of transportation, and presence of essential
                              infrastructure such as good schools, hospitals, retail and
                              entertainment centres in the vicinity matter immensely, as
                              these elements will bear a long- term impact on the quality
                              of your lifestyle as a resident.
                            </p>
                      </li>
                  </ul>
                      
                  <h3>Case Studies</h3>
                  <p>
                    There are numerous examples of real estate investments in
                    Mumbai where investors have yielded superior returns through
                    the years. K Raheja Realty&#39;s luxury residential
                    properties in Mumbai are home to many happy and satisfied
                    customers who have reaped the benefits of such good
                    investment decisions.
                  </p>
                  <h4>Success Stories of Profitable Investments</h4>
                  <p>
                    Shweta Munshi, who has been a part of the resident community
                    of K Raheja Realty since 2018, has enjoyed the most
                    beautiful living experience with her family ever since they
                    moved here. When they looked at different properties back
                    then, coming across K Raheja Realty made them realise that
                    owning a home here was just what they needed. She loves how
                    the moment you set foot inside the property, it feels like a
                    tranquil refuge from Mumbai&#39;s chaotic hustle and bustle.
                    She appreciates the well-maintained garden on the
                    complex&#39;s premises and how well-lit and airy her
                    apartment is, including its high-quality features.
                  </p>
                  <p>
                    Girish and Jyoti Sangwani, residents of Raheja Residency
                    Building F, also have great things to say about the
                    property. They love how spacious their flat is, the presence
                    of a big balcony overlooking picturesque views, and the
                    abundance of greenery all around the complex. Jyoti
                    appreciates that their apartment has two dry balconies, a
                    rare feature in Mumbai.
                  </p>
                  <p>
                    These are just a few of the many Mumbai real estate
                    investment success stories that K Raheja Realty Group has
                    witnessed. Their customer-centric approach to creating
                    luxury homes ensures homebuyers can lead their desired
                    lifestyle impeccably.
                  </p>
                  <h4>Lessons Learned From Less Successful Ventures</h4>
                  <p>
                    Real estate investments often fail when you collaborate with
                    fraudulent developers, leading to issues like project delays
                    or poor-quality homes that do not live up to the promises
                    made to you at the time of booking. The smartest thing you
                    can do as an investor to avoid such problems is to choose a
                    reputed developer with a strong brand legacy that holds
                    profound respect in Mumbai&#39;s real estate market.
                    Secondly, buying ready-possession homes in Mumbai is a great
                    idea, as such properties already have all the necessary
                    clearances from the local authorities. It can make your real
                    estate investment much more profitable and secure.
                  </p>
                  <h3>Future Outlook of Mumbai Real Estate</h3>
                  <p>
                    Mumbai real estate has continually evolved over the years,
                    marked by the emergence of new trends that influence the
                    market. In 2023 and beyond, some key trends will dominate
                    the sector and dictate the future scope of real estate
                    investment.
                  </p>
                  <h4>Predictions and Expectations</h4>
                  <p>
                    While the demand for affordable housing will persist, luxury
                    apartments will continue to be popular among elite
                    homebuyers in the coming months. Modern property investors
                    are highly conscious of the environment; hence, sustainable
                    construction and architecture will likely take centre stage.
                    Increased implementation of new-age technology in building
                    homes will facilitate an ultra-luxurious and convenient
                    lifestyle. Lastly, homebuyers are more likely to gravitate
                    towards the suburban micro-markets of Mumbai, as these areas
                    are much more peaceful and spacious compared to the main
                    city.
                  </p>
                  <h4>Factors Shaping the Future of Property Investment</h4>
                  <p>
                    The trends above have been steadily gaining ground across
                    the real estate sector in Mumbai and will become
                    increasingly pivotal soon. Accordingly, Mumbai real estate
                    is bracing itself for significant changes to meet evolving
                    customer demands and expectations in the coming months.
                    Therefore, as a homebuyer and investor, you must stay
                    abreast of the upcoming market trends to make intelligent
                    and profitable choices that can fetch you a high ROI.
                  </p>
                  <h4>Conclusion</h4>
                  <p>
                    To sum it up, buying a flat in Mumbai is one of the best
                    investments you can make, especially given the current
                    market scenario and its optimistic projections for the
                    future. The diversity of residential properties for sale,
                    their high appreciation potential, and the timeless allure
                    of Mumbai real estate will hold higher value than the
                    scepticism over escalating property prices and market
                    volatility. Prospective property buyers who want to get a
                    big bang for their buck must prepare themselves with
                    extensive research and have the financial readiness to take
                    the plunge, for strategic planning is the key to successful
                    investments. K Raheja Realty, a highly renowned real estate
                    company with a towering legacy of 67 years, offers expertly
                    crafted{" "}
                    <Link href="/blog/house-hunting-in-mumbai-tips-for-finding-your-dream-home">
                      luxury flats in Mumbai
                    </Link>
                    , which must be your top consideration as a prospective
                    buyer seeking excellent returns.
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
                <FacebookShareButton url="https://www.krahejarealty.com/blog/is-buying-a-flat-in-mumbai-a-good-investment">
                  <FontAwesomeIcon icon={faFacebookF} />
                </FacebookShareButton>

                <LinkedinShareButton url="https://www.krahejarealty.com/blog/is-buying-a-flat-in-mumbai-a-good-investment">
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

export default FlatInMumbai;
