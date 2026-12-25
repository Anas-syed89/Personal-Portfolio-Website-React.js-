import { Link, useParams } from "react-router";
import Btn from "../components/features/Btn";
import Error404 from "./Error404";
import { projects } from "../Data/ProjectsData";
import {
  ArrowLeft,
  Code,
  CheckCircle2,
  Calendar,
  User,
  Clock,
  Layers,
} from "lucide-react";

const card =
  "rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-200/50 min-[400px]:p-5 sm:p-6";
const cardTitle = "mb-4 text-lg font-bold text-slate-900 sm:text-xl";

const ProjectDetail = () => {
  const { id } = useParams();

  const project = projects.find((p) => p.id === Number(id));

  // Galat id par 404 page
  if (!project) return <Error404 />;

  const Icon = project.icon;

  const details = [
    {
      label: "Status",
      value: project.status,
      icon: <CheckCircle2 size={18} />,
    },
    { label: "Role", value: project.role, icon: <User size={18} /> },
    { label: "Duration", value: project.duration, icon: <Clock size={18} /> },
    { label: "Year", value: project.year, icon: <Calendar size={18} /> },
    { label: "Type", value: project.type, icon: <Layers size={18} /> },
  ];

  return (
    <section className="w-full min-h-[80vh] px-4 py-3 sm:py-5 lg:py-4">
      <div className="mx-auto w-full max-w-5xl">
        {/* Back button */}
        <div
          style={{ animationDelay: "0s" }}
          className="education-animate mb-4 sm:mb-6"
        >
          <Btn
            as={Link}
            to="/projects"
            icon={<ArrowLeft size={18} />}
            className="w-full sm:w-auto"
          >
            Back to Projects
          </Btn>
        </div>

        {/* Header */}
        <div
          style={{ animationDelay: "0.3s" }}
          className="education-animate mb-5 flex flex-col items-center gap-4 text-center sm:mb-8 sm:flex-row sm:text-left"
        >
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-blue-600 sm:size-16">
            <Icon size={28} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Project Detail
            </p>
            <h1 className="break-words py-1 text-2xl font-bold sm:text-3xl lg:text-4xl">
              {project.title}
            </h1>
            <p className="text-sm text-slate-600 sm:text-base">
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Preview */}
        {/* Preview */}
        <div
          style={{ animationDelay: "0.6s" }}
          className="education-animate mb-5 sm:mb-8 transition-all duration-500 active:scale-105"
        >
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="aspect-video w-full rounded-2xl border border-slate-200 object-cover object-top shadow-lg shadow-slate-200/50"
          />
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {/* Left side */}
          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-2 lg:gap-6">
            <div
              style={{ animationDelay: "0.9s" }}
              className="education-animate"
            >
              <div className={card}>
                <h2 className={cardTitle}>Overview</h2>
                <div className="space-y-3 text-[13px] leading-6 text-slate-600 min-[400px]:text-sm sm:text-base sm:leading-7">
                  {project.overview.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </div>
            </div>

            <div
              style={{ animationDelay: "1.2s" }}
              className="education-animate"
            >
              <div className={card}>
                <h2 className={cardTitle}>Key Features</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-[13px] text-slate-600 min-[400px]:text-sm sm:text-base"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-blue-600"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="flex flex-col gap-4 sm:gap-5 lg:gap-6">
            <div
              style={{ animationDelay: "1.5s" }}
              className="education-animate"
            >
              <div className={card}>
                <h2 className={cardTitle}>Project Info</h2>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  {details.map((item) => (
                    <li key={item.label} className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-blue-600">
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-500">{item.label}</p>
                        <p className="break-words text-sm font-semibold text-slate-800">
                          {item.value}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              style={{ animationDelay: "1.8s" }}
              className="education-animate"
            >
              <div className={card}>
                <h2 className={cardTitle}>Tech Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 sm:text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div
              style={{ animationDelay: "2.1s" }}
              className="education-animate"
            >
              <Btn
                as="a"
                href={project.github}
                target="_blank"
                rel="noreferrer"
                icon={<Code size={18} />}
                className="w-full"
              >
                View on GitHub
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetail;
