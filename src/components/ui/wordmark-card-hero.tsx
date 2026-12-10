"use client"

import * as React from "react"
import Link from "next/link"
import {
  BadgeCheck,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Compass,
  FileBarChart,
  Layers,
  Scale,
  SearchCheck,
} from "lucide-react"

/**
 * Wordmark Card Hero
 * Adapted for 31stFile service-area pages while keeping the original template mechanics:
 * edge-to-edge Anton wordmark slamming up line by line (clip-path), 4 white cards
 * flying in as faint ghosts (z -500, rotateZ -30, blur) and curling via the 7-strip chain,
 * 7s bob loop, pointer tilt (--wch-px/--wch-py) with opposite dark-navy multiply shadows,
 * corner copy/CTA rise, off-screen animation pause, and a swipeable mobile/portrait deck.
 */

export type WordmarkCardIcon =
  | "Scale"
  | "Compass"
  | "ClipboardCheck"
  | "SearchCheck"
  | "BookOpen"
  | "Layers"
  | "FileBarChart"
  | "BadgeCheck"

export type WordmarkCard = {
  slug: string
  name: string
  summary: string
  icon: WordmarkCardIcon
}

export type WordmarkCardHeroProps = {
  /** Wordmark lines on desktop (1 or 2 lines). */
  lines?: string[]
  /** Wordmark lines on mobile/portrait (defaults to `lines`). */
  mobileLines?: string[]
  note?: string
  ctaLabel?: string
  ctaHref?: string
  cards?: WordmarkCard[]
  siblingArea?: { label: string; href: string }
  field?: string
  type?: string
  height?: string | number
  className?: string
}

const ICONS: Record<WordmarkCardIcon, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Scale,
  Compass,
  ClipboardCheck,
  SearchCheck,
  BookOpen,
  Layers,
  FileBarChart,
  BadgeCheck,
}

const STRIPS = 7

// 4 desktop fan poses tuned to stay inside a 1280px+ viewport
const POSE_DESKTOP = [
  { x: -1.56, y: 0.12, z: -70, rz: -14, ry: 20, curl: 6 },
  { x: -0.52, y: -0.04, z: 18, rz: -4, ry: 6, curl: -5 },
  { x: 0.52, y: -0.02, z: 32, rz: 5, ry: -6, curl: 5 },
  { x: 1.56, y: 0.10, z: -60, rz: 13, ry: -20, curl: -6 },
]

// 4 mobile/portrait deck poses relative to the front card (rel 0..3)
const POSE_DECK = [
  { x: 0, y: 0, z: 40, rz: 0, ry: 0, curl: 3.5 },
  { x: 0.09, y: 0.04, z: -30, rz: 5.5, ry: -4, curl: -4 },
  { x: -0.09, y: 0.07, z: -70, rz: -6.5, ry: 5, curl: 4 },
  { x: 0.11, y: 0.10, z: -110, rz: 8, ry: -6, curl: -4 },
]

const CSS =
  ".wch-root{position:relative;width:100%;overflow:hidden;container-type:size;background:var(--wch-field);color:#FFFFFF;font-family:var(--font-inter-tight),ui-sans-serif,system-ui,sans-serif;isolation:isolate}" +
  ".wch-root *{box-sizing:border-box}" +
  ".wch-root img{max-width:none;display:block}" +
  ".wch-root[data-offscreen='true'] *,.wch-root[data-offscreen='true'] .wch-slam,.wch-root[data-offscreen='true'] .wch-ghost,.wch-root[data-offscreen='true'] .wch-bob,.wch-root[data-offscreen='true'] .wch-in{animation-play-state:paused!important}" +
  ".wch-top{position:absolute;top:clamp(12px,2cqh,20px);left:var(--wch-g);right:var(--wch-g);display:flex;align-items:center;justify-content:space-between;gap:16px;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;z-index:8;color:#FFFFFF}" +
  ".wch-logo{display:inline-flex;align-items:center;text-decoration:none;border-radius:4px}" +
  ".wch-logo img{height:20px;width:auto}" +
  ".wch-nav{display:flex;align-items:center;gap:clamp(12px,1.8cqw,22px)}" +
  ".wch-nav a{color:#FFFFFF;text-decoration:none;opacity:.82;border-radius:4px;transition:opacity .2s}" +
  ".wch-nav a:hover{opacity:1}" +
  ".wch-nav-cta{opacity:1!important;display:inline-flex;align-items:center;padding:8px 14px;border:1px solid rgba(140,196,255,.5);border-radius:999px;font-size:11px;letter-spacing:.05em;transition:background-color .2s,color .2s}" +
  ".wch-nav-cta:hover{background:#FFFFFF;color:#0B1F44}" +
  ".wch-root :where(a,button):focus-visible{outline:2px solid #8CC4FF;outline-offset:3px}" +
  ".wch-mark{position:absolute;left:0;right:0;top:calc(clamp(14px,2cqh,22px) + 46px);z-index:1;display:flex;flex-direction:column;gap:0.4cqh;pointer-events:none}" +
  ".wch-line{display:block;width:100%;height:auto;overflow:visible;clip-path:inset(0 0 0 0)}" +
  ".wch-line text{font-family:var(--font-anton),Impact,'Arial Narrow',sans-serif;fill:var(--wch-type)}" +
  ".wch-slam{animation:wch-slam 1s cubic-bezier(.16,.84,.3,1) both;animation-delay:var(--d,0s)}" +
  ".wch-narrow{display:none}" +
  ".wch-stage{position:absolute;left:0;right:0;top:var(--wch-ct);height:var(--wch-ch);z-index:3;perspective:1200px;perspective-origin:50% 35%}" +
  ".wch-shadows{position:absolute;inset:0;z-index:2;filter:blur(var(--wch-blur));opacity:.5;mix-blend-mode:multiply;pointer-events:none;transform:translate(calc(var(--wch-px) * -22px + 3cqw),calc(var(--wch-py) * -10px + 4.6cqh)) skewX(-14deg)}" +
  ".wch-fan{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(calc(18deg + var(--wch-py) * -5deg)) rotateY(calc(var(--wch-px) * 9deg))}" +
  ".wch-shadows .wch-fan{transform:rotateX(18deg)}" +
  ".wch-slot{position:absolute;left:50%;top:50%;width:var(--wch-cw);height:calc(var(--wch-cw) * 1.28);transform-style:preserve-3d;transition:transform .42s cubic-bezier(.2,.75,.25,1),opacity .28s ease}" +
  ".wch-slot[data-dragging='true']{transition:none}" +
  ".wch-ghost{position:absolute;inset:0;transform-style:preserve-3d;animation:wch-fly 1.5s cubic-bezier(.2,.75,.25,1) both;animation-delay:var(--d,0s)}" +
  ".wch-shadows .wch-ghost{animation-name:wch-fly-s}" +
  ".wch-bob{position:absolute;inset:0;transform-style:preserve-3d;animation:wch-bob 7s ease-in-out infinite;animation-delay:var(--b,0s)}" +
  ".wch-strip{position:absolute;top:0;height:100%;width:calc(var(--wch-cw) / " + STRIPS + " + 1.8px);transform-style:preserve-3d;transform-origin:0 50%;pointer-events:none}" +
  ".wch-face{position:absolute;top:0;height:100%;width:var(--wch-cw);background:#FFFFFF;color:#0B1F44;border-radius:calc(var(--wch-cw) * .03);overflow:hidden;backface-visibility:hidden}" +
  ".wch-clip{position:absolute;inset:0;overflow:hidden}" +
  ".wch-shadows .wch-face{background:#020a1c;border-color:transparent}" +
  ".wch-shadows .wch-face>*{display:none}" +
  ".wch-tile{position:absolute;left:9%;top:7%;width:22%;aspect-ratio:1;border-radius:22%;background:#0B1F44;color:#FFFFFF;display:grid;place-items:center}" +
  ".wch-tile svg{width:54%;height:54%}" +
  ".wch-num{position:absolute;right:9%;top:6.5%;font-weight:200;font-size:calc(var(--wch-cw) * .17);line-height:.95;letter-spacing:-.02em;color:#0B1F44;font-variant-numeric:tabular-nums}" +
  ".wch-body{position:absolute;left:9%;right:9%;top:36%;bottom:20%;display:flex;flex-direction:column;justify-content:flex-start;gap:calc(var(--wch-cw) * .04)}" +
  ".wch-name{font-weight:600;font-size:calc(var(--wch-cw) * .088);line-height:1.08;letter-spacing:-.02em;color:#0B1F44;overflow-wrap:break-word;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}" +
  ".wch-summary{font-weight:500;font-size:calc(var(--wch-cw) * .048);line-height:1.32;color:rgba(11,31,68,.75);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}" +
  ".wch-rule{position:absolute;left:9%;right:9%;bottom:16%;height:1px;background:rgba(11,31,68,.18)}" +
  ".wch-idx{position:absolute;left:9%;bottom:6%;font-size:calc(var(--wch-cw) * .045);font-weight:600;color:rgba(11,31,68,.62);font-variant-numeric:tabular-nums}" +
  ".wch-view{position:absolute;right:9%;bottom:6%;font-size:calc(var(--wch-cw) * .047);font-weight:600;color:#0B1F44;text-decoration:underline;text-underline-offset:3px}" +
  ".wch-card-hit{position:absolute;inset:0;z-index:12;display:block;border-radius:calc(var(--wch-cw) * .03);transform:translateZ(4px);text-decoration:none}" +
  ".wch-card-hit:focus-visible{outline:3px solid #8CC4FF;outline-offset:4px}" +
  ".wch-deck-controls{display:none;position:relative;z-index:9;align-items:center;justify-content:center;gap:14px}" +
  ".wch-deck-btn{display:grid;place-items:center;width:32px;height:32px;border-radius:999px;border:1px solid rgba(140,196,255,.45);background:rgba(11,31,68,.8);color:#FFFFFF;cursor:pointer}" +
  ".wch-deck-btn:hover{background:#FFFFFF;color:#0B1F44}" +
  ".wch-dots{display:flex;align-items:center;gap:8px}" +
  ".wch-dot{width:8px;height:8px;padding:0;border:0;border-radius:999px;background:rgba(255,255,255,.32);cursor:pointer;transition:width .2s,background-color .2s}" +
  ".wch-dot[aria-current='true']{width:22px;background:#8CC4FF}" +
  ".wch-foot{position:absolute;left:var(--wch-g);right:var(--wch-g);bottom:clamp(14px,2.4cqh,26px);display:flex;justify-content:space-between;align-items:flex-end;gap:20px;z-index:8}" +
  ".wch-note{margin:0;max-width:340px;font-size:clamp(12px,1.55cqh,14px);line-height:1.45;color:rgba(255,255,255,.84)}" +
  ".wch-cta{display:inline-flex;align-items:center;gap:12px;height:44px;padding:0 10px 0 18px;border-radius:999px;background:#FFFFFF;color:#0B1F44;font-size:13px;font-weight:700;white-space:nowrap;flex-shrink:0;text-decoration:none;transition:transform .25s cubic-bezier(.2,.7,.2,1),background-color .2s}" +
  ".wch-cta i{display:grid;place-items:center;width:28px;height:28px;border:1px solid rgba(11,31,68,.24);border-radius:50%;font-style:normal;transition:transform .25s}" +
  ".wch-cta:hover{transform:translateY(-2px);background:#EAF2FC}" +
  ".wch-cta:hover i{transform:translateY(2px)}" +
  ".wch-in{animation:wch-rise .9s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--d,0s)}" +
  "@keyframes wch-slam{0%{opacity:0;transform:translateY(34%) scaleY(1.18);clip-path:inset(100% 0 0 0)}60%{opacity:1}100%{opacity:1;transform:none;clip-path:inset(0 0 0 0)}}" +
  "@keyframes wch-fly{0%{opacity:0;transform:translate3d(0,60%,-500px) rotateZ(-30deg);filter:blur(10px)}45%{opacity:.35;filter:blur(6px)}100%{opacity:1;transform:none;filter:none}}" +
  "@keyframes wch-fly-s{0%{opacity:0;transform:translate3d(0,60%,-500px) rotateZ(-30deg)}100%{opacity:1;transform:none}}" +
  "@keyframes wch-bob{0%,100%{transform:translate3d(0,0,0) rotateZ(0)}50%{transform:translate3d(0,-2.2%,18px) rotateZ(.8deg)}}" +
  "@keyframes wch-rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}" +
  "@container (max-aspect-ratio:1/1) or (max-width:640px){" +
  ".wch-wide{display:none}" +
  ".wch-narrow{display:flex;flex-direction:column;align-items:center;gap:0.6cqh}" +
  ".wch-narrow .wch-line{max-height:16.5cqh;width:100%;height:auto}" +
  ".wch-stage{--wch-cw:min(62cqw,300px);top:50cqh!important;height:44cqh;transform:translateY(-50%);touch-action:pan-y}" +
  ".wch-shadows .wch-stage{top:50cqh!important}" +
  ".wch-deck-controls{display:flex;position:absolute;left:var(--wch-g);right:var(--wch-g);bottom:76px;justify-content:center}" +
  ".wch-foot{justify-content:center}" +
  ".wch-note{display:none}" +
  "}" +
  "@media (max-width:640px){.wch-nav-link{display:none}}" +
  "@media (prefers-reduced-motion:reduce){" +
  ".wch-slam,.wch-ghost,.wch-bob,.wch-in{animation:none!important}" +
  ".wch-slot{transition:opacity .25s ease!important}" +
  "}"

const DEFAULT_CARDS: WordmarkCard[] = [
  { slug: "litigation", name: "Litigation", summary: "Scrutiny assessments, CIT(A) appeals, and ITAT proceedings.", icon: "Scale" },
  { slug: "advisory", name: "Advisory", summary: "Structuring, cross-border payments, and withholding opinions.", icon: "Compass" },
  { slug: "compliance-support", name: "Compliance support", summary: "Advance tax, quarterly TDS/TCS, and annual ITR filings.", icon: "ClipboardCheck" },
  { slug: "tax-audit", name: "Tax audit", summary: "Section 44AB tax audits with clause-by-clause Form 3CD checks.", icon: "SearchCheck" },
]

function CardStrips({
  c,
  i,
  total,
  curl,
}: {
  c: WordmarkCard
  i: number
  total: number
  curl: number
}) {
  const sw = "calc(var(--wch-cw) / " + STRIPS + ")"
  const Icon = ICONS[c.icon] || Scale
  let inner: React.ReactNode = null
  for (let s = STRIPS - 1; s >= 0; s--) {
    inner = (
      <div
        className="wch-strip"
        aria-hidden="true"
        style={{
          left: s === 0 ? 0 : sw,
          transform:
            s === 0
              ? "rotateY(" + -curl * 1.5 + "deg)"
              : "rotateY(" + curl + "deg)",
        }}
      >
        <div className="wch-clip">
          <div className="wch-face" style={{ left: "calc(" + sw + " * " + -s + ")" }}>
            <div className="wch-tile">
              <Icon strokeWidth={1.75} />
            </div>
            <div className="wch-num">{String(i + 1).padStart(2, "0")}</div>
            <div className="wch-body">
              <div className="wch-name">{c.name}</div>
              <div className="wch-summary">{c.summary}</div>
            </div>
            <div className="wch-rule" />
            <div className="wch-idx">
              {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </div>
            <div className="wch-view">View ↓</div>
          </div>
        </div>
        {inner}
      </div>
    )
  }
  return inner as React.ReactElement
}

function Fan({
  cards,
  delay,
  isDeck,
  deckIndex,
  dragX,
  swingDir,
  reduced,
  interactive,
  onScrollToSlug,
}: {
  cards: WordmarkCard[]
  delay: number
  isDeck: boolean
  deckIndex: number
  dragX: number
  swingDir: -1 | 0 | 1
  reduced: boolean
  interactive: boolean
  onScrollToSlug: (slug: string) => void
}) {
  const total = cards.length
  return (
    <div className="wch-fan">
      {cards.map((c, i) => {
        const rel = (i - deckIndex + total) % total
        const p = isDeck
          ? POSE_DECK[rel % POSE_DECK.length]
          : POSE_DESKTOP[i % POSE_DESKTOP.length]
        const isFrontDeck = isDeck && rel === 0
        const isDraggingFront = isFrontDeck && Math.abs(dragX) > 0
        const extraX = isFrontDeck
          ? swingDir !== 0
            ? swingDir * 125 + "%"
            : dragX + "px"
          : "0px"
        const extraRz = isFrontDeck
          ? swingDir !== 0
            ? swingDir * 14
            : dragX * 0.045
          : 0

        const transform = isDeck
          ? "translate(-50%,-50%) translate3d(calc(var(--wch-cw) * " +
            p.x +
            " + " +
            extraX +
            "),calc(var(--wch-cw) * " +
            p.y +
            ")," +
            p.z +
            "px) rotateZ(" +
            (p.rz + extraRz).toFixed(2) +
            "deg) rotateY(" +
            p.ry +
            "deg)"
          : "translate(-50%,-50%) translate3d(calc(var(--wch-cw) * " +
            p.x +
            "),calc(var(--wch-cw) * " +
            p.y +
            ")," +
            p.z +
            "px) rotateZ(" +
            p.rz +
            "deg) rotateY(" +
            p.ry +
            "deg)"

        const opacity = isDeck && reduced ? (rel === 0 ? 1 : 0) : 1
        const zIndex = isDeck ? total - rel : i + 1

        return (
          <div
            key={c.slug}
            className="wch-slot"
            data-dragging={isDraggingFront ? "true" : "false"}
            style={{
              transform,
              opacity,
              zIndex,
              pointerEvents: !interactive || (isDeck && !isFrontDeck) ? "none" : "auto",
            }}
          >
            <div className="wch-ghost" style={{ ["--d" as string]: delay + i * 0.16 + "s" }}>
              <div className="wch-bob" style={{ ["--b" as string]: -i * 2.1 + "s" }}>
                <CardStrips c={c} i={i} total={total} curl={p.curl} />
                {interactive && (
                  <a
                    href={`#${c.slug}`}
                    className="wch-card-hit"
                    tabIndex={isDeck && !isFrontDeck ? -1 : 0}
                    aria-hidden={isDeck && !isFrontDeck ? "true" : undefined}
                    aria-label={`${c.name} — ${c.summary}. View service`}
                    onClick={(e) => {
                      e.preventDefault()
                      onScrollToSlug(c.slug)
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function DesktopLine({ text, d }: { text: string; d: number }) {
  const fs = 200
  const w = Math.round(text.length * fs * 0.43)
  const h = Math.round(fs * 0.86)
  return (
    <svg
      className="wch-line wch-slam"
      style={{ ["--d" as string]: d + "s" }}
      viewBox={"0 0 " + w + " " + h}
      preserveAspectRatio="xMidYMin meet"
      aria-hidden="true"
    >
      <text x="0" y={h} fontSize={fs} textLength={w} lengthAdjust="spacingAndGlyphs">
        {text}
      </text>
    </svg>
  )
}

function MobileLine({ text, boxW, d }: { text: string; boxW: number; d: number }) {
  const fs = 200
  const h = Math.round(fs * 0.88)
  return (
    <svg
      className="wch-line wch-slam"
      style={{ ["--d" as string]: d + "s" }}
      viewBox={"0 0 " + boxW + " " + h}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <text x={boxW / 2} y={Math.round(h * 0.94)} fontSize={fs} textAnchor="middle">
        {text}
      </text>
    </svg>
  )
}

export default function WordmarkCardHero({
  lines = ["INCOME TAX"],
  mobileLines,
  note = "Chartered Accountant-led compliance and advisory across India.",
  ctaLabel = "Explore services",
  ctaHref,
  cards = DEFAULT_CARDS,
  siblingArea,
  field = "#0B1F44",
  type = "#FFFFFF",
  height = "100svh",
  className = "",
}: WordmarkCardHeroProps) {
  const rootRef = React.useRef<HTMLElement | null>(null)
  const [isDeck, setIsDeck] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)
  const [deckIndex, setDeckIndex] = React.useState(0)
  const [dragX, setDragX] = React.useState(0)
  const [swingDir, setSwingDir] = React.useState<-1 | 0 | 1>(0)

  const swipeRef = React.useRef<{ active: boolean; startX: number; moved: boolean }>({
    active: false,
    startX: 0,
    moved: false,
  })
  const justSwipedRef = React.useRef(false)
  const swingTimerRef = React.useRef<number>(0)

  const mLines = mobileLines && mobileLines.length > 0 ? mobileLines : lines
  const maxMobileChars = Math.max(...mLines.map((l) => l.length), 1)
  const mobileBoxW = Math.round(maxMobileChars * 200 * 0.51)
  const firstSlug = cards[0]?.slug || "services"
  const resolvedCtaHref = ctaHref || `#${firstSlug}`

  // Sync reduced motion and portrait/mobile deck detection
  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const syncReduced = () => setReduced(mqReduced.matches)
    syncReduced()
    mqReduced.addEventListener?.("change", syncReduced)

    const updateLayoutMode = () => {
      const r = root.getBoundingClientRect()
      setIsDeck(r.width <= 640 || r.width <= r.height)
    }
    updateLayoutMode()
    const ro = new ResizeObserver(updateLayoutMode)
    ro.observe(root)

    return () => {
      mqReduced.removeEventListener?.("change", syncReduced)
      ro.disconnect()
      window.clearTimeout(swingTimerRef.current)
    }
  }, [])

  // Pointer tilt (--wch-px/--wch-py) and off-screen animation pause
  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, visible = true
    const tick = () => {
      raf = 0
      x += (tx - x) * 0.06
      y += (ty - y) * 0.06
      root.style.setProperty("--wch-px", x.toFixed(4))
      root.style.setProperty("--wch-py", y.toFixed(4))
      if (visible && !reduced && (Math.abs(tx - x) > 0.0005 || Math.abs(ty - y) > 0.0005)) {
        raf = requestAnimationFrame(tick)
      }
    }
    const kick = () => {
      if (!raf && visible && !reduced) raf = requestAnimationFrame(tick)
    }
    const move = (e: PointerEvent) => {
      if (reduced || isDeck) return
      const r = root.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width) * 2 - 1
      ty = ((e.clientY - r.top) / r.height) * 2 - 1
      kick()
    }
    const leave = () => {
      tx = 0
      ty = 0
      kick()
    }
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      root.dataset.offscreen = visible ? "false" : "true"
      if (visible) kick()
    })
    io.observe(root)
    root.addEventListener("pointermove", move)
    root.addEventListener("pointerleave", leave)
    return () => {
      io.disconnect()
      root.removeEventListener("pointermove", move)
      root.removeEventListener("pointerleave", leave)
      cancelAnimationFrame(raf)
    }
  }, [reduced, isDeck])

  const scrollToSlug = React.useCallback(
    (slug: string) => {
      if (justSwipedRef.current) {
        justSwipedRef.current = false
        return
      }
      const target = document.getElementById(slug)
      if (target) {
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })
      }
    },
    [reduced],
  )

  const stepDeck = React.useCallback(
    (dir: -1 | 1) => {
      if (cards.length <= 1) return
      if (reduced) {
        setDeckIndex((prev) => (prev + dir + cards.length) % cards.length)
        return
      }
      window.clearTimeout(swingTimerRef.current)
      setDragX(0)
      setSwingDir(dir)
      swingTimerRef.current = window.setTimeout(() => {
        setDeckIndex((prev) => (prev + dir + cards.length) % cards.length)
        setSwingDir(0)
      }, 180)
    },
    [cards.length, reduced],
  )

  const onDeckPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDeck || e.button > 0) return
    justSwipedRef.current = false
    swipeRef.current = { active: true, startX: e.clientX, moved: false }
  }
  const onDeckPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDeck || !swipeRef.current.active) return
    const dx = e.clientX - swipeRef.current.startX
    if (Math.abs(dx) > 8) swipeRef.current.moved = true
    if (!reduced) setDragX(dx)
  }
  const onDeckPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDeck || !swipeRef.current.active) return
    const dx = e.clientX - swipeRef.current.startX
    const wasMoved = swipeRef.current.moved
    swipeRef.current.active = false
    setDragX(0)
    if (wasMoved || Math.abs(dx) >= 12) {
      justSwipedRef.current = true
      window.setTimeout(() => {
        justSwipedRef.current = false
      }, 120)
    }
    if (Math.abs(dx) >= 40) {
      stepDeck(dx < 0 ? 1 : -1)
    }
  }
  const onDeckKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isDeck) return
    if (e.key === "ArrowRight") {
      e.preventDefault()
      stepDeck(1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      stepDeck(-1)
    }
  }

  const activeDeckCard = cards[deckIndex % cards.length]
  const accessibleTitle = lines.join(" ")

  const vars = {
    height: typeof height === "number" ? height + "px" : height,
    "--wch-field": field,
    "--wch-type": type,
    "--wch-g": "clamp(14px, 2.4cqw, 36px)",
    "--wch-cw": "clamp(128px, min(19.2cqw, 30cqh), 260px)",
    "--wch-ct": "15cqh",
    "--wch-ch": "66cqh",
    "--wch-blur": "clamp(6px, 1.2cqw, 16px)",
    "--wch-px": "0",
    "--wch-py": "0",
  } as React.CSSProperties

  return (
    <section
      ref={rootRef}
      className={"wch-root " + className}
      style={vars}
      aria-label={accessibleTitle}
      data-offscreen="false"
    >
      <style>{CSS}</style>

      <header className="wch-top wch-in" style={{ ["--d" as string]: "0.1s" }}>
        <Link href="/" prefetch={false} className="wch-logo" aria-label="31stFile Home">
          <img src="/brand/logo-mark-white.png" alt="31stFile" />
        </Link>
        <nav className="wch-nav" aria-label="Service area navigation">
          {siblingArea && (
            <Link href={siblingArea.href} prefetch={false} className="wch-nav-link">
              {siblingArea.label}
            </Link>
          )}
          <Link href="/#how-it-works" prefetch={false} className="wch-nav-link">
            How it works
          </Link>
          <Link href="/#contact" prefetch={false} className="wch-nav-link">
            Contact
          </Link>
          <a href="mailto:Partner@31stfile.com" className="wch-nav-cta">
            Book a call
          </a>
        </nav>
      </header>

      <h1 className="wch-mark" style={{ margin: 0 }}>
        <span className="wch-wide">
          {lines.map((ln, idx) => (
            <DesktopLine key={ln + idx} text={ln} d={1.25 + idx * 0.25} />
          ))}
        </span>
        <span className="wch-narrow">
          {mLines.map((ln, idx) => (
            <MobileLine key={ln + idx} text={ln} boxW={mobileBoxW} d={1.25 + idx * 0.25} />
          ))}
        </span>
        <span
          style={{
            position: "absolute",
            width: 1,
            height: 1,
            overflow: "hidden",
            clip: "rect(0 0 0 0)",
          }}
        >
          {accessibleTitle}
        </span>
      </h1>

      <div className="wch-shadows" aria-hidden="true">
        <div className="wch-stage" style={{ top: "var(--wch-ct)" }}>
          <Fan
            cards={cards}
            delay={2.05}
            isDeck={isDeck}
            deckIndex={deckIndex}
            dragX={dragX}
            swingDir={swingDir}
            reduced={reduced}
            interactive={false}
            onScrollToSlug={scrollToSlug}
          />
        </div>
      </div>

      <div
        className="wch-stage"
        onPointerDown={onDeckPointerDown}
        onPointerMove={onDeckPointerMove}
        onPointerUp={onDeckPointerUp}
        onPointerCancel={onDeckPointerUp}
        onKeyDown={onDeckKeyDown}
        aria-roledescription={isDeck ? "carousel" : undefined}
        aria-label={isDeck ? `${accessibleTitle} services deck` : undefined}
      >
        <Fan
          cards={cards}
          delay={2.05}
          isDeck={isDeck}
          deckIndex={deckIndex}
          dragX={dragX}
          swingDir={swingDir}
          reduced={reduced}
          interactive={true}
          onScrollToSlug={scrollToSlug}
        />
      </div>

      {isDeck && (
        <>
          <div className="wch-deck-controls wch-in" style={{ ["--d" as string]: "2.7s" }}>
            <button
              type="button"
              className="wch-deck-btn"
              aria-label="Previous service card"
              onClick={() => stepDeck(-1)}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="wch-dots" role="tablist" aria-label="Choose service card">
              {cards.map((c, i) => (
                <button
                  key={c.slug}
                  type="button"
                  role="tab"
                  aria-selected={i === deckIndex}
                  aria-current={i === deckIndex ? "true" : undefined}
                  aria-label={`Card ${i + 1} of ${cards.length}: ${c.name}`}
                  className="wch-dot"
                  onClick={() => setDeckIndex(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className="wch-deck-btn"
              aria-label="Next service card"
              onClick={() => stepDeck(1)}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div
            aria-live="polite"
            style={{
              position: "absolute",
              width: 1,
              height: 1,
              overflow: "hidden",
              clip: "rect(0 0 0 0)",
            }}
          >
            {activeDeckCard
              ? `Card ${deckIndex + 1} of ${cards.length}: ${activeDeckCard.name}`
              : ""}
          </div>
        </>
      )}

      <div className="wch-foot">
        <p className="wch-note wch-in" style={{ ["--d" as string]: "2.9s" }}>
          {note}
        </p>
        <a
          className="wch-cta wch-in"
          style={{ ["--d" as string]: "3.1s" }}
          href={resolvedCtaHref}
          onClick={(e) => {
            if (resolvedCtaHref.startsWith("#")) {
              e.preventDefault()
              scrollToSlug(resolvedCtaHref.slice(1))
            }
          }}
        >
          {ctaLabel}
          <i aria-hidden="true">↓</i>
        </a>
      </div>
    </section>
  )
}
