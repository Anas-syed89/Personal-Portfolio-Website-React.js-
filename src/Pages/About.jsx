import { FaFacebook, FaLinkedin } from "react-icons/fa";
import AboutMePic from "../components/features/AboutMePic";
import Btn from "../components/features/Btn";
import { FaGithub, FaInstagram, FaXTwitter } from "react-icons/fa6";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "PHP",
  "MySQL",
  "React",
  "C++",
  "C# (Windows App)",
];

const stats = [
  { value: "4+", label: "Personal Projects" },
  { value: "3+", label: "Languages" },
  { value: "Open", label: "To Internships" },
];

const socials = [
  {
    name: "GitHub",
    icon: <FaGithub size={20} />,
    link: "https://github.com/Anas-syed89",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin size={20} />,
    link: "https://www.linkedin.com/in/syedanasali2007/",
  },
  {
    name: "Facebook",
    icon: <FaFacebook size={20} />,
    link: "https://www.facebook.com/anas.ali.493819/",
  },
  {
    name: "Instagram",
    icon: <FaInstagram size={20} />,
    link: "https://www.instagram.com/syedanas_1000/",
  },
];

const About = () => {
  return (
    <div className="min-h-screen w-full">
      <div className="w-full px-4 py-8 flex flex-col gap-10 justify-center items-center md:min-h-[90vh] md:flex-row md:justify-around md:gap-8 lg:gap-12">
        {/* Picture */}
        <section className="about-animate w-full flex justify-center items-center md:w-[40%]">
          <AboutMePic />
        </section>

        {/* Content */}
        <section className="about-list w-full max-w-xl flex flex-col items-center text-center md:w-[50%] md:max-w-none md:items-start md:text-left">
          <p className="about-animate text-blue-600 text-sm font-bold uppercase tracking-widest">
            About Me
          </p>

          <h1 className="about-animate py-2 font-bold text-2xl sm:text-3xl lg:text-4xl">
            BSCS Student & Web Developer
          </h1>

          <p className="about-animate py-2 text-base sm:text-lg">
            Hi, I'm Syed Anas Ali, a BSCS student and web developer who enjoys
            building websites and web applications that are clean, modern and
            easy to use.
          </p>

          <p className="about-animate py-2 text-base sm:text-lg">
            I work with HTML, CSS, JavaScript, PHP and MySQL across both
            frontend and backend. Right now, I'm learning React and getting more
            comfortable with modern development practices. Beyond the web, I
            have worked with C++ and C#, including basic GUI apps using Windows
            Forms.
          </p>

          <p className="about-animate py-2 text-base sm:text-lg">
            What I like most about programming is taking an idea or a problem
            and turning it into something that actually works. I have built 5+
            personal projects, mixing programming and web development. They are
            self-made rather than industry work, and I'm currently studying and
            looking for an internship to learn from real-world teams.
          </p>

          <p className="about-animate py-2 text-base sm:text-lg">
            My goal is to grow into a skilled developer who creates applications
            that are genuinely useful to people.
          </p>

          {/* Stats */}
          <div className="stagger stats-list grid w-full grid-cols-3 gap-2 py-4 sm:gap-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-2 text-center sm:p-3 shadow-[0_30px_90px_rgba(0,0,0,0.3)]"
              >
                <p className="text-base font-bold text-slate-800 sm:text-xl lg:text-2xl">
                  {item.value}
                </p>
                <p className="text-[11px] text-slate-500 sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="stagger skills-list flex flex-wrap justify-center gap-2 pb-4 md:justify-start">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 sm:text-sm"
              >
                {skill}
              </span>
            ))}
          </div>

          <p className="about-animate py-2 text-blue-600 text-sm font-bold">
            Always learning. Always building. Always improving.
          </p>

          {/* Social buttons */}
          <div className="stagger social-list flex flex-wrap justify-center gap-3 py-4 sm:gap-5 md:justify-start">
            {socials.map((item) => (
              <Btn
                key={item.name}
                as="a"
                href={item.link}
                target="_blank"
                rel="noreferrer"
                icon={item.icon}
                aria-label={item.name}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
