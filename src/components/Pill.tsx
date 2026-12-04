import type { ComponentProps } from 'react'
import { m } from 'motion/react'

type PillProps = Omit<ComponentProps<typeof m.a>, 'className'> & { variant?: 'solid' | 'outline'; className?: string }

const press = { type: 'spring', stiffness: 500, damping: 28 } as const

export default function Pill({ variant = 'solid', className, ...props }: PillProps) {
  return (
    <m.a
      className={`pill pill-${variant}${className ? ` ${className}` : ''}`}
      whileHover={{ y: -2, transition: press }}
      whileTap={{ scale: 0.95, transition: press }}
      transition={press}
      {...props}
    />
  )
}
