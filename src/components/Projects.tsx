import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="projects" className="space-y-4">
      <h2 className="text-2xl font-semibold">项目展示</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.name} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-xl font-medium">{project.name}</h3>
            <p className="mt-2 text-white/75">{project.description}</p>
            <p className="mt-3 text-sm text-white/60">{project.techStack.join(' / ')}</p>
            <a href={project.link} className="mt-4 inline-block text-sm text-cyan-400 hover:underline">
              查看项目
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
