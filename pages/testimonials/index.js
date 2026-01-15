import Link from "next/link";
import { SwiperSlide } from "swiper/react";
import Head from "next/head";
import MySwiper from "@/components/MySwiperEight";

function Testimonials() {
  return (
    <div className="page_main">
      <Head>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <title>Residents Testimonials - K Raheja Realty</title>
        <meta
          name="description"
          content="Check out our resident testimonials to get a sense of what it is like to live here at K Raheja Realty. You&#039;ll be sure to leave inspired!"
        />
        <link
          rel="canonical"
          href="https://www.krahejarealty.com/testimonials"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Residents Testimonials" />
        <meta
          property="og:description"
          content="Check out our resident testimonials to get a sense of what it is like to live here at K Raheja Realty. You&#039;ll be sure to leave inspired!"
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/testimonials"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="1 minute" />
      </Head>
      <MySwiper maintitle="Testimonials" subtitle="" config="" oc="">
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/testimonials/banner.webp"
            alt="Testimonials Banner1"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/testimonials/banner1.webp"
            alt="Testimonials Banner2"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="swiper-slide-image swiper-gl-image"
            src="/img/testimonials/banner2.webp"
            alt="Testimonials Banner3"
          />
        </SwiperSlide>
      </MySwiper>
      <div className="section test_sec">
        <div className="container">
          <div className="container_inner">
            <div className="container_inner">
              <h2 className="mt0-m">
                Raheja Residency, <span>Malad&nbsp;(E)</span>
              </h2>
            </div>
            <div className="testimonial_row">
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/I26vtagBkcE"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Residency</b> Testimonial
                  <br />
                  by Annapurna Dubey
                </span>
                <span className="testtxt">
                  &#34;The environment is very good, premises is very clean. The
                  staff and employees who work here in Raheja complex work very
                  well, they are cooperative and supportive.&#34;
                </span>
              </div>
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/tmpT4J2zjQ8"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Residency</b> Testimonial
                  <br />
                  by Girish and Jyoti Sangwani
                </span>
                <span className="testtxt">
                  &#34;So we have booked a flat in Raheja Residency building.
                  And we mostly liked this property just because the spacious
                  space, very greenery view and have huge balconies. I would
                  like to add this one point also that they have two dry
                  balconies which we will not get anywhere in Mumbai. So it is
                  very difficult to find the dry balcony in Mumbai.&#34;
                </span>
              </div>
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/-92oiaXkAHE"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Residency</b> Testimonial
                  <br />
                  by Monish Jayakar
                </span>
                <span className="testtxt">
                  &#34;The entire experience of buying with Raheja Residency was
                  awesome right from the first visit till the position. It was a
                  seamless experience. Awesome. The area is awesome. It is as
                  per what is what may have advertised and expressed.&#34;
                </span>
              </div>
            </div>
            <div className="testimonial_row">
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/EGgauanUzVY"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Residency</b> Testimonial
                  <br />
                  by Aaruti Ahuja
                </span>
                <span className="testtxt">
                  &#34;Today we feel proud to be a part of Raheja family one of
                  the most prestigious Society of Mumbai. We had recently
                  purchased a flat in Raheja Residency the latest upcoming
                  project of Raheja and we feel very nice. It&#39;s a huge
                  spacious Flats with huge balconies so we all had really good
                  Ambience and we really feel lucky and proud to be the part of
                  the Raheja.&#34;
                </span>
              </div>
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/emhNzlkXqEw"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Residency</b> Testimonial
                  <br />
                  by Akshay Sharma
                </span>
                <span className="testtxt">
                  &#34;We were looking for a decent flat with a balconies and
                  the open space and Also my kid has a great interest in
                  swimming and all so I was looking for a flat where I have the
                  clubs and all where they have a swimming pool and all that
                  amenities yeah thank you thank you to K Raheja Realty.&#34;
                </span>
              </div>
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/vzCoKcTpFjA"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Residency</b> Testimonial
                  <br />
                  by Anand and Juliet
                </span>
                <span className="testtxt">
                  &#34;One of the most important things we were looking for us
                  is to be moving in easily and so K Raheja Realty had a house
                  which was ready to move with OC received it&#39;s very
                  difficult to find houses like these so it was an easy decision
                  for us to just move and move with the property big thank you
                  to K Raheja Realty and the entire team as it was a easy
                  experience to buy a house.&#34;
                </span>
              </div>
            </div>
            <div className="testimonial_row">
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/zsQzALPB5x4"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Residency</b> Testimonial
                  <br />
                  by Manish Mehta.
                </span>
                <span className="testtxt">
                  &#34;Raheja Residency offered us what we were looking
                  for—calmness in the midst of chaos, serenity in the midst of
                  all the pollution.
                  <br />
                  Connectivity is awesome. Goregaon today is so well connected
                  through the entire western and eastern suburbs.&#34;
                </span>
              </div>
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/ZZ4jVRxtSAg"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Residency</b> Testimonial
                  <br />
                  by Shweta Munshi
                </span>
                <span className="testtxt">
                  &#34;The moment we stepped into the apartment, everyone in the
                  family was pretty sure and clear - okay, this is it, we need
                  to buy this; it&#39;s beautiful.
                  <br />
                  In this whole madness of Mumbai city, it really feels like
                  coming back home.&#34;
                </span>
              </div>
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/iUPCNoWf7cM"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Residency</b> Testimonial
                  <br />
                  by Rajesh Chhellapan
                </span>
                <span className="testtxt">
                  &#34;When I saw this flat, I was really, really impressed by
                  the quiet, absolute greenery, and the view from the residency.
                  <br />
                  The best part is the storage; each of these washrooms is
                  supported by excellent storage support, and the kind of
                  people, the kind of serenity in the entire area.&#34;
                </span>
              </div>
            </div>
            <div className="container_inner">
              <h2 className="mt20-m">
                Raheja Interface Heights, <span>Malad (W)</span>
              </h2>
            </div>
            <div className="testimonial_row">
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/AREZuvIoK1M"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Interface Heights</b> Testimonial
                  <br />
                  by Mr. Pardiwala
                </span>
                <span className="testtxt">
                  &#34;This is very good society, The house which we means is
                  the House which we get here, there is no shop nothing, good
                  Club House everything is good, This is a good society. And
                  today, I have come here. It is very good. Discipline, all
                  people, staff, everybody, watchman and the system.&#34;
                </span>
              </div>
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/Da63XRwfjxI"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Interface Heights</b> Testimonial
                  <br />
                  by Mrs. Priti Supekar
                </span>
                <span className="testtxt">
                  &#34;found this property, Interface Heights, which offers a
                  huge gated community, providing the security my family needs,
                  along with impressive infrastructure.
                  <br />
                  And there&#39;s a very pretty Clubhouse right here on this
                  property. Staying in singular buildings and then going in for
                  a club membership is kind of a dream.&#34;
                </span>
              </div>
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/4GLVFvZw9Dg"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Interface Heights</b> Testimonial
                  <br />
                  by Mr. Milind Gandhi
                </span>
                <span className="testtxt">
                  &#34;The construction is very nice, the facilities are very
                  nice, and it&#39;s a ready-to-move-in property, very nicely
                  built.
                  <br /> A very, very beautiful garden landscape . My kid loves
                  playing there and has already made a few friends. The
                  clubhouse is very, very nicely built with all facilities.&#34;
                </span>
              </div>
            </div>
            <div className="container_inner">
              <h2 className="mt20-m">
                Raheja Classique, <span>Andheri&nbsp;(W)</span>
              </h2>
            </div>
            <div className="testimonial_row">
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/fCS5KcUY_l0"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Classique</b> Testimonial
                  <br />
                  Mrs. Malti Dhuliya
                </span>
                <span className="testtxt">
                  &#34;There are facilities like club houses, swimming pools,
                  tennis courts and small gardens for children. We have small
                  gardens in every corner, like Seasore, Jhula and all these
                  things. So beautiful, kids are happy, It&#39;s really nice,
                  wonderful. We are very happy and lucky to have Raheja. Thank
                  you.&#34;
                </span>
              </div>
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/XyMJQPJWJvk"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Classique</b> Testimonial
                  <br />
                  Mrs. Mili Jaju
                </span>
                <span className="testtxt">
                  &#34;The pool area is beautiful; you can sit down with a cup
                  of tea or coffee, grab your book, sit down in the morning or
                  the evening, and it gives you a resort and a retreat kind of a
                  getaway.
                  <br />
                  The layout of the apartment itself, the structure of the hall,
                  the duct areas, the balconies, the size of the rooms—they are
                  all incredible.&#34;
                </span>
              </div>
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/nhavbB1vPiI"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Classique</b> Testimonial
                  <br />
                  Mrs. Sitara Dariyanani
                </span>
                <span className="testtxt">
                  &#34;The Raheja Club gym is completely equipped, and you
                  won&#39;t feel you&#39;re in a residential Club gym. It&#39;s
                  a complete, relaxed, full-of-amenities club and ambiance.
                  I&#39;m totally content and happy here.&#34;
                </span>
              </div>
            </div>
            <div className="container_inner">
              <h2 className="mt20-m">
                Raheja Gardens, <span>Pune</span>
              </h2>
            </div>
            <div className="testimonial_row">
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/c3FetrLH-0k"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Gardens</b> Testimonial
                  <br />
                  Mrs. Aarti Devendra Bhatkar
                </span>
                <span className="testtxt">
                  &#34;We were searching for flat located in Pune which
                  connected with natures and garden, then finally we discovered
                  Raheja Garden in Pune. This society is very nice, my Sister in
                  law stay her since 10 years, Raheja is trust worthy and good
                  name, so we recomended Raheja Garden, We really liked it.&#34;
                </span>
              </div>
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/oIBh-bdR3r0"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Gardens</b> Testimonial
                  <br />
                  Mr Sagar & Dhanshree
                </span>
                <span className="testtxt">
                  &#34;We looked around in Western Pune, Northern Pune and there
                  were lot of apartments some of them were 3 BHK but our 2 BHK I
                  am happy to say is much bigger than some of those of 3 BHK
                  offerings in the market and this is something that many
                  prospective home buyers can look forward, So you won&#39;t go
                  wrong with Daffodils and Raheja please go with looking forward
                  with the new life at Raheja Gardens.&#34;
                </span>
              </div>
              <div className="testimonail_col">
                <iframe
                  src="https://www.youtube.com/embed/MpXWHv_5iZY"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
                <span className="testname">
                  <b>Raheja Gardens</b> Testimonial
                  <br />
                  Mrs. Dilruba Pandey
                </span>
                <span className="testtxt">
                  &#34;I walked in the front door and I saw this whole galore of
                  beautiful coconut trees open light positivity, uh I&#39;m a
                  very spiritual person myself and I really felt positive vibes
                  in this house and instantly I felt that this is the flat for
                  me.
                  <br />
                  Vibrancy beauty Daffodils it is Raheja Gardens, thank you so
                  much for making me a part of your wonderful township.&#34;
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section cp_test pb20-m">
        <div className="container">
          <div className="container_inner">
            <Link href="/cp-testimonials" className="cp-btn">
              <h3>
                CP Testimonials <span>&#8594;</span>
              </h3>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonials;
