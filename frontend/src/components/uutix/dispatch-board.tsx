/**
 * 抽象「节点调度 / 场次时间轴」视觉。
 *
 * 纯 SVG 几何：泳道代表执行端，方块代表场次窗口，虚线代表场次之间的交接。
 * 刻意不包含任何文字、数字或图例 —— 这是装饰性图形，不是业务数据，
 * 因此对辅助技术整体隐藏（aria-hidden）。
 *
 * 「当前时刻」竖线的扫动动画在 prefers-reduced-motion 下由 index.css 关闭。
 */

const TRACK_START = 64
const TRACK_END = 544
const LANES = [58, 96, 134, 172, 210, 248]

/** 每条泳道上的场次窗口：[起点, 宽度, 是否为进行中]。坐标为手工排布的固定值。 */
const BLOCKS: ReadonlyArray<ReadonlyArray<readonly [number, number, boolean]>> = [
    [[82, 96, true], [206, 58, false], [300, 74, false]],
    [[64, 54, false], [140, 130, true], [296, 44, false], [372, 88, false]],
    [[110, 72, false], [206, 116, true], [352, 60, false]],
    [[64, 88, true], [176, 50, false], [250, 96, false], [378, 52, false]],
    [[130, 64, false], [220, 44, false], [286, 140, true]],
    [[82, 60, false], [166, 84, false], [270, 52, false], [346, 70, false]],
]

/** 执行端在线标记：被填充的是「已接入」，描边的是「待接入」。 */
const ACTIVE_NODES = new Set([0, 1, 3, 4])

/** 场次之间的交接关系。 */
const HANDOFFS = ["M270 96 H278 V210 H286", "M152 172 H179 V134 H206"]

const RULER_TICKS = Array.from({ length: 9 }, (_, i) => TRACK_START + i * 60)

export function DispatchBoard({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 560 300"
            className={className}
            preserveAspectRatio="xMidYMid meet"
            fill="none"
            aria-hidden="true"
            focusable="false"
        >
            {/* 时间轴刻度 */}
            <line
                x1={TRACK_START}
                y1="18"
                x2={TRACK_END}
                y2="18"
                stroke="var(--uutix-rule)"
                strokeWidth="1"
            />
            {RULER_TICKS.map((x) => (
                <line
                    key={`tick-${x}`}
                    x1={x}
                    y1="12"
                    x2={x}
                    y2="18"
                    stroke="var(--uutix-rule)"
                    strokeWidth="1"
                />
            ))}

            {/* 泳道基线与执行端标记 */}
            {LANES.map((y, lane) => (
                <g key={`lane-${y}`}>
                    <rect
                        x="38"
                        y={y - 4.5}
                        width="9"
                        height="9"
                        rx="1.5"
                        fill={ACTIVE_NODES.has(lane) ? "var(--uutix-signal)" : "none"}
                        stroke={ACTIVE_NODES.has(lane) ? "none" : "var(--uutix-node)"}
                        strokeWidth="1"
                    />
                    <line
                        x1={TRACK_START}
                        y1={y}
                        x2={TRACK_END}
                        y2={y}
                        stroke="var(--uutix-grid)"
                        strokeWidth="1"
                    />
                </g>
            ))}

            {/* 场次窗口 */}
            {LANES.map((y, lane) =>
                BLOCKS[lane].map(([x, width, active]) => (
                    <rect
                        key={`block-${y}-${x}`}
                        x={x}
                        y={y - 6}
                        width={width}
                        height="12"
                        rx="2"
                        fill={active ? "var(--uutix-block-active)" : "var(--uutix-block-fill)"}
                        stroke={active ? "none" : "var(--uutix-block)"}
                        strokeWidth="1"
                    />
                ))
            )}

            {/* 场次交接 */}
            {HANDOFFS.map((d) => (
                <path
                    key={d}
                    d={d}
                    stroke="var(--uutix-connector)"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                />
            ))}

            {/* 当前时刻 */}
            <g className="uutix-sweep">
                <polygon points="58,4 70,4 64,12" fill="var(--uutix-signal)" />
                <line
                    x1={TRACK_START}
                    y1="12"
                    x2={TRACK_START}
                    y2="268"
                    stroke="var(--uutix-signal)"
                    strokeWidth="1.5"
                />
            </g>
        </svg>
    )
}
