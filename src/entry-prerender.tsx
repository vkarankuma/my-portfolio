import { renderToStaticMarkup } from 'react-dom/server';
import { portfolioData } from './data/portfolio';
import {
  ROUTE_SEO,
  getStructuredDataForRoute,
  type AppRoute,
  type RouteSeoMeta,
} from './data/seo';

function StaticHeader({ route }: { route: AppRoute }) {
  return (
    <header className="border-b border-white/[0.08] bg-[#080B12]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:h-[72px] sm:px-8 lg:px-10">
        <a href={route === 'about' ? '/' : '#home'} className="flex items-center gap-3">
          <span>{portfolioData.monogram}</span>
          <span>{portfolioData.name}</span>
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          {portfolioData.navItems.map((item) => (
            <a
              key={item.id}
              href={item.id === 'about' && route === 'about' ? '/about' : `/${item.href}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function StaticFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#080B12] px-5 py-12 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p>{portfolioData.name}</p>
        <p>{portfolioData.tagline}</p>
        <nav aria-label="Footer navigation">
          {portfolioData.footerNavItems.map((item) => (
            <a key={item.id} href={`/${item.href}`}>
              {item.label}
            </a>
          ))}
          <a href="/about">More About Me</a>
        </nav>
        <div>
          <a href={portfolioData.contact.github.url} rel="noopener noreferrer">
            GitHub
          </a>
          <a href={portfolioData.contact.linkedin.url} rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${portfolioData.contact.email}`}>{portfolioData.contact.email}</a>
        </div>
        <p>{portfolioData.footer.copyright}</p>
      </div>
    </footer>
  );
}

function StaticHomePage() {
  const { hero, projects, experience, skills, about, learningJourney, interests, contact } =
    portfolioData;

  return (
    <div className="relative min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <StaticHeader route="home" />
      <main id="main-content" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <section id="home" aria-label="Introduction">
          <p>{hero.eyebrow}</p>
          <h1>{hero.heading}</h1>
          <p>{hero.rotatingHeadlines.join(' · ')}</p>
          <p>{hero.introduction}</p>
          <a href={hero.primaryCta.href}>{hero.primaryCta.label}</a>
          <a href={hero.secondaryCta.href}>{hero.secondaryCta.label}</a>
          <a href={contact.github.url} rel="noopener noreferrer">
            GitHub
          </a>
          <a href={contact.linkedin.url} rel="noopener noreferrer">
            LinkedIn
          </a>
        </section>

        <section id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading">{projects.heading}</h2>
          <p>{projects.subtitle}</p>
          {projects.items.map((project) => (
            <article key={project.id} id={`project-${project.id}`}>
              <p>
                Project {project.index} · {project.category} · {project.label}
              </p>
              <h3>{`${project.title} – ${project.subtitle}`}</h3>
              <p>{project.description}</p>
              <h4>{project.problemHeading}</h4>
              <p>{project.problem}</p>

              {project.keyFeatures && (
                <>
                  <h4>Key Features</h4>
                  <ul>
                    {project.keyFeatures.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </>
              )}

              <h4>My Contribution</h4>
              <ul>
                {project.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {project.techStack && (
                <>
                  <h4>Project Technology Stack</h4>
                  <ul>
                    {project.techStack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </>
              )}

              {project.focusAreas && (
                <>
                  <h4>Focus Areas</h4>
                  <ul>
                    {project.focusAreas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </>
              )}

              <p>{project.transparencyNote}</p>

              {project.githubUrl && (
                <a href={project.githubUrl} rel="noopener noreferrer">
                  {project.title} GitHub Repository
                </a>
              )}
              {project.demoUrl && (
                <a href={project.demoUrl} rel="noopener noreferrer">
                  Watch {project.title} Demo
                </a>
              )}
              {project.researchReportUrl && (
                <a href={project.researchReportUrl} rel="noopener noreferrer">
                  View MediNova Research Report (PDF)
                </a>
              )}
            </article>
          ))}

          <div>
            <h3>MediNova Concept Flow</h3>
            <ol>
              {projects.mediNovaFlow.map((step) => (
                <li key={step.id}>
                  <strong>{step.label}:</strong> {step.challenge}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-heading">
          <h2 id="experience-heading">{experience.heading}</h2>
          <p>{experience.subtitle}</p>
          <article>
            <h3>{experience.event.title}</h3>
            <dl>
              <dt>Participation</dt>
              <dd>{experience.event.participation}</dd>
              <dt>Date</dt>
              <dd>{experience.event.date}</dd>
            </dl>
            <p>{experience.event.description}</p>
            <a href={experience.event.certificateUrl} rel="noopener noreferrer">
              Download Participation Certificate (PDF)
            </a>
          </article>
        </section>

        <section id="skills" aria-labelledby="skills-heading">
          <h2 id="skills-heading">{skills.heading}</h2>
          <p>{skills.subtitle}</p>
          {skills.categories.map((category) => (
            <div key={category.id}>
              <h3>{category.title}</h3>
              <ul>
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <h3>{skills.currentlyLearningHeading}</h3>
          <ul>
            {skills.currentlyLearning.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section id="about" aria-labelledby="about-heading">
          <h2 id="about-heading">{about.heading}</h2>
          <p>{about.subtitle}</p>
          {about.shortParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <a href="/about">{about.readMoreLabel}</a>
          <aside aria-label="Education">
            <h3>Education</h3>
            <dl>
              <dt>Institution</dt>
              <dd>{about.education.institution}</dd>
              <dt>Degree</dt>
              <dd>{about.education.degree}</dd>
              <dt>Branch</dt>
              <dd>{about.education.branch}</dd>
              <dt>Expected Graduation</dt>
              <dd>{about.education.expectedGraduation}</dd>
              <dt>Status</dt>
              <dd>{about.education.status}</dd>
            </dl>
          </aside>
        </section>

        <section id="learning-journey" aria-labelledby="learning-journey-heading">
          <h2 id="learning-journey-heading">{learningJourney.heading}</h2>
          <p>{learningJourney.subtitle}</p>
          <p>{learningJourney.introduction}</p>
          <ol>
            {learningJourney.goals.map((goal) => (
              <li key={goal.number}>
                <h3>{goal.title}</h3>
                <p>{goal.description}</p>
                <p>{goal.focusAreas.join(' · ')}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="interests" aria-labelledby="interests-heading">
          <h2 id="interests-heading">{interests.heading}</h2>
          <ul>
            {interests.items.map((interest) => (
              <li key={interest.label}>
                <a href={`#${interest.targetId}`}>{interest.label}</a>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">{contact.heading}</h2>
          <p>{contact.description}</p>
          <ul>
            <li>
              <a href={contact.github.url} rel="noopener noreferrer">
                GitHub: {contact.github.handle}
              </a>
            </li>
            <li>
              <a href={contact.linkedin.url} rel="noopener noreferrer">
                LinkedIn: {contact.linkedin.handle}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>Email: {contact.email}</a>
            </li>
          </ul>
        </section>
      </main>
      <StaticFooter />
    </div>
  );
}

function StaticAboutPage() {
  const { paragraphs, education } = portfolioData.about;
  const { heading, eyebrow, subtitle, interestsHeading, interests, learningHeading, learningItems } =
    portfolioData.aboutPage;

  return (
    <div className="relative min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <StaticHeader route="about" />
      <main id="main-content" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <a href="/">Back to Home</a>
        <header>
          <p>{eyebrow}</p>
          <h1>{heading}</h1>
          <p>{subtitle}</p>
        </header>

        <section aria-label="Biography and education">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <aside aria-labelledby="about-education-heading">
            <h2 id="about-education-heading">Education</h2>
            <dl>
              <dt>Institution</dt>
              <dd>{education.institution}</dd>
              <dt>Degree</dt>
              <dd>{education.degree}</dd>
              <dt>Branch</dt>
              <dd>{education.branch}</dd>
              <dt>Expected Graduation</dt>
              <dd>{education.expectedGraduation}</dd>
              <dt>Status</dt>
              <dd>{education.status}</dd>
            </dl>
          </aside>
        </section>

        <section aria-labelledby="about-interests-heading">
          <h2 id="about-interests-heading">{interestsHeading}</h2>
          <ul>
            {interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="about-learning-heading">
          <h2 id="about-learning-heading">{learningHeading}</h2>
          <ol>
            {learningItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>

        <a href="/">Return to Portfolio</a>
      </main>
      <StaticFooter />
    </div>
  );
}

export interface PrerenderResult {
  html: string;
  meta: RouteSeoMeta;
  jsonLd: Record<string, unknown>;
}

export function renderRoute(route: AppRoute): PrerenderResult {
  const html = renderToStaticMarkup(route === 'about' ? <StaticAboutPage /> : <StaticHomePage />);
  return {
    html,
    meta: ROUTE_SEO[route],
    jsonLd: getStructuredDataForRoute(route),
  };
}
