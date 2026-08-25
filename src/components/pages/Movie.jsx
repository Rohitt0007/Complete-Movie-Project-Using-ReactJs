import { useEffect, useRef } from "react";
import { useLoaderData } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Card from "../UI/Card";
import Back from "../common/Back";

gsap.registerPlugin(ScrollTrigger);

const Movie = () => {
  const movieApi = useLoaderData();
  const movieRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".movie-header", {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      });

      gsap.from(".movie-item", {
        y: 100,
        opacity: 0,
        rotateX: 12,
        scale: 0.9,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".movie-container",
          start: "top 85%",
        },
      });

      gsap.to(".movie-background-text", {
        y: 180,

        scrollTrigger: {
          trigger: ".movie-page",
          start: "top top",
          end: "bottom top",
          scrub: 2,
        },
      });
    }, movieRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="movie-page" ref={movieRef}>
      <div className="movie-background-text">MOVIES</div>

      <div className="movie-header">
        <p>DISCOVER YOUR NEXT</p>
        <h1>Movie Collection</h1>
      </div>
      
      <Back />
      
      <ul className="movie-container">
        {movieApi?.Search?.map((item) => (
          <li className="movie-item" key={item.imdbID}>
            <Card item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Movie;
