export function Hero() {
  return (
    <section className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
      <div>
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">
          嗨，我是
          <span className="ml-3 bg-accent-gradient bg-clip-text text-transparent">Kaihong</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/75">
          这是一个基于 React + TypeScript + Tailwind CSS 的个人作品集模板。
        </p>
      </div>
      {/* 头像区域，后续可替换为真实图片并开启懒加载 */}
      <div className="h-28 w-28 rounded-full border border-white/20 bg-white/5 md:h-36 md:w-36" />
    </section>
  )
}
