import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  titleId: string;
}

export function SectionHeader({ eyebrow, title, subtitle, titleId }: SectionHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="max-w-3xl"
    >
      <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-sky-400">
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className="mt-3 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl lg:text-4xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-base leading-relaxed text-zinc-400 sm:text-lg">{subtitle}</p>
      ) : null}
    </motion.header>
  );
}
