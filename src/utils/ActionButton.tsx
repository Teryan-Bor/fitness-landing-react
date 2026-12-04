import React from 'react';
import type { SectionId } from '@/types/type';
import {Link} from "react-scroll"

type Props = {
  children: React.ReactNode;
  to?: SectionId;
  variant: "link" | "button";
}

const ActionButton = ({children, to, variant}: Props) => {
  return variant === "link" && to ? (
    <Link to = {to} className='rounded-md bg-member-primary px-10 py-2 text-black cursor-pointer animate hover:bg-member-secondary hover:text-amber-50'>
      {children}
    </Link>
  ) : (
    <button className='rounded-md bg-primary border-3 px-10 py-2 text-black cursor-pointer animate hover:bg-secondary hover:text-amber-50'>
      {children}
    </button>
  )
}

export default ActionButton