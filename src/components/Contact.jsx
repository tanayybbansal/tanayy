import contactImg from "../assets/images/contact.png";
import heroooImg from "../assets/images/herooo.png";

function Contact() {
  return (
    <section
      id="Contact"
      className="snap-start min-h-screen bg-[#222831] px-8 md:px-20 py-20"
    >
      <hr className="border-t-[0.5px] border-[#00ADB5]/40 w-full mb-16" />

      <div className="flex flex-col lg:flex-row justify-between items-start gap-80">

        <div className="lg:w-1/2 w-full text-center lg:text-left">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-semibold leading-tight">
            Got a project in <br />
            <span className="text-[#00ADB5]">mind?</span>
          </h2>

          <div className="flex justify-center lg:justify-start items-center gap-0 mt-0 lg:ml-20">
            <img
              src={heroooImg}
              alt="Hero"
              className="w-[70px] sm:w-[90px] h-auto rotate-[210deg] scale-x-[-1]"
            />

            <img
              src={contactImg}
              alt="Contact"
              className="w-[180px] sm:w-[300px] h-auto"
            />
          </div>
        </div>

        <div className="lg:w-1/2 w-full bg-[#1F242C] p-10 rounded-3xl shadow-xl">
          
          {/* ⭐ WORKING FORM */}
          <form 
            action="https://api.web3forms.com/submit"
            method="POST"
            className="flex flex-col gap-5"
          >
            {/* REQUIRED HIDDEN KEY */}
            <input 
              type="hidden" 
              name="access_key" 
              value="fa6b5d05-bf07-4fa5-a341-aa9d806fa057" 
            />

            <div>
              <label className="text-lg mb-1 block text-gray-300">Your Name</label>
              <input
                name="name"
                type="text"
                placeholder="Tanay Bansal"
                className="w-full p-4 rounded-2xl bg-[#2A3038] text-gray-200 
                placeholder-gray-400 outline-none border border-gray-700
                focus:border-[#00ADB5] transition"
                required
              />
            </div>

            <div>
              <label className="text-lg mb-2 block text-gray-300">Your Email</label>
              <input
                name="email"
                type="email"
                placeholder="tanayybansal@gmail.com"
                className="w-full p-4 rounded-2xl bg-[#2A3038] text-gray-200 
                placeholder-gray-400 outline-none border border-gray-700
                focus:border-[#00ADB5] transition"
                required
              />
            </div>

            <div>
              <label className="text-lg mb-2 block text-gray-300">Your Message</label>
              <textarea
                name="message"
                placeholder="Hey! Want to connect..."
                rows="6"
                className="w-full p-4 rounded-2xl bg-[#2A3038] text-gray-200 
                placeholder-gray-400 outline-none border border-gray-700
                focus:border-[#00ADB5] transition resize-none"
                required
              ></textarea>
            </div>

            <button
              className="flex items-center gap-3 w-fit bg-[#00ADB5]  
              font-semibold px-8 py-4 rounded-full text-lg shadow-lg 
              hover:bg-[#02979f] transition active:scale-95"
            >
              Send Message
              <i className="fa-solid fa-paper-plane text-xl"></i>
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;
