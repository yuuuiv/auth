import { Link } from "react-router"
import { Icons } from "@/components/icons"
import { UUTIX_COPY } from "@/components/uutix/copy"
import type { UutixSettings } from "@/components/uutix/types"
import type { LoginType } from "@/type"
import {
    UutixDivider,
    UutixField,
    UutixInput,
    UutixNotice,
    UutixPanel,
    UutixPanelBody,
    UutixPanelHeader,
    UutixPasswordInput,
    UutixProviderButton,
    UutixSubmit,
} from "@/components/uutix/chrome"

type UutixLoginPanelProps = {
    settings: UutixSettings
    email: string
    password: string
    showPassword: boolean
    onEmailChange: (value: string) => void
    onPasswordChange: (value: string) => void
    onToggleShowPassword: () => void
    onOauthLogin: (loginType: LoginType) => void
    onEmailLogin: () => void
}

/**
 * UUTIX 登录面板 —— 只负责渲染。
 * 登录请求、错误处理和跳转仍然全部由 login-form.tsx 持有。
 */
export function UutixLoginPanel({
    settings,
    email,
    password,
    showPassword,
    onEmailChange,
    onPasswordChange,
    onToggleShowPassword,
    onOauthLogin,
    onEmailLogin,
}: UutixLoginPanelProps) {
    const hasOauth = Boolean(
        settings.enabled_github || settings.enabled_google || settings.enabled_ms
    )
    const hasAnyLogin = hasOauth || Boolean(settings.enabled_smtp)

    return (
        <UutixPanel>
            <UutixPanelHeader
                eyebrow="ACCESS"
                title={UUTIX_COPY.titles.login}
                hint="选择一种方式进入调度台。"
            />
            <UutixPanelBody className="grid gap-5">
                {settings.error && (
                    <UutixNotice tone="alert">
                        调度台认证服务暂时不可用：{settings.error}
                    </UutixNotice>
                )}

                {!settings.error && !hasAnyLogin && (
                    <UutixNotice>
                        当前没有启用任何登录方式，请联系调度台管理员开启。
                    </UutixNotice>
                )}

                {hasOauth && (
                    <div className="grid gap-2.5">
                        {settings.enabled_github && (
                            <UutixProviderButton
                                label="使用 GitHub 继续"
                                icon={<Icons.github className="h-4 w-4" />}
                                onClick={() => onOauthLogin("github")}
                            />
                        )}
                        {settings.enabled_google && (
                            <UutixProviderButton
                                label="使用 Google 继续"
                                icon={<Icons.google className="h-4 w-4" />}
                                onClick={() => onOauthLogin("google")}
                            />
                        )}
                        {settings.enabled_ms && (
                            <UutixProviderButton
                                label="使用 Microsoft 继续"
                                icon={<Icons.microsoft className="h-4 w-4" />}
                                onClick={() => onOauthLogin("ms")}
                            />
                        )}
                    </div>
                )}

                {hasOauth && settings.enabled_smtp && <UutixDivider label="或使用邮箱" />}

                {settings.enabled_smtp && (
                    <form
                        className="grid gap-5"
                        onSubmit={(e) => {
                            e.preventDefault()
                            onEmailLogin()
                        }}
                    >
                        <UutixField id="email" label="邮箱">
                            <UutixInput
                                id="email"
                                type="email"
                                value={email}
                                autoComplete="email"
                                placeholder="you@example.com"
                                onChange={(e) => onEmailChange(e.target.value)}
                            />
                        </UutixField>

                        <UutixField
                            id="password"
                            label="密码"
                            action={
                                <Link
                                    to="/reset_pass"
                                    className="text-[12px] text-[var(--uutix-ink-dim)] underline-offset-4 hover:text-[var(--uutix-ink)] hover:underline"
                                >
                                    忘记密码
                                </Link>
                            }
                        >
                            <UutixPasswordInput
                                id="password"
                                value={password}
                                autoComplete="current-password"
                                visible={showPassword}
                                onValueChange={onPasswordChange}
                                onToggleVisible={onToggleShowPassword}
                            />
                        </UutixField>

                        <UutixSubmit type="submit">进入调度台</UutixSubmit>

                        <p className="text-center text-[13px] text-[var(--uutix-ink-dim)]">
                            还没有调度台账号{" "}
                            <Link
                                to="/register"
                                className="text-[var(--uutix-ink)] underline underline-offset-4"
                            >
                                注册
                            </Link>
                        </p>
                    </form>
                )}
            </UutixPanelBody>
        </UutixPanel>
    )
}
