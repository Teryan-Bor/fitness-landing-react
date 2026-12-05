import React, {useState, useEffect} from 'react';
import Logo from "@/assets/images/Logo.png";
import ActionButton from '@/utils/ActionButton';
import CustomLink from './Link';
import { navLinks, type SectionId } from '@/types/type';


// type Props = {}

const Navbar = () => {
  const [activeSection, setActiveSection] = useState<SectionId | null>(navLinks[0]?.id || null);

  const handleSetActive = (sectionId: SectionId) => {
    setActiveSection(sectionId);
  }
  
  return (
    <nav className='fixed top-0 h-auto bg-bg-primary w-full py-[10px] z-30'>
      <div className='mx-auto w-5/6 flex-between'>
        <div className='flex-between gap-20 w-full'>
          <div className=''>
            <img src={Logo} alt="Logo" />
          </div>
          <div className='flex-between w-full'>
            <div className='flex-between gap-8 text-sm'>
              {navLinks.map((link) => (
                <CustomLink section={link.id} activeSection={activeSection} onClick={handleSetActive}>
                  {link.label}
                </CustomLink>
              ))}
            </div>
            <div className="flex-between gap-8">
              <ActionButton variant="button">Sign In</ActionButton>
              <ActionButton to="contactus" variant="link">Become a member</ActionButton>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar