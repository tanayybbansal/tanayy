// import heroImg from "../assets/images/hero.png";
// import herooImg from "../assets/images/heroo.png";

// function Hero() {
//   return (
//     <section
//       id="Home"
//       className=" snap-start min-h-screen px-6 sm:px-10 md:px-16 lg:px-32
//                  flex flex-col md:flex-row items-center justify-between text-white font-poppins "
//     >

//       <div className="flex-1 flex items-center gap-6 md:gap-2">

//         <img
//           src={herooImg}
//           alt="Small Hero"
//           className="w-[90px] h-auto mt-20 md:mt-55"
//         />

//         <div className="space-y-3 mt-20 md:mt-15">
//           <h1 className="text-6xl sm:text-8xl font-bold ">CREATIVE</h1>
//           <h1 className="text-6xl sm:text-8xl font-bold">UI</h1>
//           <h1 className="text-6xl sm:text-8xl font-bold text-[#00ADB5]">
//             DESIGNER
//           </h1>

//           <div className="flex gap-4 mt-8 text-lg">
//             <button className="bg-[#00ADB5]  px-6 py-3 rounded-full font-semibold">
//               <a href="#Contact">Contact me</a>
//             </button>

//             <button className="bg-[#323840] px-6 py-3 rounded-full border border-gray-600 font-semibold ">
//               <a href="#Home"> Download CV</a> &nbsp;
//               <i class="fa-solid fa-download"></i>

//             </button>
//           </div>
//         </div>

//       </div>

//       <div className="flex-1 flex justify-center md:justify-end mt-10 md:mt-30">
//         <img
//           src={heroImg}
//           alt="Hero Main"
//           className="w-[450px] md:w-[520px] h-auto"
//         />
//       </div>

//     </section>
//   );
// }

// export default Hero;
import heroImg from "../assets/images/hero.png";
import heroooImg from "../assets/images/herooo.png";

function Hero() {
  return (
    <section
      id="Home"
      className="snap-start min-h-screen px-6 sm:px-10 md:px-16 lg:px-32
                 flex flex-col md:flex-row items-center justify-between text-white font-poppins "
    >

      <div className="flex-1 flex items-center gap-5 md:gap-4">

        <img
          src={heroooImg}
          alt="Small Hero"
          className="w-[70px] sm:w-[90px] h-auto mt-16 sm:mt-60 "
        />

        <div className="space-y-3 mt-16 sm:mt-20">
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold">CREATIVE</h1>
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold">UI 
             & UX</h1>
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold text-[#00ADB5]">
            DESIGNER
          </h1>

          <div className="flex gap-4 mt-5 text-base sm:text-lg">
            <button className="bg-[#00ADB5] px-6 py-3 rounded-full font-semibold hover:bg-[#02979f] transition">
              <a href="#Contact">Contact me</a>
            </button>

            <button className="bg-[#323840] px-6 py-3 rounded-full border border-gray-600 font-semibold hover:border-[#00ADB5] transition">
              <a href="#Home">Download CV</a>
              &nbsp; <i className="fa-solid fa-download"></i>
            </button>
          </div>
        </div>

      </div>

      <div className="flex-1 flex justify-center md:justify-end mt-0 md:mt-28">
        <img
          src={heroImg}
          alt="Hero Main"
          className="w-[250px] sm:w-[350px] md:w-[450px] lg:w-[550px] h-auto"
        />
      </div>

    </section>
  );
}

export default Hero;
