"use client"

import { ArrowUp } from "lucide-react"
import { useTheme } from "next-themes"
import { useSyncExternalStore } from "react"

import { CopyButton } from "@/components/arc/copy-button/copy-button"
import { ThemeSwitch } from "@/components/arc/theme-switch/theme-switch"
import { siteConfig as site } from "@/lib/site-config"

const subscribe = () => () => {}

export function SiteFooter() {
  const { resolvedTheme, setTheme } = useTheme()
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
  return (
    <footer id="contact">
      <h2>Work with me</h2>
      <p>
        Have a project in mind? Tell me what you’re building and when you’d like
        to start. You can write in English or French.
      </p>
      <div className="email">
        <a href={`mailto:${site.email}`}>
          <span className="label">{site.email}</span>
        </a>
        {hydrated && (
          <CopyButton
            label="Copy email address"
            iconOnly
            variant="plain"
            value={site.email}
          />
        )}
      </div>
      <div className="bottom">
        <div className="footer-links">
          <a href={site.resume} download="Gregor-Sternat-CV.pdf">
            <span className="label">Download CV</span>
          </a>
          <a href={site.linkedin}>
            <span className="label">LinkedIn</span>
          </a>
          <a href={site.twitter}>
            <span className="label">X</span>
          </a>
        </div>
        <div className="utilities">
          {hydrated && (
            <ThemeSwitch
              iconOnly
              theme={resolvedTheme === "dark" ? "dark" : "light"}
              onThemeChange={(next) => setTheme(next)}
            />
          )}
          <a href="#top" aria-label="Back to top">
            <ArrowUp size={17} strokeWidth={1.65} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
