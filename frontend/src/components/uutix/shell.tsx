import { DispatchBoard } from "@/components/uutix/dispatch-board"
import { UutixStatusLine } from "@/components/uutix/chrome"
import { UUTIX_COPY } from "@/components/uutix/copy"

/**
 * UUTIX 调度台的页面框架。
 *
 * 桌面（lg+）左右分栏：左侧是产品语境与调度板视觉，右侧是认证面板。
 * lg 以下折叠为单列，并且调度板与能力列表都不渲染 —— 这样登录表单在
 * 平板和手机上都仍然位于首屏，不会被装饰性内容顶下去。
 */
export function UutixShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-[calc(100vh-3.5rem)] flex-col">
            <main className="mx-auto w-full max-w-[1180px] flex-1 px-5 py-7 sm:px-8 lg:py-14">
                <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,412px)] lg:gap-14">
                    <section className="min-w-0">
                        <p className="uutix-eyebrow text-[var(--uutix-ink-faint)]">
                            {UUTIX_COPY.eyebrow}
                        </p>
                        <h1 className="mt-3 text-[26px] font-semibold leading-tight tracking-tight text-[var(--uutix-ink)] sm:text-[32px] lg:text-[38px]">
                            {UUTIX_COPY.headline}
                        </h1>
                        <p className="mt-3 max-w-[46ch] text-[14px] leading-relaxed text-[var(--uutix-ink-dim)] sm:text-[15px]">
                            {UUTIX_COPY.subhead}
                        </p>

                        {/* lg 以下的紧凑品牌条，替代完整调度板 */}
                        <div
                            aria-hidden="true"
                            className="mt-6 flex flex-col gap-1.5 lg:hidden"
                        >
                            <span className="h-[3px] w-24 rounded-[1px] bg-[var(--uutix-signal)]" />
                            <span className="h-[3px] w-40 rounded-[1px] bg-[var(--uutix-block)]" />
                            <span className="h-[3px] w-16 rounded-[1px] bg-[var(--uutix-grid)]" />
                        </div>

                        <DispatchBoard className="mt-9 hidden h-auto w-full max-w-[560px] lg:block" />

                        <dl className="mt-9 hidden max-w-[660px] grid-cols-3 gap-x-8 gap-y-2 border-t border-[var(--uutix-edge)] pt-6 lg:grid">
                            {UUTIX_COPY.capabilities.map((item) => (
                                <div key={item.term} className="min-w-0">
                                    <dt className="uutix-eyebrow text-[var(--uutix-ink-faint)]">
                                        {item.term}
                                    </dt>
                                    <dd className="mt-1.5 text-[13px] leading-relaxed text-[var(--uutix-ink-dim)]">
                                        {item.desc}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    <div className="min-w-0">
                        {children}
                        <div className="mt-4 space-y-2">
                            <UutixStatusLine text={UUTIX_COPY.returnNotice} />
                            <p className="text-[12px] leading-relaxed text-[var(--uutix-ink-faint)]">
                                {UUTIX_COPY.privacy}
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="border-t border-[var(--uutix-edge)] px-5 py-5 sm:px-8">
                <p className="mx-auto max-w-[1180px] text-[12px] leading-relaxed text-[var(--uutix-ink-faint)]">
                    {UUTIX_COPY.footer}
                </p>
            </footer>
        </div>
    )
}
