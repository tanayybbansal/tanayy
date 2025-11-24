import musicImg from "../assets/images/music.png";

function Footer() {
  return (
    <section className="snap-start py-10 bg-[#222831] text-center text-white">
      
      <div className="relative w-full flex justify-center">
        <hr className="border-t-[0.5px] border-[#00ADB5]/40 w-full" />
      
        {/* Doodle Overlay */}
        <img
          src={musicImg}
          alt="doodle"
          className=" w-[70px] sm:w-[100px] h-auto absolute -top-9 left-330 -translate-x-1/2 w-20 rotate-330deg pointer-events-none "
        />
      </div>

      <div className="flex justify-center gap-10 text-xl mb-6 mt-15">
        <a href="#Home" className="hover:text-[#00ADB5] transition">
          <i className="fa-solid fa-house"></i> Home
        </a>

        <a href="#About" className="hover:text-[#00ADB5] transition">
          <i className="fa-solid fa-user-astronaut"></i> About me
        </a>

        <a href="#Contact" className="hover:text-[#00ADB5] transition">
          <i className="fa-solid fa-phone"></i> Contact
        </a>
      </div>
      <div className="flex justify-center gap-6 text-3xl mb-6">
         <a href="_blank" className="hover:text-[#00ADB5] transition">
          <i class="fa-brands fa-linkedin"></i>
        </a>
        <a href="_blank" className="hover:text-[#00ADB5] transition">
          <i class="fa-brands fa-instagram"></i>
        </a>
        <a href="_blank" className="hover:text-[#00ADB5] transition">
          <i class="fa-brands fa-twitter"></i>
        </a>
      </div>

      <div className="text-lg text-gray-300">
        Designed & Developed by{" "}
        <span className="text-[#00ADB5] font-semibold">Tanay Bansal</span>
        
      </div>

    </section>
  );
}

export default Footer;
