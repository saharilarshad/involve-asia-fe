"use client"

import ContentPage from "@/components/ContentPage";
import TopBanner from "@/components/TopBanner";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

export default function Home() {
  const [isSticky, setIsSticky] = useState(false);

  const contentRef = useRef<HTMLDivElement>(null);

  // Measure TopBanner height after layout
  // useLayoutEffect(() => {
  //   if (topBannerRef.current) {
  //     setTopBannerHeight(topBannerRef.current.offsetHeight);
  //   }
  // }, []);


  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return;
      const top = contentRef.current.getBoundingClientRect().top;
      setIsSticky(top <= 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <>

      <TopBanner />
      <div
        ref={contentRef}
        className={`w-full z-50 transition-all duration-300 ${isSticky ? "sticky top-0 left-0 right-0" : "relative"
          }`}
      >

        <ContentPage />
      </div>

      {isSticky && (
        <div className="h-[600px]" />
      )}

    </>
  );
}
