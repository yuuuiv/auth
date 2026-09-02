import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeClosed } from "lucide-react"

/**
 * UUTIX 调度台的展示型原件。
 *
 * 这些组件不包含任何认证逻辑 —— 请求、状态和错误处理仍然只存在于
 * login-form / register-form / callback 里，这里只负责「长什么样」。
 */

/** 认证面板外壳：发丝描边 + 左上角琥珀信号段，呼应调度板的刻度。 */
export function UutixPanel({
    className,
    children,
    ...props
}: React.ComponentPropsWithoutRef<"section">) {
    return (
        <section
            className={cn(
                "relative overflow-hidden rounded-[4px] border border-[var(--uutix-edge)]",
                "bg-[var(--uutix-surface)] shadow-[0_1px_0_0_var(--uutix-edge-soft)]",
                className
            )}
            {...props}
        >
            <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-[2px] w-14 bg-[var(--uutix-signal)]"
            />
            {children}
        </section>
    )
}

export function UutixPanelHeader({
    eyebrow,
    title,
    hint,
}: {
    eyebrow: string
    title: string
    hint?: string
}) {
    return (
        <header className="border-b border-[var(--uutix-edge)] px-5 py-4 sm:px-6 sm:py-5">
            <p className="uutix-eyebrow text-[var(--uutix-ink-faint)]">{eyebrow}</p>
            <h2 className="mt-2 text-[19px] font-semibold tracking-tight text-[var(--uutix-ink)]">
                {title}
            </h2>
            {hint && (
                <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--uutix-ink-dim)]">
                    {hint}
                </p>
            )}
        </header>
    )
}

export function UutixPanelBody({
    className,
    ...props
}: React.ComponentPropsWithoutRef<"div">) {
    return (
        <div className={cn("px-5 py-5 sm:px-6", className)} {...props} />
    )
}

/** 提示条。tone=alert 用于后端不可用 / 登录失败，tone=muted 用于配置缺失说明。 */
export function UutixNotice({
    tone = "muted",
    children,
}: {
    tone?: "muted" | "alert"
    children: React.ReactNode
}) {
    return (
        <div
            role={tone === "alert" ? "alert" : undefined}
            className={cn(
                "rounded-[3px] border px-3.5 py-3 text-[13px] leading-relaxed",
                tone === "alert"
                    ? "border-[var(--uutix-alert-edge)] bg-[var(--uutix-alert-bg)] text-[var(--uutix-alert-ink)]"
                    : "border-[var(--uutix-edge)] bg-[var(--uutix-inset)] text-[var(--uutix-ink-dim)]"
            )}
        >
            {children}
        </div>
    )
}

/** 分隔线，中间嵌一段等宽小标签。 */
export function UutixDivider({ label }: { label: string }) {
    return (
        <div className="flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-[var(--uutix-edge)]" />
            <span className="uutix-eyebrow text-[var(--uutix-ink-faint)]">{label}</span>
            <span className="h-px flex-1 bg-[var(--uutix-edge)]" />
        </div>
    )
}

/** OAuth 登录方式按钮。是否渲染由调用方按 /api/settings 决定。 */
export function UutixProviderButton({
    label,
    icon,
    onClick,
}: {
    label: string
    icon: React.ReactNode
    onClick: () => void
}) {
    return (
        <Button
            type="button"
            variant="outline"
            onClick={onClick}
            className={cn(
                "h-11 w-full justify-start gap-3 rounded-[3px] px-3",
                "border-[var(--uutix-edge)] bg-[var(--uutix-inset)] text-[var(--uutix-ink)]",
                "hover:border-[var(--uutix-signal)] hover:bg-[var(--uutix-inset-hover)]",
                "dark:border-[var(--uutix-edge)] dark:bg-[var(--uutix-inset)] dark:hover:bg-[var(--uutix-inset-hover)]"
            )}
        >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] border border-black/10 bg-white text-[#181717]">
                {icon}
            </span>
            <span className="text-[14px]">{label}</span>
        </Button>
    )
}

/** 页面主操作。全页唯一的实色琥珀块，保证登录始终是视觉重点。 */
export function UutixSubmit({
    className,
    children,
    ...props
}: React.ComponentPropsWithoutRef<"button">) {
    return (
        <Button
            className={cn(
                "h-11 w-full rounded-[3px] text-[14px] font-semibold tracking-wide",
                "bg-[var(--uutix-signal)] text-[var(--uutix-on-signal)]",
                "hover:bg-[var(--uutix-signal-hover)]",
                className
            )}
            {...props}
        >
            {children}
        </Button>
    )
}

export function UutixField({
    id,
    label,
    children,
    action,
}: {
    id: string
    label: string
    children: React.ReactNode
    action?: React.ReactNode
}) {
    return (
        <div className="grid gap-2">
            <div className="flex items-baseline justify-between gap-3">
                <Label
                    htmlFor={id}
                    className="uutix-eyebrow text-[var(--uutix-ink-faint)]"
                >
                    {label}
                </Label>
                {action}
            </div>
            {children}
        </div>
    )
}

export function UutixInput({
    className,
    ...props
}: React.ComponentPropsWithoutRef<"input">) {
    return (
        <Input
            className={cn(
                "h-11 rounded-[3px] border-[var(--uutix-edge-strong)] bg-[var(--uutix-inset)]",
                "text-[14px] text-[var(--uutix-ink)] placeholder:text-[var(--uutix-ink-faint)]",
                "dark:bg-[var(--uutix-inset)]",
                className
            )}
            {...props}
        />
    )
}

/** 带显示/隐藏切换的密码输入。 */
export function UutixPasswordInput({
    id,
    value,
    onValueChange,
    visible,
    onToggleVisible,
    autoComplete,
}: {
    id: string
    value: string
    onValueChange: (value: string) => void
    visible: boolean
    onToggleVisible: () => void
    autoComplete?: string
}) {
    return (
        <div className="flex items-center gap-2">
            <UutixInput
                id={id}
                type={visible ? "text" : "password"}
                value={value}
                autoComplete={autoComplete}
                onChange={(e) => onValueChange(e.target.value)}
            />
            <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-pressed={visible}
                aria-label={visible ? "隐藏密码" : "显示密码"}
                onClick={onToggleVisible}
                className="h-11 w-11 shrink-0 rounded-[3px] border border-[var(--uutix-edge)] text-[var(--uutix-ink-dim)] hover:bg-[var(--uutix-inset-hover)] hover:text-[var(--uutix-ink)]"
            >
                {visible ? <Eye /> : <EyeClosed />}
            </Button>
        </div>
    )
}

/** 底部状态行：说明登录后会返回哪里。 */
export function UutixStatusLine({ text }: { text: string }) {
    return (
        <p className="flex items-center gap-2 text-[12px] text-[var(--uutix-ink-dim)]">
            <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[var(--uutix-signal)]"
            />
            <span className="uutix-mono">{text}</span>
        </p>
    )
}
