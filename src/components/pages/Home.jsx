import { NavLink } from "react-router-dom";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const homeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".home",
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      tl.to(
        ".hero-bg-main",
        {
          scale: 1.25,
          y: 120,
          rotation: 3,
          ease: "none",
        },
        0,
      );

      tl.to(
        ".hero-bg-left",
        {
          x: -180,
          y: 180,
          rotation: -15,
          scale: 1.2,
          ease: "none",
        },
        0,
      );

      tl.to(
        ".hero-bg-right",
        {
          x: 180,
          y: 220,
          rotation: 12,
          scale: 1.25,
          ease: "none",
        },
        0,
      );

      tl.to(
        ".hero-content",
        {
          y: -180,
          opacity: 0,
          scale: 0.9,
          ease: "none",
        },
        0,
      );

      gsap.to(".hero-floating-one", {
        y: -25,
        rotation: 8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-floating-two", {
        y: 30,
        rotation: -10,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, homeRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="home" ref={homeRef}>
      <div className="hero-3d-scene">
        <div className="hero-bg-main">
          <img
            src="https://image.tmdb.org/t/p/original/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg"
            alt=""
          />
        </div>

        <div className="hero-bg-left">
          <img
            src="https://image.tmdb.org/t/p/original/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg"
            alt=""
          />
        </div>

        <div className="hero-bg-right">
          <img
            src="https://image.tmdb.org/t/p/original/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg"
            alt=""
          />
        </div>

        <div className="hero-floating-one"></div>
        <div className="hero-floating-two"></div>
      </div>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-small-text">WELCOME TO THE MOVIE WORLD</p>

        <h1>
          Movies That
          <span> Feel Different.</span>
        </h1>

        <p className="hero-description">
          Discover unforgettable stories, legendary characters and movies worth
          watching again.
        </p>

        <NavLink to="/movie" className="explore-btn">
          Explore Movies
        </NavLink>
      </div>

      <div className="scroll-text">SCROLL TO EXPLORE</div>
    </section>
  );
};

export default Home;
