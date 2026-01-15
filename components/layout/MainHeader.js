import Link from 'next/link';
import { useEffect } from 'react';
import $ from 'jquery';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons';
import Image from 'next/image';
import dynamic from 'next/dynamic';

const FormModal = dynamic(() => import('../ui/FormModal'), { ssr: false });

function MainHeader() {
  // Create a ref to hold the animation container
  useEffect(() => {
    var winheight = 300;

    $(window).scroll(function () {
      var yheight = $(this).scrollTop();
      if (yheight >= winheight) {
        $('.header').addClass('stickyheader');
        $('.header_menu_button span').css('color', '#000');
        $('.uparrow').css('opacity', '1');
      } else {
        $('.header').removeClass('stickyheader');
        $('.header_menu_button span').css('color', '#fff');
        $('.uparrow').css('opacity', '0');
      }
    });

    $('.header_container').hover(
      function () {
        $('.ham-menu').css({ opacity: '1' });
        $('.header_menu_button span').css({ opacity: '0', width: '0px' });
      },
      function () {
        $('.ham-menu').css({ opacity: '0' });
        $('.header_menu_button span').css({ opacity: '1', width: 'auto' });
      }
    );

    $('#link1').hover(
      function () {
        $('#img1').css({
          opacity: '1',
          'z-index': '2',
          transform: 'translate(0px, 0%)',
        });
      },
      function () {
        $('#img1').css({
          opacity: '0',
          'z-index': '0',
          transform: 'translate(0px, -50%)',
        });
      }
    );
    $('#link2').hover(
      function () {
        $('#img2').css({
          opacity: '1',
          'z-index': '2',
          transform: 'translate(0px, 0%)',
        });
      },
      function () {
        $('#img2').css({
          opacity: '0',
          'z-index': '0',
          transform: 'translate(0px, -50%)',
        });
      }
    );
    $('#link3').hover(
      function () {
        $('#img3').css({
          opacity: '1',
          'z-index': '2',
          transform: 'translate(0px, 0%)',
        });
      },
      function () {
        $('#img3').css({
          opacity: '0',
          'z-index': '0',
          transform: 'translate(0px, -50%)',
        });
      }
    );
    $('#link4').hover(
      function () {
        $('#img4').css({
          opacity: '1',
          'z-index': '2',
          transform: 'translate(0px, 0%)',
        });
      },
      function () {
        $('#img4').css({
          opacity: '0',
          'z-index': '0',
          transform: 'translate(0px, -50%)',
        });
      }
    );
    $('#link5').hover(
      function () {
        $('#img5').css({
          opacity: '1',
          'z-index': '2',
          transform: 'translate(0px, 0%)',
        });
      },
      function () {
        $('#img5').css({
          opacity: '0',
          'z-index': '0',
          transform: 'translate(0px, -50%)',
        });
      }
    );
    $('#link6').hover(
      function () {
        $('#img6').css({
          opacity: '1',
          'z-index': '2',
          transform: 'translate(0px, 0%)',
        });
      },
      function () {
        $('#img6').css({
          opacity: '0',
          'z-index': '0',
          transform: 'translate(0px, -50%)',
        });
      }
    );
    $('#link7').hover(
      function () {
        $('#img7').css({
          opacity: '1',
          'z-index': '2',
          transform: 'translate(0px, 0%)',
        });
      },
      function () {
        $('#img7').css({
          opacity: '0',
          'z-index': '0',
          transform: 'translate(0px, -50%)',
        });
      }
    );
    $('#link8').hover(
      function () {
        $('#img8').css({
          opacity: '1',
          'z-index': '2',
          transform: 'translate(0px, 0%)',
        });
      },
      function () {
        $('#img8').css({
          opacity: '0',
          'z-index': '0',
          transform: 'translate(0px, -50%)',
        });
      }
    );
    $('#link9').hover(
      function () {
        $('#img9').css({
          opacity: '1',
          'z-index': '2',
          transform: 'translate(0px, 0%)',
        });
      },
      function () {
        $('#img9').css({
          opacity: '0',
          'z-index': '0',
          transform: 'translate(0px, -50%)',
        });
      }
    );
    $('#link10').hover(
      function () {
        $('#img10').css({
          opacity: '1',
          'z-index': '2',
          transform: 'translate(0px, 0%)',
        });
      },
      function () {
        $('#img10').css({
          opacity: '0',
          'z-index': '0',
          transform: 'translate(0px, -50%)',
        });
      }
    );
    $('#link11').hover(
      function () {
        $('#img11').css({
          opacity: '1',
          'z-index': '2',
          transform: 'translate(0px, 0%)',
        });
      },
      function () {
        $('#img11').css({
          opacity: '0',
          'z-index': '0',
          transform: 'translate(0px, -50%)',
        });
      }
    );

    // if (!animationContainerRef.current) {
    //   const container = document.querySelector("#react-logo2");
    //   animationContainerRef.current = container;

    //   if (container) {
    //     Lottie.loadAnimation({
    //       container: container,
    //       animationData: FlagAnimation,
    //     });
    //   }
    // }
    // if (!animationContainerRef2.current) {
    //   const container2 = document.querySelector("#react-logo3");
    //   animationContainerRef2.current = container2;

    //   if (container2) {
    //     Lottie.loadAnimation({
    //       container: container2,
    //       animationData: FlagAnimationtwo,
    //     });
    //   }
    // }
  }, []);

  //--------------menubar
  function openMenu() {
    $('#menu').toggleClass('menu_toggle');
  }

  // $(".header_menu_button").click(function () {});

  // $(".close").click(function () {
  //   $("#menu").toggleClass("menu_toggle");
  // });

  //--------------menubar end

  return (
    <>
      <div className="mobile-whatsapp">
        <a href="https://wa.me/+9324802546" target="blank">
          <Image
            src="/img/whatsapp.png"
            alt="whatsapp"
            priority={true}
            width={45} 
            height={45} 
          />
        </a>
      </div>
      {/* <div className="tab-enquiry">
        <a href="#" className="modal-btn3">
          <img src="/img/chat.png" alt="whatsapp" />
        </a>
      </div> */}
      <FormModal />
      <div className="header">
        <div className="header_container">
          <div className="header_inner pc_header">
            <div className="nav_container">
              <div className="menu_btn_container">
                {/* Gif */}
                {/* 
        
                      <Image className="rakhi-gif" src="/img/home/rakhi1.webp" priority={true}
                      width={150}
                      height={80}
                      alt="Raksha Bhandhan"/>         */}

                <div>
                  <a href="https://www.krahejarealty.com/">
                    <Image
                      className="head-icon"
                      src="/img/k-logo.png"
                      priority={true}
                      width={70}
                      height={45}
                      alt="K Raheja Realty"
                    />
                  </a>

                  <a onClick={openMenu} className="header_menu_button">
                    <span>MENU</span>
                    <Image
                      src="/img/hamburger-menu.png"
                      width={45}
                      height={45}
                      className="ham-menu"
                      alt="menu"
                    />
                  </a>
                </div>
              </div>
            </div>
            <div className="enquire_container">
              {/* <div className="react-logo-outer">
                <div id="react-logo2" />
                <Image src="/img/holi.gif" width={40} height={51} />
                <div className="ganpati">
                  <img src="/img/ganesh-chaturthi.jpg" />
                </div>
              </div> */}
              <div className="header_enquiry">
                <Link
                  href="/residential-ongoing-projects"
                  className="header-enq"
                >
                  <span>Projects</span>
                </Link>
                <a id="modal-btn" className="modal-btn header-enq">
                  <span>Enquire Now &#62;</span>
                </a>
                {/* <a href="#" id="modal-btn" className="modal-btn whatsapp-gif">
                  <img src="/img/chat.png" alt="Enquire Now" />
                </a> */}
                <a
                  href="https://wa.me/+919324802546"
                  className="whatsapp-gif"
                  target="blank"
                >
                  <Image
                    src="/img/whatsapp.png"
                    alt="whatsapp"
                    sizes="(max-width: 768px) 10vw, (max-width: 1200px) 5vw, 3vw"
                    width={42}
                    height={42}
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="header_inner mob_header">
            <div className="mobile_logo">
              <Link href="/">
                <Image
                  src="/img/manulogo.png"
                  alt="K Raheja Realty"
                  loading="eager"
                  width={200}
                  height={38}
                />
              </Link>
            </div>

            {/* Gif Mobile */}
            {/*
            <Image className="rakhi-gif-mobile" src="/img/home/rakhi1.webp" priority={true}
            width={70}
            height={45}
            alt="Raksha Bhandhan"/>           */}

            <div className="mobile_menu_btn">
              <a onClick={openMenu}>
                <Image
                  src="/img/hamburger-menu.png"
                  loading="eager"
                  width={40}
                  height={40}
                  alt="menu"
                />
              </a>
            </div>
            {/* <div className="react-logo-outer">
              <div id="react-logo3" />
              <Image src="/img/holi.gif" width={40} height={51} />
            </div> */}
          </div>
        </div>
      </div>
      <div className="menu" id="menu">
        <div className="menu_container">
          <div className="close" onClick={openMenu}>
            X
          </div>
          <div className="menu_content">
            <div className="menu-nav-logo">
              <Image src="/img/manulogo.png" alt="logo" width={200} height={38} />
            </div>
            <div className="menu_nav">
              <ul>
                <li>
                  <Link href="/" id="link1" onClick={openMenu}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about-us-k-raheja-realty"
                    id="link2"
                    onClick={openMenu}
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/residential-ongoing-projects"
                    id="link3"
                    onClick={openMenu}
                  >
                    Residential projects
                  </Link>
                </li>
                <li>
                  <Link
                    href="/commercial-ongoing-projects"
                    id="link4"
                    onClick={openMenu}
                  >
                    Commercial projects
                  </Link>
                </li>
                <li>
                  <Link href="/hospitality" id="link5" onClick={openMenu}>
                    Hospitality
                  </Link>
                </li>
                <li>
                  <Link href="/retail" id="link6" onClick={openMenu}>
                    Retail
                  </Link>
                </li>
                <li>
                  <Link href="/contact-us" id="link7" onClick={openMenu}>
                    Contact us
                  </Link>
                </li>
                <li>
                  <Link href="/blogs" id="link8" onClick={openMenu}>
                    Blogs
                  </Link>
                </li>
                <li>
                  <Link href="/awards-media" id="link9" onClick={openMenu}>
                    Awards & media
                  </Link>
                </li>
                <li>
                  <Link href="/testimonials" id="link10" onClick={openMenu}>
                    Testimonials
                  </Link>
                </li>
                <li>
                  <Link
                    href="/social-responsibility"
                    id="link11"
                    onClick={openMenu}
                  >
                    Social responsibility
                  </Link>
                </li>
              </ul>
            </div>
            <div className="menu_bottom">
              <ul className="menu_contact">
                <li>
                  <a>
                    Construction House &#39;B&#39;, 2nd Floor
                    <br />
                    Opp. Khar Telephone Exchange
                    <br />
                    623, Linking Road, Khar (West)
                    <br />
                    Mumbai 400052 - India
                  </a>
                </li>
                <li>
                  <a href="tel: +9324802546">+91-9324802546</a>
                </li>
                <li>
                  <a href="mailto: sales@krahejarealty.com">
                    sales@krahejarealty.com
                  </a>
                </li>
              </ul>
              <div className="footer_social header_footer_social">
                <ul className="footer_social_list">
                  <li>
                    <Link
                      href="https://www.facebook.com/krahejarealty/"
                      target="_blank"
                      rel="nofollow"
                    >
                      <FontAwesomeIcon icon={faFacebook} />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="https://www.instagram.com/krahejarealty/"
                      target="_blank"
                      rel="nofollow"
                    >
                      <FontAwesomeIcon icon={faInstagram} />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="https://www.linkedin.com/company/k-raheja-constructions/"
                      target="_blank"
                      rel="nofollow"
                    >
                      <FontAwesomeIcon icon={faLinkedin} />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="https://www.youtube.com/@KRahejaRealty/"
                      target="_blank"
                      rel="nofollow"
                    >
                      <FontAwesomeIcon icon={faYoutube} />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="menu_photo">
            <div className="menu_photo_wrapp" id="img0">
              <Image
                src="/img/menu/menu-home.webp"
                fill
                alt="home"
                sizes="(max-width: 768px) 0vw, (max-width: 1200px) 50vw, 75vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
            <div className="menu_photo_wrapp" id="img1">
              <Image
                src="/img/menu/menu-home.webp"
                fill
                alt="home"
                sizes="(max-width: 768px) 0vw, (max-width: 1200px) 50vw, 75vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
            <div className="menu_photo_wrapp" id="img2">
              <Image
                src="/img/menu/menu-about-us.webp"
                fill
                alt="about us"
                sizes="(max-width: 768px) 0vw, (max-width: 1200px) 50vw, 75vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
            <div className="menu_photo_wrapp" id="img3">
              <Image
                src="/img/menu/residential.webp"
                fill
                alt="residential projects"
                sizes="(max-width: 768px) 0vw, (max-width: 1200px) 50vw, 75vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
            <div className="menu_photo_wrapp" id="img4">
              <Image
                src="/img/menu/commercial.webp"
                fill
                alt="commercial projects"
                sizes="(max-width: 768px) 0vw, (max-width: 1200px) 50vw, 75vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
            <div className="menu_photo_wrapp" id="img5">
              <Image
                src="/img/menu/hospitality.webp"
                fill
                alt="hospitality"
                sizes="(max-width: 768px) 0vw, (max-width: 1200px) 50vw, 75vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
            <div className="menu_photo_wrapp" id="img6">
              <Image
                src="/img/menu/retail.webp"
                fill
                alt="retail"
                sizes="(max-width: 768px) 0vw, (max-width: 1200px) 50vw, 75vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
            <div className="menu_photo_wrapp" id="img7">
              <Image
                src="/img/menu/contact-us.webp"
                fill
                alt="contact us"
                sizes="(max-width: 768px) 0vw, (max-width: 1200px) 50vw, 75vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
            <div className="menu_photo_wrapp" id="img8">
              <Image
                src="/img/menu/blogs.webp"
                fill
                alt="blogs"
                sizes="(max-width: 768px) 0vw, (max-width: 1200px) 50vw, 75vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
            <div className="menu_photo_wrapp" id="img9">
              <Image
                src="/img/menu/menu-award.webp"
                fill
                alt="awards"
                sizes="(max-width: 768px) 0vw, (max-width: 1200px) 50vw, 75vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
            <div className="menu_photo_wrapp" id="img10">
              <Image
                src="/img/menu/menu-testimonials.webp"
                fill
                alt="testimonials"
                sizes="(max-width: 768px) 0vw, (max-width: 1200px) 50vw, 75vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
            <div className="menu_photo_wrapp" id="img11">
              <Image
                src="/img/social/banner.webp"
                fill
                alt="social responsibility"
                sizes="(max-width: 768px) 0vw, (max-width: 1200px) 50vw, 75vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="mobie_projects">
        <Link href="/residential-ongoing-projects">Projects</Link>
      </div>
      <div className="mobie_enquiry">
        <a id="modal-btn" className="modal-btn2">
          Enquire Now &#62;
        </a>
      </div>
    </>
  );
}

export default MainHeader;
