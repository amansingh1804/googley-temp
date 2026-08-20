"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function ScrollLine() {
  // Directly track page window scroll
  const { scrollYProgress } = useScroll();

  // Smooth path length progress mapped to page scroll starting from top
  const pathLength = useTransform(scrollYProgress, [0, 0.92], [0, 1]);

  return (
    <div
      className="absolute left-0 right-0 top-0 pointer-events-none z-0 overflow-hidden"
      style={{ bottom: "100px" }} // Stops cleanly before the footer
    >
      <svg
        className="w-full h-full pointer-events-none"
        viewBox="0 0 1000 3600"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="acid-line-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Thick single-line scroll path, behind elements (z-0), 50% opacity (opacity="0.5") */}
        <motion.path
          d="M 850 40
             C 920 200, 880 360, 780 480
             C 680 600, 850 760, 880 900
             C 910 1060, 200 1180, 150 1380
             C 100 1580, 320 1700, 500 1830
             C 620 1940, 740 1940, 740 2030
             C 740 2120, 620 2120, 500 2030
             C 380 1940, 260 1940, 260 2030
             C 260 2120, 380 2120, 500 2030
             C 620 1940, 850 2230, 880 2430
             C 910 2630, 200 2780, 120 2980
             C 50 3180, 420 3380, 500 3540"
          stroke="var(--acid, #B6F64A)"
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#acid-line-glow)"
          opacity="0.25"
          style={{
            pathLength,
          }}
        />
      </svg>
    </div>
  );
}
