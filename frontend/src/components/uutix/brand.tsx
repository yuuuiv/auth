/** 页头字标。移动端折叠时只保留「UUTIX 调度台」。 */
export function UutixWordmark({ className }: { className?: string }) {
    return (
        <span className={className}>
            <img
                src="/07_icon.png"
                alt=""
                className="h-6 w-6 shrink-0 object-contain"
                aria-hidden="true"
            />
            <span className="uutix-mono text-[13px] font-semibold tracking-[0.14em] text-[var(--uutix-ink)]">
                UUTIX
            </span>
            <span className="hidden text-[13px] text-[var(--uutix-ink-dim)] sm:inline">
                协作调度台
            </span>
        </span>
    )
}
