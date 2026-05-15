import { FaDatabase, FaGitAlt, FaMobileScreenButton } from "react-icons/fa6";
import { MdOutlineDesignServices } from "react-icons/md";
import { SiDjango, SiReact } from "react-icons/si";

const Skills = ({ darkMode }) => {
  const groups = [
    {
      title: "Frontend",
      icon: SiReact,
      items: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js"],
    },
    {
      title: "Mobile UI",
      icon: FaMobileScreenButton,
      items: ["React Native", "Flutter", "Responsive Layouts"],
    },
    {
      title: "Styling",
      icon: MdOutlineDesignServices,
      items: ["Tailwind CSS", "Bootstrap", "Reusable Components", "UI/UX"],
    },
    {
      title: "Backend",
      icon: SiDjango,
      items: ["Python", "Django", "API Creation", "API Integration"],
    },
    {
      title: "Data",
      icon: FaDatabase,
      items: ["SQL", "MongoDB", "Excel", "Data Management"],
    },
    {
      title: "Tools",
      icon: FaGitAlt,
      items: ["Git", "GitHub", "Repository Management", "Clean Commit History"],
    },
  ];

  return (
    <section
      id="skills"
      className={`scroll-mt-20 px-6 pb-20 pt-4 ${
        darkMode ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-950"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-3 font-bold uppercase tracking-[0.2em] text-indigo-400">
            Skills
          </p>
          <h2 className="text-4xl font-extrabold sm:text-5xl">
            Technical Toolkit
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {groups.map(({ title, icon: Icon, items }) => (
            <div
              key={title}
              className={`rounded-2xl border p-6 ${
                darkMode ? "border-slate-800 bg-slate-950/60" : "border-slate-200 bg-white"
              }`}
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <Icon className="text-xl" />
                </div>
                <h3 className="text-xl font-bold">{title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-full px-3 py-2 text-sm font-semibold ${
                      darkMode ? "bg-slate-800 text-gray-200" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
