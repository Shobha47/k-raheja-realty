import Link from "next/link";
import ExploreMoreBtn from "@/components/ui/ExploreMoreBtn";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import "swiper/css";

function TestimonialSlider() {
  return (
    <div>
      <Swiper
        modules={[Navigation, Autoplay]}
        slidesPerView="auto"
        slideToScroll={1}
        navigation={{
          prevEl: ".btn_pre",
          nextEl: ".btn_nxt",
        }}
        className="pro_slider"
      >
        <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4>Manish Mehta</h4>
              <hr />
              <h5>Raheja Residency, Malad East</h5>
            </div>
            <div className="testim-txt">
              <p>
                Raheja Residency offered us what we were looking for—calmness in
                the midst of chaos, serenity in the midst of all the pollution.
              </p>
              <p>
                Connectivity is awesome. Goregaon today is so well connected
                through the entire western and eastern suburbs.
              </p>
            </div>
          </div>
        </SwiperSlide>
        {/* <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4>Shweta Munshi</h4>
              <hr />
              <h5>Raheja Residency, Malad East</h5>
            </div>
            <div className="testim-txt">
              <p>
                The moment we stepped into the apartment, everyone in the family
                was pretty sure and clear - okay, this is it, we need to buy
                this; it&#39;s beautiful.
              </p>
              <p>
                In this whole madness of Mumbai city, it really feels like
                coming back home.
              </p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4>Rajesh Chhellapan</h4>
              <hr />
              <h5>Raheja Residency, Malad East</h5>
            </div>
            <div className="testim-txt">
              <p>
                When I saw this flat, I was really, really impressed by the
                quiet, absolute greenery, and the view from the residency.
              </p>
              <p>
                The best part is the storage; each of these washrooms is
                supported by excellent storage support, and the kind of people,
                the kind of serenity in the entire area.
              </p>
            </div>
          </div>
        </SwiperSlide> */}
        <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4>Mrs. Priti Supekar</h4>
              <hr />
              <h5>Raheja Interface Heights, Malad West</h5>
            </div>
            <div className="testim-txt">
              <p>
                I found this property, Interface Heights, which offers a huge
                gated community, providing the security my family needs, along
                with impressive infrastructure.
              </p>
              <p>
                And there&#39;s a very pretty Clubhouse right here on this
                property. Staying in singular buildings and then going in for a
                club membership is kind of a dream.
              </p>
            </div>
          </div>
        </SwiperSlide>
        {/* <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4>Mr. Milind Gandhi</h4>
              <hr />
              <h5>Raheja Interface Heights, Malad West</h5>
            </div>
            <div className="testim-txt">
              <p>
                The construction is very nice, the facilities are very nice, and
                it&#39;s a ready-to-move-in property, very nicely built.
              </p>
              <p>
                A very, very beautiful garden landscape . My kid loves playing
                there and has already made a few friends. The clubhouse is very,
                very nicely built with all facilities.
              </p>
            </div>
          </div>
        </SwiperSlide> */}
        {/* <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4>Mili Jaju</h4>
              <hr />
              <h5>Raheja Classique, Andheri West</h5>
            </div>
            <div className="testim-txt">
              <p>
                The pool area is beautiful; you can sit down with a cup of tea
                or coffee, grab your book, sit down in the morning or the
                evening, and it gives you a resort and a retreat kind of a
                getaway.
              </p>
              <p>
                The layout of the apartment itself, the structure of the hall,
                the duct areas, the balconies, the size of the rooms—they are
                all incredible.
              </p>
            </div>
          </div>
        </SwiperSlide> */}
        <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4>Mrs. Sitara Dariyanani</h4>
              <hr />
              <h5>Raheja Classique, Andheri West</h5>
            </div>
            <div className="testim-txt">
              <p>
                The Raheja Club gym is completely equipped, and you won&#39;t
                feel you&#39;re in a residential Club gym.
              </p>
              <p>
                It&#39;s a complete, relaxed, full-of-amenities club and
                ambiance. I&#39;m totally content and happy here.
              </p>
            </div>
          </div>
        </SwiperSlide>
        {/* <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4>Manish Mehta Aaruti Ahuja</h4>
              <hr />
              <h5>Raheja Residency, Malad East</h5>
            </div>
            <div className="testim-txt">
              <p>
                Today we feel proud to be a part of Raheja family one of the
                most prestigious Society of Mumbai. We had recently purchased a
                flat in Raheja Residency the latest upcoming project of Raheja
                and we feel very nice. It&#39;s a huge spacious Flats with huge
                balconies so we all had really good Ambience and we really feel
                lucky and proud to be the part of the Raheja.
              </p>
            </div>
          </div>
        </SwiperSlide> */}
        {/* <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4> Akshay Sharma</h4>
              <hr />
              <h5>Raheja Residency, Malad East</h5>
            </div>
            <div className="testim-txt">
              <p>
                We were looking for a decent flat with a balconies and the open
                space and Also my kid has a great interest in swimming and all
                so I was looking for a flat where I have the clubs and all where
                they have a swimming pool and all that amenities yeah thank you
                thank you to K Raheja Realty
              </p>
            </div>
          </div>
        </SwiperSlide> */}
        {/* <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4> Anand and Juliet</h4>
              <hr />
              <h5>Raheja Interface Heights, Malad West</h5>
            </div>
            <div className="testim-txt">
              <p>
                This is very good society, The house which we means is the House
                which we get here, there is no shop nothing, good Club House
                everything is good, This is a good society. And today, I have
                come here. It is very good. Discipline, all people, staff,
                everybody, watchman and the system
              </p>
            </div>
          </div>
        </SwiperSlide> */}
        {/* <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4>Malti Dhuliya</h4>
              <hr />
              <h5>Raheja Classique, Andheri West</h5>
            </div>
            <div className="testim-txt">
              <p>
                There are facilities like club houses, swimming pools, tennis
                courts and small gardens for children. We have small gardens in
                every corner, like Seasore, Jhula and all these things. So
                beautiful, kids are happy, It&#39;s really nice, wonderful. We
                are very happy and lucky to have Raheja. Thank you.
              </p>
            </div>
          </div>
        </SwiperSlide> */}
        {/* <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4>Aarti Devendra Bhatkar</h4>
              <hr />
              <h5>Raheja Gardens, Pune</h5>
            </div>
            <div className="testim-txt">
              <p>
                We were searching for flat located in Pune which connected with
                natures and garden, then finally we discovered Raheja Garden in
                Pune. This society is very nice, my Sister in law stay her since
                10 years, Raheja is trust worthy and good name, so we recomended
                Raheja Garden, We really liked it.
              </p>
            </div>
          </div>
        </SwiperSlide> */}
        {/* <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4>Sagar & Dhanshree</h4>
              <hr />
              <h5>Raheja Gardens, Pune</h5>
            </div>
            <div className="testim-txt">
              <p>
                We looked around in Western Pune, Northern Pune and there were
                lot of apartments some of them were 3 BHK but our 2 BHK I am
                happy to say is much bigger than some of those of 3 BHK
                offerings in the market and this is something that many
                prospective home buyers can look forward, So you won&#39;t go
                wrong with Daffodils and Raheja please go with looking forward
                with the new life at Raheja Gardens.
              </p>
            </div>
          </div>
        </SwiperSlide> */}
        <SwiperSlide className="slider__card testimonial_slider">
          <div className="testim-slider">
            <div className="testim-name">
              <h4>Dilruba Pandey</h4>
              <hr />
              <h5>Raheja Gardens, Pune</h5>
            </div>
            <div className="testim-txt">
              <p>
                I walked in the front door and I saw this whole galore of
                beautiful coconut trees open light positivity, uh I&#39;m a very
                spiritual person myself and I really felt positive vibes in this
                house and instantly I felt that this is the flat for me.
              </p>
              <p>
                Vibrancy beauty Daffodils it is Raheja Gardens, thank you so
                much for making me a part of your wonderful township.
              </p>
            </div>
          </div>
        </SwiperSlide>
        <div className="slider__nav">
          <div className="slider__nav-button mr-16">
            <a className="btn_pre">
              <FontAwesomeIcon icon={faArrowLeft} />
            </a>
          </div>
          <div className="slider__nav-button">
            <a className="btn_nxt">
              <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>
        </div>
      </Swiper>
      <ExploreMoreBtn linkurl="/testimonials" linktext="Explore More" />
    </div>
  );
}

export default TestimonialSlider;
