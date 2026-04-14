import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Utility component that resets the scroll position to the top of the page
 * whenever the URL path changes. 
 * Place this inside the <Router> but outside <Routes>.
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
