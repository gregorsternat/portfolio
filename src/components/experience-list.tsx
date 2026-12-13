import { EntryList } from "@/components/entry-list"
import { LinkPreview } from "@/components/link-preview"
import { experience } from "@/lib/portfolio-content"

export function ExperienceList() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <EntryList>
        {experience.map(({ id, company, href, role, terms, work }) => (
          <article key={id} id={id}>
            <h3>
              <LinkPreview href={href} image={id}>
                {company}
              </LinkPreview>
              <span className="role">{role}</span>
            </h3>
            <p className="terms">
              {terms.map(({ label, period }, index) => (
                <span key={period} className="term">
                  {label && (
                    <span className="term-label">
                      {label}
                      {index < terms.length - 1 && (
                        <span aria-hidden className="term-arrow" />
                      )}
                    </span>
                  )}
                  <span>{period}</span>
                </span>
              ))}
            </p>
            {work.map((description) => (
              <p key={description} className="contribution">
                {description}
              </p>
            ))}
          </article>
        ))}
      </EntryList>
    </section>
  )
}
