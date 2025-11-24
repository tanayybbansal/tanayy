import projectsImg from "../assets/images/projects.png";
import heroooImg from "../assets/images/herooo.png";


function Projects() {
  const projectData = [
    {
      title: "Portfolio Website",
      img: "/src/assets/images/project1.png",
      desc: "A modern personal portfolio built with React and Tailwind CSS.",
      link: "#",
    },
    {
      title: "UI Dashboard",
      img: "/src/assets/images/project2.png",
      desc: "Clean admin dashboard design inspired by modern UI trends.",
      link: "#",
    },
    {
      title: "E-Commerce Website",
      img: "/src/assets/images/project3.png",
      desc: "E-commerce frontend with smooth UI and responsive product pages.",
      link: "#",
    },
  ];

  return (
    <section
      id="Projects"
      style={{ backgroundImage: `url(${projectsImg})` }}   
      className="snap-start min-h-screen bg-cover bg-center bg-no-repeat 
                 px-6 sm:px-10 md:px-16 lg:px-32 py-20 text-white "
    >
      <div className="w-full h-full p-1 rounded-xl relative">
          

        <div className="relative w-full flex justify-center">
  <hr className="border-t-[0.5px] border-[#00ADB5]/40 w-full" />

  {/* Doodle Overlay */}
  <img
    src={heroooImg}
    alt="doodle"
    className="absolute -top-25 left-150 -translate-x-1/2 w-20 rotate-330 deg scale-x-[-1] pointer-events-none "
  />
</div>

        

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold pt-16 text-center lg:text-left">
          My Recent <span className="text-[#00ADB5]">Works</span>
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
          {projectData.map((p, index) => (
            <div
              key={index}
              className="bg-[#323840] rounded-2xl overflow-hidden shadow-lg border border-[#00ADB5]/20
                         hover:scale-[1.03] transition duration-300 cursor-pointer"
            >
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-48 sm:h-56 md:h-55 object-cover"
              />

              <div className="p-5 space-y-2">
                <h2 className="text-2xl font-bold">{p.title}</h2>
                <p className="text-[#00ADB5] text-sm">{p.desc}</p>

                <a
                  href={p.link}
                  target="_blank"
                  className="inline-block bg-[#00ADB5] px-5 py-2 rounded-full font-semibold hover:bg-[#02979f] transition-all"
                >
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
