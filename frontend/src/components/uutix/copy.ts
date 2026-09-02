/**
 * UUTIX 协作调度台 —— 登录入口的全部静态文案。
 *
 * 集中在这里，保证登录、注册、重置密码、回调、错误各页面用同一套说法，
 * 也让 Temp Mail 的文案完全不受影响。
 */

export const UUTIX_APP_ID = "uutix"

/** 登录成功后由后端跳转回的调度台域名（仅用于展示，不参与任何请求构造）。 */
export const UUTIX_RETURN_HOST = "uutix.cerise-bouquet.xyz"

export const UUTIX_COPY = {
    product: "UUTIX 协作调度台",
    productShort: "调度台",
    eyebrow: "COLLAB DISPATCH CONSOLE",

    headline: "登录你的协作空间",
    subhead: "管理自己的 Windows 执行端、参与场次和本地账号报名",

    privacy: "UUTIX 密码、Cookie、代理凭据和付款页面不会保存到调度台",
    returnNotice: `登录后将返回 ${UUTIX_RETURN_HOST}`,
    footer: "非 UUTIX 官方服务，请遵守活动规则与平台限制",

    /** 左栏说明列表：描述调度台做什么，均为静态文案，不含任何运行时数据。 */
    capabilities: [
        {
            term: "执行端",
            desc: "登记并查看你自己的 Windows 执行端在线状态",
        },
        {
            term: "场次",
            desc: "加入协作场次，按排期领取分工",
        },
        {
            term: "报名",
            desc: "使用保存在本机的账号完成报名，凭据不出本机",
        },
    ],

    titles: {
        login: "登录",
        register: "创建调度台账号",
        reset: "重置登录密码",
        callback: "正在完成登录",
    },

    documentTitle: {
        base: "UUTIX 协作调度台",
    },
} as const
