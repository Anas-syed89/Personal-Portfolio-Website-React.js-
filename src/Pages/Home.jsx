import { useEffect, useState } from "react";
import ProfilePicture from "../components/features/ProfilePicture";
import resume from "../assets/resume_CV/CV.pdf";
import Btn from "../components/features/Btn";
import { X } from "lucide-react";
import ssuetCert from "../assets/certificates/best_Project.png";
import cppCert from "../assets/certificates/C++.jpg";

const certificates = [
  { name: "SSUET Certificate", link: ssuetCert },
  { name: "DigiSkill Certificate", link: cppCert },
];

const Home = () => {
  // true = content screen se bahar, false = screen par
  const [isOut, setIsOut] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsOut(window.scrollY > 500);
    };

    const timer = setTimeout(handleScroll, 100);

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", showModal);

    // Component hatne par scroll wapas chalu
    return () => document.body.classList.remove("overflow-hidden");
  }, [showModal]);

  return (
    <div>
      <div className="min-h-[90vh] w-full my-2 px-4 flex flex-col gap-8 justify-center items-center md:flex-row md:justify-around md:gap-4">
        <section
          className={`child child1 ${isOut ? "" : "hide"} w-full max-w-xl flex justify-between flex-col items-center text-center md:w-[40%] md:max-w-none`}
        >
          <h3 className="hero-animate hero-delay-1 font-bold text-xl sm:text-2xl">
            Hey, I'm Syed Anas Ali
          </h3>

          <h1 className="hero-animate hero-delay-2 py-3 font-bold text-[min(1.5rem,calc((100vw_-_2rem)/15))] sm:text-3xl md:text-[min(2.25rem,calc((100vw_-_3rem)/36))]">
            <span className="typing">
              <span className="typing-text">Web Developer | Programmer</span>
            </span>
          </h1>
          <p className="hero-animate hero-delay-3 py-3 text-base sm:text-lg lg:text-xl">
            I'm a BSCS student passionate about building modern, responsive
            websites and turning creative ideas into reality.
          </p>

          <p className="hero-animate hero-delay-4 py-3 text-blue-600 text-sm font-bold">
            Learning. Building. Growing.
          </p>

          <div className="hero-animate hero-delay-5 flex flex-wrap justify-center py-4 gap-3 sm:gap-6">
            <button
              className="btn-3d sm:px-6 sm:py-2.5 min-[400px]:text-base"
              onClick={() => window.open(resume, "_blank")}
            >
              Resume/CV
            </button>
            <Btn onClick={() => setShowModal(true)}>Certificates</Btn>
          </div>
        </section>
        <div
          onClick={() => setShowModal(false)}
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm transition-opacity duration-300 sm:p-4 cursor-pointer ${
            showModal
              ? "visible opacity-100"
              : "invisible pointer-events-none opacity-0"
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className={`relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-xl transition-all duration-300 ease-out sm:p-6 ${
              showModal
                ? "translate-y-0 opacity-100"
                : "translate-y-16 opacity-0"
            }`}
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-3 top-3 text-slate-500 hover:text-slate-800 sm:right-4 sm:top-4 cursor-pointer"
              aria-label="Close"
            >
              <X />
            </button>

            <h2 className="mb-3 pr-8 text-lg font-bold text-slate-800 sm:text-xl">
              Certificates
            </h2>

            <div className="flex flex-col items-center gap-4 px-2 py-5 sm:flex-row sm:justify-evenly">
              {certificates.map((item) => (
                <Btn
                  key={item.name}
                  as="a"
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto"
                >
                  {item.name}
                </Btn>
              ))}
            </div>
          </div>
        </div>
        <section
          className={`child child2 ${isOut ? "" : "hide"} w-full flex justify-center items-center p-6 md:w-[40%]`}
        >
          <ProfilePicture />
        </section>
      </div>
    </div>
  );
};

export default Home;
