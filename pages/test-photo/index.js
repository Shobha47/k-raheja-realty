import GrayscaleToColor from "@/components/useGrayscaleToColor";

const MyPage = () => {
  return (
    <div>
      <div className="content">
        <h1>Scroll down to see the effect</h1>
        <p>Add more content here...</p>
      </div>
      <div className="image-container">
        <GrayscaleToColor
          // grayscaleImage="/img/home/about-grey.jpg" // Path to your grayscale image in the public folder
          colorImage="/img/home/about2.jpg" // Path to your color image in the public folder
        />
      </div>
    </div>
  );
};

export default MyPage;
