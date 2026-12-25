import { motion } from 'framer-motion'

const styles = {
  solid: 'bg-gold text-ink hover:bg-cream',
  outline: 'border border-cream/30 text-cream hover:border-cream',
}

// Framer Motion handles the hover/tap. Renders a link when `href` is given, otherwise a button.
export default function Button({ href, variant = 'solid', children, ...rest }) {
  const Component = href ? motion.a : motion.button
  return (
    <Component
      href={href}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`inline-block rounded-full px-7 py-3 text-sm font-medium tracking-wide transition-colors ${styles[variant]}`}
      {...rest}
    >
      {children}
    </Component>
  )
}
