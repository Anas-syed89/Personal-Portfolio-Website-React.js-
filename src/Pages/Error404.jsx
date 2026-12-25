import { Link } from "react-router";
import Btn from "../components/features/Btn";
import { Home, ArrowLeft, SearchX } from "lucide-react";

const Error404 = () => {
  return (
    <section className="flex w-full min-h-[80vh] items-center justify-center px-4 py-8">
      <div className="relative isolate mx-auto flex w-full max-w-xl flex-col items-center text-center">
        {/* Peeche ki glow */}
        <div className="absolute -z-10 size-48 rounded-full bg-gradient-to-tr from-indigo-400 to-pink-400 opacity-30 blur-3xl sm:size-72" />

        <span
          style={{ animationDelay: "0s" }}
          className="education-animate mb-4 flex size-14 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-blue-600 sm:size-16"
        >
          <SearchX size={28} />
        </span>

        <h1
          style={{ animationDelay: "0.3s" }}
          className="education-animate text-[clamp(5rem,24vw,10rem)] font-extrabold leading-none text-blue-600"
        >
          404
        </h1>

        <h2
          style={{ animationDelay: "0.6s" }}
          className="education-animate mt-2 text-xl font-bold sm:text-2xl lg:text-3xl"
        >
          Page Not Found
        </h2>

        <p
          style={{ animationDelay: "0.9s" }}
          className="education-animate mt-3 max-w-md text-sm text-slate-600 sm:text-base"
        >
          Sorry, the page you are looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>

        <div
          style={{ animationDelay: "1.2s" }}
          className="education-animate mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          <Btn
            as={Link}
            to="/"
            icon={<Home size={18} />}
            className="w-full sm:w-auto"
          >
            Go Home
          </Btn>
          <Btn
            onClick={() => window.history.back()}
            icon={<ArrowLeft size={18} />}
            className="w-full sm:w-auto"
          >
            Go Back
          </Btn>
        </div>
      </div>
    </section>
  );
};

export default Error404;
