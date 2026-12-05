import React, { useState, useEffect } from "react";
import Logo from "@/assets/images/Logo.png";
import ActionButton from "@/utils/ActionButton";
import CustomLink from "./Link";
import { navLinks, type SectionId } from "@/types/type";
import useMediaQuery from "@/hooks/useMediaQuery";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

// type Props = {}

const Navbar = () => {
  const [activeSection, setActiveSection] = useState<SectionId | null>(
    navLinks[0]?.id || null,
  );

  const [isTopPage, setIsTopPage] = useState<boolean>(true);
  const [isMenuToggled, setIsMenuToggled] = useState<boolean>(false);

  const isAboveMediaScreen = useMediaQuery("(min-width: 1120px)");

  const navbarBg = isTopPage ? "" : "bg-nav-bg drop-shadow";

  useEffect(() => {
    const handleScroll = () => {
      setIsTopPage(window.scrollY < 50);

      for (const { id } of navLinks) {
        const element = document.getElementById(id);
        if (!element) continue;

        const offsetTop = element.offsetTop;
        const offsetBottom = offsetTop + element.offsetHeight;

        // * didnt get this part
        if (
          window.scrollY >= offsetTop - 100 &&
          window.scrollY < offsetBottom - 100
        ) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSetActive = (sectionId: SectionId) => {
    setActiveSection(sectionId);
  };

  return (
    <nav
      className={`${navbarBg} ${isTopPage ? "py-10" : "py-4"} animate fixed top-0 h-auto bg-bg-primary w-full z-30`}
    >
      <div className="mx-auto w-5/6 flex-between">
        <div className="flex-between gap-20 w-full">
          <div className="">
            <img src={Logo} alt="Logo" />
          </div>
          {isAboveMediaScreen ? (
            <div className="flex-between w-full">
              <div className="flex-between gap-8 text-sm">
                {navLinks.map(({id, label}) => (
                  <CustomLink
                    key={id}
                    section={id}
                    activeSection={activeSection}
                    onClick={() => handleSetActive(id)}
                  >
                    {label}
                  </CustomLink>
                ))}
              </div>
              <div className="flex-between gap-8">
                <ActionButton variant="button">Sign In</ActionButton>
                <ActionButton to="contactus" variant="link">
                  Become a member
                </ActionButton>
              </div>
            </div>
          ) : (
            <>
              <button
                className="rounded-full bg-amber-400 p-2 animate"
                onClick={() => setIsMenuToggled((prev) => !prev)}
              >
                <Bars3Icon className="h-6 w-6 text-white animate" />
              </button>
              {/* Mobile menu */}
              {!isAboveMediaScreen && isMenuToggled && (
                <div className="fixed top-0 h-screen right-0 z-40 w-[300px] bg-white drop-shadow-xl animation">
                  <div className="flex justify-end p-6">
                    <button
                      onClick={() => setIsMenuToggled(false)}
                    >
                      <XMarkIcon className="h-7 w-7 text-gray-600 animate" />
                    </button>
                  </div>

                  <div className="ml-[20%] flex flex-col gap-10 text-xl">
                    {navLinks.map(({id, label}) => (
                      <CustomLink
                        key={id}
                        section={id}
                        onClick={id => {
                          setActiveSection(id)
                          setIsMenuToggled(false)
                        }}
                        activeSection={activeSection}
                      >
                        {label}
                      </CustomLink>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
