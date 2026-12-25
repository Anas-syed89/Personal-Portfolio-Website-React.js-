import { GraduationCap, Calendar } from "lucide-react";

const EducationCard = ({
  icon = <GraduationCap size={22} />,
  title,
  institution,
  board,
  duration,
  description,
}) => {
  return (
    <article className="mb-5 w-full rounded-2xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-3 min-[400px]:p-5 sm:mb-5 sm:p-6 md:p-8 lg:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.3)]">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-6">
        <div className="flex min-w-0 items-start gap-3 sm:gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-blue-600 min-[400px]:size-11 sm:size-12 lg:size-14">
            {icon}
          </span>

          <div className="min-w-0">
            <h3 className="break-words text-[15px] font-bold leading-snug text-slate-900 min-[400px]:text-base sm:text-lg lg:text-xl xl:text-2xl">
              {title}
            </h3>

            {institution && (
              <p className="mt-1 break-words text-[13px] font-semibold leading-snug text-slate-800 min-[400px]:text-sm sm:text-base lg:text-lg">
                {institution}
              </p>
            )}

            {board && (
              <p className="mt-0.5 break-words text-xs font-medium text-blue-600 sm:text-sm lg:text-base">
                {board}
              </p>
            )}
          </div>
        </div>

        {duration && (
          <span className="inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 min-[400px]:px-3 min-[400px]:text-xs sm:text-sm lg:px-4 lg:py-1.5">
            <Calendar size={14} />
            {duration}
          </span>
        )}
      </div>

      {/* Tafseel */}
      {description && (
        <p className="mt-3 break-words text-[13px] leading-6 text-slate-600 min-[400px]:mt-4 min-[400px]:text-sm sm:mt-5 sm:text-base sm:leading-7 lg:text-lg lg:leading-8">
          {description}
        </p>
      )}
    </article>
  );
};

export default EducationCard;
