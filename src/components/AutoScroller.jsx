"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

// Helper function to interpolate between two colors
const interpolateColor = (color1, color2, factor) => {
  const c1 = parseInt(color1.slice(1), 16);
  const c2 = parseInt(color2.slice(1), 16);

  const r1 = (c1 >> 16) & 0xff,
    g1 = (c1 >> 8) & 0xff,
    b1 = c1 & 0xff;
  const r2 = (c2 >> 16) & 0xff,
    g2 = (c2 >> 8) & 0xff,
    b2 = c2 & 0xff;

  const r = Math.round(r1 + (r2 - r1) * factor);
  const g = Math.round(g1 + (g2 - g1) * factor);
  const b = Math.round(b1 + (b2 - b1) * factor);

  return `rgb(${r}, ${g}, ${b})`;
};

const AutoScroller = ({ heading, items }) => {
  const sliderRef = useRef(null);
  const containerRef = useRef(null);
  const directionRef = useRef(1); // 1 for forward, -1 for backward
  const isPausedRef = useRef(false);

  const handleScroll = () => {
    const slider = sliderRef.current;
    if (!slider || isPausedRef.current) return;

    slider.scrollLeft += directionRef.current;

    const maxScroll = slider.scrollWidth - slider.clientWidth;

    // Reverse direction at boundaries
    if (slider.scrollLeft === 0) {
      directionRef.current = 1;
    } else if (slider.scrollLeft + 1 >= maxScroll) {
      directionRef.current = -1;
    }
  };

  const handleColorTransition = () => {
    const container = containerRef.current;
    if (!container) return;

    const color1 = "#061C34";
    const color2 = "#EDEDED";

    // Calculate transition factor (0 -> 1 -> 0 over 30 seconds for smoother transition)
    const factor =
      (Math.sin(((Date.now() % 30000) / 30000) * Math.PI * 2) + 1) / 2;

    const interpolatedColor = interpolateColor(color1, color2, factor);
    container.style.backgroundColor = interpolatedColor;
  };

  useEffect(() => {
    const scrollInterval = setInterval(handleScroll, 16); // Approx. 60 FPS
    const colorInterval = setInterval(handleColorTransition, 50); // Smooth color transition

    return () => {
      clearInterval(scrollInterval);
      clearInterval(colorInterval);
    };
  }, [items]);

  const handlePause = () => {
    isPausedRef.current = true;
  };

  const handleResume = () => {
    isPausedRef.current = false;
  };

  return (
    <section className="py-16 bg-white">
      <h2 className="text-4xl font-bold text-center mt-10 mb-10">{heading}</h2>
      <div
        ref={containerRef}
        className="w-full mx-auto rounded-md py-8 px-4 overflow-hidden transition-colors duration-500"
      >
        <div
          ref={sliderRef}
          className="flex gap-4 overflow-x-scroll scrollbar-hide"
          onMouseEnter={handlePause}
          onMouseLeave={handleResume}
          onTouchStart={handlePause}
          onTouchEnd={handleResume}
        >
          {items.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center"
              style={{
                flex: "0 0 calc(25% - 1rem)", // 4 items per row on larger screens
              }}
            >
              <div className="w-[300px] h-[200px] mb-4 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="rounded-md object-contain"
                />
              </div>
              {/* <Link href={item.url} target="_blank" rel="noopener noreferrer"> */}
              <p className="text-lg text-white hover:underline">{item.name}</p>
              {/* </Link> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AutoScroller;
