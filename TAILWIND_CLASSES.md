# Tailwind CSS Classes Reference

Quick reference of all Tailwind classes used in the Goal Tracker app.

## Layout & Flexbox

```
flex                      # Display flex
flex-col                  # Flex direction column
flex-1                    # Flex: 1
items-center              # Align items center
justify-center            # Justify content center
justify-between           # Justify content space-between
gap-4                     # Gap 16px
gap-6                     # Gap 24px
space-y-8                 # Vertical spacing 32px
```

## Grid

```
grid                      # Display grid
grid-cols-1               # 1 column (mobile)
md:grid-cols-2            # 2 columns (tablet)
lg:grid-cols-3            # 3 columns (desktop)
lg:grid-cols-4            # 4 columns (large desktop)
gap-6                     # Gap 24px
```

## Sizing

```
w-full                    # Width 100%
h-full                    # Height 100%
w-8                       # Width 32px
h-8                       # Height 32px
max-w-7xl                 # Max width 80rem (1280px)
max-w-md                  # Max width 28rem (448px)
```

## Padding & Margin

```
p-4                       # Padding 16px all sides
p-5                       # Padding 20px
p-6                       # Padding 24px
px-4                      # Padding X (left/right) 16px
py-2                      # Padding Y (top/bottom) 8px
py-8                      # Padding Y 32px
mt-2                      # Margin top 8px
ml-2                      # Margin left 8px
mb-3                      # Margin bottom 12px
```

## Typography

```
text-sm                   # Font size 14px
text-lg                   # Font size 18px
text-2xl                  # Font size 24px
text-3xl                  # Font size 30px
text-4xl                  # Font size 36px
font-bold                 # Font weight 700
font-semibold             # Font weight 600
font-medium               # Font weight 500
text-center               # Text align center
text-gray-600             # Text color (gray 600)
text-gray-900             # Text color (gray 900)
text-indigo-600           # Text color (indigo 600)
uppercase                 # Text transform uppercase
tracking-wide             # Letter spacing wide
line-clamp-2              # Limit to 2 lines
```

## Backgrounds & Colors

```
bg-white                  # Background white
bg-gray-50                # Background light gray
bg-gray-100               # Background lighter gray
bg-indigo-50              # Background light indigo
bg-indigo-600             # Background indigo
bg-gradient-to-r          # Gradient left to right
from-indigo-600           # Gradient start color
to-purple-600             # Gradient end color
bg-clip-text              # Background clipping for text
text-transparent          # Text color transparent
bg-white/90               # White with 90% opacity
bg-black/50               # Black with 50% opacity
```

## Borders & Shadows

```
border                    # Border 1px
border-gray-200           # Border color gray 200
border-gray-200/50        # Border with 50% opacity
rounded-lg                # Border radius 8px
rounded-xl                # Border radius 12px
rounded-full              # Border radius 50%
shadow-lg                 # Box shadow large
shadow-xl                 # Box shadow extra large
shadow-md                 # Box shadow medium
```

## Hover & Interactive

```
hover:shadow-xl           # Hover shadow
hover:shadow-lg           # Hover shadow large
hover:bg-gray-50          # Hover background
hover:border-indigo-200   # Hover border color
hover:from-indigo-700     # Hover gradient start
hover:to-purple-700       # Hover gradient end
group-hover:text-indigo-600  # Group hover text color
focus:outline-none        # Remove focus outline
focus:ring-2              # Focus ring width 2px
focus:ring-indigo-600     # Focus ring color
```

## Transitions & Animations

```
transition-all            # Transition all properties
transition-colors         # Transition colors only
transition-opacity        # Transition opacity only
transition-shadow         # Transition shadow only
duration-200              # Duration 200ms
duration-300              # Duration 300ms
duration-500              # Duration 500ms
ease-out                  # Timing function ease-out
```

## Display & Positioning

```
sticky                    # Position sticky
top-0                     # Top 0
z-40                      # Z-index 40
z-50                      # Z-index 50
hidden                    # Display none
sm:inline                 # Small+ inline
md:hidden                 # Medium+ hidden
lg:grid-cols-3            # Large+ 3 columns
block                     # Display block
inline-block              # Display inline-block
inline-flex               # Display inline-flex
```

## Responsive Design

```
sm:text-lg                # Small+ font size large
md:grid-cols-2            # Medium+ 2 columns
md:flex                   # Medium+ flex layout
lg:px-8                   # Large+ padding X 32px
lg:text-xl                # Large+ font size XL
lg:grid-cols-4            # Large+ 4 columns
```

## Utility Classes

```
backdrop-blur-lg          # Blur effect large
backdrop-blur-xl          # Blur effect extra large
antialiased               # Smoothing
truncate                  # Single line truncate
cursor-pointer            # Cursor pointer
whitespace-nowrap         # White space nowrap
```

## Custom Color Classes

```
from-indigo-600 to-purple-600
from-indigo-700 to-purple-700
from-gray-200 to-gray-100
from-indigo-50 to-purple-50
from-green-50 to-emerald-50
from-yellow-50 to-orange-50
from-purple-50 to-pink-50
```

## Gradient Combinations Used

```
bg-gradient-to-r from-indigo-600 to-purple-600
  → Smooth indigo to purple right gradient

bg-gradient-to-br from-blue-50 to-indigo-50
  → Light indigo gradient bottom-right

bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600
  → Three-color gradient through purple
```

## Common Component Patterns

### Card
```
bg-white border border-gray-200/50 rounded-xl p-5 
hover:shadow-xl hover:border-indigo-200 transition-all duration-300
```

### Button Primary
```
bg-gradient-to-r from-indigo-600 to-purple-600 
hover:from-indigo-700 hover:to-purple-700 
text-white shadow-lg hover:shadow-xl transition-all
```

### Button Secondary
```
border border-gray-300 hover:bg-gray-50 
hover:border-gray-400 transition-all
```

### Stat Box
```
bg-gradient-to-br from-indigo-50 to-purple-50 
border border-purple-200 rounded-xl p-6 
shadow-md hover:shadow-lg transition-shadow
```

### Progress Bar
```
bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600
rounded-full h-3 transition-all duration-500 ease-out
```

### Badge
```
px-3 py-1 rounded-lg text-xs font-semibold
bg-indigo-100 text-indigo-900 border border-indigo-300
```

## Tips

1. **Responsive First**: Design mobile first, then enhance with `md:` and `lg:` prefixes
2. **Spacing Scale**: Use 4px multiples (4, 8, 12, 16, 20, 24, 28, 32, etc.)
3. **Color Consistency**: Stick to the main 5 colors (primary, accent, success, danger, neutral)
4. **Transitions**: Always add `transition-all duration-300` for smooth interactions
5. **Shadows**: Use `shadow-md` for cards, `shadow-lg` for important elements
6. **Border Opacity**: Use `/50` or `/40` for subtle borders (`border-gray-200/50`)

