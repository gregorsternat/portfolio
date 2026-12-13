"use client"

import { Children, type ReactNode, useId, useState } from "react"
import { motion, useReducedMotion } from "motion/react"

import { motionTokens } from "@/components/arc/lib/motion-tokens"

export function EntryList({ children }: { children: ReactNode }) {
  const id = useId()
  const [active, setActive] = useState<number | null>(null)
  const reduced = useReducedMotion()

  return (
    <motion.ol
      className="entries"
      onHoverEnd={() => setActive(null)}
      onBlur={() => setActive(null)}
    >
      {Children.map(children, (entry, index) => (
        <motion.li
          onFocus={() => setActive(index)}
          onHoverStart={() => setActive(index)}
        >
          {active === index && (
            <motion.span
              className="reading-mark"
              aria-hidden
              layoutId={id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={reduced ? { duration: 0 } : motionTokens.spring.morph}
            />
          )}
          {entry}
        </motion.li>
      ))}
    </motion.ol>
  )
}
