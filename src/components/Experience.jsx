import { MdWorkOutline } from "react-icons/md";
import { FaRegBuilding } from "react-icons/fa6";

const Experience = ({ darkMode }) => {
  const roles = [
    {
      company: "PS Software Solutions Pvt Ltd",
      location: "Bangalore",
      role: "Junior Software Developer",
      period: "Nov 2025 - Present",
      points: [
        "Worked on hotel management and online booking platforms including ID Track and ID Rooms.",
        "Developed reservation workflows, user authentication, and payment modules.",
        "Built features aligned with real-world hospitality business requirements.",
      ],
    },
    {
      company: "Obii Kriationz Web LLP",
      location: "Bangalore",
      role: "Fullstack Developer Intern",
      period: "Apr 2025 - Oct 2025",
      points: [
        "Built responsive web and mobile interfaces using HTML, CSS, JavaScript, React.js, and React Native.",
        "Created reusable components and improved UI/UX, debugging, and performance optimization skills.",
        "Worked across frontend development and practical full stack workflows.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className={`scroll-mt-20 px-6 pb-20 pt-4 ${
        darkMode ? "bg-slate-950 text-white" : "bg-white text-slate-950"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-3 font-bold uppercase tracking-[0.2em] text-indigo-400">
            Experience
          </p>
          <h2 className="text-4xl font-extrabold sm:text-5xl">
            Practical Work on Real Products
          </h2>
        </div>

        <div className="relative grid gap-6">
          {roles.map((item) => (
            <div
              key={item.company}
              className={`rounded-2xl border p-6 ${
                darkMode
                  ? "border-slate-800 bg-slate-900/70"
                  : "border-slate-200 bg-slate-50"
              }`}
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                    <MdWorkOutline className="text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{item.role}</h3>
                    <p className={`mt-2 flex items-center gap-2 ${darkMode ? "text-gray-300" : "text-slate-700"}`}>
                      <FaRegBuilding className="text-indigo-400" />
                      {item.company}, {item.location}
                    </p>
                  </div>
                </div>

                <span
                  className={`w-fit rounded-full px-4 py-2 text-sm font-bold ${
                    darkMode ? "bg-indigo-500/15 text-indigo-200" : "bg-indigo-50 text-indigo-700"
                  }`}
                >
                  {item.period}
                </span>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-3">
                {item.points.map((point) => (
                  <p
                    key={point}
                    className={`rounded-xl border p-4 leading-7 ${
                      darkMode
                        ? "border-slate-800 bg-slate-950/70 text-gray-300"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {point}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
