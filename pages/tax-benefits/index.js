import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Accordion from "@/components/ui/Accordion";
import Image from "next/image";
import Head from "next/head";

function TaxBenefits() {
  const accordionData = [
    {
      title:
        "What are the tax benefits that are available if one avail of a housing loan?",
      content: (
        <div>
          <p>
            <b>Following are tax benefits:</b>
          </p>
          <p>
            <b>
              If you are paying EMI for the housing loan, it has two components
              – Interest Payment and Principal Repayment.
            </b>
          </p>
          <p>
            <b>1. Deduction for Interest Paid on Housing Loan:</b>
            <br />A home loan must be taken for the purchase/construction of a
            house and the construction of the house must be completed within 5
            years from the end of the financial year in which loan was taken. If
            you are paying EMI for the housing loan, it has two components –
            interest payment and principal repayment. The interest portion of
            the EMI paid for the year can be claimed as a deduction from your
            total income up to a maximum of Rs. 2 lakh under Section 24. From
            Assessment year 2018-19 onwards, the maximum deduction for interest
            paid on Self Occupied house property is Rs. 2 Lakh. For let out
            property, there is no upper limit for claiming interest. However,
            the overall loss one can claim under the head of House Property is
            restricted to Rs. 2 lakh only. This deduction can be claimed from
            the year in which the construction of the house is completed.
          </p>
          <p>
            <b>2. Deduction on Principal repayment:</b>
            <br />
            The Principal portion of the EMI paid for the year is allowed as
            deduction under Section 80C. The maximum amount that can be claimed
            is up to Rs. 1.5 lakh. But to claim this deduction, the house
            property should not be sold within 5 years of possession. Otherwise,
            the deduction claimed earlier will be added back to your income in
            the year of sale.
          </p>
        </div>
      ),
    },
    {
      title:
        "Is there any relief from tax arising on the transfer of long-term capital assets under the income tax act, of 1961?",
      content: (
        <div>
          <p>
            Long term capital gains on the sale of property used for residence:
          </p>
          <p>
            Section 54 of the Income Tax Act provides relief to an individual or
            Hindu Undivided Family from capital gains arising from the transfer
            of a residential house held by the assessee at least for a period of
            24 months. Such capital gains to the extent utilized for purchase
            (within 1 year before or 2 years after the date of sale) or
            construction (within 3 years of the date of sale) of a residential
            house is exempt u/s 54. If the amount of capital gains is proposed
            to be utilized but is not so utilized up to the due date for filing
            of return then, the amount of unutilized capital gain is required to
            be deposited in the “Capital Gains Account Scheme, 1988”.
          </p>
          <p>
            With effect from AY 2020-21,as per section 54(1) the capital gain of
            the house property does not exceed Rs. 2 Crores, the Individual, HUF
            have one more option an once in a life time for investing in Two
            residential house properties.
          </p>
        </div>
      ),
    },
    {
      title:
        "Capital gains on transfer of capital assets other than a residential house",
      content: (
        <div>
          <p>
            Section 54F of the Income Tax Act exempts long term capital gains
            arising from transfer of any long term capital asset other than a
            residential house. Such capital gains to the extent utilised for
            purchase (within 1 year before or 2 years after the date of sale) or
            construction (within 3 years of date of sale) of a residential house
            is exempt u/s 54F. To be entitled to this exemption the assessee
            should not own more than one residential house other than the house
            sold as on the date of transfer. The provisions of depositing the
            unutilised capital gain in the “Capital Gains Account Scheme, 1988”
            as explained above is also applicable.
          </p>
        </div>
      ),
    },
    {
      title:
        "Capital gains not to be charged on investment in specified assets",
      content: (
        <div>
          <p>
            Section 54EC of the Income Tax Act provides relief from capital
            gains arising from transfer of any capital asset on or after 1st
            April 2000 shall be exempt to the extent such capital gain is
            invested within a period of 6 months after the date of such transfer
            in the long term specified asset provided such specified asset is
            not transferred or converted into money within a period of 3 years
            from the date of its acquisition. However, the investment made on or
            after 1st April 2007 in the long term specified asset by the
            assessee during any financial year cannot exceed Rs. 50 lakhs. For
            claiming this exemption, the capital gains have to be invested
            (within 6 months of the date of transfer) in notified bonds issued
            by:
          </p>
          <p>
            <b>National Bank for Agriculture and Rural Development (NABARD)</b>
          </p>
          <p>
            <b>National Highways Authority of India</b>
          </p>
          <p>
            <b>Rural Electrification Corporation Ltd.</b>
          </p>
          <p>
            <b>National Housing Bank</b>
          </p>
          <p>
            <b>Small Industries Development Bank of India (SIDBI)</b>
          </p>
        </div>
      ),
    },
    {
      title: "TDS on immovable property under section 194IA",
      content: (
        <div>
          <p>
            TDS on Immovable property is required to be deducted @1% if the
            property value is more than Rs. 50 Lakhs. This is applicable on sale
            of all properties except on sale of Agricultural Land.
          </p>
          <p>
            The buyer has to deduct TDS @1% of the total sale consideration.
            &#39;Consideration for immovable&#39; property shall include all
            charges like nature of club membership fee, car parking fee,
            electricity or water facility fee, maintenance fee, advance fee or
            any other charges of similar nature, which are incidental to the
            transfer of the immovable property.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="page_main">
      <Head>
        {" "}
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>
          Tax Benefits for Property Investment & Buyer - K Raheja	
        </title>
        <meta
          name="description"
          content="K Raheja Realty offers tax benefits when purchasing  2 BHK flats or home, providing them with additional tax benefits for their purchase. Call now."
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/tax-benefits"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Tax Benefits for Property Investment & Buyer - K Raheja" />
        <meta
          property="og:description"
          content="K Raheja Realty offers tax benefits when purchasing  2 BHK flats or home, providing them with additional tax benefits for their purchase. Call now."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/tax-benefits"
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
        imgurl="/img/tax-benefits/banner.jpg"
        maintitle="Tax Benefits"
        subtitle=""
        alttags="tax benefit housing loan"
      />
      <div className="section faq_sec">
        <Image
          src="/img/faq-bg.jpg"
          className="slider_img"
          fill
          sizes="100vw"
          alt="Tax Benefits FAQs"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div className="container">
          <div className="container_inner">
            <div className="accordion pb20-m">
              {accordionData.map(({ title, content }) => (
                <Accordion titleac={title} contentac={content} key={title} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaxBenefits;
