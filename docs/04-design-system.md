# 04 · Design system

Mood: warm, playful and calm about care. Light cream ground, pastel cards, friendly bean-shaped mascots, one strong action per screen, dark pill navigation with a raised ember "+" button.

## Colour tokens (`public/index.html`)

| Token | Hex | Used for |
| --- | --- | --- |
| `--cream` | #FAF6EF | App background |
| `--bg` | #F3EDE3 | Page behind the phone |
| `--ink` | #2A2233 | Text, primary buttons, navigation, dark hero cards |
| `--mut` | #6E6578 | Secondary text |
| `--line` | #ECE3D6 | Borders, empty bars |
| `--emb` / `--embt` | #E0570B / #FFE6D5 | The next action, progress fills, selected chips |
| `--red` / `--redt` | #D93A45 / #FBE3E4 | Care: Care Quest, plan, reminders, Help Now, danger |
| `--gold` / `--goldt` / `--goldk` | #F2B632 / #FFF2CC / #8A5F00 | Rewards: coins, XP pills, Power Hour, badges |
| `--teal` / `--tealt` | #1F8F85 / #D9F2EE | Done, verified, healthy habits |
| `--fog` / `--fogt` / `--fogk` | #8B7FA3 / #ECE8F3 / #5A4E72 | The Fatigue Fog, boss, locked or hidden items, Junior mode |

Colour is never the only signal: every state also has a word (Done, Verified, Locked) or icon.

## Type

- UI: Plus Jakarta Sans 400 to 800 (Google Fonts).
- Vows and quotes (pledge, Armour Day): Fraunces italic 600.
- Sizes: screen title 27 px/800; section 16.5 px/800; body 15 px; small 13 px; tags 10.5 px/800 uppercase letter-spaced (status bar only).

## Components

| Component | Class | Notes |
| --- | --- | --- |
| Card | `.card` | White, 1 px line border, 22 px radius, 15 px padding |
| Primary button | `.btn`, `.btn.e` (ember), `.btn.r` (care), `.btn.g` (reward), `.btn.o` (outline) | 50 px tall pill; `.sm` 40 px |
| Chip | `.chip`, `.chip.on` | Multi-select options, 44 px minimum |
| Quest card | `.qcard` | Icon tile + tag + title + reward pill |
| Progress bar | `.bar > i` | Ember-to-gold gradient |
| Task row | `.task` + `.dot` | Numbered dot turns teal with a tick |
| Bottom sheet | `.ov` + `.sheet` | Quick log, Rule Breaker, idea box |
| Reward modal | `.ov.c` + `.modal` | Rank up, armour piece, badge, chest, Flash Raid; pop animation and confetti |
| Notification banner | `.banner` | Drops from the top; Taken/Snooze or Open |
| Toast | `.toast` | "+10 XP · +1 Iron Coin" floats, max three at once |

## Mascots and art (inline SVG in `01-art-and-data.js`)

- `iggy(size)`: ember flame-shaped bean with face; guide and avatar.
- `fogArt(size)`: violet cloud with sleepy face; the Fatigue Fog and the boss (scales down as HP drops).
- `happy(size)`: teal bean; success states.
- `piece(key, on, size)`: Helmet, Chestplate, Gauntlets, Shield silhouettes, grey until forged.

## Motion

Pop-in modals, dropping banners, floating toasts, confetti on rank up, armour and badges, boss shake on a dodge, flickering streak flame (Season reward). All disabled under `prefers-reduced-motion`.

## Layout

Phone frame 390 × 844 scaled to fit the window height; demo panel to the right (stacks below under 900 px). Under 480 px the phone fills the screen with no frame. Every touch target is at least 44 px.
