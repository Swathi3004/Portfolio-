import { GrLocation } from "react-icons/gr";
import { MdWorkOutline } from "react-icons/md";
import { SiHyperskill } from "react-icons/si";
import { FaUserGraduate } from "react-icons/fa6";

const Hero = ({ darkMode }) => {
  const details = [
    { text: "Bengaluru, Karnataka", icon: GrLocation },
    { text: "Junior Software Developer", icon: MdWorkOutline },
    { text: "React.js and Next.js", icon: SiHyperskill },
    { text: "B.Tech IT", icon: FaUserGraduate },
  ];

  return (
    <section
      id="home"
      className={`flex min-h-[calc(100vh-5rem)] items-start justify-center px-4 pb-16 pt-16 ${
        darkMode ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-950"
      }`}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center text-center">
        <h1 className="mx-auto max-w-5xl text-center text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
          Hi, I'm{" "}
          <span className="text-indigo-400">
            Swathi.
          </span>{" "}
          I build responsive web and Frontend Developer.
        </h1>

        <p className={`mx-auto mt-8 max-w-3xl text-center text-lg leading-9 ${
          darkMode ? "text-gray-300" : "text-slate-700"
        }`}>
          I'm a dedicated IT graduate and Junior Software Developer with hands-on
          experience in React.js, Next.js, React Native, Flutter, Django, SQL,
          MongoDB, Git, and GitHub. I enjoy building user-friendly interfaces and
          practical business applications that support real-world workflows.
        </p>

        <div className="mt-10 flex w-full flex-wrap justify-center gap-4">
          <a
            href="#contact"
            className="rounded-lg bg-indigo-600 px-7 py-4 font-bold text-white transition hover:bg-indigo-600"
          >
            Contact Me
          </a>

          <a
            href="#projects"
            className={`rounded-lg border px-7 py-4 font-bold transition ${
              darkMode
                ? "border-white text-white hover:bg-indigo-400 hover:text-slate-950"
                : "border-white text-white hover:bg-indigo-600 hover:text-white"
            }`}
          >
            View Projects
          </a>
        </div>

        <div className="mt-10 grid w-full max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {details.map(({ text, icon: Icon }) => (
            <div
              key={text}
              className={`flex items-center justify-center gap-3 rounded-lg border px-5 py-4 font-bold ${
                darkMode
                  ? "border-slate-700 bg-slate-900/70 text-white"
                  : "border-slate-200 bg-white text-slate-900"
              }`}
            >
              <Icon className="text-xl text-indigo-400" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}

export default Hero
