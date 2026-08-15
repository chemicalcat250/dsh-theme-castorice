/**
 * 遐蝶（Castorice）主题插件 —— 宿主端（node）半部。
 *
 * 这是一个纯 UI 插件：宿主端没有任何行为，保留空的 apply 只是为了
 * 让该插件出现在宿主端 cordis.yml / Loader 中；浏览器端半部通过
 * exports["./client"] 发布，并由 package.json 的 dsh.client 声明被发现。
 */

/** 宿主端插件体 —— 本主题插件在宿主端无行为。 */
export function apply() {}
