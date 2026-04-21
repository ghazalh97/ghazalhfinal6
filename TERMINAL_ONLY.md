# TERMINAL CODE ONLY

## SETUP

```bash
cd /path/to/your/project
pnpm install
pnpm dev
```

Open: http://localhost:3000

---

## BUILD & DEPLOY

```bash
# Build
pnpm build

# Production mode
pnpm start

# Deploy to Vercel
vercel
```

---

## KEY FOLDERS & FILES

```
/app                    Pages
/components             React components
/lib                    Logic & types
/hooks                  Custom hooks
/app/globals.css        Colors & styles
```

---

## MODIFY COLORS

Edit `/app/globals.css` line 7-30:

```css
:root {
  --primary: #4F46E5;          /* Change this */
  --accent: #A855F7;           /* Change this */
  --success: #10B981;          /* Change this */
  --bg-primary: #FFFFFF;       /* Change this */
  --text-primary: #1F2937;     /* Change this */
}
```

Save → Refresh browser → Done

---

## MODIFY TRANSLATIONS

Edit `/lib/i18n.ts` to change English/Farsi text

---

## QUICK FILE EDITS

```bash
# View file
cat filename.tsx

# Edit in VSCode
code filename.tsx

# List all files
ls -la

# Find files
find . -name "*.tsx"
```

---

## COMPONENT FILES (Copy These Snippets)

All files already created. Just edit as needed.

**Navigation.tsx** - Top navbar
**GoalCard.tsx** - Goal display card
**GoalForm.tsx** - Create/edit goal form
**ProgressBar.tsx** - Progress visualization
**StatCard.tsx** - Statistics card

---

## PAGE FILES

```
app/page.tsx              Dashboard
app/goals/page.tsx        All goals
app/goals/new/page.tsx    New goal
app/goals/[id]/page.tsx   Goal details
app/categories/page.tsx   Categories
app/settings/page.tsx     Settings
app/not-found.tsx         404
```

---

## DATABASE (LocalStorage)

Stored in browser automatically. No backend needed.

View in DevTools:
1. F12 → Application
2. Local Storage
3. Find "goal-tracker-*"

---

## DEBUGGING

```bash
# Dev mode with logs
pnpm dev

# Check console errors
# F12 → Console tab

# Build errors
pnpm build

# Type errors
pnpm tsc --noEmit
```

---

## COMMON COMMANDS

```bash
# Install new package
pnpm add package-name

# Remove package
pnpm remove package-name

# List packages
pnpm list

# Update all
pnpm update

# Clean cache
rm -rf .next node_modules

# Reinstall everything
pnpm install --force
```

---

## GIT (Optional)

```bash
# Initialize
git init

# Stage changes
git add .

# Commit
git commit -m "message"

# Add remote
git remote add origin https://github.com/user/repo.git

# Push
git push -u origin main
```

---

## VERIFY BUILD

```bash
pnpm build 2>&1 | grep -E "✓|Error"
```

If all ✓ → Ready to deploy

---

## TAILWIND CLASSES (Common)

```
Spacing:     m-4 p-4 gap-4 mb-2 mt-4
Text:        text-lg font-bold text-gray-900
Colors:      bg-indigo-600 text-white border-gray-300
Grid:        grid grid-cols-3 gap-4
Flex:        flex items-center justify-between
Responsive:  md:grid-cols-2 lg:text-xl
Rounded:     rounded-lg rounded-full
Shadow:      shadow-lg hover:shadow-xl
```

---

## PRODUCTION CHECKLIST

```bash
# Test build
pnpm build

# Check for errors
pnpm tsc --noEmit

# Format code (optional)
pnpm format

# Ready?
# Yes → Deploy to Vercel, Netlify, or your server
```

---

## DEPLOY OPTIONS

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm i -g netlify-cli
netlify deploy
```

### Docker
```bash
docker build -t goal-tracker .
docker run -p 3000:3000 goal-tracker
```

---

## ENVIRONMENT VARIABLES (Optional)

Create `.env.local`:
```
NEXT_PUBLIC_APP_NAME=GoalTracker
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Access in code:
```tsx
process.env.NEXT_PUBLIC_APP_NAME
```

---

## THAT'S IT!

```bash
pnpm install && pnpm dev
```

Start creating goals! 🎯
