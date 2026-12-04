import type { ComponentProps } from 'react'
import { m } from 'motion/react'

type PillProps = Omit<ComponentProps<typeof m.a>, 'className'> & { variant?: 'solid' | 'outline'; className?: string }

const press = { type: 'spring', stiffness: 520, damping: 30 } as const

// Square-cornered link button with a springy press, animated with Motion.
export default function Pill({ variant = 'solid', className, ...props }: PillProps) {
  return (
    <m.a
      className={`btn btn-${variant}${className ? ` ${className}` : ''}`}
      whileHover={{ y: -2, transition: press }}
      whileTap={{ scale: 0.96, transition: press }}
      transition={press}
      {...props}
    />
  )
}
