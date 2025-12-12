import { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "../assets/logotp.svg";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-transparent h-[74px] px-7 box-border"
      role="banner"
    >
      {/* Logo (left) */}
      <div className="absolute left-7 top-1/2 -translate-y-1/2 z-50 flex items-center">
        <NavLink to="/" onClick={() => setOpen(false)} className="inline-block">
          <img
            src={Logo}
            alt="Logo"
            className="h-[34px] md:h-[42px] w-auto block"
          />
        </NavLink>
      </div>

      {/* Inner container (centered, nav on right) */}
      <div className="w-full max-w-[1200px] mx-auto h-full px-7 flex items-center justify-end gap-4 box-border">
        {/* Hamburger: visible on small screens only */}
        <button
          className="inline-flex items-center justify-center p-2 md:hidden text-white bg-transparent border-0 cursor-pointer rounded-md focus:outline-none focus:ring-4 focus:ring-[rgba(100,150,255,0.22)]"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((s) => !s)}
        >
          <svg
            className="menu-icon"
            viewBox="0 0 24 24"
            width="26"
            height="26"
            aria-hidden="true"
            focusable="false"
          >
            <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line
                className="transition-transform duration-200"
                x1="3"
                y1="6"
                x2="21"
                y2="6"
              />
              <line
                className="transition-opacity duration-200"
                x1="3"
                y1="12"
                x2="21"
                y2="12"
              />
              <line
                className="transition-transform duration-200"
                x1="3"
                y1="18"
                x2="21"
                y2="18"
              />
            </g>
          </svg>
        </button>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-[2.4rem]"
          role="navigation"
          aria-label="Main navigation"
        >
          <NavLink
            to="/"
            end
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `no-underline font-[\"Darker Grotesque\",sans-serif] text-[2rem] leading-none px-2 py-1 rounded-md transition-transform duration-150 ${
                isActive ? "text-[#FFD54A]" : "text-[rgba(255,255,255,0.95)] hover:opacity-95"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/buy"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `no-underline font-[\"Darker Grotesque\",sans-serif] text-[2rem] leading-none px-2 py-1 rounded-md transition-transform duration-150 ${
                isActive ? "text-[#FFD54A]" : "text-[rgba(255,255,255,0.95)] hover:opacity-95"
              }`
            }
          >
            Buy
          </NavLink>

          <NavLink
            to="/sell"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `no-underline font-[\"Darker Grotesque\",sans-serif] text-[2rem] leading-none px-2 py-1 rounded-md transition-transform duration-150 ${
                isActive ? "text-[#FFD54A]" : "text-[rgba(255,255,255,0.95)] hover:opacity-95"
              }`
            }
          >
            Sell
          </NavLink>

          <NavLink
            to="/trade"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `no-underline font-[\"Darker Grotesque\",sans-serif] text-[2rem] leading-none px-2 py-1 rounded-md transition-transform duration-150 ${
                isActive ? "text-[#FFD54A]" : "text-[rgba(255,255,255,0.95)] hover:opacity-95"
              }`
            }
          >
            Trade
          </NavLink>
        </nav>

        {/* Mobile nav (dropdown) */}
        <nav
          role="navigation"
          aria-label="Mobile navigation"
          className={`md:hidden absolute top-[calc(100%+6px)] left-0 right-0 bg-black/80 backdrop-blur-md flex flex-col gap-0 p-3 origin-top transform transition-all duration-200 rounded-b-lg ${
            open ? "scale-y-100 opacity-100 pointer-events-auto" : "scale-y-0 opacity-0 pointer-events-none"
          }`}
          style={{ transformOrigin: "top" }}
        >
          {/* Mobile links (full width) */}
          <NavLink
            to="/"
            end
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `w-full text-left font-[\"Darker Grotesque\",sans-serif] text-[1.2rem] px-4 py-3 rounded-md transition-opacity ${
                isActive ? "text-[#FFD54A]" : "text-[rgba(255,255,255,0.95)] hover:opacity-95"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/buy"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `w-full text-left font-[\"Darker Grotesque\",sans-serif] text-[1.2rem] px-4 py-3 rounded-md transition-opacity ${
                isActive ? "text-[#FFD54A]" : "text-[rgba(255,255,255,0.95)] hover:opacity-95"
              }`
            }
          >
            Buy
          </NavLink>

          <NavLink
            to="/sell"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `w-full text-left font-[\"Darker Grotesque\",sans-serif] text-[1.2rem] px-4 py-3 rounded-md transition-opacity ${
                isActive ? "text-[#FFD54A]" : "text-[rgba(255,255,255,0.95)] hover:opacity-95"
              }`
            }
          >
            Sell
          </NavLink>

          <NavLink
            to="/trade"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `w-full text-left font-[\"Darker Grotesque\",sans-serif] text-[1.2rem] px-4 py-3 rounded-md transition-opacity ${
                isActive ? "text-[#FFD54A]" : "text-[rgba(255,255,255,0.95)] hover:opacity-95"
              }`
            }
          >
            Trade
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
