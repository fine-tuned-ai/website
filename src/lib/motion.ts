/** Child variant for <Stagger>: pops each item up in turn. */
export const staggerItem = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 150, damping: 18 } },
}
