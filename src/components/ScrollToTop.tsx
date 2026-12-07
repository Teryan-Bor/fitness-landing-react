import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisisbility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisisbility);
    return () => window.removeEventListener("scroll", toggleVisisbility)
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  };

  return isVisible && (
    <button
      onClick={scrollToTop}
      className="cursor-pointer fixed bottom-8 right-8 z-50 p-3 rounded-full bg-secondary text-white shadow-md animate hover:bg-amber-800"
      aria-label="Scroll to top"
    >
      <FaArrowUp />
    </button>
  )
}

export default ScrollToTop