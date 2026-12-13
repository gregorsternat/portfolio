import { EntryList } from "@/components/entry-list"
import { LinkPreview } from "@/components/link-preview"
import { projects } from "@/lib/portfolio-content"

export function ProjectList() {
  return (
    <EntryList>
      {projects.map(({ name, href, description, stack, id }) => (
        <article key={id} id={id}>
          <div className="project-heading">
            <h3>
              <LinkPreview href={href} image={id}>
                {name}
              </LinkPreview>
            </h3>
            <span className="stack">{stack}</span>
          </div>
          <p>{description}</p>
        </article>
      ))}
    </EntryList>
  )
}
