import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import LocomotiveScroll from "locomotive-scroll";
import transaction from "../assets/transaction.mp4";
const Home = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const scroll = new LocomotiveScroll({
      el: containerRef.current,
      smooth: true,
    });

    const ctx = gsap.context(() => {
      
      gsap.from(".hero-title", {
        y: 100,
        duration: 1.2,
        ease: "power4.out",
      });

      gsap.from(".hero-subtitle", {
        y: 140,
        delay: 0.2,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".card", {
        y: 60,
        stagger: 0.15,
        delay: 0.4,
        duration: 0.9,
        ease: "power3.out",
      });

    }, containerRef);

    return () => {
      scroll.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-scroll-container
      className="bg-[#0B0F19] text-white"
    >
      
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src={transaction} type="video/mp4" />
        </video>

        <div className="absolute top-0 left-0 w-full h-full "></div>

        <div className="relative z-20">
          <h1 className="hero-title text-5xl md:text-7xl font-bold leading-tight">
            Smart Finance <span className="text-blue-500">Dashboard</span>
          </h1>

          <p className="hero-subtitle mt-6 text-red-500 text-semibold max-w-xl mx-auto">
            Track your income, monitor expenses, and gain insights into your
            financial health — all in one place.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;