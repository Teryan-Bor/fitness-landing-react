import ActionButton from "@/utils/ActionButton";
import React from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { sponsorImages } from "@/utils/sponsorImages";
import HomePageText from "@/assets/images/HomePageText.png";
import HomePageGraphic from "@/assets/images/HomePageGraphic.png";
import { baseMotion, slideLeft, slideRight, slideUp, withDelay } from "@/utils/motionPresets";

type Props = {};

const Home = () => {
  return (
    <section id="home" className="mt-40 gap-16 bg-gray-20 py-10 md:h-full md:pb-0">
      <div className="mx-auto w-5/6 item-center jsutify-center md:flex md:h-5/6">
        <div className="z-10 mt-32 md:basis-3/5">
          <motion.div
            {...baseMotion}
            transition={{ duration: 0.5 }}
            variants={slideLeft}
            className="md:-mt-20"
          >
            <div className="relative">
              <div className="before:absolute before:-top-20 before:-left-20 before:z-[-1] before:content-evolvetext"
              >
                <img src={HomePageText} alt="home-page" />
              </div>
            </div>
            <p className="mt-8 text-sm">
              Unrivaled Gym. Unparalleled Training Fitness Classes. World Class
              Studios to get the Body Shapes That you Dream of.. Get Your Dream
              Body Now.
            </p>
          </motion.div>

          <motion.div
            {...baseMotion}
            transition={{ delay: 0.2, duration: 0.5 }}
            variants={slideLeft}
            className="mt-8 flex items-center gap-8"
          >
            <ActionButton to="contactus" variant="link">
              Join Now
            </ActionButton>
            <ActionButton 
              to="contactus"
              variant="link"
              className="animate bg-transparent text-primary cursor-pointer hover:text-amber-800"
            >
              Learn More
            </ActionButton>
          </motion.div>
        </div>

        <motion.div
            {...baseMotion}
            transition={{duration: 0.5}}
            variants={slideRight}
            className='flex basis-3/5 justify-center md:z-10 md:ml-40 md:mt-16'
          >
            <img src={HomePageGraphic} alt="page-graphic" />
        </motion.div>
      </div>

      <div className="h-[150] w-full bg-bg-primary py-10">
        <div className="mx-auto w-5/6 flex item-center justify-between gap-8 ">
          {sponsorImages.map((image, index) => (
            <motion.div
              key={index}
              {...baseMotion}
              variants={slideUp}
              transition={withDelay(index)}
            >
              <img src={image.src} alt={image.alt} />
            </motion.div>
          ) )}
        </div>
      </div>
    </section>
  );
};

export default Home;
