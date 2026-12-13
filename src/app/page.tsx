import { ExperienceList } from "@/components/experience-list"
import { LinkPreview } from "@/components/link-preview"
import { ProjectList } from "@/components/project-list"
import { SiteFooter } from "@/components/site-footer"
import { Tanglecube } from "@/components/tanglecube"
import { education, epitech } from "@/lib/portfolio-content"
import { siteConfig as site } from "@/lib/site-config"

const profilePageJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site.url,
  mainEntity: {
    "@id": `${site.url}/#person`,
    "@type": "Person",
    name: site.name,
    email: site.email,
    alternateName: ["Gregor Sternat", "gregorsternat"],
    url: site.url,
    description: site.description,
    jobTitle: "Freelance Software Engineer",
    knowsAbout: [
      "Full-stack web development",
      "Mobile development",
      "Cloud infrastructure",
      "Workflow automation",
      "Developer tools",
      "Go",
      "Rust",
      "TypeScript",
      "Swift",
    ],
    homeLocation: { "@type": "Place", name: "Paris, France" },
    affiliation: {
      "@type": "EducationalOrganization",
      name: epitech.institution,
      sameAs: epitech.href,
    },
    sameAs: [site.github, site.linkedin, site.twitter],
  },
}).replace(/</g, "\\u003c")

export default function Page() {
  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: profilePageJsonLd }}
      />
      <main>
        <header className="intro">
          <div className="identity">
            <h1>{site.name}</h1>
            <div className="contacts">
              <a href={`mailto:${site.email}`}>
                <span className="label">email</span>
              </a>
              <LinkPreview href={site.github} image="github" inline>
                github
              </LinkPreview>
              <a href={site.linkedin}>
                <span className="label">linkedin</span>
              </a>
              <LinkPreview href={site.resume} image="cv" inline>
                cv
              </LinkPreview>
            </div>
            <Tanglecube />
          </div>
          <p>
            I’m a freelance software engineer based in Paris, open to remote
            work.
          </p>
          <p>
            I build web and mobile apps, from the first prototype to production.
          </p>
        </header>
        <ExperienceList />
        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title">Selected projects</h2>
          <ProjectList />
        </section>
        <section id="education" aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <ul>
            {education.map(({ id, institution, href, degree, period }) => (
              <li key={id} className="school">
                <LinkPreview href={href} image={id}>
                  {institution}
                </LinkPreview>
                <span>{degree}</span>
                <span className="terms">{period}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
