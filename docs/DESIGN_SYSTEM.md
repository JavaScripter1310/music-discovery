# MelodyHub — Design system

## Direction
Dark Editorial Music: deep graphite backgrounds, warm pink and lilac accents, immersive artwork, restrained motion, generous spacing. Original brand identity, not a clone of another music service.

## Color tokens
| Token | Hex | Usage |
|---|---|---|
| app | `#0B0D12` | main background |
| sidebar | `#111319` | sidebar |
| surface | `#181B23` | panels |
| card | `#20232D` | cards |
| hover | `#2B2E3A` | hover surfaces |
| border | `#323540` | separators |
| accent | `#EF83D3` | primary interactive |
| accent-purple | `#A78BFA` | secondary accent |
| accent-soft | `#FFB1E3` | highlight |
| primary | `#F5F5F8` | primary text |
| secondary | `#A3A6B3` | body/metadata |
| muted | `#747987` | quiet metadata; avoid for essential small text |
| success | `#4ADE80` | success |
| error | `#FB7185` | errors |
| warning | `#FBBF24` | warnings |

Gradients: primary `linear-gradient(110deg,#EF83D3,#A78BFA)`; artist `linear-gradient(115deg,#542C65,#AE477E,#EF83D3)`; atmospheric `linear-gradient(110deg,#19263B,#382B56,#12151E)`.

## Typography
Manrope 700–800 for headings; Inter 400–600 for body and UI. Display 48–56px desktop / 30–36px mobile; page title 32px; section title 24px; card title 15–16px; body 14–16px; caption 12–13px. Buttons 14px/600.

## Layout
Sidebar 240px desktop; header 72px; content padding 32px desktop (reduce responsively); section gaps 40px; card gaps 16–20px; card radius 16px; input radius 12px, height 48px; button min-height 44px, pill radius; album artwork 1:1. Desktop album grid 5–6 columns only if cards stay readable, tablet 3–4, mobile 2. Accessible focus rings, keyboard navigation, contrast, reduced-motion support. Hover transitions 180–220ms.

## UI content
- Hero eyebrow: `MELODYHUB / DISCOVER`
- Hero heading: `У каждой музыки своя история.`
- Hero body: `Открывай исполнителей, исследуй альбомы и находи композиции, которые останутся с тобой.`
- Hero CTA: `Исследовать музыку`
- Home sections: `Открой для себя`, `Альбомы, которые стоит услышать`, `За пределами привычного`, `Музыка вне времени`, `Продолжить исследование`.
- Search title: `Что будем искать?`
- Search placeholder: `Исполнитель, альбом или композиция...`
- Search tabs: `Все`, `Исполнители`, `Альбомы`, `Треки`.
- Empty search: `Ничего не нашли. Попробуй изменить запрос.`
- Loading: `Ищем музыку для тебя…`
- API error: `Не удалось загрузить данные. Попробуй еще раз.`
- Empty favorites: `Здесь пока тихо. Добавь первые альбомы и исполнителей.`
- Added favorite: `Добавлено в избранное`
- Removed favorite: `Удалено из избранного`
- Missing art: `Обложка пока недоступна`
- 404: `Кажется, эта страница потерялась среди треков.`

## Iconography
Lucide React: House, Search, Heart, History, Disc3, Music2, ArrowUpRight, ChevronRight, Moon, Sun, Menu. Stroke 1.75–2. Prefer fewer borders and more spacing. Use pink selectively, not on every control.

## Tailwind v4 starter
```css
@import "tailwindcss";
@theme {
  --color-app: #0B0D12;
  --color-sidebar: #111319;
  --color-surface: #181B23;
  --color-card: #20232D;
  --color-hover: #2B2E3A;
  --color-border: #323540;
  --color-accent: #EF83D3;
  --color-accent-purple: #A78BFA;
  --color-accent-soft: #FFB1E3;
  --color-primary: #F5F5F8;
  --color-secondary: #A3A6B3;
  --color-muted: #747987;
  --color-success: #4ADE80;
  --color-error: #FB7185;
  --color-warning: #FBBF24;
  --font-heading: "Manrope", sans-serif;
  --font-body: "Inter", sans-serif;
}
:root { color-scheme: dark; }
body { margin: 0; background: var(--color-app); color: var(--color-primary); font-family: var(--font-body); }
h1,h2,h3,h4 { font-family: var(--font-heading); }
```
Load Manrope and Inter through a font provider or self-hosted licensed files. Verify readable contrast in actual UI.
