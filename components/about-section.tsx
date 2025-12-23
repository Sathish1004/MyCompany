import ScrollAnimation from "./scroll-animation";

export default function AboutSection() {
  return (
    <section id="about" className="relative py-12 md:py-20" aria-labelledby="about-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <ScrollAnimation>
          <div className="pb-8 text-center md:pb-12">
            <h2 id="about-heading" className="text-4xl font-bold leading-tight md:text-5xl">About Prolync</h2>
          </div>
        </ScrollAnimation>

        {/* Company Description */}
        <ScrollAnimation delay={100}>
          <div className="mx-auto max-w-6xl pb-10 text-center md:pb-14">
            <p className="text-xl md:text-2xl leading-relaxed text-gray-800 mb-6">
              At Prolync, we're reimagining the way education connects with technology. As a forward-thinking, technology-driven company, we are committed to building next-generation software solutions that simplify education, enhance learning experiences, and empower institutions to achieve their fullest potential.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed text-gray-700">
              Our platform leverages cutting-edge digital tools to streamline operations, support student success, and drive organizational growth. By combining the power of cloud technology, user-centered design, and educational expertise, we are shaping the future of education through scalable, seamless, and innovative solutions.
            </p>
          </div>
        </ScrollAnimation>

        {/* Mission and Vision */}
        <ScrollAnimation delay={200}>
          <div className="mx-auto grid max-w-6xl gap-8 pb-10 sm:grid-cols-2 md:gap-10 md:pb-14">
          {/* Vision */}
          <div className="text-center bg-white rounded-xl p-8 shadow-sm hover-lift">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-indigo-100 mb-5">
              <svg className="w-7 h-7 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="mb-4 text-2xl font-semibold md:text-3xl">
              Our Vision
            </h3>
            <p className="text-lg md:text-xl leading-relaxed text-gray-600 mb-4">
              A world where education and work are fully integrated, enabling smoother transitions from the classroom to the workplace.
            </p>
            <p className="text-base md:text-lg leading-relaxed text-gray-500">
              By creating a unified digital ecosystem for both institutions and students, we aim to break down traditional barriers in education, fostering continuous learning, growth, and career development at every level.
            </p>
          </div>

          {/* Mission */}
          <div className="text-center bg-white rounded-xl p-8 shadow-sm hover-lift">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 mb-5">
              <svg className="w-7 h-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="mb-4 text-2xl font-semibold md:text-3xl">
              Our Mission
            </h3>
            <p className="text-lg md:text-xl leading-relaxed text-gray-600 mb-4">
              To create scalable digital solutions that help educational institutions thrive in an ever-evolving digital world.
            </p>
            <p className="text-base md:text-lg leading-relaxed text-gray-500">
              Whether it's simplifying day-to-day operations for educators, enhancing learning experiences for students, or providing administrators with insightful data to make informed decisions, Prolync is here to make education easier, smarter, and more connected.
            </p>
          </div>
        </div>
        </ScrollAnimation>

        {/* Why Choose Us */}
        <ScrollAnimation delay={300}>
        <div>
          <h3 className="mb-8 text-center text-3xl font-bold leading-tight md:mb-12 md:text-4xl">
            Why Choose Us
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 items-stretch">
            {/* Card 1: Unified Management */}
            <ScrollAnimation delay={0}>
              <div className="rounded-lg border border-gray-200 bg-white p-7 shadow-sm hover-lift glow-on-hover h-full flex flex-col">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                <svg
                  className="h-7 w-7 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h4 className="mb-3 text-lg font-semibold sm:text-xl">Unified Management</h4>
              <p className="text-base leading-relaxed text-gray-600 mb-3 flex-grow">
                Gone are the days of managing multiple disconnected systems. With Prolync, everything you need to run an educational institution is housed in one powerful platform.
              </p>
              <p className="text-sm leading-relaxed text-gray-500">
                From admissions to grading to financial operations, our integrated system means educators, administrators, and students can work together seamlessly.
              </p>
              </div>
            </ScrollAnimation>

            {/* Card 2: Education-Specific Design */}
            <ScrollAnimation delay={150}>
              <div className="rounded-lg border border-gray-200 bg-white p-7 shadow-sm hover-lift glow-on-hover h-full flex flex-col">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                <svg
                  className="h-6 w-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h4 className="mb-3 text-base font-semibold sm:text-lg">
                Education-Specific Design
              </h4>
              <p className="text-sm leading-relaxed text-gray-600 mb-3 flex-grow">
                Prolync isn't just another generic platform. It's designed specifically with the needs of educational institutions in mind, understanding the unique challenges you face.
              </p>
              <p className="text-xs leading-relaxed text-gray-500">
                Whether managing course schedules, tracking student progress, or coordinating faculty, our intuitive features are tailored to make your job easier.
              </p>
              </div>
            </ScrollAnimation>

            {/* Card 3: Cloud-Based Scalability */}
            <ScrollAnimation delay={300}>
              <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover-lift glow-on-hover h-full flex flex-col">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <svg
                  className="h-6 w-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                  />
                </svg>
              </div>
              <h4 className="mb-3 text-base font-semibold sm:text-lg">
                Cloud-Based Scalability
              </h4>
              <p className="text-sm leading-relaxed text-gray-600 mb-3 flex-grow">
                Education is rapidly evolving, and so should your tools. Prolync's cloud-based infrastructure ensures your institution can grow without limits.
              </p>
              <p className="text-xs leading-relaxed text-gray-500">
                Whether you're a small community college or a sprawling university, our platform scales to meet your needs without maintenance worries.
              </p>
              </div>
            </ScrollAnimation>

            {/* Card 4: Data-Driven Insights */}
            <ScrollAnimation delay={450}>
              <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover-lift glow-on-hover h-full flex flex-col">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <svg
                  className="h-6 w-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h4 className="mb-3 text-base font-semibold sm:text-lg">Data-Driven Insights</h4>
              <p className="text-sm leading-relaxed text-gray-600 mb-3 flex-grow">
                In today's educational landscape, data is power. Prolync's advanced analytics provide real-time insights into student performance and institutional operations.
              </p>
              <p className="text-xs leading-relaxed text-gray-500">
                Make informed decisions with actionable data and leverage predictive analytics to foresee trends and implement proactive strategies.
              </p>
              </div>
            </ScrollAnimation>

            {/* Card 5: Collaboration & Communication */}
            <ScrollAnimation delay={600}>
              <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover-lift glow-on-hover h-full flex flex-col">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <svg
                  className="h-6 w-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
                  />
                </svg>
              </div>
              <h4 className="mb-3 text-base font-semibold sm:text-lg">Collaboration & Communication</h4>
              <p className="text-sm leading-relaxed text-gray-600 mb-3 flex-grow">
                Education today is collaborative. Prolync facilitates real-time communication between students, educators, and administrative staff.
              </p>
              <p className="text-xs leading-relaxed text-gray-500">
                From video conferencing and messaging to discussion forums and group workspaces, our platform encourages engagement and teamwork.
              </p>
              </div>
            </ScrollAnimation>

            {/* Card 6: Security & Reliability */}
            <ScrollAnimation delay={750}>
              <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover-lift glow-on-hover h-full flex flex-col">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <svg
                  className="h-6 w-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h4 className="mb-3 text-base font-semibold sm:text-lg">Security & Reliability</h4>
              <p className="text-sm leading-relaxed text-gray-600 mb-3 flex-grow">
                Your data security is our top priority. Prolync employs enterprise-grade security measures, encryption, and regular backups to protect sensitive information.
              </p>
              <p className="text-xs leading-relaxed text-gray-500">
                With 99.9% uptime guarantee and 24/7 monitoring, you can trust that your educational operations run smoothly without interruption.
              </p>
              </div>
            </ScrollAnimation>
          </div>
        </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
