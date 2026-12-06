import React from 'react'
import {motion} from "framer-motion";
import ActionButton from "@/utils/ActionButton";
import Benefit from "./Benefit";
import BenefitsPageGraphic from "@/assets/images/BenefitsPageGraphic.png";
import Heading from "@/utils/Heading";
import { benefits } from '@/utils/benefitData';
import { baseMotion, slideLeft, slideRight, slideUp, withDelay } from "@/utils/motionPresets";

const Benefits = () => {
  return (
    <section id="benefits" className="mx-auto min-h-full w-5/6 py-20">
      <motion.div
        {...baseMotion}
        variants={slideLeft}
        transition={{duration: 0.5}}
        className="md:my-5 md:w-3/5">
        <Heading>MORE THAN JUST GYM</Heading>
        <p className="my-5 text-sm">
          We provide world class fitness equipment, trainers and classes to get you to your ultimate fintess goals with ease. We provide care into each and every member.
        </p>
      </motion.div>
      <motion.div className='mt-5 items-stretch justify-between gap-8 md:flex'>
        {benefits.map((benefit, index) => (
          <Benefit
            key={benefit.title}
            index={index}
            {...benefit}
          />
        ))}
      </motion.div>
      <motion.div className="mt-16 md:mt-28 md:flex item-center justify-between gap-20">
        <motion.div 
          {...baseMotion}
          transition={{duration: 0.5}}
          variants={slideLeft}
          className='flex-1'>
          <img className='mx-auto' src={BenefitsPageGraphic} alt="Benefits Page Graphic" />
        </motion.div>

        <motion.div
          {...baseMotion}
          transition={{duration: 0.5}}
          variants={slideRight}
          className='relative flex-1 items-center'>
          <div className='before:absolute hidden md:block before:-left-20 before:-top-20 before:z-[1] before:content-abstractwaves'>
            <Heading>
              MILLIONS OF HAPPY MEMBERS GETTING <span className="text-secondary">FIT</span>
            </Heading>
          </div>
          <div>
            <p className="my-5">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
            </p>
            <p className="mb-5">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
          <div className="relative flex flex-wrap mt-16 md:justify-start justify-center items-center gap-8">
            <ActionButton variant="button">
              Join Now
            </ActionButton>
            <div className="relative before:z-[-1] before:content-sparkles"></div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Benefits