import { skills } from '../data/skills'

export function About() {
  return (
    <section id="about" className="space-y-4">
      <h2 className="text-2xl font-semibold">关于我</h2>
      <p className="text-white/75">
        专注前端开发，擅长构建高性能、可维护、具备良好交互体验的 Web 应用。
      </p>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span key={skill} className="rounded-full border border-white/20 px-3 py-1 text-sm text-white/85">
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}
