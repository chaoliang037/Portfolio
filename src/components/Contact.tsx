export function Contact() {
  return (
    <section id="contact" className="space-y-4">
      <h2 className="text-2xl font-semibold">联系方式</h2>
      <div className="space-y-2 text-white/80">
        <p>
          邮箱：<a className="text-cyan-400 hover:underline" href="mailto:hello@example.com">hello@example.com</a>
        </p>
        <p>
          GitHub：<a className="text-cyan-400 hover:underline" href="https://github.com" target="_blank" rel="noreferrer">github.com</a>
        </p>
      </div>
    </section>
  )
}
