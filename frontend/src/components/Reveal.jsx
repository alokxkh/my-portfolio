import { createElement } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function Reveal({ children, className = '' }) {
  const reduceMotion = useReducedMotion()

  return createElement(
    motion.div,
    {
      className,
      initial: reduceMotion ? false : { opacity: 0, y: 16 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.15 },
      transition: {
        duration: reduceMotion ? 0 : 0.42,
        ease: 'easeOut',
      },
    },
    children,
  )
}
