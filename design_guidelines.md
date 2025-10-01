# Loyalty Homepage Design Guidelines

## Design Approach
**Reference-Based Hybrid**: Combine gamification elements from Duolingo/fitness apps with the clean mobile-first patterns of modern fintech apps (Revolut, Cash App) for the customer interface. Admin console follows utility-focused design system principles (Linear/Notion style).

## Core Design Principles
1. **Mobile-First Gamification**: Primary experience optimized for mobile with playful, rewarding interactions
2. **Instant Feedback**: All actions provide immediate visual confirmation within ≤3 seconds
3. **Progressive Disclosure**: Complex admin features hidden behind clean, simple primary interfaces
4. **Accessibility-First**: WCAG AA compliance, keyboard navigation, reduced-motion support throughout

## Color System

**Customer Homepage** (Brand-Driven):
- Primary: Outlet's custom accent color (admin-configurable)
- Success/Reward: 142 71% 45% (vibrant green for achievements)
- Background Light: 0 0% 98%
- Background Dark: 222 47% 11%
- Text Light: 222 47% 11%
- Text Dark: 0 0% 98%

**Admin Console** (Utility-Focused):
- Primary: 217 91% 60% (professional blue)
- Accent: 142 71% 45% (success green)
- Warning: 38 92% 50% (amber for caution)
- Background: 0 0% 100% (light) / 222 47% 11% (dark)
- Borders: 214 32% 91% (light) / 217 33% 17% (dark)

## Typography

**Primary Font**: Inter (Google Fonts)
- Headlines: 700 weight, 1.2 line-height
- Body: 400 weight, 1.6 line-height
- UI Elements: 500 weight, 1.4 line-height

**Scale**:
- Hero/Display: text-4xl to text-6xl (mobile to desktop)
- Section Headers: text-2xl to text-3xl
- Body: text-base
- Small/Meta: text-sm

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 8, 12, 16, 20, 24
- Component padding: p-4 (mobile), p-6 to p-8 (desktop)
- Section spacing: space-y-8 (mobile), space-y-12 (desktop)
- Card gaps: gap-4
- Max widths: max-w-sm (cards), max-w-4xl (content containers), max-w-7xl (page wrapper)

## Template-Specific Designs

### 1. Classic Progress (Default)
- **Hero**: Compact header with stamp grid prominently displayed (3-4 columns on mobile, 5-6 on desktop)
- **Layout**: Single column, stamp grid → points bar → tasks → rewards
- **Visual Style**: Clean, card-based with subtle shadows and rounded corners (rounded-2xl)
- **Stamp Animation**: Bounce effect when filled, confetti burst on completion

### 2. Journey Map
- **Hero**: Illustrated path/map with stamp nodes as waypoints
- **Layout**: Vertical scrolling journey with nodes revealing content
- **Visual Style**: Playful, game-like with illustrated backgrounds
- **Animation**: Path reveals progressively, nodes pulse when active

### 3. Hero Grid
- **Hero**: Full-width media carousel (image/video) - 60vh on mobile, 70vh on desktop
- **Layout**: CSS Grid - 1 column mobile, 2-3 columns tablet/desktop for tasks and promos
- **Visual Style**: Media-rich, bold typography overlays with backdrop blur for CTAs
- **Animation**: Smooth cross-fades between carousel items (3s interval)

### 4. Event Focus
- **Hero**: Featured event card with large imagery
- **Layout**: Events/news as primary content, loyalty progress compact in sticky header
- **Visual Style**: Editorial/magazine layout with large images and generous whitespace
- **Animation**: Card hover lifts (translateY(-4px)), smooth transitions

### 5. Wallet Card
- **Hero**: Digital membership card design (credit card aesthetic) with token/QR
- **Layout**: Card at top, compact progress bar, quick-action tasks below
- **Visual Style**: Skeuomorphic card with gradient backgrounds and subtle textures
- **Animation**: Card flip for details, shimmer effect on active state

## Component Library

### Customer Homepage Components
1. **Header**: Fixed, translucent backdrop-blur, logo left, live status indicator (pulsing green dot), hamburger right
2. **Stamp Grid**: Circular nodes with border, filled state shows checkmark or brand icon
3. **Points Ring**: SVG circular progress (stroke-dasharray animation)
4. **Task Cards**: Rounded-xl, icon left, title/reward center, CTA button right, hover shadow-lg
5. **Reward Modal**: Centered, max-w-md, confetti animation background, prominent reward details, dual CTAs (Redeem/Save)
6. **Footer**: Compact, centered links, text-sm, muted colors

### Admin Console Components
1. **Designer Panel**: Two-pane layout - controls left (scrollable), live preview right (iframe-style)
2. **Template Selector**: Radio cards with preview thumbnails (grid-cols-2 md:grid-cols-5)
3. **Toggle Switches**: Feature toggles with instant visual feedback in preview
4. **Dashboard KPI Cards**: grid-cols-2 md:grid-cols-4, each with icon, number (text-3xl font-bold), label
5. **Quick Action Panel**: Slide-over from right, customer search → action selector → amount input → confirm
6. **Content Editor**: Tabbed interface for Tasks/Events/News/Ads/Media with inline editing

## Animation Guidelines

**Respect `prefers-reduced-motion`** - provide static alternatives for all animations.

**Framer Motion Variants**:
- **Stamp Fill**: `scale: [1, 1.2, 1]` with spring physics
- **Reward Modal Entry**: `y: [100, 0], opacity: [0, 1]` over 0.4s
- **Progress Ring**: Stroke-dashoffset animation, duration 1s ease-out
- **Task Complete**: Success checkmark with bounce, followed by toast slide-in from top
- **Admin Preview Update**: Cross-fade transition (0.3s) when content changes

**Animation Timing**:
- Micro-interactions: 150-200ms
- Component transitions: 300-400ms
- Page transitions: 500ms max
- Progress fills: 800ms-1.2s (celebratory)

## Images

**Customer Homepage**:
- **Hero Images**: Template-dependent - Hero Grid and Event Focus require full-width hero images (16:9 ratio, 1920x1080 optimized)
- **Event/News Cards**: Thumbnail images (4:3 ratio, 800x600)
- **Ad Carousel**: Variable aspect ratios, max-height: 400px
- **Reward Icons**: Standardized 128x128px icons or emoji

**Admin Console**:
- **Template Previews**: 300x200px thumbnails for selector
- **No hero images** - utility-focused interface
- **Logo Upload Preview**: 200x200px square with circular crop option

**Placement**:
- Classic Progress: No hero image
- Journey Map: Background illustration (subtle, low opacity)
- Hero Grid: **Primary full-width hero image** at top (70vh)
- Event Focus: **Featured event image** as hero (60vh)
- Wallet Card: Card background gradient (no photo hero)

## Accessibility Requirements

- **Contrast**: All text ≥4.5:1 ratio, UI elements ≥3:1
- **Focus Indicators**: 2px solid ring with offset, color contrast compliant
- **ARIA Labels**: All interactive elements, live regions for toasts/modals
- **Keyboard Nav**: Tab order logical, Esc closes modals, Enter/Space activates buttons
- **Touch Targets**: Minimum 44x44px for all interactive elements
- **Screen Reader**: Announce state changes, loading status, error messages

## Quality Standards

- **Real-time Updates**: UI reflects Firestore changes within 3 seconds maximum
- **Loading States**: Skeleton screens for initial load, spinners for actions, disabled states during async operations
- **Error Handling**: Friendly error messages with retry options, never raw error codes
- **Success Feedback**: Toast notifications (top-center, auto-dismiss 3s) with appropriate icons
- **Responsive Breakpoints**: Mobile-first with sm:640, md:768, lg:1024, xl:1280