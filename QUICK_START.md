# Quick Start Guide - Goal Tracker

Get up and running with the Goal Tracker app in 5 minutes.

## 📋 Prerequisites

- Node.js 18+ installed
- pnpm, npm, yarn, or bun package manager
- A code editor (VSCode recommended)

## 🚀 Installation

### 1. Download the Project
- Click the three-dot menu in v0
- Select "Download ZIP"
- Extract to your desired location

### 2. Install Dependencies
```bash
cd goal-tracker
pnpm install
```

Or if using npm:
```bash
npm install
```

### 3. Start the Dev Server
```bash
pnpm dev
```

Or npm:
```bash
npm run dev
```

### 4. Open in Browser
- Navigate to: http://localhost:3000
- You'll see the Goal Tracker dashboard

## 🎯 First Steps

### Create Your First Goal
1. Click **"New Goal"** button in the top right
2. Fill in the form:
   - **Title**: What you want to achieve
   - **Description**: Why you want to achieve it
   - **Category**: Choose from 7 options
   - **Target**: Set your goal amount
   - **Target Unit**: What you're measuring (days, books, km, etc.)
   - **End Date**: When you want to achieve it
3. Click **"Create Goal"** ✨

### Log Progress
1. On the **Dashboard** or **Goals** page, find your goal
2. Click **"Add Entry"** button
3. Enter:
   - **Date**: When did you work on it?
   - **Value**: How much did you do?
   - **Notes**: Optional notes about your progress
4. Click **"Save Entry"**

### View Statistics
- **Dashboard**: See overall stats, XP, and level
- **Categories**: See breakdown by goal type
- **Goal Details**: Deep dive into each goal

### Change Language
Click the **"EN/فا"** button in the top right navigation to switch between English and Farsi.

## 📁 Important Files to Know

| File | Purpose |
|------|---------|
| `app/page.tsx` | Dashboard (main view) |
| `app/globals.css` | All colors and styles |
| `lib/context.tsx` | App data and state |
| `lib/utils.ts` | Goal calculations |
| `components/` | Reusable UI components |

## 🎨 Customizing the Look

### Change Colors
1. Open `app/globals.css`
2. Find `:root {` section
3. Change these colors:
   ```css
   --primary: #4F46E5;              /* Main blue */
   --accent: #A855F7;               /* Purple accent */
   --success: #10B981;              /* Green */
   ```
4. Save and refresh browser

### Change Fonts
1. Open `app/layout.tsx`
2. Find the font imports at the top
3. Replace with your preferred Google Font
4. Update the font name in `globals.css`

### Add New Goal Categories
1. Open `lib/types.ts`
2. Find the `GoalType` type definition
3. Add a new category: `| 'mycategory'`
4. Add translation in `lib/i18n.ts`
5. Add color in `lib/utils.ts` function `getGoalColor()`

## 💾 Data Storage

**All data is stored locally in your browser's localStorage.** This means:
- ✅ No server needed
- ✅ Data persists between sessions
- ✅ Private by default
- ⚠️ Clearing browser data will delete goals

To backup your data, export it from the browser's developer tools or manually copy localStorage.

## 🔧 Troubleshooting

### "Port 3000 already in use"
```bash
# Kill the process and try again, or use a different port
pnpm dev -- -p 3001
```

### Styles not loading
```bash
# Clear Next.js cache and rebuild
rm -rf .next
pnpm dev
```

### Module not found errors
```bash
# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

## 📚 Learn More

- `README.md` - Complete project documentation
- `STYLING_GUIDE.md` - Design system details
- `CODE_SNIPPETS.md` - Copy-paste component code
- `TAILWIND_CLASSES.md` - Tailwind CSS reference
- `COPY_TO_VSCODE.md` - Files to copy to your editor

## 🚀 Next Steps

### 1. Customize Your Instance
- Change colors and fonts to match your brand
- Add or modify goal categories
- Update translations if needed

### 2. Deploy to Vercel (Free)
```bash
npm install -g vercel
vercel
```
Follow the prompts - takes ~5 minutes

### 3. Extend with Features
- Add backend authentication
- Sync data to cloud (Firebase, Supabase)
- Add more analytics
- Create sharing features

### 4. Share with Others
- Deploy publicly
- Send link to friends
- Collaborate on goals

## 💡 Tips & Tricks

### Dashboard Stats
- **Level**: Calculated as (Total XP / 100) + 1
- **Streak**: Consecutive days of entries
- **XP**: Earn 20 XP per progress entry

### Best Practices
1. **Create clear goals** - Specific, measurable, achievable
2. **Log regularly** - Daily entries build streaks
3. **Review progress** - Check categories page weekly
4. **Celebrate wins** - Notice your improvements!

### Keyboard Shortcuts
Coming soon! (You can add these yourself in components)

## 🎓 Learning Resources

If you want to understand the code better:
- **Next.js**: https://nextjs.org/docs
- **React**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs

## ❓ FAQ

**Q: Can I use this offline?**
A: After the first load, yes! The app works offline with localStorage.

**Q: How do I export my data?**
A: Open browser DevTools → Application → LocalStorage and copy the JSON data.

**Q: Can I host this myself?**
A: Yes! Deploy to Vercel, Netlify, or any static host for free.

**Q: Will my data be shared?**
A: No! Everything is stored locally. We don't collect or store any data.

**Q: How do I add more languages?**
A: Edit `lib/i18n.ts` and add new translation objects for each language.

## 🎉 You're All Set!

You now have a fully functional goal tracking app. Start by creating a goal and logging some progress. Enjoy tracking your goals! 🚀

---

**Need help?** Check the documentation files or review the component code - it's all well-commented and straightforward.

**Want to improve it?** The code is fully customizable. Make it your own!

Happy goal tracking! 🎯⭐
