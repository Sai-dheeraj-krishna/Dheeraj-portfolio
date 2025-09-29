import { EXPERIENCES } from "../constants";

const Experience = () => {
  return (
    <section id="experience" className="py-10 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl text-center mb-10 md:mb-16">
          Experience
        </h2>

        {/* Experience Cards */}
        <div className="space-y-6 md:space-y-10">
          {EXPERIENCES.map((exp, index) => (
            <div
              key={index}
              className="bg-neutral-900/50 md:backdrop-blur-md backdrop-blur-none border border-neutral-800 
                         shadow-lg rounded-2xl p-4 md:p-6 hover:shadow-purple-500/40 hover:border-purple-500/40 
                         transition-shadow duration-300 will-change-transform"
            >
              {/* Role + Year */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3 md:mb-4">
                <h3 className="text-xl md:text-2xl font-semibold text-white">{exp.role}</h3>
                <span className="text-sm text-neutral-400 mt-1 md:mt-0">{exp.year}</span>
              </div>

              {/* Company */}
              <h4 className="text-md md:text-lg font-medium text-cyan-400 mb-2 md:mb-3">
                {exp.company}
              </h4>

              {/* Description */}
              <p className="text-neutral-300 text-sm md:text-base leading-relaxed">{exp.description}</p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mt-3 md:mt-4">
                {exp.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 text-xs md:text-sm bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
