"use client";

import ScrollAnimation from "./scroll-animation";

export default function ProductsSection() {
  return (
    <section id="products" className="relative bg-gray-900" aria-labelledby="products-heading">
      {/* Background gradient effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2">
          <div className="h-80 w-80 rounded-full bg-gradient-to-tr from-blue-500 to-gray-900 opacity-40 blur-[160px]" />
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Section header */}
          <ScrollAnimation>
            <div className="mx-auto max-w-3xl pb-12 text-center md:pb-20">
              <h2 id="products-heading" className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,theme(colors.gray.200),theme(colors.blue.200),theme(colors.gray.50),theme(colors.blue.300),theme(colors.gray.200))] bg-[length:200%_auto] bg-clip-text px-4 pb-4 font-nacelle text-2xl font-semibold leading-tight text-transparent sm:text-3xl md:text-4xl">
                Our Ecosystem: Built for Education
              </h2>
              <p className="px-4 text-base leading-relaxed text-gray-400 sm:text-lg">
                We're developing two powerful workspaces under one brand — both designed for the future of education
              </p>
            </div>
          </ScrollAnimation>

          {/* Product cards */}
          <div className="mx-auto grid max-w-sm gap-6 sm:gap-8 md:max-w-2xl md:grid-cols-1 lg:max-w-none lg:grid-cols-2 lg:items-stretch">
            {/* EduWorkspace Card */}
            <ScrollAnimation delay={200}>
              <div className="group relative flex flex-col rounded-2xl border border-transparent bg-gray-800/50 p-6 backdrop-blur-sm hover-lift glow-minimal sm:p-8 h-full">
                {/* Border gradient effect */}
                <div className="pointer-events-none absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-blue-500/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="mb-6">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1.5 text-sm font-medium text-blue-400">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    For Institutions
                  </div>
                  <h3 className="mb-4 text-xl font-bold text-white sm:text-2xl">
                    Prolync EduWorkspace
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-400 sm:text-base mb-4">
                    A comprehensive digital platform designed specifically for colleges and universities to streamline academics, operations, and student engagement. Transform your institution with an all-in-one solution that brings together every aspect of educational management into one unified, powerful system.
                  </p>
                  <p className="text-sm leading-relaxed text-gray-400 sm:text-base">
                    From admissions to alumni management, from course scheduling to financial operations, EduWorkspace provides the tools your institution needs to thrive in the digital age.
                  </p>
                </div>

                {/* Features list */}
                <div className="space-y-4 flex-grow">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 sm:text-sm">
                    Comprehensive Features
                  </p>
                  <ul className="space-y-3 sm:space-y-4">
                    <li className="flex items-start gap-2 sm:gap-3">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="text-sm font-medium text-white sm:text-base">Complete ERP System</span>
                        <p className="text-xs text-gray-400 sm:text-sm">Integrated enterprise resource planning covering admissions, finance, HR, inventory, and administrative operations</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="text-sm font-medium text-white sm:text-base">Advanced Learning Management</span>
                        <p className="text-xs text-gray-400 sm:text-sm">Full-featured LMS with course creation, content delivery, assessments, grading, and student progress tracking</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="text-sm font-medium text-white sm:text-base">Collaboration & Communication</span>
                        <p className="text-xs text-gray-400 sm:text-sm">Real-time messaging, video conferencing, discussion forums, and team collaboration spaces</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="text-sm font-medium text-white sm:text-base">Analytics & Insights</span>
                        <p className="text-xs text-gray-400 sm:text-sm">Comprehensive dashboards with real-time data visualization, predictive analytics, and customizable reports</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="text-sm font-medium text-white sm:text-base">Career Services & Placement</span>
                        <p className="text-xs text-gray-400 sm:text-sm">End-to-end placement management with company connections, interview scheduling, and career development tracking</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="text-sm font-medium text-white sm:text-base">Student Information System</span>
                        <p className="text-xs text-gray-400 sm:text-sm">Complete student lifecycle management from enrollment to graduation with attendance, grades, and records</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </ScrollAnimation>

            {/* Student Workspace Card */}
            <ScrollAnimation delay={350}>
              <div className="group relative flex flex-col rounded-2xl border border-transparent bg-gray-800/50 p-6 backdrop-blur-sm hover-lift glow-minimal sm:p-8 h-full">
                {/* Border gradient effect */}
                <div className="pointer-events-none absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-blue-500/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="mb-6">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1.5 text-sm font-medium text-blue-400">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    For Students
                  </div>
                  <h3 className="mb-4 text-xl font-bold text-white sm:text-2xl">
                    Prolync Student Workspace
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-400 sm:text-base mb-4">
                    An all-in-one platform designed to empower students throughout their academic and professional journey. Learn new skills, practice coding, build impressive portfolios, and accelerate your career path from campus to industry with tools built specifically for student success.
                  </p>
                  <p className="text-sm leading-relaxed text-gray-400 sm:text-base">
                    Whether you're mastering new technologies, preparing for placements, or showcasing your work to recruiters, Student Workspace provides everything you need in one place.
                  </p>
                </div>

                {/* Features list */}
                <div className="space-y-4 flex-grow">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 sm:text-sm">
                    Comprehensive Features
                  </p>
                  <ul className="space-y-3 sm:space-y-4">
                    <li className="flex items-start gap-2 sm:gap-3">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="text-sm font-medium text-white sm:text-base">TalentHub Portfolio Builder</span>
                        <p className="text-xs text-gray-400 sm:text-sm">Create stunning portfolios to showcase your projects, certifications, achievements, and skills to potential employers</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="text-sm font-medium text-white sm:text-base">Interactive Coding Platform</span>
                        <p className="text-xs text-gray-400 sm:text-sm">Practice programming with hands-on challenges, real-time code execution, and instant feedback across multiple languages</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="text-sm font-medium text-white sm:text-base">Personalized Learning Paths</span>
                        <p className="text-xs text-gray-400 sm:text-sm">Access curated courses, track your progress, earn certificates, and follow customized learning journeys</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="text-sm font-medium text-white sm:text-base">Career Readiness Analytics</span>
                        <p className="text-xs text-gray-400 sm:text-sm">Track your skill development, get career recommendations, and measure your readiness for job opportunities</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="text-sm font-medium text-white sm:text-base">Placement Preparation</span>
                        <p className="text-xs text-gray-400 sm:text-sm">Access interview prep materials, mock tests, company-specific resources, and connect with placement opportunities</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="text-sm font-medium text-white sm:text-base">Collaboration & Networking</span>
                        <p className="text-xs text-gray-400 sm:text-sm">Connect with peers, join study groups, participate in hackathons, and build your professional network</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </ScrollAnimation>
          </div>

          {/* Launching Soon Banner and CTA */}
          <ScrollAnimation delay={400}>
            <div className="mx-auto mt-12 max-w-3xl text-center md:mt-16">
              {/* Launching Soon Badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 gradient-animate px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/50 float-animation">
                <svg className="h-4 w-4 pulse-subtle" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <circle cx="10" cy="10" r="4" />
                </svg>
                Launching Soon
              </div>

              {/* CTA Text and Button */}
              <h3 className="mb-4 px-4 text-xl font-bold leading-tight text-white sm:text-2xl md:text-3xl">
                Be Part of the Future
              </h3>
              <p className="mb-6 px-4 text-base leading-relaxed text-gray-400">
                Join our waitlist today and get early access when we launch
              </p>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 gradient-animate px-6 py-3 font-medium text-white shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 scale-hover"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Join Our Waitlist
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </ScrollAnimation>


        </div>
      </div>


    </section>
  );
}
