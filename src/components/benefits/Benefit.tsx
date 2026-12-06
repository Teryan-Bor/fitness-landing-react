import React from 'react';
import {motion} from "framer-motion";
import { type BenefitType } from '@/types/type';
import ActionButton from '@/utils/ActionButton';
import { baseMotion, slideLeft, slideRight, slideUp, withDelay } from "@/utils/motionPresets";

type BenefitProps = BenefitType & {index: number};

const Benefit = ({icon, title, description, index}: BenefitProps) => {
  return (
    <motion.div
      {...baseMotion}
      variants={slideUp}
      transition={withDelay(index)}
      className='mt-5 rounded-md border-2 border-gray-100 px-5 py-16 text-center flex flex-col justify-between '>
      <div className='mb-4 flex justify-center'>
        <div className='rounded-full border-2 border-gray-100 bg-amber-100 p-4'>
          {icon}
        </div>
      </div>
      <h4 className='font-bold'>{title}</h4>
      <p className='my-3 flex-1'>{description}</p>
      <ActionButton className='animate text-sm font-bold text-member-primary underline cursor-pointer hover:text-primary' variant="link" to="contactus">
        Learn More
      </ActionButton>
    </motion.div>
  )
}

export default Benefit