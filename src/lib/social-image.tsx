import { ImageResponse } from "next/og"

import { siteConfig } from "@/lib/site-config"
import { plane, projectSurface, rest, surface } from "@/lib/tanglecube"

export function renderSocialImage() {
  const dots: string[] = []
  projectSurface(surface(), rest.yaw, rest.pitch, (x, y, r, alpha) => {
    dots.push(
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" opacity="${alpha.toFixed(2)}"/>`
    )
  })
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${plane} ${plane}">${dots.join("")}</svg>`
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        color: "black",
        background: "white",
        padding: "88px",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <div style={{ fontSize: 80, letterSpacing: "-4px" }}>
        {siteConfig.name}
      </div>
      <div style={{ fontSize: 34, color: "dimgray", marginTop: 8 }}>
        Freelance software engineer
      </div>
      <div style={{ fontSize: 28, marginTop: 24 }}>
        Paris, France · Open to remote work
      </div>
      <div style={{ fontSize: 26, position: "absolute", bottom: 68, left: 88 }}>
        gregor-sternat.com
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse accepts inline SVGs. */}
      <img
        src={`data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`}
        style={{ position: "absolute", right: 86, top: 185 }}
        width={260}
        height={260}
        alt=""
      />
    </div>,
    { width: siteConfig.image.width, height: siteConfig.image.height }
  )
}
