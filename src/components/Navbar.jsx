// function Navbar() {
//   return (
//     <nav className="fixed top-0 left-0 w-full bg-[#222831] text-white z-50">

//       <div className="fixed left-130 top-0 h-full w-[0.5px] bg-[#00ADB5]/40"></div>

//       <div className="flex items-center justify-between max-w-6xl mx-auto py-12">

//         <div className="text-3xl tracking-wide font-bold">
//            {/* <li ><a href="#">Tanay Bansal</a></li> */}
//           Tanay Bansal
//         </div>

//         <ul className="flex space-x-10">
//           <li><a href="#Home">Home</a></li>
//           <li><a href="#About">About</a></li>
//           <li><a href="#Projects">Projects</a></li>
//           <li><a href="#Contact">Contact</a></li>
//         </ul>

//       </div>

//       <hr className="border-t-[0.5px] border-[#00ADB5]/40" />
//     </nav>
//   );
// }

// export default Navbar;


function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-[#222831] text-white z-50">

      <div className="hidden md:block fixed left-[530px] top-0 h-full w-[0.5px] bg-[#00ADB5]/40"></div>

      <div className="flex items-center justify-between max-w-6xl mx-auto px-5 lg:px-0 py-8 md:py-12">

        <div className="text-2xl sm:text-3xl tracking-wide font-bold">
          Tanay Bansal
        </div>

        <ul className="hidden sm:flex space-x-6 md:space-x-10 text-base md:text-lg">
          <li><a href="#Home" className="hover:text-[#00ADB5]">Home</a></li>
          <li><a href="#About" className="hover:text-[#00ADB5]">About</a></li>
          <li><a href="#Projects" className="hover:text-[#00ADB5]">Projects</a></li>
          <li><a href="#Contact" className="hover:text-[#00ADB5]">Contact</a></li>
        </ul>

        <div className="sm:hidden text-3xl cursor-pointer">
          ☰
        </div>

      </div>

      <hr className="border-t-[0.5px] border-[#00ADB5]/40" />

    </nav>
  );
}

export default Navbar;

