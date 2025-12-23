"use client";

import PageIllustration from "@/components/page-illustration";
import ScrollAnimation from "@/components/scroll-animation";

// Hero content configuration
const HERO_CONTENT = {
  headline: "Transform Your Campus into a Digital Powerhouse",
  subheadline:
    "The all-in-one platform connecting students, colleges, and universities. Streamline operations, enhance learning, and accelerate career success — all in one unified ecosystem.",
  tagline: "Ready to revolutionize education? Join leading institutions preparing for the future.",
  primaryCTA: {
    text: "Get Early Access",
    href: "#contact",
  },
  secondaryCTA: {
    text: "See How It Works",
    href: "#about",
  },
  urgency: "Limited spots available for early adopters",
};

export default function HeroHome() {
  const handleLearnMoreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative" aria-labelledby="hero-heading">
      <PageIllustration />
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Hero content */}
        <div className="pb-12 pt-32 md:pb-20 md:pt-40">
          {/* Section header */}
          <ScrollAnimation>
            <div className="pb-12 text-center md:pb-16">
              <h1
                id="hero-heading"
                className="mb-6 border-y px-4 text-4xl font-bold leading-tight [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-300/.8),transparent)1] sm:text-5xl md:text-6xl"
              >
                {HERO_CONTENT.headline}
              </h1>
            <div className="mx-auto max-w-4xl">
              <p
                className="mb-4 px-4 text-base leading-relaxed text-gray-700 sm:text-lg"
                data-aos="zoom-y-out"
                data-aos-delay={300}
              >
                {HERO_CONTENT.subheadline}
              </p>
              <p className="mb-6 px-4 text-sm font-medium text-blue-600 sm:text-base">
                {HERO_CONTENT.tagline}
              </p>
              <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                {HERO_CONTENT.urgency}
              </div>
              <div className="relative before:absolute before:inset-0 before:border-y before:[border-image:linear-gradient(to_right,transparent,--theme(--color-slate-300/.8),transparent)1]">
                <div
                  className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center"
                  data-aos="zoom-y-out"
                  data-aos-delay={450}
                >
                  <a
                    className="btn group mb-4 min-h-[44px] w-full bg-gradient-to-r from-blue-600 to-blue-500 gradient-animate text-white shadow-sm hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:mb-0 sm:w-auto scale-hover"
                    href={HERO_CONTENT.primaryCTA.href}
                  >
                    <span className="relative inline-flex items-center">
                      {HERO_CONTENT.primaryCTA.text}{" "}
                      <span className="ml-1 tracking-normal text-blue-300 transition-transform group-hover:translate-x-0.5">
                        -&gt;
                      </span>
                    </span>
                  </a>
                  <a
                    className="btn min-h-[44px] w-full bg-white text-gray-800 shadow-sm hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 sm:ml-4 sm:w-auto scale-hover color-transition"
                    href={HERO_CONTENT.secondaryCTA.href}
                    onClick={handleLearnMoreClick}
                  >
                    {HERO_CONTENT.secondaryCTA.text}
                  </a>
                </div>
              </div>
            </div>
            </div>
          </ScrollAnimation>
          {/* Prolync Workspace Preview */}
          <ScrollAnimation delay={200}>
            <div className="mx-auto max-w-5xl px-4">
            <div className="relative aspect-video rounded-2xl bg-white shadow-xl overflow-hidden before:pointer-events-none before:absolute before:-inset-3 before:border-y before:[border-image:linear-gradient(to_right,transparent,--theme(--color-slate-300/.8),transparent)1] after:absolute after:-inset-3 after:-z-10 after:border-x after:[border-image:linear-gradient(to_bottom,transparent,--theme(--color-slate-300/.8),transparent)1] md:before:-inset-5 md:after:-inset-5">
              {/* Browser Chrome */}
              <div className="absolute top-0 left-0 right-0 h-8 bg-gray-100 border-b border-gray-200 flex items-center px-3 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="bg-white rounded px-3 py-0.5 text-xs text-gray-600 border border-gray-200">
                    workspace.prolync.com
                  </div>
                </div>
              </div>

              {/* Workspace Content */}
              <div className="absolute top-8 left-0 right-0 bottom-0 bg-gradient-to-br from-blue-50 to-indigo-50">
                {/* Sidebar */}
                <div className="absolute left-0 top-0 bottom-0 w-16 bg-indigo-600 flex flex-col items-center py-4 gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                    <div className="w-4 h-4 bg-white/80 rounded"></div>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-white/10"></div>
                  <div className="w-8 h-8 rounded-lg bg-white/10"></div>
                  <div className="w-8 h-8 rounded-lg bg-white/10"></div>
                </div>

                {/* Main Content Area */}
                <div className="absolute left-16 top-0 right-0 bottom-0 p-4">
                  {/* Header */}
                  <div className="bg-white rounded-lg shadow-sm p-3 mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-500 to-indigo-600"></div>
                      <div className="h-3 w-24 bg-gray-200 rounded"></div>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-6 h-6 rounded-full bg-gray-100"></div>
                      <div className="w-6 h-6 rounded-full bg-gray-100"></div>
                    </div>
                  </div>

                  {/* Dashboard Cards */}
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="bg-white rounded-lg shadow-sm p-2">
                      <div className="h-2 w-12 bg-blue-200 rounded mb-2"></div>
                      <div className="h-4 w-16 bg-blue-500 rounded"></div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm p-2">
                      <div className="h-2 w-12 bg-green-200 rounded mb-2"></div>
                      <div className="h-4 w-16 bg-green-500 rounded"></div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm p-2">
                      <div className="h-2 w-12 bg-purple-200 rounded mb-2"></div>
                      <div className="h-4 w-16 bg-purple-500 rounded"></div>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="bg-white rounded-lg shadow-sm p-3 h-32">
                    <div className="flex items-center justify-between mb-2">
                      <div className="h-3 w-20 bg-gray-300 rounded"></div>
                      <div className="h-2 w-12 bg-gray-200 rounded"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 w-full bg-gray-100 rounded"></div>
                      <div className="h-2 w-5/6 bg-gray-100 rounded"></div>
                      <div className="h-2 w-4/6 bg-gray-100 rounded"></div>
                      <div className="h-2 w-full bg-gray-100 rounded"></div>
                      <div className="h-2 w-3/6 bg-gray-100 rounded"></div>
                    </div>
                  </div>
                </div>

                {/* Coming Soon Badge */}
                <div className="absolute bottom-4 right-4">
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg">
                    Coming Soon
                  </div>
                </div>
              </div>
            </div>
          </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
