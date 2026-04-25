"use client";

import Image from "next/image";

const certificates = [
  { title: "AWS Academy Graduate - Cloud Foundations", image: "/bnc/aws.jpg", file: "https://www.credly.com/badges/abd6920c-f47b-4f88-aabf-b1142260a809/linked_in_profile" },
  { title: "Effective Speaking and Listening Skills", image: "/bnc/speaking.jpg", file: "/bnc/speaking.pdf" },
  { title: "Impactful Writing Skills", image: "/bnc/writing.jpg", file: "/bnc/writing.pdf" },
  { title: "Self-Presentation", image: "/bnc/self-presentation.jpg", file: "/bnc/self-presentation.pdf" },
  { title: "Self Management", image: "/bnc/self-management.jpg", file: "/bnc/self-management.pdf" },
  { title: "Interpersonal Skills", image: "/bnc/interpersonal.jpg", file: "/bnc/interpersonal.pdf" },
  { title: "Problem Solving & Innovation", image: "/bnc/problem-solving.jpg", file: "/bnc/problem-solving.pdf" },
  { title: "Professionalism", image: "/bnc/professionalism.jpg", file: "/bnc/professionalism.pdf" },
  { title: "Customer Centricity", image: "/bnc/customer.jpg", file: "/bnc/customer.pdf" },
  { title: "Work Productivity Tools", image: "/bnc/productivity.jpg", file: "/bnc/productivity.pdf" },
  { title: "Online Communication & Data Security", image: "/bnc/security.jpg", file: "/bnc/security.pdf" },
];

const projects = [
  {
    title: "BugBot",
    desc: "Led hardware building and body design, supervised wiring and motor integration, and collaborated with the programming team.",
  },
  {
    title: "SumoBot",
    desc: "Led the hardware team in designing the robot body, component placement, motor integration, and sensor layout.",
  },
  {
    title: "Waste Segregation and Composting System",
    desc: "Built the hardware configuration for automated bin separation and compost monitoring with AI-based waste classification support.",
  },
  {
    title: "Classic Tetris",
    desc: "Led Android game development using Java and XML, including gameplay features and user interface improvements.",
  },
  {
    title: "Student Conduct Management System",
    desc: "Developed a Python and SQLite desktop system with CRUD functions, database design, and student record management.",
  },
  {
    title: "Thesis Library Website",
    desc: "Assisted in developing a web-based thesis library using HTML, PHP, and MySQL.",
  },
];

const ojtImages = [
  "/ojt/ojt1.jpg",
  "/ojt/ojt2.jpg",
  "/ojt/ojt3.jpg",
  "/ojt/ojt4.jpg",
  "/ojt/ojt5.jpg",
  "/ojt/ojt6.jpg",
];

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
          <h1 className="font-bold text-cyan-300 tracking-widest">RCV PORTFOLIO</h1>
          <div className="hidden md:flex gap-6 text-sm text-slate-300">
            <a href="#internship">Internship</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#certs">Certificates</a>
          </div>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="uppercase tracking-[6px] text-cyan-400 mb-5">
            Computer Engineering
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Rhynne Charz
            <span className="block bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
              Villas
            </span>
          </h1>

          <p className="mt-6 text-slate-300 text-lg max-w-xl">
            Aspiring Computer Engineer focused on robotics hardware development,
            embedded systems, software development, GUI design, and technology innovation.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition"
            >
              View Projects
            </a>

            <a
              href="https://www.linkedin.com/in/rhynne-charz-villas-ba5669386"
              target="_blank"
              className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/rhynnecharz"
              target="_blank"
              className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="p-2 rounded-[40px] bg-gradient-to-br from-cyan-500 to-violet-500">
            <Image
              src="/profile.jpg"
              alt="Profile"
              width={380}
              height={380}
              className="rounded-[36px]"
              priority
            />
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6">
        <div className="rounded-[32px] bg-white/5 border border-white/10 p-8">
          <h2 className="text-3xl font-bold text-center mb-8">
            Technical Skills
          </h2>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              "C++",
              "Python",
              "Java",
              "Embedded Systems",
              "Arduino",
              "Android Studio",
              "Circuit Design",
              "Logic Design",
              "Oracle",
              "MySQL",
              "SQLite",
              "Robotics",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full bg-slate-800 border border-cyan-500/20 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="internship" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-12">
          Internship Journey
        </h2>

        <div className="rounded-[32px] bg-slate-900 border border-white/10 p-8">
          <h3 className="text-2xl font-bold">
            Rakso CT – Robotics Team Intern
          </h3>

          <p className="text-slate-400 mt-1">
            Student Intern | January 2026 – March 2026
          </p>

          <ul className="mt-6 space-y-3 text-slate-300 list-disc list-inside">
            <li>Assisted in software and system functionality development and testing.</li>
            <li>Supported educational materials and interactive learning content.</li>
            <li>Collaborated with team members to improve system performance and user experience.</li>
            <li>Conducted research, data gathering, evaluation, documentation, and project support.</li>
            <li>Assisted in cross-departmental tasks including ID printing, sorting, RFID integration, studio setup, and image capture.</li>
          </ul>

          <h4 className="text-2xl font-semibold mt-10 mb-5">
            OJT Gallery
          </h4>

          <div className="overflow-x-auto pb-5 cursor-grab">
            <div className="flex gap-5 w-max">
              {ojtImages.map((img, index) => (
                <div
                  key={img}
                  className="w-[320px] md:w-[420px] rounded-[28px] overflow-hidden bg-slate-800 border border-white/10"
                >
                  <Image
                    src={img}
                    alt={`OJT Image ${index + 1}`}
                    width={500}
                    height={350}
                    className="w-full h-[260px] object-cover hover:scale-105 transition duration-500"
                  />
                </div>
              ))}

              <div className="w-[420px] rounded-[28px] overflow-hidden bg-black border border-white/10">
                <video controls className="w-full h-[260px] object-cover">
                  <source src="/ojt/demo.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>

          <p className="text-slate-500 text-sm">
            ← Drag sideways to explore internship media
          </p>
        </div>
      </section>

      <section id="experience" className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-4xl font-bold text-center mb-12">
          Leadership & Experience
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-[32px] bg-white/5 border border-white/10 p-8">
            <h3 className="text-2xl font-bold">Event Organizer</h3>

            <p className="text-cyan-300 mt-1">
              Safety Awareness 101: Unlocking Greatness Together
            </p>

            <p className="text-slate-300 mt-4">
              Organized and hosted an OSH awareness webinar for Computer Engineering students,
              coordinated with ATSOCA Learning Hub and the invited speaker, designed promotional
              materials, managed participant engagement, and supported event logistics.
            </p>
          </div>

          <div className="rounded-[32px] bg-white/5 border border-white/10 p-8">
            <h3 className="text-2xl font-bold">Lead Innovation Committee</h3>

            <p className="text-cyan-300 mt-1">SPARK League</p>

            <p className="text-slate-300 mt-4">
              Published and constructed media captions for organization events and participated
              in seminars and workshops focused on innovation and design thinking.
            </p>
          </div>
        </div>
      </section>

      <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-12">
          Academic Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-[28px] bg-white/5 border border-white/10 p-7 hover:-translate-y-1 transition"
            >
              <h3 className="text-2xl font-bold">{project.title}</h3>
              <p className="text-slate-300 mt-4">{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="certs" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-12">
          Certificates & Badges
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.title}
              onClick={() => window.open(cert.file, "_blank")}
              className="cursor-pointer rounded-[28px] bg-white/5 border border-white/10 p-5 hover:-translate-y-1 hover:border-cyan-400/40 transition"
            >
              <Image
                src={cert.image}
                alt={cert.title}
                width={400}
                height={280}
                className="rounded-2xl w-full h-[210px] object-cover"
              />

              <p className="text-center mt-4 text-sm text-slate-200">
                {cert.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 py-16">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
            Let&apos;s Connect
          </h2>

          <p className="text-slate-400 mt-5">
            Open to opportunities, collaborations, and innovation-focused projects.
          </p>

          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <a
              href="mailto:rhynnecharz04@gmail.com"
              className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10"
            >
              📧 Email
            </a>

            <a
              href="tel:09214763554"
              className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10"
            >
                📞 0921 476 3554
            </a>

            <a
              href="https://www.linkedin.com/in/rhynne-charz-villas-ba5669386"
              target="_blank"
              className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10"
            >
              💼 LinkedIn
            </a>

            <a
              href="https://github.com/rhynnecharz"
              target="_blank"
              className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10"
            >
              💻 GitHub
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}