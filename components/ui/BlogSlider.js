import Link from "next/link";
import ExploreMoreBtn from "@/components/ui/ExploreMoreBtn";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import GrayscaleToColor from "@/components/useGrayscaleToColor";
import "swiper/css";

function BlogSlider() {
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
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        lazy={true} // Lazy-loading Swiper feature
        className="pro_slider"
      >

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/why-k-raheja-realtys-flats-in-mumbai-near-the-metro-are-a-smart-investment"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/FlatsInMumbai.webp" // Path to your color image in the public folder
                alttag="Why K Raheja Realty&#039;s Flats in Mumbai Near the Metro Are a Smart Investment"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Why K Raheja Realty&#039;s Flats in Mumbai Near the Metro Are a Smart Investment
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/flats-in-malad-best-investment-in-mumbai-real-estate-for-nris-in-2025"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/RealEstateForNRIs.webp" // Path to your color image in the public folder
                alttag="Flats in Malad: Best Investment in Mumbai Real Estate for NRIs in 2025"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Flats in Malad: Best Investment in Mumbai Real Estate for NRIs in 2025
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/thinking-of-buying-flat-in-malad-heres-what-to-check-before-you-sign"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/FlatsInMalad.webp" // Path to your color image in the public folder
                alttag="Thinking of Buying Flats in Malad? Here&#39;s What to Check Before You Sign"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Thinking of Buying Flats in Malad? Here&#39;s What to Check Before You Sign
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/understanding-the-significance-of-owning-a-second-house"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/SecondHouse.webp" // Path to your color image in the public folder
                alttag="Understanding the Significance of Owning a Second House"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Understanding the Significance of Owning a Second House
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/how-to-make-the-most-out-of-your-investment-in-2-or-3-bhk-flats-in-mumbai"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/3BHKFlatMumbai.webp" // Path to your color image in the public folder
                alttag="How to Make the Most Out of Your Investment in 2 or 3 BHK Flats in Mumbai"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   How to Make the Most Out of Your Investment in 2 or 3 BHK Flats in Mumbai
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/top-5-tips-to-incorporate-sustainable-home-decor-in-your-urban-apartment"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/Sustainable-Home-Decor.webp" // Path to your color image in the public folder
                alttag="Top 5 Tips to Incorporate Sustainable Home Decor in Your Urban Apartment"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Top 5 Tips to Incorporate Sustainable Home Decor in Your Urban Apartment
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/property-valuation-explained-a-must-know-before-you-buy-your-dream-home"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/Property_Evaluation_1.webp" // Path to your color image in the public folder
                alttag="Property Valuation Explained: A Must-Know Before You Buy Your Dream Home"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Property Valuation Explained: A Must-Know Before You Buy Your Dream Home
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/everything-you-need-to-know-before-choosing-a-bathroom-design"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/Choose-Bathroom-Design-1.webp" // Path to your color image in the public folder
                alttag="Everything You Need to Know Before Choosing a Bathroom Design"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Everything You Need to Know Before Choosing a Bathroom Design
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/know-the-significance-of-a-fire-fighting-system-in-high-rise-towers"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/Fire-Fighting-System.webp" // Path to your color image in the public folder
                alttag="Know the Significance of a Fire Fighting System in High-Rise Towers"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Know the Significance of a Fire Fighting System in High-Rise Towers
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/urban-luxury-real-estat-investment-complete-guide-to-luxury-homes"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/Urban-Luxury-Homes.webp" // Path to your color image in the public folder
                alttag="Urban Luxury Real Estate Investment: Complete Guide to Luxury Homes"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Urban Luxury Real Estate Investment: Complete Guide to Luxury Homes
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/benefits-of-owning-a-1-and-2-bhk-flat-in-mumbai-at-raheja-residency-malad-east"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/perks-of-owning-1-2-BHK.webp" // Path to your color image in the public folder
                alttag="Benefits of Owning a 1 and 2 BHK Flat in Mumbai at Raheja Residency Malad East"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Benefits of Owning a 1 and 2 BHK Flat in Mumbai at Raheja Residency Malad East
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/under-construction-vs-ready-to-move-flats-in-mumbai-know-the-difference"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/under-construction-vs-rtmi.webp" // Path to your color image in the public folder
                alttag="Under Construction vs Ready to Move Flats in Mumbai: Know the Difference"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Under Construction vs Ready to Move Flats in Mumbai: Know the Difference
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/know-the-various-types-of-flooring-to-enhance-your-homes-interiors"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/types-of-flooring.webp" // Path to your color image in the public folder
                alttag="Know the Various Types of Flooring to Enhance Your Home&#039;s Interiors"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Know the Various Types of Flooring to Enhance Your Home&#039;s Interiors
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/real-estate-investing-types-strategies-and-risk-management"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/real-estate-investing.webp" // Path to your color image in the public folder
                alttag="Real Estate Investing: Types, Strategies and Risk Management"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Real Estate Investing: Types, Strategies and Risk Management
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/interior-design-trends-2025-an-ultimate-guide"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/interior-design-trends-2025.webp" // Path to your color image in the public folder
                alttag="Interior Design Trends 2025: An Ultimate Guide"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Interior Design Trends 2025: An Ultimate Guide
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/a-beginners-guide-to-real-estate-everything-you-need-to-know"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/guide-to-real-estate.webp" // Path to your color image in the public folder
                alttag="A Beginner&#39;s Guide to Real Estate: Everything You Need to Know"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   A Beginner&#39;s Guide to Real Estate: Everything You Need to Know
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/duplex-apartment-a-unique-investment-in-2025"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/duplex-apartment.webp" // Path to your color image in the public folder
                alttag="Duplex Apartment a unique investment in 2025"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Duplex Apartment a unique investment in 2025
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/excellent-space-saving-furniture-ideas-for-compact-apartments"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/Space-Saving-Furniture.webp" // Path to your color image in the public folder
                alttag="Excellent Space Saving Furniture Ideas for Compact Apartments"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Excellent Space Saving Furniture Ideas for Compact Apartments
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

           <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/the-role-of-a-channel-partner-in-real-estate-key-to-expanding-market-reach"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/Channel-Partner.webp" // Path to your color image in the public folder
                alttag="The Role of a Channel Partner in Real Estate: Key to Expanding Market Reach"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   The Role of a Channel Partner in Real Estate: Key to Expanding Market Reach
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

           <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/impressive-living-room-color-ideas-for-modern-homes"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/living-room-color-idea.webp" // Path to your color image in the public folder
                alttag="Impressive Living Room Color Ideas for Modern Homes"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Impressive Living Room Color Ideas for Modern Homes
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
          
          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/everything-you-need-to-know-about-stilt-parking-in-contemporary-buildings"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/Stilt-Parking.webp" // Path to your color image in the public folder
                alttag="Everything You Need to Know About Stilt Parking in Contemporary Buildings"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Everything You Need to Know About Stilt Parking in Contemporary Buildings
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/discover-how-much-home-loan-tax-benefit-you-can-get-on-repayment"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/Home-Loan-Tax-Benefit.webp" // Path to your color image in the public folder
                alttag="Discover Luxury Apartments in Mumbai Which Offer Best Experience"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Discover Luxury Apartments in Mumbai Which Offer Best Experience
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/the-finest-kitchen-vastu-tips-to-promote-harmony-in-your-home"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/kitchen-vastu.webp" // Path to your color image in the public folder
                alttag="The Finest Kitchen Vastu Tips To Promote Harmony in Your Home"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   The Finest Kitchen Vastu Tips To Promote Harmony in Your Home
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/smart-and-stylish-1-bhk-interior-design-to-make-the-most-out-of-every-room"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/1BhhkInteriorDesign.webp" // Path to your color image in the public folder
                alttag="Smart and Stylish 1 BHK Interior Design to Make the Most Out of Every Room"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Smart and Stylish 1 BHK Interior Design to Make the Most Out of Every Room
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/wardrobe-trends-2025-colour-ideas-for-a-stylish-home"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/wardrobe-trends.webp" // Path to your color image in the public folder
                alttag="Wardrobe Trends 2025: Colour Ideas for a Stylish Home"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Wardrobe Trends 2025: Colour Ideas for a Stylish Home
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/elevating-your-bedroom-expert-tips-for-simple-and-luxurious-interior-design"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/LuxuriousInterior.webp" // Path to your color image in the public folder
                alttag="Elevating Your Bedroom: Expert Tips for Simple and Luxurious Interior Design"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Elevating Your Bedroom: Expert Tips for Simple and Luxurious Interior Design
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/cladding-definition-benefits-types-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog015.webp" // Path to your color image in the public folder
                alttag="All You Need to Know About Cladding in Real Estate Construction"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   All You Need to Know About Cladding in Real Estate Construction
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/k-raheja-realty-expert-home-renovation-transformation"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/home-renovation.webp" // Path to your color image in the public folder
                alttag="The Ultimate Guide to Home Renovation: Transforming Your Space"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   The Ultimate Guide to Home Renovation: Transforming Your Space
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/choosing-the-finest-floor-tiles-for-hall-or-living-rooms-a-guide"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/finest-floor-tiles-for-hall.webp" // Path to your color image in the public folder
                alttag="Choosing the Finest Floor Tiles For Hall or Living Rooms: A Guide"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Choosing the Finest Floor Tiles For Hall or Living Rooms: A Guide
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/a-deep-dive-into-bsp-full-form-its-meaning-and-significance-in-real-estate"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/BSP-full-form.webp" // Path to your color image in the public folder
                alttag="A Deep Dive into BSP Full Form, its Meaning and Significance in Real Estate"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   A Deep Dive into BSP Full Form, its Meaning and Significance in Real Estate
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/transform-your-homes-interiors-with-modern-texture-paint-designs"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/modern-texture-paint-designs.webp" // Path to your color image in the public folder
                alttag="Transform Your Home&#039;s Interiors With Modern Texture Paint Designs"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Transform Your Home&#039;s Interiors With Modern Texture Paint Designs
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/analysing-various-door-lock-types-and-their-features"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/door-lock-types.webp" // Path to your color image in the public folder
                alttag="Analysing Various Door Lock Types and Their Features"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Analysing Various Door Lock Types and Their Features
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/transform-your-home-false-ceiling-designs-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/gradient-grey.webp" // Path to your color image in the public folder
                alttag="Transform Your Living Space with Stunning False Ceiling Designs"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Transform Your Living Space with Stunning False Ceiling Designs
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide> 

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/a-guide-to-paver-block-selection-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog020.webp" // Path to your color image in the public folder
                alttag="Block Paving: A Comprehensive Guide to Paver Block Design and Concrete Paving Blocks"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Block Paving: A Comprehensive Guide to Paver Block Design and Concrete Paving Blocks
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
          
          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/modular-kitchen-designs-and-prices-guide-by-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/Rise-of-Modular-Kitchens.webp" // Path to your color image in the public folder
                alttag="The Rise of Modular Kitchens: A Perfect Blend of Functionality and Style"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   The Rise of Modular Kitchens: A Perfect Blend of Functionality and Style
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
          
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/the-ultimate-1-bhk-home-design-hacks-by-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog014.webp" // Path to your color image in the public folder
                alttag="The Best 1 BHK Home Design Ideas for Spacious Interiors"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   The Best 1 BHK Home Design Ideas for Spacious Interiors
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/wall-painting-vs-wallpaper-home-design-ideas-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog-013.webp" // Path to your color image in the public folder
                alttag="Wall Painting vs Wallpaper: Which is the Best Choice for Your Home?"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Wall Painting vs Wallpaper: Which is the Best Choice for Your Home?
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/griha-pravesh-tips-for-new-homebuyers-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog012.jpg" // Path to your color image in the public folder
                alttag="Griha Pravesh Tips for New Homebuyers | K Raheja Realty"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Griha Pravesh Tips for New Homebuyers | K Raheja Realty
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/timeless-art-deco-in-luxury-homes-by-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog011.webp" // Path to your color image in the public folder
                alttag="Timeless Art Deco in Luxury Homes by K Raheja Realty"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Timeless Art Deco in Luxury Homes by K Raheja Realty
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/home-colour-design-tips-for-hot-climate-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog09.webp" // Path to your color image in the public folder
                alttag="Soothing Home Colour Design Ideas for Warm and Humid Climates"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Soothing Home Colour Design Ideas for Warm and Humid Climates
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/explore-quality-real-estate-projects-by-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog08.jpg" // Path to your color image in the public folder
                alttag="Know Why Quality is the Most Critical Factor in Real Estate Projects"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Know Why Quality is the Most Critical Factor in Real Estate Projects
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/reasons-to-buy-4-bhk-flats-in-pune-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog06.webp" // Path to your color image in the public folder
                alttag="Why is Purchasing 4 BHK Flats in Pune a Good Decision?"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Why is Purchasing 4 BHK Flats in Pune a Good Decision?
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/real-estate-india-tips-for-seniors-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog07.webp" // Path to your color image in the public folder
                alttag="Real Estate India: Home-Buying Tips for Senior Citizens"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Real Estate India: Home-Buying Tips for Senior Citizens
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/understanding-property-tax-in-mumbai-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog010.webp" // Path to your color image in the public folder
                alttag="A Complete Guide to Property Tax in Mumbai: Understanding BMC Property Tax and Online Payment Options"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   A Complete Guide to Property Tax in Mumbai: Understanding BMC Property Tax and Online Payment Options
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/what-is-possession-certificate-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog04.jpg" // Path to your color image in the public folder
                alttag="What is possession certificate - K Raheja Realty"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   What is possession certificate - K Raheja Realty
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/k-raheja-realty-best-indoor-plants-for-luxe-living"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog3.webp" // Path to your color image in the public folder
                alttag="K Raheja Realty: Best Indoor Plants for Luxe Living"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   K Raheja Realty: Best Indoor Plants for Luxe Living
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/comprehending-bhk-its-significance-and-importance-in-home-selection"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/comprehending-bhk.webp" // Path to your color image in the public folder
                alttag="Comprehending BHK: Its Significance and Importance in Home Selection"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                   Comprehending BHK: Its Significance and Importance in Home Selection
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/vastu-for-home-learning-the-secrets-to-a-healthy-and-happy-living-space"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/vastu-for-home.webp" // Path to your color image in the public folder
                alttag="Vastu for Home: Learning the Secrets to a Healthy and Happy Living Space"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Vastu for Home: Learning the Secrets to a Healthy and Happy Living Space
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/recognizing-fsi-definition-and-effects-on-construction"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/Recognizing-FSI-2.webp" // Path to your color image in the public folder
                alttag="Recognizing FSI: Definition and Effects on Construction"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Recognizing FSI: Definition and Effects on Construction
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

          <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/a-comprehensive-guide-to-oc-requirements-for-homebuyers"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/a-comprehensive-guide.webp" // Path to your color image in the public folder
                alttag="A Comprehensive Guide to OC Requirements for Homebuyers"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  A Comprehensive Guide to OC Requirements for Homebuyers
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/mumbais-real-estate-regulatory-authority-rera"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/rera1.webp" // Path to your color image in the public folder
                alttag="RERAs Impact on Luxury Apartments by K Raheja Realty"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Mumbai&#039;s Real Estate Regulatory Authority (RERA)
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/the-importance-of-sustainability-in-real-estate-development"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/sustainabilityRealEstate.webp" // Path to your color image in the public folder
                alttag="The Importance of Sustainability in Real Estate Development"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  The Importance of Sustainability in Real Estate Development
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/the-benefits-of-buying-a-home-in-a-k-raheja-realty-project"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/buyinghomeblog.webp" // Path to your color image in the public folder
                alttag="The Benefits of Buying a Home in a K Raheja Realty Project"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  The Benefits of Buying a Home in a K Raheja Realty Project
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/living-in-a-gated-community-a-comprehensive-guide"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/LivingGatedCommunity.webp" // Path to your color image in the public folder
                alttag="Living in a Gated Community: A Comprehensive Guide"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Living in a Gated Community: A Comprehensive Guide
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/luxury-living-in-mumbai-the-unmatched-experience-offered-by-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/luxury-living-in-mumbai.webp" // Path to your color image in the public folder
                alttag="Luxury Living in Mumbai: The Unmatched Experience Offered by K Raheja Realty "
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Luxury Living in Mumbai: The Unmatched Experience Offered by K Raheja Realty 
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/explore-malad-east"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/raheja-residency-exploring-malad-east-banner.webp" // Path to your color image in the public folder
                alttag="Raheja Residency: Exploring Malad East"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Raheja Residency: Exploring Malad East
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
          
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/best-residential-properties-to-invest-in-mumbai-k-raheja-realty"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog92.webp" // Path to your color image in the public folder
                alttag="Best Residential Properties to Invest in Mumbai – K Raheja Realty"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Best Residential Properties to Invest in Mumbai – K Raheja
                  Realty
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/real-estate-investment-in-india-for-nri"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog91.jpg" // Path to your color image in the public folder
                alttag="Real Estate Investment in India for NRI"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Real Estate Investment in India for NRI
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/real-estate-trends-and-preferences-for-millennials-in-mumbai"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog86.webp" // Path to your color image in the public folder
                alttag="Real Estate Trends and Preferences for Millennials in Mumbai"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Real Estate Trends and Preferences for Millennials in Mumbai
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/top-residential-areas-in-mumbai"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog82.webp" // Path to your color image in the public folder
                alttag="Top Residential Areas in Mumbai"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">Top Residential Areas in Mumbai</h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/the-role-of-interior-design-in-luxury-real-estate"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog69.webp" // Path to your color image in the public folder
                alttag="The Role of Interior Design in Luxury Real Estate"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  The Role of Interior Design in Luxury Real Estate
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/real-estate-investment-in-india-trends-opportunities-and-challenges"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog64.webp" // Path to your color image in the public folder
                alttag="Real Estate Investment in India: Trends, Opportunities, and Challenges"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Real Estate Investment in India: Trends, Opportunities, and
                  Challenges.
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/real-estate-vs-gold-making-informed-investment-decisions-in-india"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog63.webp" // Path to your color image in the public folder
                alttag="Real Estate vs Gold: Making Informed Investment Decisions in India"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Real Estate vs Gold: Making Informed Investment Decisions in
                  India
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/house-hunting-in-mumbai-tips-for-finding-your-dream-home"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog56.webp" // Path to your color image in the public folder
                alttag="House Hunting in Mumbai: Tips for Finding Your Dream Home"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  House Hunting in Mumbai: Tips for Finding Your Dream Home
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/the-impact-of-global-influences-on-mumbais-luxury-real-estate-market"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog50.webp" // Path to your color image in the public folder
                alttag="The Impact of Global Influences on Mumbai&#039;s Luxury Real Estate Market"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  The Impact of Global Influences on Mumbai&#039;s Luxury Real
                  Estate Market
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/exploring-the-potential-of-land-investment-in-india"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog49.webp" // Path to your color image in the public folder
                alttag="Exploring the Potential of Land Investment in India"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Exploring the Potential of Land Investment in India
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/how-to-identify-the-best-mumbai-real-estate-company"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog48.webp" // Path to your color image in the public folder
                alttag="Prudent Home-Buying: How to Identify the Best Mumbai Real Estate
              Company"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Prudent Home-Buying: How to Identify the Best Mumbai Real
                  Estate Company
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/ready-possession-flats-in-pune"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog47.jpg" // Path to your color image in the public folder
                alttag="Discover the Perks of Buying Ready Possession Flats in Pune"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Discover the Perks of Buying Ready Possession Flats in Pune
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/developers-in-real-estate"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog46.jpg" // Path to your color image in the public folder
                alttag="Delving Into the Responsibilities of Developers in Real Estate"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Delving Into the Responsibilities of Developers in Real Estate
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/flats-for-sale-in-pune"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog45.webp" // Path to your color image in the public folder
                alttag="Flats for Sale in Pune: Key Factors To Consider Before You Buy"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Flats for Sale in Pune: Key Factors To Consider Before You Buy
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/indian-real-estate-trends-future-growth-predictions"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog44.webp" // Path to your color image in the public folder
                alttag="Indian Real Estate: Predominant Trends and Future Growth
                      Predictions"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Indian Real Estate: Predominant Trends and Future Growth
                  Predictions
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/investing-in-property-in-india-a-comprehensive-guide"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog43.webp" // Path to your color image in the public folder
                alttag="Investing in Property in India: A Comprehensive Guide"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Investing in Property in India: A Comprehensive Guide
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/mumbai-house-luxury-apartments-living-in-style"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog42.webp" // Path to your color image in the public folder
                alttag="Mumbai House Luxury Apartments: Living in Style"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Mumbai House Luxury Apartments: Living in Style
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/finding-your-dream-house-in-mumbai-tips-and-insights"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog41.jpg" // Path to your color image in the public folder
                alttag="Finding Your Dream House in Mumbai: Tips and Insights"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Finding Your Dream House in Mumbai: Tips and Insights
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/exploring-raheja-groups-legacy-in-real-estate"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog40.webp" // Path to your color image in the public folder
                alttag="Exploring Raheja Group&#039;s Legacy in Real Estate"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Exploring Raheja Group&#039;s Legacy in Real Estate
                </h3>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide className="slider__card">
          <Link
            className="cards__item-link"
            href="/blog/choosing-right-housing-developer-mumbai-guide-home-buyers"
          >
            <div className="cards__img">
              <GrayscaleToColor
                colorImage="/img/blog/blog39.webp" // Path to your color image in the public folder
                alttag="Choosing the Right Housing Developer: A Guide for Home buyers"
              />
            </div>
            <div className="cards__content">
              <div className="cards__title">
                <h3 className="home-font">
                  Choosing the Right Housing Developer: A Guide for Home buyers
                </h3>
              </div>
            </div>
          </Link>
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
      <ExploreMoreBtn linkurl="/blogs" linktext="Explore More" />
    </div>
  );
}

export default BlogSlider;
