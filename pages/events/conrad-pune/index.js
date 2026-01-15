import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Head from "next/head";
import { SwiperSlide } from "swiper/react";
import EventSlider from "@/components/ui/eventSlider";

function EventsConradPune() {
  return (
    <div className="page_main">
      <Head>
        <title>Exciting Events at The Conrad, Pune</title>
        <meta
          name="description"
          content="A world of elegance and entertainment with the latest events at The Conrad, Pune."
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/events/conrad-pune"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Exciting Events at The Conrad, Pune"
        />
        <meta
          property="og:description"
          content="A world of elegance and entertainment with the latest events at The Conrad, Pune."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/events/conrad-pune"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Written by" />
        <meta name="twitter:data1" content="admin" />
      </Head>
      <InnerImageBanner
        imgurl="/img/hospitality/conard/banner.webp"
        maintitle="Events"
        subtitle="The Conrad, Pune"
        alttags="Events at The Conrad, Pune"
      />
      <div className="section events-sec">
        <div className="container">
          <h2>
            Relishing Tamil Nadu&#039;s Culinary Tapestry: The Tamil Table
          </h2>
          <h4>22/07/2023 to 30/07/2023</h4>
          <p>
            From July 22nd to July 30th, we embarked on a flavorful journey as
            Chef Veera from Hilton Chennai graced Coriander Kitchen with the
            authentic flavors of Chettinad cuisine. The Tamil Table was a
            celebration of Tamil Nadu&#039;s rich culinary heritage, where every
            dish told a story and every bite was a revelation.
          </p>
          <p>
            A Taste of Tradition: Chef Veera&#039;s expertise brought to life
            the bold and aromatic flavors of Chettinad cuisine. From fiery
            curries to delicate biryanis, each dish was a masterpiece,
            transporting diners to the heart of Tamil Nadu.
          </p>
          <p>
            Although this delightful event is now a cherished memory, stay tuned
            for more culinary adventures at our table, where we continue to
            celebrate the diverse tapestry of flavors from around the world.
            #TheTamilTable #ChettinadCuisine #CorianderKitchen #CulinaryMemories
          </p>
        </div>
        <div className="container">
          <EventSlider>
            <SwiperSlide className="slider__card">
              <img
                src="/img/events/conrad-pune/july23/tamil-table/1.webp"
                className="event-img"
                alt="tamil table"
              />
            </SwiperSlide>
            <SwiperSlide className="slider__card">
              <img
                src="/img/events/conrad-pune/july23/tamil-table/2.webp"
                className="event-img"
                alt="tamil table2"
              />
            </SwiperSlide>
            <SwiperSlide className="slider__card">
              <img
                src="/img/events/conrad-pune/july23/tamil-table/3.webp"
                className="event-img"
                alt="tamil table3"
              />
            </SwiperSlide>
          </EventSlider>
        </div>
      </div>
    </div>
  );
}

export default EventsConradPune;
