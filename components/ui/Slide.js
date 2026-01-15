import { motion } from "framer-motion";

const Slide = (props) => {
  const variants = {
    enter: { opacity: 0 },
    center: { opacity: 1 },
    exit: { opacity: 0 },
  };

  return (
    <motion.div
      className={`slide ${props.index === props.activeIndex ? "active" : ""}`}
      key={props.index}
      variants={variants}
      initial='enter'
      animate={props.activeIndex === props.index ? "center" : ""}
      exit='exit'>
      <div className='slice-container'>
        {[...Array(10)].map((_, i) => (
          <div key={i} className='slice' />
        ))}
        <img src={props.src} alt={`Slide ${props.index}`} />
      </div>
    </motion.div>
  );
};

export default Slide;
