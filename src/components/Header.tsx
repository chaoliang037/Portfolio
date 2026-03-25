export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-black/50 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#" className="bg-accent-gradient bg-clip-text text-xl font-bold text-transparent">
          Kaihong
        </a>
        <div className="flex items-center gap-4 text-sm text-white/80">
          <a href="#about" className="transition hover:text-white">
            关于我
          </a>
          <a href="#projects" className="transition hover:text-white">
            项目
          </a>
          <a href="#contact" className="transition hover:text-white">
            联系
          </a>
        </div>
      </nav>
    </header>
  )
}
