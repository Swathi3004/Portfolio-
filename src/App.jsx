const profile = {
  name: 'Swathi N',
  title: 'Frontend / Full-Stack Developer',
  location: 'Bengaluru, India',
  phone: '+91 6374609408',
  email: 'swathinirmal05@gmail.com',
  summary:
    'Frontend/Full-Stack Developer with 2+ years of experience building booking platforms, hotel management systems, and web applications using React.js, Next.js, Redux, and Django. Delivered reservation workflows, payment integrations, and OTA API integrations for production hotel-management products.',
};

const skills = {
  Frontend: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Redux'],
  Backend: ['Python', 'Django', 'Node.js', 'REST API Design & Integration'],
  Database: ['SQL', 'MongoDB'],
  Tools: ['Git', 'GitHub', 'Postman', 'VS Code', 'Figma', 'Chrome DevTools', 'Claude AI', 'Codex'],
  'CS Fundamentals': ['Data Structures', 'OOP in Python'],
};

const experience = [
  {
    role: 'Frontend Developer',
    period: 'Nov 2025 - Present',
    company: 'PS Software Solutions Pvt Ltd, Bengaluru',
    achievements: [
      'Built reservation workflows, authentication modules, and payment gateway integrations for a hotel management platform.',
      'Developed React.js and Redux dashboards for inventory, CRM, and revenue tracking, reducing manual reporting steps for hotel staff.',
      'Integrated OTA APIs for real-time room availability sync across channels, reducing double-booking incidents.',
      'Collaborated in Agile sprints with structured Git workflows and peer code reviews.',
    ],
  },
  {
    role: 'Junior Full Stack Developer',
    period: 'Aug 2024 - Oct 2025',
    company: 'Make Labs Research and Developments',
    achievements: [
      'Involved in the development, testing, and maintenance of web applications using both front-end and back-end technologies.',
      'Worked effectively as part of the development team; recognised for technical knowledge and dedication.',
    ],
  },
];

const projects = [
  {
    title: 'ID Track',
    description: 'Hotel operations management platform covering reservations, guest management, billing, and reporting.',
    stack: ['React.js', 'Redux', 'Django', 'MongoDB', 'REST APIs', 'Tailwind CSS'],
  },
  {
    title: 'ID Rooms',
    description: 'Accommodation booking platform with search, real-time availability management, and secure payment checkout.',
    stack: ['React.js', 'Django', 'SQL', 'Payment Gateway'],
  },
  {
    title: 'Kalise',
    description: 'Dating web application with user profiles, matchmaking logic, real-time chat, and privacy-focused data handling.',
    stack: ['React.js', 'Django', 'MongoDB', 'REST APIs'],
  },
];

const stats = [
  { value: '2+', label: 'Years experience' },
  { value: '3', label: 'Live projects' },
  { value: '8+', label: 'Core technologies' },
];

const education = [
  {
    degree: 'B.Tech in Information Technology',
    school: 'Anna University',
    period: '2020 - 2024',
    cgpa: 'CGPA: 8.06',
  },
];

const certifications = [
  'Android Development - Skyscanner Job Simulation via Forage (JavaScript, React, Kotlin)',
  'Web Development - HTML5, CSS3, JavaScript',
];

export default function App() {
  return (
    <div className="site-shell min-h-screen text-slate-100">
      <div className="ambient-orb ambient-orb--teal" aria-hidden="true" />
      <div className="ambient-orb ambient-orb--violet" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-10 mb-10 rounded-full border border-white/10 bg-slate-900/70 px-4 py-3 shadow-lg shadow-violet-950/20 backdrop-blur-md">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-violet-500 font-bold text-slate-950">
                S
              </div>
              <div>
                <p className="text-lg font-semibold text-white">{profile.name}</p>
              </div>
            </div>

            <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
              <a href="#about" className="transition hover:text-white">About</a>
              <a href="#experience" className="transition hover:text-white">Experience</a>
              <a href="#projects" className="transition hover:text-white">Projects</a>
              <a href="#skills" className="transition hover:text-white">Skills</a>
              <a href="#contact" className="transition hover:text-white">Contact</a>
            </nav>

            <a
              href="#contact"
              className="rounded-full border border-emerald-400/50 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300 transition hover:bg-emerald-400/20"
            >
              Let’s Talk
            </a>
          </div>
        </header>

        <main>
          <section className="grid items-center gap-10 pb-16 pt-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="hero-copy">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/40 bg-violet-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-violet-200">
                Available for work
              </div>

              <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {profile.name}
              </h1>

              <p className="mt-3 text-xl font-medium text-emerald-300">
                {profile.title}
              </p>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                {profile.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-full bg-gradient-to-r from-emerald-400 to-violet-500 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:scale-[1.02]"
                >
                  View Projects
                </a>
                <a
                  href="/Swathi_N_Resume_Color.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
                >
                  Download Resume
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-300">
                <a href={`mailto:${profile.email}`} className="transition hover:text-white">{profile.email}</a>
                <span className="text-slate-500">|</span>
                <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="transition hover:text-white">{profile.phone}</a>
                <span className="text-slate-500">|</span>
                <span>{profile.location}</span>
              </div>

              <div className="mt-10 flex flex-wrap gap-6">
                {stats.map((item) => (
                  <div key={item.label}>
                    <p className="text-2xl font-bold text-white">{item.value}</p>
                    <p className="text-sm text-slate-400">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-card relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-emerald-400/20 via-violet-500/20 to-transparent blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-lg">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm text-slate-400">Profile</p>
                    <p className="text-xl font-semibold text-white">{profile.name}</p>
                  </div>
                  <div className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2 py-1 text-xs font-medium text-emerald-300">
                    Online
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl bg-slate-950/50 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Focus</p>
                    <p className="mt-2 text-xl font-semibold text-white">React + Django Applications</p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl bg-violet-500/10 p-4">
                      <p className="text-sm text-violet-200">Booking workflows</p>
                    </div>
                    <div className="rounded-2xl bg-emerald-500/10 p-4">
                      <p className="text-sm text-emerald-200">Payment integrations</p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                    <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
                      <span>Core strength</span>
                      <span>Frontend</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800">
                      <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-emerald-400 to-violet-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="py-20">
            <div className="mb-10 max-w-3xl">
              <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">About</p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Building useful digital experiences with strong product thinking.</h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <p className="text-lg leading-8 text-slate-300">
                  I’m a developer passionate about crafting clean interfaces and production-ready features that solve real user problems. My work combines frontend craftsmanship, API integration, and end-to-end delivery to create intuitive systems for booking, management, and reporting.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/10 to-emerald-500/10 p-8">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Strengths</p>
                <ul className="mt-4 space-y-3 text-slate-200">
                  <li>• Responsive, performance-focused UI development</li>
                  <li>• REST API integration and business workflow design</li>
                  <li>• Collaboration in Agile teams using Git and code reviews</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="experience" className="py-20">
            <div className="mb-10 max-w-3xl">
              <p className="text-sm uppercase tracking-[0.25em] text-violet-300">Experience</p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Career journey</h2>
            </div>

            <div className="space-y-6">
              {experience.map((job) => (
                <article
                  key={job.role}
                  className="animated-card rounded-3xl border border-white/10 bg-slate-900/70 p-6"
                  style={{ '--card-index': experience.indexOf(job) }}
                >
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-2xl font-semibold text-white">{job.role}</h3>
                      <p className="mt-1 text-emerald-300">{job.company}</p>
                    </div>
                    <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-violet-200">
                      {job.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3 text-slate-300">
                    {job.achievements.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-1 text-emerald-400">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section id="projects" className="py-20">
            <div className="mb-10 max-w-3xl">
              <p className="text-sm uppercase tracking-[0.25em] text-violet-300">Projects</p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Selected work</h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="animated-card rounded-3xl border border-white/10 bg-slate-900/70 p-6"
                  style={{ '--card-index': projects.indexOf(project) }}
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-violet-500 text-lg font-bold text-slate-950">
                    {project.title.charAt(0)}
                  </div>
                  <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-slate-300">{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="skills" className="py-20">
            <div className="mb-10 max-w-3xl">
              <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">Skills</p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Tools and technologies I work with.</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {Object.entries(skills).map(([category, items]) => (
                <div
                  key={category}
                  className="animated-card rounded-3xl border border-white/10 bg-white/5 p-6"
                  style={{ '--card-index': Object.keys(skills).indexOf(category) }}
                >
                  <h3 className="mb-4 text-lg font-semibold text-white">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-sm text-emerald-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="education" className="py-20">
            <div className="mb-10 max-w-3xl">
              <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">Education</p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Academic background</h2>
            </div>

            <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              {education.map((item) => (
                <div
                  key={item.degree}
                  className="animated-card flex flex-col gap-2 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-white">{item.degree}</h3>
                    <p className="text-slate-300">{item.school}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-emerald-300">{item.period}</p>
                    <p className="text-slate-400">{item.cgpa}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="certifications" className="py-20">
            <div className="mb-10 max-w-3xl">
              <p className="text-sm uppercase tracking-[0.25em] text-violet-300">Certifications</p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Learning highlights</h2>
            </div>

            <div className="animated-card rounded-3xl border border-white/10 bg-white/5 p-6">
              <ul className="space-y-3 text-slate-200">
                {certifications.map((cert) => (
                  <li key={cert} className="flex gap-3">
                    <span className="mt-1 text-emerald-400">•</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>

        <footer id="contact" className="border-t border-white/10 py-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Contact</p>
              <h3 className="mt-2 text-2xl font-bold text-white">Let’s build something impactful.</h3>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                {profile.email}
              </a>
              <a
                href="/Swathi_N_Resume_Color.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition hover:border-white/20 hover:bg-white/10"
              >
                View Resume
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
