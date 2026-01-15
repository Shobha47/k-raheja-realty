import MainHeader from "./MainHeader";
import MainFooter from "./MainFooter";
import Image from "next/image";

function Layout(props) {
  return (
    <div className="main">
      <div className="uparrow">
        <a href="#">
          <Image src="/img/up.png" alt="back to top" loading="eager" width={40} height={40} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"/>
        </a>
      </div>
      <MainHeader />
      {props.children}
      <MainFooter />
    </div>
  );
}

export default Layout;
