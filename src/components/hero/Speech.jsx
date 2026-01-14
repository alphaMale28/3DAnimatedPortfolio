import { TypeAnimation } from "react-type-animation";
import { motion } from "motion/react";

const Speech = () => {
  return (
    <motion.div
      className="bubbleContainer"
      animate={{ opacity: [0, 1] }}
      transition={{ duration: 1 }}
    >
      <div className="bubble">
        <TypeAnimation
          sequence={[
            1000,
            "As you can easily notice the second block of text looks more realistic.",
            1000,
            "This way when you show a design to a client you can have a result that resembles the final product.",
            1000,
            "However you can also use this text when you need meaningless text in the background of a design for a poster.",
            1000,
          ]}
          wrapper="span"
          speed={50}
          deletionSpeed={60}
          repeat={Infinity}
        />
      </div>
      <img src="/man.png" alt="" />
    </motion.div>
  );
};

export default Speech;
