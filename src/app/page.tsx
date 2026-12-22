import Image from 'next/image'
import Link from 'next/link'
import { Linkedin, Github } from 'lucide-react'
import { projects } from '@/data/projects'

export default function HomePage() {
  return (
    <main>
      {/* Hero / Projects Section */}
      <section
        id="projects"
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center text-white text-center"
        style={{ backgroundImage: 'url(/img/intro-bg.jpg)', backgroundAttachment: 'fixed' }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 pt-24 pb-16">
          <h2
            className="text-3xl font-bold mb-3 tracking-wider uppercase"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            Projects
          </h2>
          <p className="text-white/70 mb-12 text-base">
            Here are some projects I&apos;ve worked on. Feel free to take a look.
          </p>

          {/* 3×3 project grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.slug} className="flex flex-col items-center gap-3">
                <Link href={`/about/${project.slug}/`} className="block w-full">
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    width={300}
                    height={200}
                    className="w-full object-cover hover:opacity-75 transition-opacity duration-200"
                  />
                </Link>
                <Link
                  href={`/about/${project.slug}/`}
                  className="w-full border border-white text-white px-4 py-2 text-xs uppercase tracking-widest hover:bg-accent hover:border-accent hover:text-black transition-all duration-200 text-center"
                  style={{ fontFamily: 'var(--font-montserrat)' }}
                >
                  {project.title}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-black py-24 text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2
            className="text-3xl font-bold mb-10 tracking-wider uppercase"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            About me
          </h2>
          <p className="text-white/75 mb-5 leading-relaxed">
            Curious, adventurous, and always learning. Born and raised in Los Angeles. A techie at heart that loves
            technology and diversity in all aspects of life. Whether by traveling to new countries, or exploring the
            urban landscape of my home city, I continually strive to gain a greater understanding of the world around
            me.
          </p>
          <p className="text-white/75 leading-relaxed">
            Graduated from UCSD in 2008. Have since been working in the IT and software development industry.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative py-24 text-white text-center bg-cover bg-center"
        style={{ backgroundImage: 'url(/img/downloads-bg.jpg)', backgroundAttachment: 'fixed' }}
      >
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <h2
            className="text-3xl font-bold mb-5 tracking-wider uppercase"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            Contact Me
          </h2>
          <p className="text-white/75 mb-10 leading-relaxed">
            Feel free to{' '}
            <a href="mailto:rickbyeh@gmail.com" className="text-accent hover:text-accent-dark transition-colors">
              email me
            </a>{' '}
            with your thoughts or feedback, or hit me up on LinkedIn or Github to say hello!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/rickyeh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-white px-6 py-3 text-xs uppercase tracking-widest hover:bg-accent hover:border-accent hover:text-black transition-all duration-200"
              style={{ fontFamily: 'var(--font-montserrat)' }}
            >
              <Linkedin size={15} />
              LinkedIn
            </a>
            <a
              href="https://github.com/rickyeh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-white px-6 py-3 text-xs uppercase tracking-widest hover:bg-accent hover:border-accent hover:text-black transition-all duration-200"
              style={{ fontFamily: 'var(--font-montserrat)' }}
            >
              <Github size={15} />
              GitHub
            </a>
            <a
              href="https://medium.com/@rickyeh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-white px-6 py-3 text-xs uppercase tracking-widest hover:bg-accent hover:border-accent hover:text-black transition-all duration-200"
              style={{ fontFamily: 'var(--font-montserrat)' }}
            >
              Medium
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-black py-8 text-center text-white/30 text-xs">
        <p style={{ fontFamily: 'var(--font-montserrat)' }}>© {new Date().getFullYear()} Rick Yeh</p>
      </footer>
    </main>
  )
}
