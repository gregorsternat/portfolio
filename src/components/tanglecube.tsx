"use client"

import { useReducedMotion, useScroll, useSpring } from "motion/react"
import { useTheme } from "next-themes"
import { useEffect, useRef } from "react"

import { motionTokens } from "@/components/arc/lib/motion-tokens"
import { plane, projectSurface, rest, surface } from "@/lib/tanglecube"

export function Tanglecube() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const { resolvedTheme } = useTheme()
  const yaw = useSpring(rest.yaw, motionTokens.spring.smooth)
  const entrance = useSpring(-1.25, {
    ...motionTokens.spring.smooth,
    visualDuration: motionTokens.duration.considered * 2,
  })
  const pitch = useSpring(rest.pitch, motionTokens.spring.smooth)
  const { scrollY } = useScroll()

  useEffect(() => {
    if (reduced) entrance.jump(0)
    else entrance.set(0)
  }, [entrance, reduced])

  useEffect(() => {
    const node = canvas.current
    const ctx = node?.getContext("2d")
    if (!node || !ctx) return
    const points = surface()
    let color = ""
    const size = node.width
    let frame = 0
    function paint() {
      frame = 0
      if (!ctx || !node) return
      color ||= getComputedStyle(node).color
      const a = reduced
        ? rest.yaw
        : entrance.get() + yaw.get() + Math.min(400, scrollY.get()) / 490
      const b = reduced ? rest.pitch : pitch.get()
      ctx.clearRect(0, 0, size, size)
      ctx.fillStyle = color
      projectSurface(points, a, b, (px, py, r, opacity) => {
        ctx.globalAlpha = opacity
        ctx.beginPath()
        ctx.arc(px, py, r, 0, Math.PI * 2)
        ctx.fill()
      })
    }
    function render() {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    render()
    if (reduced) return () => cancelAnimationFrame(frame)
    const stop = [
      entrance.on("change", render),
      yaw.on("change", render),
      pitch.on("change", render),
      scrollY.on("change", (position) => {
        if (position < 410) render()
      }),
    ]
    return () => {
      stop.forEach((fn) => fn())
      cancelAnimationFrame(frame)
    }
  }, [entrance, pitch, yaw, scrollY, reduced, resolvedTheme])

  return (
    <span
      className="signature"
      aria-hidden
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return
        const rect = event.currentTarget.getBoundingClientRect()
        yaw.set(
          rest.yaw + ((event.clientX - rect.left) / rect.width - 0.5) * 1.9
        )
        pitch.set(
          rest.pitch - ((event.clientY - rect.top) / rect.height - 0.5) * 1.5
        )
      }}
      onPointerLeave={() => {
        yaw.set(rest.yaw)
        pitch.set(rest.pitch)
      }}
    >
      <canvas width={plane} height={plane} ref={canvas} aria-hidden />
    </span>
  )
}
