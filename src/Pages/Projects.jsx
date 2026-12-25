import ProjectCard from "../components/features/ProjectCard";
import { projects } from "../Data/ProjectsData";

const Projects = () => {
  return (
    <section className="w-full min-h-[80vh] px-4 py-3 sm:py-5 lg:py-4">
      <div className="mx-auto w-full max-w-5xl">
        {/* Heading */}
        <div className="mb-5 text-center sm:mb-8">
          <p
            style={{ animationDelay: "0s" }}
            className="education-animate text-sm font-bold uppercase tracking-widest text-blue-600"
          >
            My Work
          </p>
          <h1
            style={{ animationDelay: "1s" }}
            className="education-animate py-2 text-2xl font-bold sm:text-3xl lg:text-4xl"
          >
            Things I've Built
          </h1>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              style={{ animationDelay: `${index + 2}s` }}
              className="education-animate"
            >
              <ProjectCard
                id={project.id}
                icon={project.icon}
                title={project.title}
                description={project.description}
                tech={project.tech}
                github={project.github}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
