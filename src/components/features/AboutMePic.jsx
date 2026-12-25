import myImg from "../../assets/Pics/AboutMePic.jpeg";
const AboutMePic = () => {
  return (
    <div className="relative mx-auto w-full max-w-[190px] aspect-[2/3] sm:max-w-[250px] md:max-w-[270px] lg:max-w-[320px] xl:max-w-[360px] cursor-zoom-in  hover:transition-all in-hover:duration-500 hover:duration-500 hover:scale-105">
      {/* Peeche ki glow */}
      <div className="absolute -inset-4 rounded-t-full rounded-b-3xl bg-gradient-to-tr from-indigo-400 to-pink-400 opacity-40 blur-2xl hover:shadow-2xl" />

      {/* Chalti hui dashed outline (arch ke gird ghoomti hai) */}
      <svg
        className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] pointer-events-none"
        viewBox="0 0 100 150"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M1 149 V50 A49 49 0 0 1 99 50 V149 Z"
          className="stroke-purple-400/70"
          strokeWidth="2"
          strokeDasharray="8 8"
          vectorEffect="non-scaling-stroke"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-16"
            dur="1s"
            repeatCount="indefinite"
          />
        </path>
      </svg>

      {/* Gradient ring */}
      <div className="relative h-full w-full rounded-t-full rounded-b-2xl p-[6px] bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500">
        <div className="h-full w-full rounded-t-full rounded-b-xl bg-slate-50 p-[6px]">
          <img
            src={myImg}
            alt="Profile"
            className="h-full w-full rounded-t-full rounded-b-lg object-cover object-top grayscale brightness-90 contrast-105"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutMePic;
