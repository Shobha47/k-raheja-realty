function VideoBanner() {
  return (
    <div className="video_banner">
      <div className="video_cover">
        <video autoPlay={true} playsInline={true} muted={true} loop={true}>
          <source src="/video/raheja-mp4-1.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="banner_title">
        <div className="video-banner-title">
          A Legacy of Quality, Workmanship,
          <br />
          Planning and Solidity
        </div>
      </div>
    </div>
  );
}

export default VideoBanner;
