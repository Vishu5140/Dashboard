import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setRole } from "../features/Role/roleslice";
import gsap from "gsap";

const Navbar = () => {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.role.role);
  const navRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Nav items animation
      gsap.from(".nav-item", {
        y: -3,
        stagger: 0.08,
        duration: 0.6,
        ease: "power3.out",
      });

      // Logo animation (extra premium feel)
      gsap.from(logoRef.current, {
        scale: 0.6,
        duration: 0.8,
        ease: "back.out(1.7)",
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 
      bg-linear-to-r from-[#0f172a]/80 via-[#020617]/80 to-[#0f172a]/80
      backdrop-blur-xl border-b border-white/10 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
        
        {/* LOGO */}
        <h1
          ref={logoRef}
          className="text-lg font-semibold nav-item tracking-wide text-white hover:scale-105 transition"
        >
          💰 FinanceApp
        </h1>

        {/* NAV LINKS */}
        <div className="flex gap-5 items-center">
          
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-item ${
                isActive ? "text-cyan-400" : "text-gray-300"
              } hover:text-cyan-300 hover:scale-105 transition`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `nav-item ${
                isActive ? "text-blue-500" : "text-gray-300"
              } hover:text-white hover:scale-105 transition`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/transactions"
            className={({ isActive }) =>
              `nav-item ${
                isActive ? "text-blue-500" : "text-gray-300"
              } hover:text-white hover:scale-105 transition`
            }
          >
            Transactions
          </NavLink>

           <NavLink
            to="/insight"
            className={({ isActive }) =>
              `nav-item ${
                isActive ? "text-blue-500" : "text-gray-300"
              } hover:text-white hover:scale-105 transition`
            }
          >
            Insights
          </NavLink>
           <NavLink
            to="/chart"
            className={({ isActive }) =>
              `nav-item ${
                isActive ? "text-blue-500" : "text-gray-300"
              } hover:text-white hover:scale-105 transition`
            }
          >
            charts
          </NavLink>

          {/* ROLE SWITCH */}
          <select
            value={role}
            onChange={(e) => dispatch(setRole(e.target.value))}
            className="nav-item bg-white/5 cursor-pointer border border-white/10 px-2 py-1 rounded-md text-sm text-gray-200 hover:bg-white/10 transition"
          >
            <option value="viewer" className="cursor-pointer">Viewer</option>
            <option value="admin"  className="cursor-pointer">Admin</option>
          </select>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;