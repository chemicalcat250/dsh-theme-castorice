/**
 * 遐蝶（Castorice）主题插件 —— 浏览器端半部。
 *
 * 通过 theme 服务注册一个可选择的暗色主题「castorice」并立即激活它。
 * theme 服务由 @deepseek-ai/dsh-client-ui-theme 提供（dsh.client.inject
 * 声明了该启动顺序依赖，宿主端 appearance 设置行也会显示该主题）。
 *
 * setTheme('castorice') 只改变内存中的偏好，不会持久化（持久化 schema
 * 仅接受 light/dark/system），因此该主题在每次启动时由本插件重新应用，
 * 移除插件后不会有残留偏好，也不会导致启动崩溃。
 */

/** 遐蝶主题的 --dsw-* 别名 token 覆盖（扁平 CSS 颜色，colorScheme: dark）。 */
const TOKENS = {
  '--dsw-alias-bg-base': '#151022',
  '--dsw-alias-bg-layer-1': '#1f1733',
  '--dsw-alias-bg-layer-2': '#2a1f42',
  '--dsw-alias-bg-overlay': '#32254f',
  '--dsw-alias-border-l1': '#3b2d5e',
  '--dsw-alias-border-l2': '#6f5aa6',
  '--dsw-alias-brand-primary': '#b79bff',
  '--dsw-alias-label-primary': '#ece5f7',
  '--dsw-alias-label-secondary': '#b6a9d6',
  '--dsw-alias-state-error-primary': '#f095bb',
  '--dsw-alias-state-success-primary': '#9cd8b0',
  '--dsw-alias-state-warn-primary': '#e8c887',
  '--dsw-specific-sidebar-fill': '#120e1e',
}

/** 依赖 theme 服务（由 @deepseek-ai/dsh-client-ui-theme 提供）。 */
export const inject = ['theme']

/**
 * 客户端插件体：注册「castorice」主题并立即激活。
 * @param {object} ctx - 客户端 cordis 上下文。
 */
export function apply(ctx) {
  ctx.effect(() => ctx.theme.register({
    id: 'castorice',
    colorScheme: 'dark',
    tokens: TOKENS,
  }))
  ctx.theme.setTheme('castorice')
}
