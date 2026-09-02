import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp"
import { UUTIX_COPY } from "@/components/uutix/copy"
import {
    UutixField,
    UutixInput,
    UutixPanel,
    UutixPanelBody,
    UutixNotice,
    UutixPanelHeader,
    UutixPasswordInput,
    UutixSubmit,
} from "@/components/uutix/chrome"

const OTP_SLOTS = [0, 1, 2, 3, 4, 5]

type UutixRegisterPanelProps = {
    resetPass: boolean
    email: string
    password: string
    code: string
    showPassword: boolean
    verifyCodeTimeout: number
    /** 由 register-form 渲染的 Turnstile 组件；未配置站点密钥时为 undefined。 */
    turnstile?: React.ReactNode
    onEmailChange: (value: string) => void
    onPasswordChange: (value: string) => void
    onCodeChange: (value: string) => void
    onToggleShowPassword: () => void
    onSendVerificationCode: () => void
    onSubmit: () => void
}

/**
 * UUTIX 注册 / 重置密码面板 —— 只负责渲染。
 * 验证码发送与注册请求仍然由 register-form.tsx 持有。
 */
export function UutixRegisterPanel({
    resetPass,
    email,
    password,
    code,
    showPassword,
    verifyCodeTimeout,
    turnstile,
    onEmailChange,
    onPasswordChange,
    onCodeChange,
    onToggleShowPassword,
    onSendVerificationCode,
    onSubmit,
}: UutixRegisterPanelProps) {
    const title = resetPass ? UUTIX_COPY.titles.reset : UUTIX_COPY.titles.register

    return (
        <UutixPanel>
            <UutixPanelHeader
                eyebrow={resetPass ? "RECOVERY" : "ENROLL"}
                title={title}
                hint={
                    resetPass
                        ? "通过邮箱验证码设置新的调度台登录密码。"
                        : "调度台账号仅用于登录，与你的 UUTIX 账号相互独立。"
                }
            />
            <UutixPanelBody>
                <form
                    className="grid gap-5"
                    onSubmit={(e) => {
                        e.preventDefault()
                        onSubmit()
                    }}
                >
                    <UutixField id="reg-email" label="邮箱">
                        <UutixInput
                            id="reg-email"
                            type="email"
                            value={email}
                            autoComplete="email"
                            placeholder="you@example.com"
                            onChange={(e) => onEmailChange(e.target.value)}
                        />
                    </UutixField>

                    <UutixField id="reg-password" label={resetPass ? "新密码" : "密码"}>
                        <UutixPasswordInput
                            id="reg-password"
                            value={password}
                            autoComplete="new-password"
                            visible={showPassword}
                            onValueChange={onPasswordChange}
                            onToggleVisible={onToggleShowPassword}
                        />
                    </UutixField>

                    {turnstile && (
                        <div className="flex justify-center">{turnstile}</div>
                    )}

                    <UutixField id="reg-code" label="邮箱验证码">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <InputOTP
                                id="reg-code"
                                maxLength={6}
                                value={code}
                                onChange={onCodeChange}
                            >
                                <InputOTPGroup>
                                    {OTP_SLOTS.map((index) => (
                                        <InputOTPSlot
                                            key={index}
                                            index={index}
                                            className="h-11 w-10 rounded-[3px] border-[var(--uutix-edge-strong)] bg-[var(--uutix-inset)] text-[15px] text-[var(--uutix-ink)]"
                                        />
                                    ))}
                                </InputOTPGroup>
                            </InputOTP>
                            <Button
                                type="button"
                                variant="outline"
                                disabled={verifyCodeTimeout > 0}
                                onClick={onSendVerificationCode}
                                className="h-11 shrink-0 rounded-[3px] border-[var(--uutix-edge-strong)] bg-[var(--uutix-inset)] px-3 text-[13px] text-[var(--uutix-ink)] hover:border-[var(--uutix-signal)] hover:bg-[var(--uutix-inset-hover)] dark:border-[var(--uutix-edge-strong)] dark:bg-[var(--uutix-inset)] dark:hover:bg-[var(--uutix-inset-hover)]"
                            >
                                {verifyCodeTimeout > 0
                                    ? `${verifyCodeTimeout} 秒后可重发`
                                    : "发送验证码"}
                            </Button>
                        </div>
                    </UutixField>

                    <UutixSubmit type="submit">
                        {resetPass ? "重置密码" : "创建账号"}
                    </UutixSubmit>

                    <p className="text-center text-[13px] text-[var(--uutix-ink-dim)]">
                        <Link
                            to="/"
                            className="text-[var(--uutix-ink)] underline underline-offset-4"
                        >
                            返回登录
                        </Link>
                    </p>
                </form>
            </UutixPanelBody>
        </UutixPanel>
    )
}

/** 后端未开启邮箱注册时的占位面板，保证 UUTIX 侧不会出现空白页。 */
export function UutixEmailDisabledPanel({ resetPass }: { resetPass: boolean }) {
    return (
        <UutixPanel>
            <UutixPanelHeader
                eyebrow={resetPass ? "RECOVERY" : "ENROLL"}
                title={resetPass ? UUTIX_COPY.titles.reset : UUTIX_COPY.titles.register}
            />
            <UutixPanelBody className="grid gap-5">
                <UutixNotice>
                    调度台当前未开启邮箱注册，请使用上方的第三方账号登录，
                    或联系管理员开启邮件服务。
                </UutixNotice>
                <Button
                    asChild
                    variant="outline"
                    className="h-11 w-full rounded-[3px] border-[var(--uutix-edge-strong)] bg-[var(--uutix-inset)] text-[var(--uutix-ink)] hover:border-[var(--uutix-signal)] hover:bg-[var(--uutix-inset-hover)] dark:border-[var(--uutix-edge-strong)] dark:bg-[var(--uutix-inset)] dark:hover:bg-[var(--uutix-inset-hover)]"
                >
                    <Link to="/">返回登录</Link>
                </Button>
            </UutixPanelBody>
        </UutixPanel>
    )
}
