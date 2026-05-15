import { FaArrowRightLong } from "react-icons/fa6";
import {
  MdAdminPanelSettings,
  MdApartment,
  MdHotel,
  MdOutlineTravelExplore,
} from "react-icons/md";

const Projects = ({ darkMode }) => {
  const projects = [
    {
      title: "ID TRACK",
      subtitle: "Hotel Operations Management Platform",
      icon: MdHotel,
      link: "https://www.idtrack.in/",
      description:
        "A cloud-based hotel management and CRM platform that streamlines operations, improves guest experiences, and supports revenue growth for hospitality businesses.",
      features: ["CRM workflows", "Reservations", "Authentication", "Payment modules"],
    },
    {
      title: "ID Rooms",
      subtitle: "Online Hotel Accommodation Booking Platform",
      icon: MdOutlineTravelExplore,
      link: "https://idrooms.in/",
      description:
        "An online accommodation booking platform that helps travelers find and reserve hotels, private stays, and other lodging options at competitive rates.",
      features: ["Hotel search", "Booking flow", "Lodging options", "Traveler experience"],
    },
    {
      title: "Kalise",
      subtitle: "Dating App Super Admin Web Application",
      icon: MdAdminPanelSettings,
      link: "https://kalise.app/",
      description:
        "A React-based super admin web application for managing a dating app platform, supporting admin workflows, user oversight, and operational controls.",
      features: ["React.js", "Super admin", "User management", "Admin workflows"],
    },
    {
      title: "PGPAYTRACK",
      subtitle: "Hostel, PG, 1RK, and Co-Living Management Platform",
      icon: MdApartment,
      description:
        "A web platform for hostel, PG, 1RK, and co-living businesses with website, super admin, and marketing staff web app modules.",
      features: ["Website", "Super admin", "Marketing staff", "Property management"],
    },
  ];

  return (
    <section
      id="projects"
      className={`scroll-mt-20 px-6 pb-20 pt-4 ${
        darkMode ? "bg-slate-950 text-white" : "bg-white text-slate-950"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-3 font-bold uppercase tracking-[0.2em] text-indigo-400">
            Projects
          </p>
          <h2 className="text-4xl font-extrabold sm:text-5xl">
            Products and Web Apps I Worked On
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map(({ title, subtitle, icon: Icon, link, description, features }) => {
            const Card = link ? "a" : "article";

            return (
            <Card
              key={title}
              href={link}
              target={link ? "_blank" : undefined}
              rel={link ? "noreferrer" : undefined}
              className={`group rounded-2xl border p-7 transition hover:-translate-y-1 ${
                darkMode
                  ? "border-slate-800 bg-slate-900/70 hover:border-indigo-500"
                  : "border-slate-200 bg-slate-50 hover:border-indigo-400"
              }`}
            >
              <div className="flex items-start justify-between gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white">
                  <Icon className="text-3xl" />
                </div>
                <FaArrowRightLong className="mt-4 text-indigo-400 transition group-hover:translate-x-1" />
              </div>

              <h3 className="mt-8 text-3xl font-extrabold">{title}</h3>
              <p className="mt-2 font-bold text-indigo-400">{subtitle}</p>
              <p className={`mt-5 leading-8 ${darkMode ? "text-gray-300" : "text-slate-700"}`}>
                {description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {features.map((feature) => (
                  <span
                    key={feature}
                    className={`rounded-full px-3 py-2 text-sm font-semibold ${
                      darkMode
                        ? "bg-indigo-500/10 text-indigo-200"
                        : "bg-indigo-50 text-indigo-700"
                    }`}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
