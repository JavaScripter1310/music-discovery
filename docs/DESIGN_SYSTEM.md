# Music Discovery — Design system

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

Интерфейс ориентирован на предоставленный макет. Сохраняем тёмную
графитовую палитру и розово-лиловые акценты из раздела Color tokens.

### Desktop — от 1280px

- Слева — узкая панель навигации шириной 80px с иконками разделов.
- Сверху — панель высотой 72px с поиском и контекстной навигацией.
- В центре — основное содержимое текущей страницы.
- Справа — сворачиваемая панель шириной 300px с информацией
  о выбранном альбоме или очередью воспроизведения.
- Снизу — постоянный плеер высотой 88px, расположенный правее
  левой панели навигации.
- Основной контент имеет отступы 32px и нижний отступ,
  достаточный для того, чтобы плеер не перекрывал содержимое.

### Tablet — от 768px до 1279px

- Левая навигация сокращается до 64px.
- Правая панель по умолчанию скрыта и открывается по кнопке.
- Отступы основного контента — 24px.
- Нижний плеер сохраняет основные элементы управления.

### Mobile — до 767px

- Постоянные левая и правая панели скрыты.
- Сверху — компактная панель с названием приложения и доступом к поиску.
- Снизу — навигация по основным разделам.
- Над нижней навигацией — мини-плеер с обложкой, названием трека
  и кнопкой воспроизведения или паузы.
- Полный плеер и очередь открываются в отдельных панелях.
- Отступы основного контента — 16px.
- Нижний отступ учитывает высоту мини-плеера, навигации
  и безопасную область устройства.

### Cards and grids

- Обложки альбомов — квадратные, с соотношением сторон 1:1.
- Сетка зависит от доступной ширины центральной области.
- На телефоне — 2 колонки; на более широких экранах количество
  колонок увеличивается, если карточки остаются читаемыми.
- Ориентир ширины карточки на desktop — 160–220px.
- Расстояние между карточками — 16–20px.
- Скругление карточек — 16px.
- Расстояние между секциями — 40px.

### Controls and accessibility

- Поля ввода: высота 48px, скругление 12px.
- Кнопки: минимальная область нажатия 44×44px.
- Все интерактивные элементы доступны с клавиатуры
  и имеют заметный индикатор фокуса.
- Кнопки с иконками имеют доступные текстовые названия.
- Подсказки навигации показываются при наведении и фокусе.
- Переходы состояний — 180–220ms с учётом prefers-reduced-motion.
- Горизонтальная прокрутка всей страницы не допускается.

### Player behavior

- Плеер общий для всех страниц приложения.
- Переходы между страницами не прерывают воспроизведение.
- Плеер показывает фактическое состояние аудио:
  загрузку, воспроизведение, паузу или ошибку.
- Элементы управления отражают возможности выбранного источника аудио.

## UI content
- Hero главной — трек №1 из популярного Audius: обложка, название, исполнитель (ссылка на профиль), длительность; фон — размытая обложка.
- Hero eyebrow: `№1 в популярном`
- Hero CTA: `Слушать` / `Пауза` (основная), `Вся подборка` (вторичная, ведёт к списку «Популярное сейчас»).
- Hero для недоступного трека: `Трек недоступен для прослушивания в Audius.`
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
