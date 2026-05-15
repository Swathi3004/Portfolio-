import { FaUserGraduate } from "react-icons/fa6";

const Education = ({ darkMode }) => {
  const education = [
    {
      title: "B.Tech Information Technology",
      place: "Anna University",
      period: "2020 - 2024",
      score: "CGPA 8.06",
    },
    {
      title: "HSC",
      place: "Mary Immaculate Girls Higher Secondary School",
      period: "2019 - 2020",
      score: "65%",
    },
    {
      title: "SSLC",
      place: "Mary Immaculate Girls Higher Secondary School",
      period: "2017 - 2018",
      score: "79%",
    },
  ];

  const certifications = [
    "Android Development - Skyscanner Forage",
    "Web Development - HTML, CSS, and JavaScript",
    "Python full stack - Coursera"
  ];

  return (
    <section
      id="education"
      className={`scroll-mt-20 px-6 pb-20 pt-4 ${
        darkMode ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-950"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-3 font-bold uppercase tracking-[0.2em] text-indigo-400">
            Education
          </p>
          <h2 className="text-4xl font-extrabold sm:text-5xl">
            Academic Foundation
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr]">
          <div className="grid gap-4">
            {education.map((item) => (
              <div
                key={item.title}
                className={`flex flex-col gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between ${
                  darkMode ? "border-slate-800 bg-slate-950/60" : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                    <FaUserGraduate className="text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                    <p className={`mt-1 ${darkMode ? "text-gray-300" : "text-slate-700"}`}>
                      {item.place}
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <p className="font-bold text-indigo-400">{item.period}</p>
                  <p className={darkMode ? "text-gray-300" : "text-slate-700"}>{item.score}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            className={`rounded-2xl border p-6 ${
              darkMode ? "border-slate-800 bg-slate-950/60" : "border-slate-200 bg-white"
            }`}
          >
            <h3 className="text-2xl font-bold">Certifications</h3>
            <div className="mt-6 grid gap-4">
              {certifications.map((item) => (
                <div
                  key={item}
                  className={`rounded-xl border p-4 font-semibold ${
                    darkMode
                      ? "border-indigo-500/30 bg-indigo-500/10 text-indigo-100"
                      : "border-indigo-200 bg-indigo-50 text-indigo-700"
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
