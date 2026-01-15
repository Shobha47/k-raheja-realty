import Image from "next/image";

const ThankYou = () => {
  return (
    <div>
      <div className="section thankyousection">
        <Image
          src="/img/thankyou/thankyou-bg.jpg"
          fill
          sizes="100vw"
          alt="Thank You Background"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div className="thankyou_data">
          <h1>Thank You</h1>
          <h3>For Contacting Us</h3>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
