"use client"

import { ArrowUpRight, FileText, GitFork, Globe } from "lucide-react"
import Image from "next/image"
import { useSyncExternalStore } from "react"

import { HoverCard } from "@/components/arc/hover-card/hover-card"
import { siteConfig } from "@/lib/site-config"
import styles from "./link-preview.module.css"

// The reading column, the outer gutter and a preview fit side by side.
const wideScreen = "(min-width: 68rem)"
function subscribe(listener: () => void) {
  const query = window.matchMedia(wideScreen)
  query.addEventListener("change", listener)
  return () => query.removeEventListener("change", listener)
}
const isWide = () => window.matchMedia(wideScreen).matches
const serverWidth = () => false

type LinkPreviewProps = {
  href: string
  image: string
  children: string
  inline?: boolean
}

export function LinkPreview({
  href,
  image,
  children,
  inline,
}: LinkPreviewProps) {
  const wide = useSyncExternalStore(subscribe, isWide, serverWidth)
  const beside = wide && !inline
  const { hostname, pathname } = new URL(href, siteConfig.url)
  const cv = href === siteConfig.resume
  const github = hostname === "github.com"
  const address = cv
    ? "CV · PDF · 1 page"
    : github
      ? hostname + pathname
      : hostname.replace(/^www\./, "")
  const Icon = cv ? FileText : github ? GitFork : Globe

  return (
    <HoverCard
      className={beside ? styles.beside : undefined}
      side={beside ? "right" : inline ? "bottom" : "top"}
      align={inline || beside ? "center" : "start"}
      openDelay={180}
      closeDelay={beside ? 260 : 140}
      content={
        <div className={styles.preview}>
          <Image
            className={cv ? styles.document : styles.page}
            src={`/links/${image}.jpg`}
            width={cv ? 552 : 768}
            height={cv ? 781 : 480}
            alt=""
            unoptimized
            loading="eager"
          />
          <div className={styles.address}>
            <Icon aria-hidden size={14} />
            <span>{address}</span>
          </div>
        </div>
      }
    >
      <a
        className="destination"
        href={href}
        aria-label={cv ? "View CV (PDF)" : undefined}
      >
        <span className="label">{children}</span>
        {!inline && (
          <span className={styles.arrow} aria-hidden>
            <ArrowUpRight />
            <ArrowUpRight />
          </span>
        )}
      </a>
    </HoverCard>
  )
}
