export default function Home() {
  const features = [
    { title: 'Fast Performance', desc: 'Optimized with Next.js 15 and TypeScript.' },
    { title: 'Modern UI', desc: 'Uses Tailwind CSS with Glassmorphism design.' },
    { title: 'Responsive Layout', desc: 'Fits beautifully on all screens.' },
  ]

  return (
    <section className="grid md:grid-cols-3 gap-8 mt-12">
      {features.map(({ title, desc }) => (
        <div key={title} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">{title}</h2>
          <p className="text-white/80">{desc}</p>
        </div>
      ))}
    </section>
  )
}
