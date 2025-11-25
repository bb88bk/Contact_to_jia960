// ContactPhone.jsx
import React from 'react';

const CONTACTS = [
  {
    id: 'telegram',
    name: 'Telegram',
    tag: '@jia960',
    desc: '推荐优先使用 Telegram 与我联系。',
    qrUrl:
      'https://telegraph-image-83p.pages.dev/file/BQACAgQAAyEGAATEik5HAANMaSVOhUEQ1WxyJm8eIKZdMCvtBeYAAoUeAALVVihRv37ujraQXg82BA.jpg',
    linkUrl: 'https://t.me/jia960',
    badge: '实时更新',
  },
  {
    id: 'ws',
    name: 'WhatsApp',
    tag: '扫码联系',
    desc: '扫描二维码或点击按钮直接打开 WhatsApp 对话。',
    qrUrl:
      'https://telegraph-image-83p.pages.dev/file/BQACAgQAAyEGAATEik5HAANNaSVOiTAQFF0lnLi54UMjipkrvmwAAoYeAALVVihRZ4G9NShpN2g2BA.jpg',
    linkUrl: 'https://wa.me/qr/WRSWO4I67CPWD1',
    badge: '实时更新',
  },
  {
    id: 'line',
    name: 'LINE',
    tag: '佳佳',
    desc: '如 Telegram 无法使用，可以通过 LINE 联系我。',
    qrUrl:
      'https://telegraph-image-83p.pages.dev/file/BQACAgQAAyEGAATEik5HAANLaSVOgKmxDqXQ9LUcNBhkL6GuZG4AAoQeAALVVihRmOAOOHgyReU2BA.jpg',
    linkUrl: 'https://line.me/ti/p/N4rN-KnNgg',
    badge: '实时更新',
  },
];

// ❄ 和电脑版同风格的雪花效果（用全局 .snowflake + @keyframes snowFall）
function SnowEffect() {
  const snowflakes = Array.from({ length: 40 });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
      {snowflakes.map((_, i) => {
        const left = Math.random() * 100;
        const duration = 8 + Math.random() * 8;
        const delay = Math.random() * -12;
        const size = 12 + Math.random() * 22;
        const colors = ['#ffffff', '#fbcfe8'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        return (
          <div
            key={i}
            className="snowflake"
            style={{
              left: `${left}%`,
              fontSize: `${size}px`,
              color,
              animation: `snowFall ${duration}s linear ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}

export default function ContactPhone() {
  return (
    <div className="min-h-screen w-full relative flex items-stretch justify-center px-3 py-6">
      {/* ❄ 下雪特效（不挡点击） */}
      <SnowEffect />

      {/* 手机竖版主容器：整体宽度适配手机，居中显示 */}
      <div
        className="
          relative w-[80%] max-w-md mx-auto
          overflow-hidden rounded-3xl
          border border-violet-800/70
          shadow-[0_20px_70px_rgba(0,0,0,0.85)]
          bg-cover bg-center bg-no-repeat
        "
        style={{
          backgroundImage:
            "url('https://telegraph-image-83p.pages.dev/file/BQACAgQAAyEGAATEik5HAANOaSVTK2-weWTSq_NDJ7Zkvnu5FVUAAooeAALVVihR2fI-b90NWX82BA.jpg')",
          backgroundColor: 'rgba(26, 15, 60, 0.25)',
          backgroundBlendMode: 'overlay',
        }}
      >
        {/* 梦幻光效稍微收敛一点，适配小屏 */}
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute -inset-20 opacity-70 blur-3xl"
            style={{
              background:
                'radial-gradient(60% 40% at 0% 0%, rgba(244,114,182,0.4) 0%, transparent 60%), radial-gradient(70% 50% at 100% 100%, rgba(129,140,248,0.45) 0%, transparent 60%)',
            }}
          />
          <div className="absolute -left-10 top-6 h-32 w-32 rounded-full bg-fuchsia-400/30 blur-3xl animate-pulse" />
          <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-violet-500/30 blur-3xl animate-pulse" />
        </div>

        {/* 内容区域：竖版内边距稍微紧凑一些 */}
        <div className="relative z-10 px-4 py-6">
          {/* 顶部标题说明（字体减小一点） */}
          <header className="mb-6 text-center space-y-2">
            <p className="inline-flex items-center gap-2 rounded-full border border-violet-500/70 bg-violet-900/70 px-3 py-1 text-[11px] text-violet-100/90">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-fuchsia-400 animate-pulse" />
              实时更新 · 联系方式不会过期
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-rose-50 drop-shadow-[0_0_14px_rgba(244,114,182,0.35)]">
              佳佳最新联系方式
            </h1>
            <p className="text-xs text-violet-100/90 max-w-sm mx-auto leading-relaxed">
              每次联系前，请先打开本页面，
              <span className="font-semibold text-pink-300">
                以获取最新可用账号和二维码。
              </span>
            </p>
          </header>

          {/* 竖向排列卡片：每行一个二维码模块 */}
          <div className="flex flex-col gap-5">
            {CONTACTS.map((item) => (
              <div
                key={item.id}
                className="
                  group relative flex flex-col
                  rounded-2xl border border-violet-400/40
                  bg-white/10 backdrop-blur-xl
                  px-4 py-4
                  shadow-[0_8px_28px_rgba(0,0,0,0.4)]
                  transition-transform duration-300
                  hover:-translate-y-1 hover:border-pink-300/80 hover:bg-white/20
                "
              >
                {/* 卡片顶部：左侧名称 + badge，右侧 tag 胶囊 */}
                <div className="mb-3 relative z-110">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-pink-200/90">
                        CONTACT
                      </span>
                      <div className="mt-1 flex items-center gap-2">
                        <h2 className="text-base font-semibold text-rose-50">
                          {item.name}
                        </h2>
                        <span className="inline-flex items-center rounded-full bg-violet-900/80 px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] text-violet-100 whitespace-nowrap">
                          {item.badge}
                        </span>
                      </div>
                    </div>

                    {/* 右上角 tag 胶囊（比如 @jia960 / 扫码联系 / 佳佳） */}
                    <span
                      className="
                        inline-flex items-center justify-end
                        rounded-full bg-violet-900/80
                        px-2.5 py-0.5
                        text-[12px] font-medium text-pink-100
                        whitespace-nowrap
                      "
                    >
                      {item.tag}
                    </span>
                  </div>
                </div>

                {/* 二维码区域：占整行中间，稍微放大一点 */}
                <div className="relative my-3 flex justify-center z-10">
                  <div
                    className="
                      relative inline-flex items-center justify-center
                      rounded-xl border border-violet-500/60
                      bg-white/20 backdrop-blur-xl
                      p-2.5
                    "
                  >
                    <img
                      src={item.qrUrl}
                      alt={`${item.name} 二维码`}
                      className="h-32 w-32 object-contain rounded-lg"
                    />
                  </div>
                </div>

                {/* 说明文字：居中，适合竖屏阅读 */}
                <p className="text-xs text-center text-violet-100/90 leading-relaxed mb-3 relative z-10">
                  {item.desc}
                </p>

                {/* 按钮：全宽，手机更好点按 */}
                <a
                  href={item.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    relative z-10 mt-auto
                    inline-flex items-center justify-center
                    w-full rounded-xl
                    bg-pink-500/90 px-3 py-2
                    text-xs font-medium text-white
                    shadow-md hover:bg-pink-400
                    transition-colors
                  "
                >
                  立即打开 {item.name}
                </a>
              </div>
            ))}
          </div>

          {/* 页脚提示 */}
          <footer className="mt-6 text-center text-[11px] text-violet-100/90">
            建议将本页面加入手机收藏夹，避免账号更换导致无法联系。
          </footer>
        </div>
      </div>
    </div>
  );
}
