import { ModeSwitcher } from "@/components/mode-switcher";
import { Button } from "@/components//ui/button";
import { Icons } from "@/components//icons";
import { useGlobal } from "@/components/global-provider";
import { UutixWordmark } from "@/components/uutix/brand";

function UutixHeader() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-[var(--uutix-edge)] bg-[var(--uutix-canvas)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--uutix-canvas)]/80">
            <div className="mx-auto flex h-14 max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
                <UutixWordmark className="flex min-w-0 items-center gap-2.5" />
                <ModeSwitcher />
            </div>
        </header>
    )
}

function TempMailHeader() {
    return (
        <header className="border-grid sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center mx-auto sm:justify-between sm:space-x-0">
                <span className="inline-flex items-center gap-2 font-bold">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                        ✉
                    </span>
                    Temp Mail Auth
                </span>
                <div className="flex flex-1 items-center justify-end space-x-4">
                    <nav className="flex items-center space-x-1">
                        <Button
                            asChild
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 px-0"
                        >
                            <a
                                href="https://github.com/yuuuiv/auth"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <Icons.github className="h-4 w-4" />
                                <span className="sr-only">GitHub</span>
                            </a>
                        </Button>
                        <ModeSwitcher />
                    </nav>
                </div>
            </div>
        </header>
    )
}

export function SiteHeader() {
    const { isUutixApp } = useGlobal()
    return isUutixApp ? <UutixHeader /> : <TempMailHeader />
}
