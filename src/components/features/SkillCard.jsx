const SkillCard = ({ title, icon, skills = [] }) => {
  return (
    <article className="h-full rounded-2xl border border-slate-200 bg-white p-4 transition duration-300 hover:scale-105 min-[400px]:p-5 sm:p-6 shadow-[0_30px_90px_rgba(0,0,0,0.3)]">
      <div className="mb-4 flex items-center gap-3 sm:mb-5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-blue-600 min-[400px]:size-11 sm:size-12">
          {icon}
        </span>
        <h3 className="text-base font-bold text-slate-900 sm:text-lg lg:text-xl">
          {title}
        </h3>
      </div>

      <div className="flex flex-wrap gap-2 sm:gap-3">
        {skills.map((skill) => (
          <span
            key={skill.name}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 transition duration-200 hover:-translate-y-0.5 hover:text-blue-600 sm:px-4 sm:py-1.5 sm:text-sm"
          >
            {skill.name}
            {skill.learning && (
              <span className="rounded-full bg-white px-1.5 text-[10px] font-bold uppercase text-blue-600 sm:text-[11px]">
                Learning
              </span>
            )}
          </span>
        ))}
      </div>
    </article>
  );
};

export default SkillCard;
