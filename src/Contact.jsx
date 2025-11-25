// Contact.jsx / ContactHub.jsx
import React, { useEffect } from 'react';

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

export default function ContactHub() {
  function SnowEffect() {
    const snowflakes = Array.from({ length: 50 }); // 多一点更梦幻

    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
        {/* 🌫 背景遮罩层（可调透明度） */}
        <div
          className="fixed inset-0 -z-5 pointer-events-none"
          style={{
            backgroundColor: 'rgba(24, 13, 51, 0.45)', // ← 透明度 0~1
          }}
        ></div>
        {snowflakes.map((_, i) => {
          const left = Math.random() * 100; // 落点
          const duration = 8 + Math.random() * 8; // 速度
          const delay = Math.random() * -12; // 延时
          const size = 12 + Math.random() * 22; // ❄ 大小随机 12–34px

          // ⭐ 随机颜色：白色 or 粉色
          const colors = ['#ffffff', '#fbcfe8']; // 白 + 粉 (#fbcfe8 = Tailwind pink-100)
          const color = colors[Math.floor(Math.random() * colors.length)];

          return (
            <div
              key={i}
              className="snowflake"
              style={{
                left: `${left}%`,
                fontSize: `${size}px`, // ⭐ 大小随机
                color: color, // ⭐ 颜色随机
                animation: `snowFall ${duration}s linear ${delay}s infinite`,
              }}
            />
          );
        })}
      </div>
    );
  }

  // 粉紫梦幻鼠标拖尾
  useEffect(() => {
    const trail = [];
    const maxDots = 24;

    const handleMove = (e) => {
      const dot = document.createElement('div');
      dot.className =
        'pointer-events-none fixed w-3 h-3 rounded-full bg-fuchsia-300/90 blur-[2px] opacity-90';
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      dot.style.transform = 'translate(-50%, -50%)';
      dot.style.zIndex = '50';

      document.body.appendChild(dot);
      trail.push(dot);

      requestAnimationFrame(() => {
        dot.style.transition = 'all 0.6s ease-out';
        dot.style.opacity = '0';
        dot.style.transform = 'translate(-50%, -50%) scale(0.4)';
        dot.style.filter = 'blur(4px)';
      });

      setTimeout(() => {
        dot.remove();
      }, 700);

      if (trail.length > maxDots) {
        const old = trail.shift();
        if (old) old.remove();
      }
    };

    window.addEventListener('mousemove', handleMove);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      trail.forEach((d) => d.remove());
    };
  }, []);

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center px-4 py-10 overflow-x-auto">
      {/* ❄ 下雪特效层（不影响布局） */}
      <SnowEffect />

      {/* ⭐ 内层固定宽度 + 禁止收缩 */}
      <div
        className="relative w-[1000px] max-w-[1000px] shrink-0 overflow-hidden rounded-3xl border border-violet-800/70 shadow-[0_24px_90px_rgba(0,0,0,0.85)] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://telegraph-image-83p.pages.dev/file/BQACAgQAAyEGAATEik5HAANOaSVTK2-weWTSq_NDJ7Zkvnu5FVUAAooeAALVVihR2fI-b90NWX82BA.jpg')",
          backgroundColor: 'rgba(26, 15, 60, 0.25)',
          backgroundBlendMode: 'overlay',
        }}
      >
        {/* 梦幻背景光效 + 星星 / 粒子 */}
        <div className="pointer-events-none absolute inset-0">
          {/* 大范围粉紫雾光 */}
          <div
            className="absolute -inset-32 opacity-70 blur-3xl"
            style={{
              background:
                'radial-gradient(60% 40% at 0% 0%, rgba(244,114,182,0.4) 0%, transparent 60%), radial-gradient(70% 50% at 100% 100%, rgba(129,140,248,0.45) 0%, transparent 60%)',
            }}
          />
          {/* 左上的柔光球 */}
          <div className="absolute -left-10 top-6 h-40 w-40 rounded-full bg-fuchsia-400/30 blur-3xl animate-pulse" />
          {/* 右下的柔光球 */}
          <div className="absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-violet-500/30 blur-3xl animate-pulse" />

          {/* 星光粒子 */}
          <div
            className="absolute h-1 w-1 rounded-full bg-fuchsia-200/90 animate-ping"
            style={{ top: '18%', left: '16%' }}
          />
          <div
            className="absolute h-1 w-1 rounded-full bg-pink-200/90 animate-pulse"
            style={{ top: '28%', left: '72%' }}
          />
          <div
            className="absolute h-1.5 w-1.5 rounded-full bg-violet-100/90 animate-ping"
            style={{ top: '12%', left: '52%' }}
          />
          <div
            className="absolute h-1 w-1 rounded-full bg-rose-200/90 animate-pulse"
            style={{ top: '68%', left: '24%' }}
          />
          <div
            className="absolute h-1 w-1 rounded-full bg-fuchsia-100/90 animate-ping"
            style={{ top: '62%', left: '82%' }}
          />
        </div>

        {/* 内容区 */}
        <div className="relative z-10 p-10">
          {/* 顶部标题说明 */}
          <header className="mb-8 text-center space-y-3">
            <p className="inline-flex items-center gap-2 rounded-full border border-violet-500/70 bg-violet-900/70 px-3 py-1 text-sm text-violet-100/90">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-fuchsia-400 animate-pulse" />
              实时更新 · 联系方式不会过期
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-rose-50 drop-shadow-[0_0_18px_rgba(244,114,182,0.35)]">
              佳佳最新联系方式
            </h1>
            <p className="text-sm text-violet-100/90 max-w-2xl mx-auto leading-relaxed">
              如果您无法联系到我，请您
              <span className="font-semibold text-pink-300">
                从本页面获取我的最新联系方式
              </span>
              。扫描二维码或点击按钮即可添加。
            </p>
          </header>

          {/* ⭐ 强制三列固定，不随窗口变 */}
          <div className="grid grid-cols-3 gap-6">
            {CONTACTS.map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col rounded-2xl border border-violet-400/40 bg-white/10 backdrop-blur-xl p-5 shadow-[0_8px_32px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-1 hover:border-pink-300/80 hover:bg-white/20"
              >
                {/* 卡片内光效 */}
                <div
                  className="pointer-events-none absolute -inset-4 opacity-0 group-hover:opacity-60 transition-opacity duration-300"
                  style={{
                    background:
                      'radial-gradient(circle at 20% 0%, rgba(244,114,182,0.18) 0%, transparent 55%), radial-gradient(circle at 90% 100%, rgba(129,140,248,0.22) 0%, transparent 60%)',
                  }}
                />

                {/* 顶部标签 */}
                <div className="mb-3 space-y-1 relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-[0.2em] text-pink-200/90">
                      CONTACT
                    </span>
                    <span className="inline-flex items-center justify-end max-w-[65%] rounded-full bg-violet-900/70 px-2.5 py-0.5 text-[15px] font-medium text-pink-100 whitespace-nowrap">
                      {item.tag}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-semibold text-rose-50">
                        {item.name}
                      </h2>
                      <span className="inline-flex items-center rounded-full bg-violet-900/80 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-violet-100 whitespace-nowrap">
                        {item.badge}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 二维码 */}
                <div className="relative mt-2 mb-4 flex justify-center z-10">
                  <div className="relative inline-flex items-center justify-center rounded-xl border border-violet-500/60 bg-white/20 backdrop-blur-xl p-3">
                    <img
                      src={item.qrUrl}
                      alt={`${item.name} 二维码`}
                      className="relative z-10 h-36 w-36 object-contain rounded-lg"
                    />
                  </div>
                </div>

                {/* 说明 */}
                <p className="flex-1 text-sm text-center text-violet-100/90 leading-relaxed mb-4 relative z-10">
                  {item.desc}
                </p>

                {/* 按钮 */}
                <a
                  href={item.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center justify-center rounded-xl bg-pink-500/90 px-3 py-2 text-sm font-medium text-white shadow-md hover:bg-pink-400 transition-colors"
                >
                  立即打开 {item.name}
                </a>
              </div>
            ))}
          </div>

          <footer className="mt-8 text-center text-[13px] text-violet-100/90">
            温馨提示：请将本页面加入收藏夹，及时获取最新联系方式。
          </footer>
        </div>
      </div>
    </div>
  );
}
