import EducationCard from "../components/features/EducationCard";
import { educationData } from "../Data/EducationData";

const Education = () => {
  return (
    <section className="w-full min-h-[80vh] px-4 py-3 sm:py-5 lg:py-4">
      <div className="mx-auto w-full max-w-4xl">
        {/* Heading */}
        <div className=" mb-3 text-center sm:mb-6">
          <p
            style={{ animationDelay: "0s" }}
            className="text-sm font-bold uppercase tracking-widest text-blue-600 education-animate"
          >
            My Journey
          </p>
          <h1
            style={{ animationDelay: "1s" }}
            className="py-2 text-2xl font-bold sm:text-3xl lg:text-4xl education-animate"
          >
            Education
          </h1>
        </div>

        {/* Cards */}
        <div>
          {educationData.map((data, index) => {
            return (
              <div
                key={data.id}
                style={{ animationDelay: `${index + 2}s` }}
                className="education-animate"
              >
                <EducationCard
                  title={data.title}
                  institution={data.institution}
                  board={data.board}
                  duration={data.duration}
                  description={data.description}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
