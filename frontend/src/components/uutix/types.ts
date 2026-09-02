import type { LoginType } from "@/type"

/**
 * 结构化描述 /api/settings 返回中、展示层真正用到的字段。
 *
 * 故意用结构类型而不是从 global-provider 导入 GlobalSettings：
 * 展示组件只读这几个开关，不应该和全局状态形状耦合。
 */
export type UutixSettings = {
    enabled_smtp?: boolean | undefined
    enabled_github?: boolean | undefined
    enabled_google?: boolean | undefined
    enabled_ms?: boolean | undefined
    cf_turnstile_site_key?: string | undefined
    error?: string | undefined
}

/** 一个 OAuth 登录方式在界面上的描述。是否渲染由 /api/settings 的 enabled_* 决定。 */
export type UutixOauthProvider = {
    id: LoginType
    label: string
}
