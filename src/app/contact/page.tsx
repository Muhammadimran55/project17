'use client'
import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e: any) => {
    e.preventDefault()
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section className="max-w-md mx-auto mt-12 bg-white/10 p-6 rounded-xl border border-white/20 backdrop-blur-md">
      <h1 className="text-3xl font-bold text-center mb-6">Contact Us</h1>
      {submitted ? (
        <p className="text-green-300 text-center">Message sent successfully!</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded bg-white/20 text-white placeholder-white/70"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded bg-white/20 text-white placeholder-white/70"
          />
          <textarea
            name="message"
            placeholder="Message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded bg-white/20 text-white placeholder-white/70"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md"
          >
            Send Message
          </button>
        </form>
      )}
    </section>
  )
}
