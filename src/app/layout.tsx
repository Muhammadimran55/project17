import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Glass UI Project',
  description: 'A project using glass UI & grid layout',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-cover bg-center min-h-screen text-white" style={{ backgroundImage: "url('/glass-bg.jpg')" }}>
        <div className="backdrop-blur-sm min-h-screen bg-black/40">
          <Navbar />
          <main className="pt-24 px-6 max-w-6xl mx-auto">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
