import "@/styles/globals.css";
import Layout from "../components/layout/Layout";
import { ParallaxProvider } from 'react-scroll-parallax';
import dynamic from 'next/dynamic';
//import DisclaimerPopUp from "@/components/ui/DisclaimerPopUp";
import "@/styles/responsive.css";
import "@/styles/MySwiper.css";
import "@/styles/swiper-gl.css";
import "@/styles/effect-slicer.css";

const CookiesPopup = dynamic(() => import('@/components/ui/CookiesPopup'));

const DisclaimerPopUp = dynamic(() => import('@/components/ui/DisclaimerPopUp'));

const CarsoulDisclaimerPopup = dynamic(() => import("@/components/ui/CarousalDisclaimerPopUp"));

export default function App({ Component, pageProps }) {
  return (
    <ParallaxProvider>
      <Layout>
        <Component {...pageProps} />
        <CookiesPopup />
    <CarsoulDisclaimerPopup /> 
      </Layout>
    </ParallaxProvider>
  );
}
