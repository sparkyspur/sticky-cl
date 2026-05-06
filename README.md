# Sticky Design System

A design system and UI kit for **Sticky** — a loyalty, messaging, and digital-wallet platform for retailers (with a strong footprint in cannabis dispensaries). Sticky's admin-facing product is known internally as **SparkHub**; its customer-facing loyalty card surface is **Sticky Cards**.

---

## The brand at a glance

- **Wordmark:** playful orange script ("sticky") with a small orange star/spark crown.
- **Primary color:** "Sticky orange" — `oklch(55.91% 0.1882 25.33)` ≈ `#EC5B25`.
- **Primary typeface:** **Owners** (Lineto; Regular + Medium). Used for all UI, body copy, labels, buttons, tables. Geist is retained as a fallback for systems where Owners can't load.
- **Display/script:** **Margot Italic** — a custom-drawn italic script, shipped with the brand. Used for the wordmark and any display flourish. Italic-only by design (no upright form). Font file: `fonts/Margot-Italic.otf`.
- **Mascot mark:** an orange "spark" (star/splat shape) — appears next to the wordmark, as a small accent on charts/empty states, and standalone as a favicon.

## Sources consulted

All design context was extracted from the following repos owned by `PropziGithub` (private; re-attach via the Import menu if a reader needs to verify):

| Repo | Role | What we pulled |
|---|---|---|
| `PropziGithub/SparkHubFrontend` (ref `main`) | **Primary source.** React + TS + Tailwind v4 + shadcn/ui admin. | `src/index.css` (all color + type tokens), `components/ui/*` (shadcn primitives), `components/organisms/Sidebar/index.tsx`, `components/molecules/Header/index.tsx`, `pages/Home/Dashboard.tsx`, `public/*` brand assets. |
| `PropziGithub/sticky_cards` | Next.js 14 + NextUI marketing landing page. | Confirmed brand (logo, color) — not lifted directly. |
| `PropziGithub/stickycards-pwa` | React + Vite PWA loyalty wallet. | Confirmed product surface area. |
| Uploaded `9.png.png` | Sticky logo (script wordmark + spark). | Placed at `assets/sticky-logo.png`. |

The primary codebase defines the system; the other repos corroborate brand and product scope.

## Products

Sticky ships (at minimum) four surfaces:

1. **SparkHub (admin web app)** — the merchant's control tower: Home dashboard, Customers, Campaigns (email + SMS blasts + templates), Chat (omnichannel inbox with widget), Loyalty (Sticky Cards, messaging, geo-location), Settings, Billing. This UI kit targets **this product.**
2. **Sticky Cards (customer wallet PWA)** — the end-consumer's digital loyalty card.
3. **Sticky Cards marketing site** — public landing / signup.
4. **Sparky Chat Widget** — embeddable web chat widget (separate repo `Sparky-Chat-Widget`).

---

## Repository index (root)

| File / Folder | Purpose |
|---|---|
| `README.md` | This file. Start here. |
| `SKILL.md` | Agent-invocable skill manifest (Claude Code compatible). |
| `colors_and_type.css` | The canonical CSS variables: color, type, spacing, radius, shadow. |
| `assets/` | Logos, favicon, star/spark mark, sample hero imagery. |
| `fonts/` | Webfont files used by the system (Geist via CDN; Margot Italic self-hosted). |
| `preview/` | Small HTML cards that populate the "Design System" tab for review. |
| `ui_kits/sparkhub/` | High-fidelity recreation of the SparkHub admin. JSX components + an interactive `index.html` demo. |

---

## Content fundamentals

SparkHub is a dense, merchant-facing operations tool. The copy reflects that.

**Voice.** Direct, operator-friendly, second-person. Labels are verbs-or-nouns, not marketing pitches. Examples pulled from the codebase:

- Navigation verbs: "Home", "Customers", "Campaigns", "Chat", "Loyalty", "Settings".
- Sub-items: "All Customers", "Segments", "Recently Viewed", "Campaign Blasts", "Templates", "Integrations", "Team Members", "Custom Fields", "Organization Settings", "Geo Location".
- Section labels: "Overview", "Quick start guide", "My week", "Dashboard".
- Actions: "Download", "Buy Credits", "View Profile", "Support", "Logout".
- Empty/placeholder: "No Workspace", "No email", "Unknown User".

**Casing.** Title Case for nav and section headers ("Buy Credits", "View Profile"). Sentence case for descriptions and inline help. ALL CAPS is reserved for small pill-style KBD badges and table column headers.

**Pronouns.** "You" / "Your" when addressing the operator ("Your workspaces"). Never "we" — the product is the tool, not the speaker.

**Emoji.** **Not used in product surface.** The docs/PWA README uses them decoratively (📱, ⚡, 🔔, 📋, 🎨) — treat that as documentation-only flavor, not a UI pattern.

**Vibe.** Utility-first, a little bit friendly. The brand wordmark is playful (orange script + spark); the UI itself is calm and shadcn-clean. The *combination* is the identity: a serious tool with a warm, retail-energy logo. Don't reproduce the wordmark's playfulness in the UI chrome — keep it for logos, marketing, and the occasional spark illustration.

**Copy do / don't.**
- ✅ "Campaign Blasts" — concrete noun, describes the object.
- ✅ "Buy Credits" — verb + noun, action-first.
- ❌ "Supercharge your marketing ✨" — marketing fluff; off-voice for in-app.
- ❌ Exclamation marks in system copy.

---

## Visual foundations

### Color

- **Primary** is a single orange (`oklch(55.91% 0.1882 25.33)`), used sparingly: CTA buttons, active nav state (10% tint of primary as background), brand mark, campaign/brand accents. The codebase aliases `--primary == --secondary` intentionally — there is no secondary brand color.
- **Neutrals** are cool grays (`#F4F4F6` app bg, `#FFFFFF` surfaces, a `#E6E8EB` default border). Page background is always the cool gray; cards are white with `--radius-xl` (12px) corners and a soft `shadow-xs/sm`.
- **Semantic** palette has vibrant + soft pairs for success (`#0E8157` / `#F1F9F6`), warning (`#D97706` / `#FFF3EB`), danger (`#EE1624` / `#FEF6F6`), info (`#1068EF` / `#F5F9FF`).
- **Campaign status** colors are their own palette — emerald for "sent", amber for "scheduled", indigo for "draft", violet for "queued", slate for "archived".

### Type

- **Owners** everywhere. Weights used: 400 (body), 500 (labels / UI / titles). The production codebase shipped a Geist-only scale; with Owners installed, 700 slots in the old token scale are rendered at 500 with tighter tracking.
- Scale is **dense** — body is 14px (`--text-md`), labels/captions 12px, H1 is 20–24px. We intentionally do *not* scale up to marketing sizes.
- Tracking is tight on headings (-0.01em on H1, -0.005em on H2).

### Layout rules

- App shell: **floating sidebar** (left) + **rounded 12px white canvas** containing header + outlet. The canvas sits on the cool-gray page bg with a visible 8px gutter (`p-2 pl-0`) — this is a recognizable shell pattern.
- Sidebar: icons + labels, collapsible, brand mark at the top, user card at the bottom.
- Header: sticky, 56–60px tall, white with `backdrop-blur-xl`, border-bottom at scroll. Search box center, notifications right, sidebar-toggle left.
- Content max-widths: none by default; content fills the canvas. Dashboard grids use 3 / 9 / 12 column CSS Grid.

### Backgrounds

- Flat color (`--bg-app` cool gray) — the default. No gradients on chrome.
- Full-bleed photography shows up in **marketing/empty-state contexts only** — the one shipped example is a grayscale dispensary interior with a single pop of orange (the subject's hair). Warm subject + cool/desaturated background is the photographic mood.
- **Star-burst SVG / PNG spark** is used as decorative flair on empty states and section headers — not as a repeating pattern.
- **No** gradients-as-brand. **No** repeating textures.

### Borders, corners, shadows

- **Borders:** 1px `--border-1` (`#E6E8EB`) by default; 1px `--border-2` (`#ECEDF0`) for low-emphasis dividers. Focus rings are 2px primary.
- **Corners:** 4 / 6 / 8 / 12 / 16. Buttons use 6, inputs use 6, cards use 12, main app canvas uses 12, pills use `full`.
- **Shadows:** extremely restrained. `shadow-xs` for cards (single 1px bottom line feel), `shadow-md` for popovers, `shadow-lg` for modals. No inner shadows. No glow. No colored shadows.

### Hover / press / focus

- **Hover on nav items:** `bg-primary/10` + `text-foreground` (keep the orange wash subtle — 10%).
- **Hover on buttons:** darken primary by ~10% (`bg-primary/90`); outlines swap to `bg-accent`.
- **Press:** no shrink / no transform. Color change only.
- **Focus:** 2px ring in `--color-ring` with 2px offset. Visible, never suppressed.
- **Disabled:** `opacity-50`, `pointer-events-none`.

### Animation

- Minimal. `transition-colors` (150ms) on hover, `accordion-down/up` (200ms ease-out) for collapsibles, `animate-fade` keyframe (opacity 1→0.25, 1s loop) for the page spinner. No spring/bounce. No stagger. **No Framer-scale-on-mount.**

### Transparency & blur

- Header uses `bg-background/50 backdrop-blur-xl` — a soft frosted bar over the rounded canvas. This is the only blur surface.
- Hover tints (`bg-primary/10`) use alpha directly — not `filter: blur`.

### Imagery color vibe

- Photography: **warm subject, desaturated context**. See `assets/hero-dispensary.jpg` — grayscale store interior, a single person's orange hair carries the entire hue budget. Grain is subtle, not a filter.
- Illustrations: we don't have proprietary illustration; the spark/star-burst is the closest thing to a brand illustration.

### Layout fixtures

- Sidebar width: 256 (default) / 64 (collapsed-to-icon).
- Header height: 56 (mobile) / 60 (desktop).
- Dashboard gutter: 16px (`gap-4`) between cards; 24px (`md:p-[24px]`) page padding.

---

## Iconography

- **Icon library:** **Lucide** (`lucide-react` ^0.540) is the de-facto icon set across SparkHub — confirmed by imports in `Sidebar/index.tsx` (`Home`, `Inbox`, `Users`, `Settings2`, `Settings`, `Plug`, `ChevronRight`, `MessageSquare`, `MessageSquareText`, `MessageCircle`, `Gift`, `Megaphone`, `Braces`, `ChevronsUpDown`, `Check`, `EllipsisVertical`, `User`, `CreditCard`, `LifeBuoy`, `LogOut`, `Layers`, `Eye`, `Send`, `FileText`, `Palette`, `Sparkles`, `BookOpen`, `TrendingUp`, `DollarSign`, `MapPin`). Also in the dependency tree: `@heroicons/react` and `react-icons` (mixed use — prefer Lucide for new work).
- **Stroke:** Lucide default 1.5px, 24px box, usually rendered at `size-4` (16px).
- **Color:** inherit `currentColor`; active nav icons pick up primary via parent class.
- **Usage in this design system:** we load Lucide from CDN via `https://unpkg.com/lucide@latest` for HTML previews. The same icon names work 1:1 with `lucide-react`.
- **Custom SVGs:** one ships in the repo — `public/icons/avatar-person.svg` (fallback avatar). Copied to `assets/avatar-person.svg`.
- **Raster brand marks:** the spark/star burst ships as both PNG (`assets/sticky-mark.png` / `assets/star-shape.png`) and as a favicon set. These are raster — we don't redraw them as SVG.
- **Emoji as icons:** not used in-product.
- **Unicode chars as icons:** not used.

### Iconography rules

- Pair icons with text in nav; icon-only is acceptable for toolbar actions (sidebar toggle, notifications bell, overflow menu).
- Don't mix icon families. Lucide only in new UI.
- Size `size-4` (16px) for inline/button, `size-5` (20px) for nav, `size-6` (24px) for headers.

---

## Fonts

- **Owners** (Lineto) — **primary.** Self-hosted from `fonts/Owners-Regular.otf` + `fonts/Owners-Medium.otf`. Used for all UI. Only Regular (400) and Medium (500) ship; for semibold/bold weights in the token scale, use Medium + tighter letter-spacing rather than asking the browser to synthesize a heavier weight.
- **Geist** — **fallback only.** Loaded from Google Fonts CDN in `colors_and_type.css`. Kept in the stack so nothing catastrophically breaks if Owners fails to load.
- **Margot Italic** — custom script; self-hosted at `fonts/Margot-Italic.otf`. Italic-only by design — use only at larger sizes (32px+) for display copy and wordmark recreations. Never set small UI labels in Margot; use Owners.

---

## Contents of this project

```
colors_and_type.css   → tokens
SKILL.md              → agent-invocable skill
assets/               → logos, favicons, mark, hero photo
fonts/                → (empty — all fonts served via CDN for now)
preview/              → design-system cards, one per sub-concept
ui_kits/
  sparkhub/
    README.md         → overview of the SparkHub kit
    index.html        → interactive click-thru prototype
    *.jsx             → small factored components
```

---

**Open questions / asks for the user — see bottom of the main chat.**
