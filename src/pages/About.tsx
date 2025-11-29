import React from "react";
import { motion } from "framer-motion";

type TeamMember = {
  id: number;
  name: string;
  role: string;
  bio: string;
  avatar?: string;
  socials?: { key: string; href: string }[];
};

type TimelineItem = {
  id: number;
  year: string;
  title: string;
  description: string;
};

const TEAM: TeamMember[] = [
  {
    id: 1,
    name: "Aisha Rahman",
    role: "Chief Executive Officer",
    bio: "Leads vision and strategy with 15+ years in product and technology leadership.",
    avatar: "",
    socials: [
      { key: "linkedin", href: "#" },
      { key: "twitter", href: "#" },
    ],
  },
  {
    id: 2,
    name: "Daniel Park",
    role: "Head of Engineering",
    bio: "Architect of scalable platforms, DevOps advocate, and performance nerd.",
    avatar: "",
    socials: [{ key: "github", href: "#" }],
  },
  {
    id: 3,
    name: "Maya Thompson",
    role: "Lead Designer",
    bio: "Designs intuitive UI/UX and champions design systems and accessibility.",
    avatar: "",
    socials: [{ key: "dribbble", href: "#" }],
  },
  {
    id: 4,
    name: "Ravi Patel",
    role: "Data Scientist",
    bio: "ML pipelines, analytics, and building actionable insights for teams.",
    avatar: "",
    socials: [{ key: "linkedin", href: "#" }],
  },
  {
    id: 5,
    name: "Lina Gomez",
    role: "Product Manager",
    bio: "Bridging customer needs with product delivery and stakeholder alignment.",
    avatar: "",
    socials: [{ key: "linkedin", href: "#" }],
  },
  {
    id: 6,
    name: "Ethan Chen",
    role: "Security Engineer",
    bio: "Focuses on secure-by-design systems, threat modelling and audits.",
    avatar: "",
    socials: [{ key: "github", href: "#" }],
  },
];

const TIMELINE: TimelineItem[] = [
  {
    id: 1,
    year: "2015",
    title: "Founding",
    description:
      "A small team of engineers and designers came together with a shared goal: build practical, human-centered software for businesses.",
  },
  {
    id: 2,
    year: "2017",
    title: "First Enterprise Win",
    description:
      "Secured a multi-year contract that scaled our delivery model and accelerated hiring across engineering and product.",
  },
  {
    id: 3,
    year: "2019",
    title: "Cloud & Microservices",
    description:
      "Shifted our core platform to microservices and built cloud-native patterns that improved resilience and deployment speed.",
  },
  {
    id: 4,
    year: "2021",
    title: "AI & Observability",
    description:
      "Added analytics and ML capabilities while instituting end-to-end observability to our product lines.",
  },
  {
    id: 5,
    year: "2023",
    title: "Global Expansion",
    description:
      "Expanded to multiple regions and grew our client base internationally, forming partnerships across EMEA and APAC.",
  },
  {
    id: 6,
    year: "2025",
    title: "Product Suite 2.0",
    description:
      "Launched a curated suite of products focused on automation, security, and insights for enterprise customers.",
  },
];

function IconChevron() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M8.5 6.5L15.5 12L8.5 17.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function About(): JSX.Element {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black py-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500">
            About Our Company
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            We design and build production-grade digital products that help
            organizations transform how they operate and deliver value. Our
            team combines deep engineering experience, design thinking, and a
            proven cross-functional delivery model.
          </p>
        </motion.header>

        {/* Top Cards */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          <div className="rounded-2xl p-6 bg-white/80 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 shadow-sm backdrop-blur">
            <h3 className="text-xl font-bold">Strategy & Consulting</h3>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
              We help leadership teams shape digital strategy and prioritize
              initiatives that deliver measurable business outcomes.
            </p>
            <div className="mt-4 inline-flex items-center text-sm font-medium text-indigo-600">
              Learn more
              <span className="ml-2 inline-block">
                <IconChevron />
              </span>
            </div>
          </div>

          <div className="rounded-2xl p-6 bg-gradient-to-r from-white/60 to-white/40 dark:from-gray-900/60 dark:to-gray-900/40 border border-gray-200 dark:border-gray-700 shadow-lg backdrop-blur-lg">
            <h3 className="text-xl font-bold">Platform Engineering</h3>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
              Platforms that scale — CI/CD, microservices, observability, and
              infrastructure as code to keep teams shipping fast and safe.
            </p>
            <div className="mt-4 inline-flex items-center text-sm font-medium text-indigo-600">
              Our approach
n              <span className="ml-2 inline-block">
                <IconChevron />
              </span>
            </div>
          </div>

          <div className="rounded-2xl p-6 bg-white/80 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 shadow-sm backdrop-blur">
            <h3 className="text-xl font-bold">Products & Design</h3>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
              End-to-end product development with user-centered design,
              accessibility and iterative delivery.
            </p>
            <div className="mt-4 inline-flex items-center text-sm font-medium text-indigo-600">
              See examples
              <span className="ml-2 inline-block">
                <IconChevron />
              </span>
            </div>
          </div>
        </motion.div>

        {/* Luxury Feature Section */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true }}
          className="rounded-3xl p-8 bg-gradient-to-r from-white via-white/60 to-white/40 dark:from-gray-900 dark:via-gray-900/80 dark:to-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-3xl font-bold">Why clients choose us</h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl">
                We combine deep technical skills with strategic product
                thinking. Our teams are empowered to ship fast, learn quickly,
                and iterate with safety and reliability in mind.
              </p>

              <ul className="grid sm:grid-cols-2 gap-4 mt-6">
                <li className="flex space-x-3 items-start">
                  <div className="flex-shrink-0 mt-1 h-3 w-3 rounded-full bg-emerald-500/90" />
                  <div>
                    <h4 className="font-semibold">Outcome-focused</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">We define success by business outcomes, not feature checklists.</p>
                  </div>
                </li>

                <li className="flex space-x-3 items-start">
                  <div className="flex-shrink-0 mt-1 h-3 w-3 rounded-full bg-blue-500/90" />
                  <div>
                    <h4 className="font-semibold">Secure by design</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Security integrated from the earliest phases of design and architecture.</p>
                  </div>
                </li>

                <li className="flex space-x-3 items-start">
                  <div className="flex-shrink-0 mt-1 h-3 w-3 rounded-full bg-pink-500/90" />
                  <div>
                    <h4 className="font-semibold">Human-centered</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Designs and systems that respect users and their privacy.</p>
                  </div>
                </li>

                <li className="flex space-x-3 items-start">
                  <div className="flex-shrink-0 mt-1 h-3 w-3 rounded-full bg-indigo-500/90" />
                  <div>
                    <h4 className="font-semibold">Operational excellence</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Automated pipelines and runbooks to keep systems reliable in production.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="relative h-48 rounded-xl overflow-hidden bg-gradient-to-br from-indigo-600 to-rose-500 p-6 text-white shadow-lg">
              <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white to-transparent" />
              <h3 className="relative text-2xl font-bold">Trusted by teams worldwide</h3>
              <p className="relative mt-3 text-sm">We partner with enterprises, scaleups, and government organizations to deliver high-value results.</p>
              <div className="relative mt-6 grid grid-cols-3 gap-2">
                <div className="h-8 rounded bg-white/20" />
                <div className="h-8 rounded bg-white/20" />
                <div className="h-8 rounded bg-white/20" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Timeline + Team Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <h3 className="text-2xl font-bold mb-6">Our Journey</h3>

            <div className="relative">
              {/* vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-300 via-indigo-200 to-transparent" />

              <ol className="space-y-10 pl-12">
                {TIMELINE.map((node, idx) => (
                  <li key={node.id} className="relative">
                    <span className="absolute -left-1 -translate-x-1/2 top-0">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 0.4, delay: idx * 0.08 }}
                        viewport={{ once: true }}
                        className="h-4 w-4 rounded-full bg-white border-2 border-indigo-500 shadow-md"
                      />
                    </span>

                    <div className="bg-white/80 dark:bg-gray-800/60 rounded-2xl p-6 pl-8 shadow-md border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-lg font-semibold">{node.title}</h4>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{node.year}</div>
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-300 max-w-xl">{node.description}</div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>

          {/* Team */}
          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="rounded-3xl p-6 bg-gradient-to-b from-white to-white/80 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg"
          >
            <h3 className="text-xl font-bold mb-4">Leadership & Team</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">Small, empowered squads focused on delivering outcomes and sustaining excellence.</p>

            <ul className="space-y-4">
              {TEAM.slice(0, 4).map((m) => (
                <li key={m.id} className="flex items-start space-x-4">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white font-semibold">{m.name.split(" ")[0].charAt(0)}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{m.name}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{m.role}</div>
                      </div>
                      <div className="text-xs text-gray-400">{m.socials?.length ? `${m.socials.length} socials` : ""}</div>
                    </div>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{m.bio}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-4">
              <a href="#team" className="inline-flex items-center text-sm font-medium text-indigo-600">
                Meet the full team
                <span className="ml-2">
                  <IconChevron />
                </span>
              </a>
            </div>
          </motion.aside>
        </div>

        {/* Team Grid Expanded */}
        <section id="team" className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6">Core Team</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {TEAM.map((member, idx) => (
                <motion.article
                  key={member.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  viewport={{ once: true }}
                  className="rounded-2xl bg-white/80 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 p-6 shadow-lg"
                >
                  <div className="flex items-start space-x-4">
                    <div className="h-16 w-16 rounded-xl bg-gradient-to-tr from-indigo-600 to-rose-500 flex items-center justify-center text-white text-lg font-bold">{member.name.split(" ")[0].charAt(0)}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg">{member.name}</h4>
                      <div className="text-sm text-indigo-600 font-medium">{member.role}</div>
                      <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{member.bio}</p>

                      <div className="mt-4 flex items-center space-x-3">
                        {member.socials?.map((s) => (
                          <a key={s.key} href={s.href} className="text-sm text-gray-500 hover:text-indigo-600">
                            {s.key}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Stats + CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-3xl p-6 bg-gradient-to-tr from-white to-white/70 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl"
          >
            <h4 className="text-lg font-semibold">Impact & Reach</h4>
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-3xl font-extrabold">10+</div>
                <div className="text-xs text-gray-500">Years</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-extrabold">120+</div>
                <div className="text-xs text-gray-500">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-extrabold">40+</div>
                <div className="text-xs text-gray-500">Countries</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            viewport={{ once: true }}
            className="rounded-3xl p-6 bg-white/80 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 shadow-xl"
          >
            <h4 className="text-lg font-semibold">Technology Stack</h4>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">We use best-in-class tools and frameworks tailored to each project's needs.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["React", "TypeScript", "Node.js", "GraphQL", "Kubernetes", "AWS", "Postgres", "Redis"].map((t) => (
                <span key={t} className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="rounded-3xl p-6 bg-gradient-to-tr from-indigo-600 to-sky-500 text-white shadow-2xl"
          >
            <h4 className="text-lg font-semibold">Work With Us</h4>
            <p className="mt-4 text-sm">We collaborate with product teams to design and build scalable systems. Let's discuss how we can help.</p>
            <a href="#contact" className="mt-6 inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur rounded-lg text-white font-medium">
              Contact sales
n            </a>
          </motion.div>
        </div>

        {/* FAQs */}
        <section className="mb-24">
          <motion.h3
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl font-bold mb-6"
          >
            Frequently Asked Questions
          </motion.h3>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <details className="group rounded-2xl p-5 bg-white/80 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
              <summary className="cursor-pointer font-medium">How do you start a new engagement?</summary>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">We typically begin with a discovery phase to align on goals, constraints, and success metrics. From there we propose a roadmap and phased delivery plan.</p>
            </details>

            <details className="group rounded-2xl p-5 bg-white/80 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
              <summary className="cursor-pointer font-medium">What is your typical delivery cadence?</summary>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">We prefer short iterations with regular demos and feedback loops — typically 2-week sprints for engineering and weekly design reviews.</p>
            </details>

            <details className="group rounded-2xl p-5 bg-white/80 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
              <summary className="cursor-pointer font-medium">How do you handle security?</summary>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">Security is baked into our process: threat models, secure architecture reviews, automated scanning, and periodic penetration testing.</p>
            </details>

            <details className="group rounded-2xl p-5 bg-white/80 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
              <summary className="cursor-pointer font-medium">Can you work with our existing team?</summary>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">Yes. We collaborate closely with client teams and can augment with staff augmentation, coaching, or take ownership of end-to-end delivery.</p>
            </details>
          </motion.div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="rounded-3xl p-10 bg-gradient-to-r from-indigo-600 to-sky-500 text-white shadow-2xl mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold">Ready to transform your product?</h3>
              <p className="mt-3 text-sm">Tell us about your goals and we’ll prepare a pragmatic plan to move forward.</p>
            </div>

            <div>
              <a href="mailto:hello@company.com" className="inline-flex items-center justify-center px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold shadow">
                Get in touch
              </a>
            </div>
          </div>
        </section>

        {/* Footer micro */}
        <footer className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          <div className="flex items-center justify-between">
            <div>© {new Date().getFullYear()} Our Company. All rights reserved.</div>
            <div className="flex items-center space-x-4">
              <a href="#" className="hover:text-indigo-600">Privacy</a>
              <a href="#" className="hover:text-indigo-600">Terms</a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
