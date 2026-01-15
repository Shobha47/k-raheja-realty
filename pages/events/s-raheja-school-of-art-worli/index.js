import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Head from "next/head";
import { SwiperSlide } from "swiper/react";
import EventSlider from "@/components/ui/eventSlider";

function eventsSchoolOfArt() {
  return (
    <div className="page_main">
      <Head></Head>
      <InnerImageBanner
        imgurl="/img/events/school-of-art/banner.jpg"
        maintitle="Events"
        subtitle="S. Raheja School of Art, Worli"
        alttags="Events at S. Raheja School of Art, Worli"
      />
      <div className="section events-sec">
        <div className="container">
          <h2>Independence Day</h2>
          <h4>Date: 15/08/2023</h4>
          <p>
            The 77th Independence Day was celebrated with great enthusiasm and
            pride by students and staff of all institutes of the Raheja
            Educational Complex. The flag was hoisted by all the Heads of
            institutes followed by singing the National anthem. The students had
            a small event where they sang patriotic songs and performed a street
            play and a dance.
          </p>
        </div>
        <div className="container">
          <EventSlider>
            <SwiperSlide className="slider__card">
              <img
                src="/img/events/school-of-art/aug23/independence-day/1.jpg"
                className="event-img" alt="aug23"
              />
            </SwiperSlide>
            <SwiperSlide className="slider__card">
              <img
                src="/img/events/school-of-art/aug23/independence-day/2.jpg"
                className="event-img" alt="aug23"
              />
            </SwiperSlide>
            <SwiperSlide className="slider__card">
              <img
                src="/img/events/school-of-art/aug23/independence-day/3.jpg"
                className="event-img" alt="aug23"
              />
            </SwiperSlide>
            <SwiperSlide className="slider__card">
              <img
                src="/img/events/school-of-art/aug23/independence-day/4.jpg"
                className="event-img" alt="aug23"
              />
            </SwiperSlide>
          </EventSlider>
        </div>
      </div>
    </div>
  );
}

export default eventsSchoolOfArt;
