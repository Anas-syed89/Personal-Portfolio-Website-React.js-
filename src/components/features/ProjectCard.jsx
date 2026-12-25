import { Link } from "react-router";
import { Eye, Code } from "lucide-react";

const ProjectCard = ({
  id,
  icon: Icon,
  title,
  description,
  tech = [],
  github,
}) => {
  const handleMove = (e) => {
    // Touch screen ya reduced-motion par tilt nahi chalega
    if (
      e.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;

    card.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    card.style.boxShadow = "0 24px 50px -20px rgba(96, 165, 250, 0.7)";
  };

  const handleLeave = (e) => {
    e.currentTarget.style.transform = "";
    e.currentTarget.style.boxShadow = "";
  };

  return (
    <article
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="flex h-full flex-col rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-lg shadow-slate-900/20 transition-[transform,box-shadow] duration-200 ease-out [transform-style:preserve-3d] will-change-transform min-[400px]:p-5 sm:p-6
      [.dark_&]:border-slate-300 [.dark_&]:bg-slate-50 [.dark_&]:shadow-black/40"
    >
      {/* Icon + title */}
      <div className="mb-3 flex items-center gap-3 sm:mb-4">
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-blue-400 min-[400px]:size-11 sm:size-12
          [.dark_&]:border-slate-300 [.dark_&]:bg-slate-200 [.dark_&]:text-blue-700"
        >
          <Icon size={22} />
        </span>
        <h3 className="min-w-0 break-words text-base font-bold leading-snug text-white sm:text-lg lg:text-xl [.dark_&]:text-slate-900">
          {title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-[13px] leading-6 text-slate-300 min-[400px]:text-sm sm:text-base sm:leading-7 [.dark_&]:text-slate-600">
        {description}
      </p>

      {/* Tech chips */}
      <div className="mt-4 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-200 sm:text-sm
            [.dark_&]:border-slate-300 [.dark_&]:bg-slate-200 [.dark_&]:text-slate-700"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Buttons (hamesha card ke neeche) */}
      <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm font-semibold">
        <Link
          to={`/projects/${id}`}
          className="inline-flex cursor-pointer items-center gap-1.5 text-blue-400 transition hover:-translate-y-0.5 [.dark_&]:text-blue-700"
        >
          <Eye size={16} />
          View Detail
        </Link>

        {github && (
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 transition hover:-translate-y-0.5 hover:text-blue-400
            [.dark_&]:text-slate-600 [.dark_&]:hover:text-blue-700"
          >
            <Code size={16} />
            GitHub
          </a>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
