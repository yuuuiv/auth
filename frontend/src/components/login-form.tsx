import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Icons } from "@/components/icons"
import { StaggeredText } from "@/components/staggered-text"
import { UseApiClient } from "@/api"
import { hashPassword } from "@/utils"
import { useGlobal } from "@/components/global-provider"
import type { LoginType } from "@/type"

function errorMessage(error: unknown) {
    const message = (error instanceof Error ? error.message : "").replace(/^\[Error\]\d+:\s*/, "")
    return message.includes("User password incorrect") || message.includes("User not found")
        ? "邮箱或密码不正确，请检查后重试。"
        : message || "登录失败，请稍后重试。"
}

export function LoginForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
    const { apiFetch } = UseApiClient()
    const navigate = useNavigate()
    const { settings } = useGlobal()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const hasOauthProvider = Boolean(settings.enabled_github || settings.enabled_google || settings.enabled_ms)
    const hasAnyLogin = hasOauthProvider || Boolean(settings.enabled_smtp)

    const onOauthLogin = async (loginType: LoginType) => {
        try {
            const response = await apiFetch<string>(`/api/login?login_type=${loginType}&redirect_url=${window.location.origin}/callback/${loginType}`)
            if (!response) {
                toast.error("跳转失败")
                return
            }
            window.location.href = response
        } catch (error) {
            setError(errorMessage(error))
        }
    }

    const emailLogin = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setError(null)
        if (!email || !password) {
            setError("请输入邮箱和密码。")
            return
        }
        try {
            const response = await apiFetch<{ code: string }>("/api/email/login", {
                method: "POST",
                body: JSON.stringify({ email, password: await hashPassword(password) }),
            })
            if (!response?.code) {
                setError("登录失败，请稍后重试。")
                return
            }
            navigate(`/callback/email?code=${response.code}`)
        } catch (error) {
            setError(errorMessage(error))
        }
    }

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card className="auth-card">
                <CardHeader>
                    <div className="auth-kicker">Welcome back</div>
                    <CardTitle><StaggeredText>登录</StaggeredText></CardTitle>
                    <p className="auth-description">使用已连接的账号进入你的存档。</p>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-5">
                        {(error || settings.error) && (
                            <div className="auth-error" role="alert">
                                <span className="auth-error-dot" aria-hidden="true" />
                                {error || `网关暂时不可用：${settings.error}`}
                            </div>
                        )}
                        {!settings.error && !hasAnyLogin && (
                            <div className="rounded-[10px] border bg-muted p-3 text-sm text-muted-foreground">
                                当前没有启用的登录方式，请检查服务设置。
                            </div>
                        )}
                        {hasOauthProvider && (
                            <div className="flex flex-col gap-3">
                                {settings.enabled_github && <Button variant="outline" className="social-button w-full" onClick={() => onOauthLogin("github")}><span><Icons.github className="h-4 w-4" /></span>GitHub 登录</Button>}
                                {settings.enabled_google && <Button variant="outline" className="social-button w-full" onClick={() => onOauthLogin("google")}><span><Icons.google className="h-4 w-4" /></span>Google 登录</Button>}
                                {settings.enabled_ms && <Button variant="outline" className="social-button w-full" onClick={() => onOauthLogin("ms")}><span><Icons.microsoft className="h-4 w-4" /></span>Microsoft 登录</Button>}
                            </div>
                        )}
                        {settings.enabled_smtp && hasOauthProvider && <div className="auth-divider">or use email</div>}
                        {settings.enabled_smtp && (
                            <form className="grid gap-5" onSubmit={emailLogin} noValidate>
                                <div className="grid gap-2">
                                    <Label htmlFor="email">邮箱</Label>
                                    <Input id="email" type="email" value={email} onChange={(event) => { setEmail(event.target.value); setError(null) }} placeholder="name@example.com" autoComplete="email" aria-invalid={Boolean(error)} />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="password">密码</Label>
                                        <Link to="/reset_pass" className="auth-link text-xs">忘记密码?</Link>
                                    </div>
                                    <div className="flex w-full items-center gap-2">
                                        <Input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => { setPassword(event.target.value); setError(null) }} autoComplete="current-password" aria-invalid={Boolean(error)} />
                                        <Button type="button" variant="ghost" size="icon" aria-label={showPassword ? "隐藏密码" : "显示密码"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <Icons.eyeOff /> : <Icons.eye />}</Button>
                                    </div>
                                </div>
                                <Button type="submit" className="w-full">登录</Button>
                                <p className="text-center text-sm text-muted-foreground">还没有账号? <Link to="/register" className="auth-link">注册</Link></p>
                            </form>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
