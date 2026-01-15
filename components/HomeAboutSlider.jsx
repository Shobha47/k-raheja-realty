import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper';
import GrayscaleToColor from './useGrayscaleToColor';
import 'swiper/css';
import 'swiper/css/pagination';

const sliderData = [
  { image: '/img/home/story1.webp', alt: 'About K Raheja Realty 1' },
  { image: '/img/home/story2.webp', alt: 'About K Raheja Realty 2' },
  { image: '/img/home/story3.webp', alt: 'About K Raheja Realty 3' },
  { image: '/img/home/story4.webp', alt: 'About K Raheja Realty 4' },
  { image: '/img/home/story5.webp', alt: 'About K Raheja Realty 5' },
  { image: '/img/home/story6.webp', alt: 'About K Raheja Realty 6' },
];

const HomeAboutSlider = () => {
  return (
    <div className="home-about-slider">
      <Swiper
        modules={[Autoplay, Pagination]}
        loop={true}
        pagination={{ clickable: true, dynamicBullets: true }}
        slidesPerView={1}
        spaceBetween={10} // Space between slides
        lazy={true} // Enables lazy loading
        watchSlidesVisibility={true} // Watches slide visibility for lazy loading
        watchSlidesProgress={true} // Tracks progress for slides
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
      >
        {sliderData.map((slide, index) => (
          <SwiperSlide key={index}>
            <GrayscaleToColor
              colorImage={slide.image}
              alttag={slide.alt}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default React.memo(HomeAboutSlider);
