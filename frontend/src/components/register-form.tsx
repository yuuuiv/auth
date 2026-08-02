import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router"
import { Turnstile } from "@marsidev/react-turnstile"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Icons } from "@/components/icons"
import { StaggeredText } from "@/components/staggered-text"
import { useTheme } from "@/components/theme-provider"
import { useGlobal } from "@/components/global-provider"
import { UseApiClient } from "@/api"
import { hashPassword } from "@/utils"

interface RegisterFormProps extends React.ComponentPropsWithoutRef<"div"> {
    ResetPass?: boolean
}

function errorMessage(error: unknown) {
    return (error instanceof Error ? error.message : "请求失败，请稍后重试。").replace(/^\[Error\]\d+:\s*/, "")
}

export function RegisterForm({ className, ResetPass, ...props }: RegisterFormProps) {
    const { theme } = useTheme()
    const { settings } = useGlobal()
    const { apiFetch } = UseApiClient()
    const navigate = useNavigate()
    const [token, setToken] = useState<string | null>(null)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [code, setCode] = useState("")
    const [verifyCodeTimeout, setVerifyCodeTimeout] = useState(0)
    const [sendingCode, setSendingCode] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const turnstileEnabled = Boolean(settings.cf_turnstile_site_key?.trim())

    useEffect(() => {
        if (!verifyCodeTimeout) return
        const timer = window.setInterval(() => setVerifyCodeTimeout((value) => Math.max(0, value - 1)), 1000)
        return () => window.clearInterval(timer)
    }, [verifyCodeTimeout])

    if (!settings.enabled_smtp) return null

    const sendVerificationCode = async () => {
        setError(null)
        if (!email) {
            setError("请输入邮箱。")
            return
        }
        if (turnstileEnabled && !token) {
            setError("请完成人机验证后再发送验证码。")
            return
        }
        setSendingCode(true)
        try {
            const response = await apiFetch<{ timeout: number }>("/api/email/verify_code", {
                method: "POST",
                body: JSON.stringify({ email, cf_token: token ?? "" }),
            })
            if (response?.timeout) {
                setVerifyCodeTimeout(response.timeout)
                toast.success(`验证码已发送，有效期 ${response.timeout} 秒`)
            }
        } catch (error) {
            setError(errorMessage(error))
        } finally {
            setSendingCode(false)
        }
    }

    const submit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setError(null)
        if (!email || !password || !code) {
            setError(ResetPass ? "请输入邮箱、新密码和验证码。" : "请输入邮箱、密码和验证码。")
            return
        }
        try {
            const response = await apiFetch<{ status: string }>("/api/email/register", {
                method: "POST",
                body: JSON.stringify({ email, password: await hashPassword(password), code }),
            })
            if (response?.status === "OK") {
                toast.success(ResetPass ? "密码已更新，请登录" : "注册成功，请登录")
                navigate("/")
            }
        } catch (error) {
            setError(errorMessage(error))
        }
    }

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card className="auth-card">
                <CardHeader>
                    <div className="auth-kicker">Email access</div>
                    <CardTitle><StaggeredText>{ResetPass ? "找回密码" : "注册"}</StaggeredText></CardTitle>
                    <p className="auth-description">{ResetPass ? "验证邮箱后设置一个新密码。" : "用邮箱创建一个新的访问账号。"}</p>
                </CardHeader>
                <CardContent>
                    <form className="grid gap-5" onSubmit={submit} noValidate>
                        {error && (
                            <div className="auth-error" role="alert">
                                <span className="auth-error-dot" aria-hidden="true" />
                                {error}
                            </div>
                        )}
                        <div className="grid gap-2">
                            <Label htmlFor="email">邮箱</Label>
                            <Input id="email" type="email" value={email} onChange={(event) => { setEmail(event.target.value); setError(null) }} placeholder="name@example.com" autoComplete="email" aria-invalid={Boolean(error)} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="password">{ResetPass ? "新密码" : "密码"}</Label>
                            <div className="flex w-full items-center gap-2">
                                <Input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => { setPassword(event.target.value); setError(null) }} autoComplete="new-password" aria-invalid={Boolean(error)} />
                                <Button type="button" variant="ghost" size="icon" aria-label={showPassword ? "隐藏密码" : "显示密码"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <Icons.eyeOff /> : <Icons.eye />}</Button>
                            </div>
                        </div>
                        {turnstileEnabled && (
                            <div className="turnstile-frame" data-theme={theme}>
                                <Turnstile key={theme} siteKey={settings.cf_turnstile_site_key!} options={{ theme, language: "zh-CN" }} onSuccess={setToken} onExpire={() => setToken(null)} onError={() => setToken(null)} />
                            </div>
                        )}
                        <div className="verification-row">
                            <InputOTP maxLength={6} value={code} onChange={(value) => { setCode(value); setError(null) }} aria-label="邮箱验证码" aria-invalid={Boolean(error)}>
                                <InputOTPGroup>
                                    {Array.from({ length: 6 }, (_, index) => <InputOTPSlot key={index} index={index} />)}
                                </InputOTPGroup>
                            </InputOTP>
                            <Button type="button" variant="secondary" className="verify-button" disabled={sendingCode || verifyCodeTimeout > 0} onClick={sendVerificationCode} aria-live="polite">
                                {verifyCodeTimeout > 0 ? `等待 ${verifyCodeTimeout} 秒` : sendingCode ? "发送中…" : "发送验证码"}
                            </Button>
                        </div>
                        <Button type="submit" className="w-full">{ResetPass ? "更新密码" : "注册"}</Button>
                        <Button type="button" variant="outline" asChild className="w-full"><Link to="/">返回登录</Link></Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}


