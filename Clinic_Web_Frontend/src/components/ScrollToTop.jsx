import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // Instantly reset scroll position to top
  }, [pathname]);

  return null; // No visual rendering needed
};

export default ScrollToTop;
