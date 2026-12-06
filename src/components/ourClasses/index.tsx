import React from 'react';
import {motion} from "framer-motion"
import Heading from '@/utils/Heading';
import ClassesSlider from './ClassesSlider';
import { baseMotion, slideLeft} from "@/utils/motionPresets";


type Props = {}

const OurClasses = (props: Props) => {
  return (
    <section id='ourclasses' className='w-full bg-amber-50 py-40'>
      <div className='mx-auto w-5/6'>
        <motion.div
          {...baseMotion}
          transition={{duration: 0.8}}
          variants={slideLeft}
          className="md:w-3/5">
          <Heading>OUR CLASSES</Heading>
          <p className="py-5 text-gray-700">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque.
          </p>
        </motion.div>
      </div>
      <div className="mt-10 w-full">
        <ClassesSlider />
      </div>
    </section>
  )
}

export default OurClasses