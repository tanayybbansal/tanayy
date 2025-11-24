import { useState } from "react";
import aboutImg from "../assets/images/about.png";

function About() {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleReadMore = () => setIsExpanded(!isExpanded);

  return (
    <section
      id="About"
      className="snap-start min-h-screen px-6 sm:px-10 md:px-16 lg:px-32 bg-[#222831] text-white flex flex-col"
    >
      <hr className="border-t-[0.5px] border-[#00ADB5]/40 w-full" />

      {/* NOT EXPANDED VIEW */}
      {!isExpanded ? (
        <div className="mt-40 flex flex-col md:flex-row items-start justify-between gap-12 md:gap-20">
          
          {/* LEFT SIDE — Heading + Short Info */}
          <div className="md:w-1/2">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold">
              About <span className="text-[#00ADB5]">me</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl mt-6">
              I’m Tanay Bansal, a web wizard who turns coffee, curiosity, 
              and a pinch of chaos into interactive, jaw-dropping websites. 
              I juggle React, Tailwind, and UI/UX design like a caffeinated 
              octopus, creating interfaces that are slick, fast, and fun. 
              I break things just to fix them better, experiment endlessly, 
              craft experiences & create websites that feel alive and worth exploring.
            </p>

            <button
              onClick={toggleReadMore}
              className="mt-4 text-[#00ADB5] font-semibold hover:underline"
            >
              Read More
            </button>
          </div>

          {/* RIGHT SIDE — Image */}
          <div className="md:w-1/2 flex justify-center md:justify-end">
            <img
              src={aboutImg}
              alt="About Me"
              className="w-[260px] sm:w-[380px] md:w-[500px] lg:w-[650px] h-auto"
            />
          </div>

        </div>
      ) : (
        /* EXPANDED FULL VIEW */
        <div className="mt-40 w-full">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold">
            About <span className="text-[#00ADB5]">me</span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl leading-relaxed mt-6">
            Hey! I’m Tanay Bansal, a final-year BCA student  with a 
            passion for creating beautiful, functional, and interactive digital 
            experiences. My journey into web development started with curiosity — 
            learning HTML, CSS, and JavaScript, and gradually moving into React, 
            Tailwind, and UI/UX design. I love combining design thinking and coding 
            to build websites that are intuitive and visually appealing.
            <br /><br />
            Over the past year, I’ve explored No-Code tools like Webflow and Framer, 
            and dabbled in data analytics with Excel and Power BI, giving me a broader 
            perspective on problem-solving and data-driven decisions. I’ve worked on 
            projects like portfolio websites, SaaS landing pages, dashboards, and app 
            UI prototypes — each project helping me grow my skills and creativity.
            <br /><br />
            I’m curious, experimental, and always eager to learn new technologies. I 
            believe in creating work that leaves an impression and solves real-world 
            problems. When I’m not coding or designing, you’ll find me exploring tech 
            trends, tinkering with new tools, or just having fun while learning.
            <br /><br />
            Interested in seeing my work or collaborating? Scroll down to check my 
            projects, or drop me a message — let’s create something amazing together!
          </p>

          <button
            onClick={toggleReadMore}
            className="mt-6 text-[#00ADB5] font-semibold hover:underline"
          >
            Read Less
          </button>
        </div>
      )}
    </section>
  );
}

export default About;
