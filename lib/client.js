/**
 * 遐蝶（Castorice）主题插件 —— 浏览器端半部（增强视觉版）。
 *
 * 客户端 bundle 以 client-modules 约定的格式注册：
 * `window.__ModuleLoader__.load({ id, factory })`，factory 返回
 * `module.exports`（含 inject / apply）。
 *
 * 纯 JavaScript：不引入 React、不依赖构建步骤，装饰层直接通过 DOM 构建。
 * setTheme('castorice') 只改变内存中的偏好，不会持久化，因此每次启动由
 * 本插件重新应用，移除后无残留。
 */
window.__ModuleLoader__.load({
  id: "dsh-theme-castorice",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    /** 遐蝶立绘糊底图（来源：skowt.cc 免费《崩坏：星穹铁道》立绘素材库）。 */
    const IMAGE_URL = 'https://pack.skowt.cc/asset/019f2d1a-1aff-7639-80a8-c3081960bd34.webp'

    /** 遐蝶主题的 --dsw-* 别名 token 覆盖（扁平 CSS 颜色，colorScheme: dark）。 */
    const TOKENS = {
      '--dsw-alias-bg-base': '#141022',
      '--dsw-alias-bg-layer-1': '#1d1630',
      '--dsw-alias-bg-layer-2': '#271c3f',
      '--dsw-alias-bg-overlay': '#2f234d',
      '--dsw-alias-border-l1': '#382a5c',
      '--dsw-alias-border-l2': '#6a57a3',
      '--dsw-alias-brand-primary': '#b79bff',
      '--dsw-alias-label-primary': '#ece6f8',
      '--dsw-alias-label-secondary': '#b3a7d4',
      '--dsw-alias-state-error-primary': '#f098bd',
      '--dsw-alias-state-success-primary': '#9cd8b0',
      '--dsw-alias-state-warn-primary': '#e8c887',
      '--dsw-specific-sidebar-fill': '#110d1d',
    }

    /** 全局装饰 CSS：关键帧 + 滚动条 + 选区 + 焦点环。 */
    const CSS = `
@keyframes xd-drift {
  0%   { transform: translate3d(0,0,0) rotate(-4deg); }
  25%  { transform: translate3d(16px,-20px,0) rotate(3deg); }
  50%  { transform: translate3d(-12px,-38px,0) rotate(-3deg); }
  75%  { transform: translate3d(-20px,-14px,0) rotate(4deg); }
  100% { transform: translate3d(0,0,0) rotate(-4deg); }
}
@keyframes xd-flutter {
  0%,100% { transform: scaleY(1) scaleX(1); }
  50%     { transform: scaleY(0.8) scaleX(1.07); }
}
@keyframes xd-float {
  0%   { transform: translate3d(0,0,0) scale(1); opacity: 0; }
  10%  { opacity: 0.75; }
  90%  { opacity: 0.45; }
  100% { transform: translate3d(24px,-52vh,0) scale(0.6); opacity: 0; }
}
@keyframes xd-aurora {
  0%,100% { opacity: 0.55; transform: translate3d(0,0,0) scale(1); }
  50%     { opacity: 1;    transform: translate3d(0,-2%,0) scale(1.06); }
}
::selection { background: rgba(183,155,255,0.38); color: #f6f1ff; }
*::-webkit-scrollbar { width: 11px; height: 11px; }
*::-webkit-scrollbar-track { background: transparent; }
*::-webkit-scrollbar-thumb { background: #45356c; border-radius: 8px; border: 2px solid transparent; background-clip: content-box; }
*::-webkit-scrollbar-thumb:hover { background: #6a57a3; background-clip: content-box; }
button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible, [role="button"]:focus-visible {
  outline: 1px solid rgba(183,155,255,0.7); outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .xd-anim { animation: none !important; }
}
`

    /** 右侧立绘图层：完全清晰不模糊、半透明显示，遮罩向左淡出以保证正文可读。 */
    function portraitHTML() {
      return `
<div aria-hidden="true" style="position:absolute;top:0;right:0;width:64%;height:100%;
  background-image:url('${IMAGE_URL}');background-size:cover;background-position:center 18%;
  opacity:0.55;
  -webkit-mask-image:linear-gradient(to left, rgba(0,0,0,0.9) 20%, rgba(0,0,0,0.55) 50%, transparent 72%);
  mask-image:linear-gradient(to left, rgba(0,0,0,0.9) 20%, rgba(0,0,0,0.55) 50%, transparent 72%);"></div>`
    }

    /** 一只蝴蝶：外层做漂移动画，内层做振翅动画。 */
    function butterflySVG({ size, color, opacity, dur, delay, pos }) {
      const posCss = Object.entries(pos).map(([k, v]) => `${k}:${v}`).join(';')
      return `
<div class="xd-anim" style="position:absolute;color:${color};opacity:${opacity};animation:xd-drift ${dur}s ease-in-out ${delay}s infinite;${posCss}">
  <div style="animation:xd-flutter 3.4s ease-in-out ${delay}s infinite">
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" style="filter:drop-shadow(0 0 9px ${color})">
      <g fill="currentColor">
        <path d="M50 50 C 32 30 12 26 12 46 C 12 62 34 64 50 50 Z"/>
        <path d="M50 50 C 68 30 88 26 88 46 C 88 62 66 64 50 50 Z"/>
        <path d="M50 54 C 40 70 26 82 20 74 C 14 66 26 54 50 54 Z"/>
        <path d="M50 54 C 60 70 74 82 80 74 C 86 66 74 54 50 54 Z"/>
        <ellipse cx="50" cy="52" rx="3.4" ry="17"/>
      </g>
      <g fill="rgba(255,255,255,0.38)">
        <circle cx="31" cy="40" r="4"/>
        <circle cx="69" cy="40" r="4"/>
        <circle cx="34" cy="64" r="2.4"/>
        <circle cx="66" cy="64" r="2.4"/>
      </g>
      <path d="M47 37 C 43 28 37 24 32 23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M53 37 C 57 28 63 24 68 23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
  </div>
</div>`
    }

    /** 一处辉光星云（模糊径向渐变，缓慢呼吸）。 */
    function glowHTML({ size, color, dur, delay, pos }) {
      const posCss = Object.entries(pos).map(([k, v]) => `${k}:${v}`).join(';')
      return `
<div class="xd-anim" style="position:absolute;width:${size}px;height:${size}px;border-radius:50%;
  background:radial-gradient(circle, ${color} 0%, rgba(0,0,0,0) 68%);
  filter:blur(40px);animation:xd-aurora ${dur}s ease-in-out ${delay}s infinite;${posCss}"></div>`
    }

    /** 一颗光尘粒子（自底部上浮）。 */
    function moteHTML({ size, color, left, dur, delay }) {
      return `
<div class="xd-anim" style="position:absolute;left:${left};bottom:0;width:${size}px;height:${size}px;border-radius:50%;
  background:radial-gradient(circle, ${color} 0%, rgba(0,0,0,0) 70%);
  box-shadow:0 0 ${size * 2}px ${color};animation:xd-float ${dur}s linear ${delay}s infinite;opacity:0"></div>`
    }

    /** 组装浮动装饰层。 */
    function decorationHTML() {
      return [
        portraitHTML(),
        glowHTML({ size: 620, color: 'rgba(183,155,255,0.14)', dur: 18, delay: 0, pos: { top: '-16%', right: '-10%' } }),
        glowHTML({ size: 560, color: 'rgba(106,87,163,0.16)', dur: 22, delay: 4, pos: { bottom: '-18%', left: '-12%' } }),
        glowHTML({ size: 360, color: 'rgba(224,201,255,0.10)', dur: 15, delay: 8, pos: { top: '38%', left: '42%' } }),
        butterflySVG({ size: 150, color: '#8f7bd0', opacity: 0.15, dur: 30, delay: 0, pos: { top: '5%', right: '3%' } }),
        butterflySVG({ size: 70, color: '#c9b5ff', opacity: 0.40, dur: 20, delay: 2, pos: { top: '15%', left: '4%' } }),
        butterflySVG({ size: 46, color: '#e0c9ff', opacity: 0.32, dur: 16, delay: 5, pos: { bottom: '20%', right: '8%' } }),
        butterflySVG({ size: 34, color: '#c9b5ff', opacity: 0.26, dur: 24, delay: 9, pos: { top: '56%', left: '2%' } }),
        butterflySVG({ size: 26, color: '#e0c9ff', opacity: 0.22, dur: 21, delay: 13, pos: { bottom: '10%', left: '30%' } }),
        moteHTML({ size: 5, color: '#c9b5ff', left: '10%', dur: 26, delay: 0 }),
        moteHTML({ size: 4, color: '#b79bff', left: '26%', dur: 31, delay: 6 }),
        moteHTML({ size: 6, color: '#e0c9ff', left: '44%', dur: 23, delay: 12 }),
        moteHTML({ size: 4, color: '#c9b5ff', left: '62%', dur: 29, delay: 3 }),
        moteHTML({ size: 5, color: '#b79bff', left: '78%', dur: 25, delay: 9 }),
        moteHTML({ size: 3, color: '#e0c9ff', left: '92%', dur: 21, delay: 15 }),
        moteHTML({ size: 4, color: '#c9b5ff', left: '36%', dur: 33, delay: 18 }),
        moteHTML({ size: 3, color: '#e0c9ff', left: '55%', dur: 27, delay: 21 }),
      ].join('')
    }

    /** 依赖 theme 服务（由 @deepseek-ai/dsh-client-ui-theme 提供）。 */
    const inject = ['theme']

    /**
     * 客户端插件体：注册并激活主题，注入 CSS 与浮动装饰层。
     * @param {object} ctx - 客户端 cordis 上下文。
     */
    function apply(ctx) {
      ctx.effect(() => ctx.theme.register({ id: 'castorice', colorScheme: 'dark', tokens: TOKENS }))
      ctx.theme.setTheme('castorice')

      const style = document.createElement('style')
      style.dataset.castorice = '1'
      style.textContent = CSS
      document.head.append(style)
      ctx.effect(() => () => style.remove())

      const layer = document.createElement('div')
      layer.setAttribute('aria-hidden', 'true')
      layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:999;overflow:hidden;'
      layer.innerHTML = decorationHTML()
      document.body.append(layer)
      ctx.effect(() => () => layer.remove())
    }

    exports.inject = inject;
    exports.apply = apply;
    return module.exports;
  }
});
