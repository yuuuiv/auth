import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { UUTIX_COPY } from "@/components/uutix/copy"
import {
    UutixNotice,
    UutixPanel,
    UutixPanelBody,
    UutixPanelHeader,
} from "@/components/uutix/chrome"

/** 登录方式在界面上的中文名。未知取值时回落到原始字符串。 */
const LOGIN_TYPE_LABEL: Record<string, string> = {
    github: "GitHub",
    google: "Google",
    ms: "Microsoft",
    email: "邮箱",
    web3: "Web3",
}

type UutixCallbackPanelProps = {
    loginType?: string
    failed: boolean
}

/**
 * UUTIX 登录中 / 登录失败面板 —— 只负责渲染。
 * 与后端的 /api/oauth 交换仍然由 callback.tsx 持有。
 */
export function UutixCallbackPanel({ loginType, failed }: UutixCallbackPanelProps) {
    const label = loginType ? LOGIN_TYPE_LABEL[loginType] ?? loginType : ""

    return (
        <UutixPanel>
            <UutixPanelHeader
                eyebrow="HANDOFF"
                title={failed ? "登录未完成" : UUTIX_COPY.titles.callback}
                hint={
                    failed
                        ? undefined
                        : label
                            ? `正在与 ${label} 交换登录凭据，请勿关闭页面。`
                            : "正在交换登录凭据，请勿关闭页面。"
                }
            />
            <UutixPanelBody className="grid gap-5">
                {failed ? (
                    <>
                        <UutixNotice tone="alert">
                            没有能完成这次登录。可能是授权被取消或链接已过期，请重新发起登录。
                        </UutixNotice>
                        <Button
                            asChild
                            variant="outline"
                            className="h-11 w-full rounded-[3px] border-[var(--uutix-edge-strong)] bg-[var(--uutix-inset)] text-[var(--uutix-ink)] hover:border-[var(--uutix-signal)] hover:bg-[var(--uutix-inset-hover)] dark:border-[var(--uutix-edge-strong)] dark:bg-[var(--uutix-inset)] dark:hover:bg-[var(--uutix-inset-hover)]"
                        >
                            <Link to="/">返回登录</Link>
                        </Button>
                    </>
                ) : (
                    <div
                        className="uutix-progress"
                        role="status"
                        aria-live="polite"
                        aria-label="正在完成登录"
                    >
                        <span aria-hidden="true" />
                    </div>
                )}
            </UutixPanelBody>
        </UutixPanel>
    )
}
