import Image from 'next/image'

export default function About() {
  return (
    <section className="mt-12 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h1 className="text-4xl font-bold mb-4">About GlassUI</h1>
        <p className="text-white/80 mb-6">
          This project is a clean glassmorphism-based UI built for fast development and a modern feel.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <Stat title="10+" value="Projects" />
          <Stat title="100%" value="Responsive" />
          <Stat title="0" value="Dependencies" />
          <Stat title="100%" value="Free & Open" />
        </div>
      </div>
      <div>
        <Image
          src="/about.jpg"
          alt="Profile"
          width={400}
          height={400}
          className="rounded-xl border border-white/30 shadow-xl"
        />
      </div>
    </section>
  )
}

function Stat({ title, value }: { title: string; value: string }) {
  return (
    <div className="p-4 bg-white/10 rounded-lg border border-white/20 text-center">
      <h3 className="text-2xl font-bold">{value}</h3>
      <p className="text-white/70">{title}</p>
    </div>
  )
}
