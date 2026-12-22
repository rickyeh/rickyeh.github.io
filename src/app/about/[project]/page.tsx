import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { projects, getProject } from '@/data/projects'

type Props = { params: Promise<{ project: string }> }

export async function generateStaticParams() {
  return projects.map((p) => ({ project: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project: slug } = await params
  const project = getProject(slug)
  if (!project) return { title: 'Not Found' }
  return { title: `${project.title} — Rick Yeh` }
}

export default async function ProjectPage({ params }: Props) {
  const { project: slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  return (
    <main>
      <section
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center text-white text-center"
        style={{ backgroundImage: 'url(/img/intro-bg.jpg)', backgroundAttachment: 'fixed' }}
      >
        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 w-full max-w-3xl mx-auto px-6 pt-24 pb-16">
          <h1
            className="text-3xl font-bold mb-2 tracking-wider"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            {project.title}
          </h1>
          <p className="text-white/70 mb-8 text-lg">{project.tagline}</p>

          {/* Screenshot */}
          <div className="mb-8">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <Image
                src={project.aboutImage}
                alt={`${project.title} screenshot`}
                width={800}
                height={500}
                className="w-full rounded shadow-2xl hover:opacity-90 transition-opacity duration-200"
              />
            </a>
          </div>

          {/* Description */}
          <div className="text-left space-y-4 mb-6">
            {project.description.split('\n\n').map((para, i) => (
              <p key={i} className="text-white/75 leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Tech stack */}
          <p className="text-left text-sm mb-10">
            <span className="text-white/80 font-semibold">Tech Stack: </span>
            <span className="text-white/55">{project.techStack.join(', ')}</span>
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-14">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white px-8 py-3 text-xs uppercase tracking-widest hover:bg-accent hover:border-accent hover:text-black transition-all duration-200"
              style={{ fontFamily: 'var(--font-montserrat)' }}
            >
              {project.liveLabel}
            </a>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white px-8 py-3 text-xs uppercase tracking-widest hover:bg-accent hover:border-accent hover:text-black transition-all duration-200"
                style={{ fontFamily: 'var(--font-montserrat)' }}
              >
                GitHub
              </a>
            )}
          </div>

          <Link
            href="/"
            className="text-accent hover:text-accent-dark text-xs uppercase tracking-widest transition-colors"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            ← Back to Home
          </Link>
        </div>
      </section>
    </main>
  )
}
