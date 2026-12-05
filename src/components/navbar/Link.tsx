import React from 'react';
import {Link} from 'react-scroll';
import type { SectionId } from '@/types/type';

type Props = {
  section: SectionId;
  children: React.ReactNode;
  onClick: (sectionId: SectionId) => void;
  activeSection: SectionId | null;
}

const CustomLink = ({section, children, onClick, activeSection}: Props) => {
  const isActive = activeSection === section;
  
  return (
    <Link
      to={section}
      onClick={() => onClick(section)}
      className={`animate text-gray-700 hover:text-primary cursor-pointer capitalize ${isActive ? "text-secondary" : ""}`}
    >
      {children}
    </Link>
  )
}

export default CustomLink