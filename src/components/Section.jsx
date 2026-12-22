import useScrollReveal from '../hooks/useScrollReveal'

export default function Section({ id, label, heading, children }) {
  const [ref, isVisible] = useScrollReveal(0.05)

  return (
    <section id={id} className="px-5 sm:px-8 py-14 sm:py-20">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition duration-700 motion-reduce:transition-none ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 motion-reduce:opacity-100 motion-reduce:translate-y-0'}`}
      >
        <p className="font-mono text-sm uppercase tracking-[0.18em] text-soft">— {label}</p>
        <h2 className="mt-3 mb-8 sm:mb-10 text-3xl sm:text-[2.6rem] sm:leading-tight font-bold tracking-[-0.01em] text-ink text-balance">{heading}</h2>
        {children}
      </div>
    </section>
  )
}
