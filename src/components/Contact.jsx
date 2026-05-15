import { FaGithub, FaLinkedinIn, FaPhone } from "react-icons/fa6";
import { MdOutlineEmail, MdOutlineLocationOn } from "react-icons/md";

const Contact = ({ darkMode }) => {
  const contacts = [
    {
      label: "Email",
      value: "swathiqueen07@gmail.com",
      href: "mailto:swathiqueen07@gmail.com",
      icon: MdOutlineEmail,
    },
    {
      label: "Phone",
      value: "+91 6374609408",
      href: "tel:+916374609408",
      icon: FaPhone,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/swathi3004",
      href: "https://www.linkedin.com/in/swathi3004",
      icon: FaLinkedinIn,
    },
    {
      label: "GitHub",
      value: "github.com/Swathi3004",
      href: "https://github.com/Swathi3004",
      icon: FaGithub,
    },
  ];

  return (
    <section
      id="contact"
      className={`scroll-mt-20 px-6 pb-20 pt-14 ${
        darkMode ? "bg-slate-950 text-white" : "bg-white text-slate-950"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div
          className={`rounded-3xl border p-8 ${
            darkMode ? "border-slate-800 bg-slate-900/70" : "border-slate-200 bg-slate-50"
          }`}
        >
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="mb-3 font-bold uppercase tracking-[0.2em] text-indigo-400">
                Contact
              </p>
              <h2 className="text-4xl font-extrabold sm:text-5xl">
                Let's Build Something Useful
              </h2>
              <p className={`mt-5 leading-8 ${darkMode ? "text-gray-300" : "text-slate-700"}`}>
                I am open to frontend, full stack, and mobile UI opportunities.
                Reach out for project work, collaboration, or developer roles.
              </p>
              <p className={`mt-5 flex items-center gap-2 font-semibold ${darkMode ? "text-gray-300" : "text-slate-700"}`}>
                <MdOutlineLocationOn className="text-xl text-indigo-400" />
                Bengaluru, India
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {contacts.map(({ label, value, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className={`rounded-2xl border p-5 text-left transition hover:-translate-y-1 ${
                    darkMode
                      ? "border-slate-800 bg-slate-950/70 hover:border-indigo-500"
                      : "border-slate-200 bg-white hover:border-indigo-400"
                  }`}
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
                    <Icon className="text-xl" />
                  </div>
                  <p className="font-bold">{label}</p>
                  <p className={`mt-1 break-words text-sm ${darkMode ? "text-gray-300" : "text-slate-700"}`}>
                    {value}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
