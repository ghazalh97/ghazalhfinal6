# Goal Tracker - Styling Guide

## Color System

### Primary Brand Colors
- **Primary**: `#4F46E5` (Deep Indigo)
- **Primary Light**: `#6366F1`
- **Primary Dark**: `#4338CA`
- **Accent**: `#A855F7` (Vibrant Purple)
- **Accent Light**: `#C084FC`

### Semantic Colors
- **Success**: `#10B981` (Fresh Green)
- **Destructive**: `#EF4444` (Bright Red)
- **Warning**: `#F59E0B` (Golden Orange)

### Neutral Palette
- **Background Primary**: `#FFFFFF`
- **Background Secondary**: `#F9FAFB`
- **Background Tertiary**: `#F3F4F6`
- **Text Primary**: `#1F2937`
- **Text Secondary**: `#6B7280`
- **Text Muted**: `#9CA3AF`
- **Border Light**: `#E5E7EB`
- **Border Medium**: `#D1D5DB`

## Typography

### Font Family
- Primary: `Geist` (system-ui, -apple-system, sans-serif fallbacks)
- Mono: `Geist Mono`

### Font Sizes & Weights
- **Heading 1**: 32px, Bold (800)
- **Heading 2**: 24px, Bold (700)
- **Heading 3**: 20px, SemiBold (600)
- **Heading 4**: 18px, SemiBold (600)
- **Body**: 16px, Regular (400)
- **Small**: 14px, Regular (400)
- **Extra Small**: 12px, Medium (500)

## Component Styling Patterns

### Cards
```tsx
className="bg-white border border-gray-200/50 rounded-xl p-5 hover:shadow-xl hover:border-indigo-200 transition-all duration-300"
```

### Buttons - Primary
```tsx
className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg"
```

### Buttons - Secondary
```tsx
className="border border-gray-300 hover:bg-gray-50 hover:border-gray-400"
```

### Badges/Tags
```tsx
className="px-3 py-1 rounded-lg text-xs font-semibold"
```

### Progress Bar
```tsx
className="h-3 rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600"
```

### Stat Cards
```tsx
className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-purple-200 rounded-xl p-6 shadow-md hover:shadow-lg"
```

### Navigation
```tsx
className="backdrop-blur-xl bg-white/90 border-b border-gray-200/40 sticky top-0 z-40 shadow-lg"
```

## Spacing Scale
- **xs**: 0.25rem (4px)
- **sm**: 0.5rem (8px)
- **md**: 1rem (16px)
- **lg**: 1.5rem (24px)
- **xl**: 2rem (32px)
- **2xl**: 3rem (48px)

## Border Radius
- **sm**: 0.375rem (6px)
- **md**: 0.5rem (8px)
- **lg**: 0.75rem (12px)
- **xl**: 1rem (16px)

## Shadows
- **sm**: `0 1px 2px 0 rgba(0, 0, 0, 0.05)`
- **md**: `0 4px 6px -1px rgba(0, 0, 0, 0.1)`
- **lg**: `0 10px 15px -3px rgba(0, 0, 0, 0.1)`
- **xl**: `0 20px 25px -5px rgba(0, 0, 0, 0.1)`

## Transitions
```tsx
transition-all duration-200  // Quick transitions
transition-all duration-300  // Standard transitions
transition-all duration-500  // Smooth animations
```

## Accessibility
- All interactive elements have hover/focus states
- Color contrast ratios meet WCAG AA standards
- Gradients are used as visual enhancement, not primary conveyance
- All badges and alerts use both color + icon/text for clarity

## Dark Mode (Future)
The app is prepared for dark mode. Dark mode colors are defined in `app/globals.css` under `.dark` selector.

## Layout Principles
1. Use flexbox for single-axis layouts
2. Use CSS Grid for 2D layouts (like goal grids)
3. Mobile-first responsive design
4. Max-width container: 1280px (max-w-7xl)

## Responsive Breakpoints
- **sm**: 640px (small screens)
- **md**: 768px (tablets)
- **lg**: 1024px (laptops)
- **xl**: 1280px (desktops)
