# Useful Code Snippets

Copy these snippets to reuse common patterns in your Goal Tracker app.

## Button Styles

### Primary Button (Gradient)
```tsx
<Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all">
  Action
</Button>
```

### Secondary Button (Outline)
```tsx
<Button variant="outline" className="border-gray-300 hover:bg-gray-50 hover:border-gray-400">
  Secondary Action
</Button>
```

## Card Styles

### Standard Card
```tsx
<div className="bg-white border border-gray-200/50 rounded-xl p-5 hover:shadow-xl hover:border-indigo-200 transition-all duration-300">
  {/* Content */}
</div>
```

### Stat Card
```tsx
<div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-purple-200 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
  <p className="text-sm font-semibold opacity-75 uppercase tracking-wide">Label</p>
  <p className="text-4xl font-bold mt-3 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Value</p>
</div>
```

## Progress Bar with Gradient

```tsx
<div className="w-full bg-gradient-to-r from-gray-200 to-gray-100 rounded-full h-3 overflow-hidden shadow-sm">
  <div
    className="h-3 rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600"
    style={{ width: `${percentage}%` }}
  />
</div>
```

## Badge/Tag Styles

### Category Badge
```tsx
<span className="px-3 py-1 rounded-lg text-xs font-semibold bg-indigo-100 text-indigo-900 border border-indigo-300">
  Category Name
</span>
```

### Status Badge (Completed)
```tsx
<div className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1">
  <span>✓</span> Completed
</div>
```

## Navigation Header

```tsx
<nav className="backdrop-blur-xl bg-white/90 border-b border-gray-200/40 sticky top-0 z-40 shadow-lg">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-center h-16">
      {/* Navigation content */}
    </div>
  </div>
</nav>
```

## Gradient Text

### Logo/Brand Text
```tsx
<h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
  GoalTracker
</h1>
```

## Section Header

```tsx
<div>
  <h2 className="text-2xl font-bold text-gray-900">Section Title</h2>
  <p className="text-gray-600 mt-2">Subtitle or description</p>
</div>
```

## Grid Layouts

### Responsive Card Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Cards */}
</div>
```

### Stats Grid (4 columns)
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Stat cards */}
</div>
```

## Form Input Styling

```tsx
<input
  type="text"
  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
  placeholder="Enter text..."
/>
```

## Modal/Overlay

```tsx
<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
  <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl">
    {/* Modal content */}
  </div>
</div>
```

## Hover Effects

### Card Hover
```tsx
hover:shadow-xl hover:border-indigo-200 transition-all duration-300
```

### Button Hover
```tsx
hover:from-indigo-700 hover:to-purple-700 hover:shadow-lg transition-all
```

### Text Hover
```tsx
hover:text-indigo-600 transition-colors
```

## Common Class Combinations

### Flexbox Centering
```tsx
<div className="flex items-center justify-center">
  {/* Centered content */}
</div>
```

### Flex Space Between
```tsx
<div className="flex items-center justify-between">
  {/* Left content */}
  {/* Right content */}
</div>
```

### Gap Spacing
```tsx
<div className="flex gap-4">
  {/* Items with spacing */}
</div>
```

## Responsive Typography

```tsx
<h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
  Responsive Heading
</h1>
```

## Opacity & Transitions

### Semi-transparent Background
```tsx
bg-white/90  {/* 90% opacity white */}
bg-black/50  {/* 50% opacity black */}
```

### Smooth Transitions
```tsx
transition-all duration-200       {/* Quick */}
transition-all duration-300       {/* Standard */}
transition-colors duration-300    {/* Color only */}
transition-opacity duration-300   {/* Opacity only */}
```

Copy these snippets and customize the colors, text, and content as needed!
