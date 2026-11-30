import { Link } from "react-router-dom";

function FeaturedWork() {
  const technologies = [
    "React",
    "TypeScript",
    "JavaScript",
    "Vite",
    "Tailwind CSS",
    "Node.js",
    "Express",
    "REST APIs",
    "Storybook",
    "Vitest",
    "React Testing Library",
    "Accessibility",
  ];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-border px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-accent">
            Selected Work
          </p>

          <h2
            id="work-heading"
            className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl"
          >
            Featured Work
          </h2>

          <p className="mt-4 max-w-2xl leading-relaxed text-text-secondary">
            A selection of personal work exploring front-end development, UI
            implementation, and accessible web experiences.
          </p>
        </div>

        <article className="overflow-hidden rounded-xl border border-border bg-surface">
          <div className="grid md:grid-cols-2">
            {/* Project Preview */}
            <div className="flex items-center justify-center overflow-hidden bg-[#111722] p-4 sm:p-6">
              <img
                src="/images/video-crypt-preview.webp"
                alt="The Video Crypt horror movie rental application showing its movie catalog"
                loading="lazy"
                decoding="async"
                className="aspect-video w-full rounded-lg object-contain object-center transition-transform duration-300 ease-out hover:scale-[1.04] motion-reduce:transition-none"
              />
            </div>

            {/* Project Details */}
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="text-sm font-medium text-accent">
                Personal Learning Project
              </p>

              <h3 className="mt-3 text-2xl font-bold text-text-primary">
                The Video Crypt
              </h3>

              <p className="mt-4 leading-relaxed text-text-secondary">
                A personal learning project inspired by the video stores I
                visited growing up. I built this fictional horror movie rental
                storefront as a hands-on opportunity to explore React and
                TypeScript application development. Along the way, I practiced
                component architecture, API integration, application state
                management, runtime data validation, accessible interactions,
                and automated testing.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-page px-3 py-1.5 text-xs font-medium text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-6 text-sm font-medium">
                <Link
                  to="/projects/the-video-crypt"
                  className="text-accent underline decoration-current underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                >
                  View Case Study{" "}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="inline-block"
                  >
                    <path d="M3 8h10M8 3l5 5-5 5" />
                  </svg>
                </Link>

                <a
                  href="https://video-crypt.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline decoration-current underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                >
                  Live Demo{" "}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="inline-block"
                  >
                    <path d="M4 12 12 4M5 4h7v7" />
                  </svg>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>

                <a
                  href="https://github.com/constantmotion29/video-crypt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-primary underline decoration-current underline-offset-4 transition-colors hover:text-accent hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                >
                  GitHub Repository{" "}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="inline-block"
                  >
                    <path d="M4 12 12 4M5 4h7v7" />
                  </svg>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default FeaturedWork;
