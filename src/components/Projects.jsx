import { FaGithub } from "react-icons/fa";

const PROJECTS = [
  {
    name: "Portfolio",
    link: "https://github.com/Sai-dheeraj-krishna/portfolio",
  },
  {
    name: "Reaction Tester",
    link: "https://github.com/Sai-dheeraj-krishna/Reaction-Tester-js",
  },
  {
    name: "Quote Generator",
    link: "https://github.com/Sai-dheeraj-krishna/Quote_generator",
  },
  {
    name: "Weather Forecast",
    link: "https://github.com/Sai-dheeraj-krishna/weather_app",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-4xl text-center mb-16">
          Projects
        </h2>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <div
              key={index}
              className="bg-neutral-900/50 border border-neutral-800 backdrop-blur-md shadow-lg 
                         rounded-2xl p-6 hover:shadow-pink-500/50 hover:border-cyan-500/40 
                         transition-all duration-300 flex items-center justify-between"
            >
              <h3 className="text-xl font-semibold text-white">{project.name}</h3>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 text-2xl"
              >
                <FaGithub />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
