/**
 * UUTIX 调度台标记：三条不等长的泳道被一条「当前时刻」竖线穿过。
 * 纯几何图形，不使用任何受版权保护的品牌素材。
 */
export function UutixMark({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={className}
            fill="none"
            aria-hidden="true"
            focusable="false"
        >
            <rect x="2" y="4" width="13" height="3" rx="1" fill="currentColor" opacity="0.9" />
            <rect x="2" y="10.5" width="18" height="3" rx="1" fill="currentColor" opacity="0.55" />
            <rect x="2" y="17" width="9" height="3" rx="1" fill="currentColor" opacity="0.35" />
            <path
                d="M17.25 2.5V21.5"
                stroke="var(--uutix-signal)"
                strokeWidth="1.75"
                strokeLinecap="round"
            />
        </svg>
    )
}

/** 页头字标。移动端折叠时只保留「UUTIX 调度台」。 */
export function UutixWordmark({ className }: { className?: string }) {
    return (
        <span className={className}>
            <UutixMark className="h-5 w-5 shrink-0 text-[var(--uutix-ink)]" />
            <span className="uutix-mono text-[13px] font-semibold tracking-[0.14em] text-[var(--uutix-ink)]">
                UUTIX
            </span>
            <span className="hidden text-[13px] text-[var(--uutix-ink-dim)] sm:inline">
                协作调度台
            </span>
        </span>
    )
}
