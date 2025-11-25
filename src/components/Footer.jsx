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

      <div className="flex justify-center gap-10 text-lg mb-6 mt-15">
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
      <div className="flex justify-center gap-6 text-2xl mb-6">
        <a href="tanayybansal@gmail.com" className="hover:text-[#00ADB5] transition">
          <i class="fa-solid fa-envelope-circle-check"></i>
        </a>
         <a href="https://www.linkedin.com/in/tanay-bansal-146522290?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="hover:text-[#00ADB5] transition">
          <i class="fa-brands fa-linkedin"></i>
        </a>
        <a href="https://www.instagram.com/tanayb_?igsh=MXFudXNtNGJkdzl5aw==" className="hover:text-[#00ADB5] transition">
          <i class="fa-brands fa-instagram"></i>
        </a>
        <a href="https://github.com/tanayybbansal" className="hover:text-[#00ADB5] transition">
          <i class="fa-brands fa-github"></i>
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
