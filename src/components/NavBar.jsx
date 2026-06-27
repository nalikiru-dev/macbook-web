import React, { useEffect, useRef, useState } from "react";
import { navLinks } from "../constants";

const panels = {
  Store: [["Shop All", "Featured", "Offers"], ["Financing", "Trade In"]],
  Mac: [
    [
      "Explore All Mac",
      "MacBook Neo",
      "MacBook Air",
      "MacBook Pro",
      "iMac",
      "Mac mini",
      "Mac Studio",
      "Displays",
    ],
    ["Shop Mac", "Mac Accessories", "Apple Trade In", "Financing", "Personal Setup"],
    [
      "Mac Support",
      "AppleCare",
      "macOS 27 Preview",
      "Apple Intelligence",
      "Apps by Apple",
      "Better with iPhone",
      "iCloud+",
    ],
  ],
  iPhone: [
    ["Explore All iPhone", "iPhone 17 Pro", "iPhone Air", "iPhone 17", "iPhone 16"],
    ["Shop iPhone", "iPhone Accessories", "Apple Trade In", "Carrier Deals", "Financing"],
    ["iPhone Support", "AppleCare", "iOS 27 Preview", "Apple Intelligence", "iPhone Privacy"],
  ],
  Watch: [["Explore All Watch", "Series 10", "Watch SE"], ["Bands", "Accessories"]],
  Vision: [["Vision Pro", "Vision Accessories"], ["Support"]],
  AirPods: [["AirPods Pro", "AirPods 3", "Accessories"], ["Support"]],
  "Tv & Home": [["Apple TV 4K", "HomePod", "Accessories"], ["Bundles"]],
  Entertainment: [["Apple Music", "Apple TV+", "Arcade"]],
  Accessories: [["Cases", "Chargers", "Adapters"]],
  Support: [["Contact Support", "Service Options", "Manuals"]],
};

const NavBar = () => {
  const [hovered, setHovered] = useState(null);
  const headerRef = useRef(null);
  const lastHoveredRef = useRef(null);
  const hideTimeout = useRef(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    const update = () => setHeaderHeight(headerRef.current?.offsetHeight || 0);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    return () => {
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
    };
  }, []);

  const clearHide = () => {
    if (hideTimeout.current) {
      clearTimeout(hideTimeout.current);
      hideTimeout.current = null;
    }
  };

  const scheduleHide = (delay = 120) => {
    clearHide();
    hideTimeout.current = setTimeout(() => {
      setHovered(null);
      lastHoveredRef.current = null;
      hideTimeout.current = null;
    }, delay);
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-50  bg-black/70">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-3 text-sm font-medium text-white/80 md:px-6">
        <img src="/logo.svg" alt="Apple logo" className="h-6 w-auto" />

        <ul className="flex items-center gap-1">
          {navLinks.map(({ label }) => (
            <li
              key={label}
              className="relative"
              onMouseEnter={() => {
                clearHide();
                setHovered(label);
                lastHoveredRef.current = label;
              }}
              onFocus={() => {
                clearHide();
                setHovered(label);
                lastHoveredRef.current = label;
              }}
              onMouseLeave={() => {
                scheduleHide();
              }}
            >
              <a className="nav-link" href={`#${label}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button className="icon-button" type="button">
            <img src="/search.svg" alt="Search" className="h-5 w-5" />
          </button>
          <button className="icon-button" type="button">
            <img src="/cart.svg" alt="Cart" className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* overlay that blurs content below header when a panel is open */}
      <div
        className={`mega-overlay ${hovered ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        style={{ top: headerHeight + "px", height: `calc(100vh - ${headerHeight}px)` }}
        aria-hidden={!hovered}
        onMouseEnter={() => {
          clearHide();
          if (lastHoveredRef.current) setHovered(lastHoveredRef.current);
        }}
        onMouseLeave={() => scheduleHide()}
      />

      {/* full-width panel container */}
      <div
        className={`mega-panel ${hovered ? "translate-y-0 opacity-100 pointer-events-auto" : "-translate-y-2 opacity-0 pointer-events-none"}`}
        style={{ top: headerHeight + "px" }}
        onMouseEnter={() => {
          clearHide();
          if (lastHoveredRef.current) setHovered(lastHoveredRef.current);
        }}
        onMouseLeave={() => scheduleHide()}
      >
        <div className="mx-auto w-full max-w-[1200px]  px-6 py-6">
          {hovered && panels[hovered] ? (
            <div className="grid grid-cols-3 gap-6 text-sm text-white/80 bg-black/90 rounded-md p-6">
              {panels[hovered].map((col, i) => (
                <div key={i} className="space-y-3">
                  {col.map((item, idx) => (
                    <a key={idx} href="#" className="block rounded-md px-1.5 py-1 hover:text-white">
                      {item}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
};

export default NavBar;