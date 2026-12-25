import { motion } from 'framer-motion'
import { footerLinks, site } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <ul className="flex gap-8">
          {footerLinks.map((link) => (
            <li key={link.label}>
              {/* The gold underline slides in on hover (CSS only) */}
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="bg-gradient-to-r from-gold to-gold bg-[length:0%_1px] bg-bottom bg-no-repeat pb-1 text-sm text-cream/70 transition-all duration-300 hover:bg-[length:100%_1px] hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <motion.a
          href="#top"
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-full border border-cream/20 px-4 py-2 text-sm text-cream/70 hover:border-gold hover:text-gold"
        >
          Back to top ↑
        </motion.a>

        <p className="text-sm text-cream/50">
          © {site.year} {site.name}
        </p>
      </div>
    </footer>
  )
}
