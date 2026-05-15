import { FaCode, FaUserGraduate } from "react-icons/fa6";
import { MdWorkOutline } from "react-icons/md";
import { SiReact } from "react-icons/si";

const About = ({ darkMode }) => {
  const highlights = [
    {
      icon: MdWorkOutline,
      title: "Current Role",
      text: "Junior Software Developer at PS Software Solutions Pvt Ltd, Bangalore.",
    },
    {
      icon: SiReact,
      title: "Frontend Focus",
      text: "Building responsive interfaces with React.js, Next.js, React Native, Tailwind CSS, and Bootstrap.",
    },
    {
      icon: FaCode,
      title: "Full Stack Skills",
      text: "Experienced with Django, API integration, SQL, MongoDB, Git, and GitHub workflows.",
    },
    {
      icon: FaUserGraduate,
      title: "Education",
      text: "B.Tech in Information Technology from Anna University with 8.06 CGPA.",
    },
  ];

  const strengths = [
    "Responsive Web Design",
    "Reusable Components",
    "UI/UX Improvements",
    "Debugging",
    "API Integration",
    "Version Control",
  ];

  return (
    <section
      id="about"
      className={`scroll-mt-20 px-6 pb-20 pt-4 ${
        darkMode ? "bg-slate-950 text-white" : "bg-white text-slate-950"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-3 font-bold uppercase tracking-[0.2em] text-indigo-400">
            About Me
          </p>
          <h2 className="text-4xl font-extrabold sm:text-5xl">
            Dedicated IT Graduate and Frontend Developer
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div
            className={`rounded-2xl border p-8 ${
              darkMode
                ? "border-slate-800 bg-slate-900/70"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <h3 className="mb-5 text-2xl font-bold">
              I build clean, practical digital experiences.
            </h3>

            <p className={`leading-9 ${darkMode ? "text-gray-300" : "text-slate-700"}`}>
              I'm a dedicated and motivated IT graduate with a strong passion for
              learning, personal growth, and creating useful software. I aim to
              contribute my skills and positivity to achieve both individual and
              organizational success.
            </p>

            <p className={`mt-5 leading-9 ${darkMode ? "text-gray-300" : "text-slate-700"}`}>
              My experience includes building hotel management and online booking
              platforms, developing reservation workflows, user authentication,
              payment modules, and responsive web and mobile interfaces.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {strengths.map((strength) => (
                <span
                  key={strength}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                    darkMode
                      ? "border-indigo-500/40 bg-indigo-500/10 text-indigo-200"
                      : "border-indigo-200 bg-indigo-50 text-indigo-700"
                  }`}
                >
                  {strength}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className={`rounded-xl border p-5 ${
                  darkMode
                    ? "border-slate-800 bg-slate-900/70"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-600 text-white">
                    <Icon className="text-xl" />
                  </div>
                  <h3 className="text-lg font-bold">{title}</h3>
                </div>
                <p className={darkMode ? "text-gray-300" : "text-slate-700"}>
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
