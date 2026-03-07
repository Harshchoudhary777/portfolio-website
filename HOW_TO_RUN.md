# 🚀 How to Run This Portfolio

## Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm**, **pnpm**, or **yarn** package manager

## Installation Steps

### 1. Open VS Code Terminal

Press `` Ctrl + ` `` (backtick) or go to **Terminal → New Terminal**

### 2. Navigate to Project Directory

```bash
cd path/to/portfolio-project
```

### 3. Install Dependencies

Choose one of the following commands:

**Using npm (recommended):**
```bash
npm install
```

**Using pnpm:**
```bash
pnpm install
```

**Using yarn:**
```bash
yarn install
```

### 4. Start Development Server

**Using npm:**
```bash
npm run dev
```

**Using pnpm:**
```bash
pnpm dev
```

**Using yarn:**
```bash
yarn dev
```

### 5. Open in Browser

After running the dev command, you'll see:

```
VITE v6.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

**Option 1:** Hold `Ctrl` and click the link in terminal  
**Option 2:** Open your browser and navigate to `http://localhost:5173/`

## 🎯 First Time Experience

When you first load the portfolio, you'll see:

1. ⏳ **Loading Screen** - Animated progress with system initialization
2. ✨ **Custom Cursor** - Particle trail following your mouse
3. 🌌 **Particle Background** - Animated constellation effect
4. 🎨 **Hero Section** - With typing animation and stats

## 🎮 Interactive Features to Try

### Command Palette
- Press `Ctrl + K` (or `Cmd + K` on Mac)
- Type commands to navigate
- Try: "about", "projects", "skills"

### Interactive Terminal
- Scroll to the terminal section
- Type `help` to see all commands
- Try commands like `about`, `skills`, `projects`, `contact`
- Use ↑↓ arrow keys for command history

### 3D Project Cards
- Hover over project cards
- Move your mouse to see 3D tilt effect
- Click icons to view GitHub/Live demo

### Custom Cursor
- Move your mouse around
- Watch the particle trail
- Hover over buttons for magnetic effect

## 🛠️ Build for Production

To create a production build:

```bash
npm run build
```

The build will be created in the `dist` folder.

## 📝 Customization

To customize this portfolio for yourself:

1. **Update Personal Info:**
   - Edit components in `/src/app/components/`
   - Update name in `HeroAdvanced.tsx`
   - Update skills in `SkillsAdvanced.tsx`
   - Update projects in `ProjectsAdvanced.tsx`

2. **Change Colors:**
   - Edit `/src/styles/theme.css`
   - Modify Tailwind classes throughout components

3. **Add/Remove Sections:**
   - Edit `/src/app/App.tsx`
   - Import/remove components as needed

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is busy, Vite will automatically use the next available port (5174, 5175, etc.)

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
Make sure all dependencies are installed:
```bash
npm install
```

### Custom Cursor Not Working
The cursor is hidden globally via CSS. If you want to disable it:
- Remove `cursor: none !important;` from `/src/styles/index.css`
- Comment out `<CustomCursor />` in `App.tsx`

## 🔧 Tech Stack

- **Framework:** React 18.3.1
- **Build Tool:** Vite 6.3.5
- **Styling:** Tailwind CSS v4
- **Animations:** Motion (Framer Motion) 12.23.24
- **Icons:** Lucide React, React Icons
- **Typing Effect:** React Type Animation
- **Language:** TypeScript

## 📦 Key Dependencies

```json
{
  "motion": "12.23.24",
  "lucide-react": "0.487.0",
  "react-type-animation": "3.2.0",
  "react-icons": "5.6.0",
  "tailwindcss": "4.1.12"
}
```

## 🎨 Features Showcase

✨ **Loading Screen** - Animated with progress  
🖱️ **Custom Cursor** - Particle trail effect  
🌌 **Particle Background** - Canvas-based animation  
📊 **Scroll Progress** - Top bar + circular indicator  
⌨️ **Command Palette** - Ctrl+K navigation  
💻 **Interactive Terminal** - CLI-style interface  
🎴 **3D Tilt Cards** - Mouse-tracking parallax  
📈 **GitHub Activity** - Contribution heatmap  
💬 **Testimonials** - Animated carousel  
🎯 **Project Filter** - Category-based filtering  

## 🚀 Performance Tips

- The portfolio is optimized for 60fps
- Animations use GPU acceleration
- Images are lazy-loaded
- Particle system is optimized with requestAnimationFrame

## 📱 Responsive Design

The portfolio is fully responsive and works on:
- 📱 Mobile devices (< 768px)
- 📲 Tablets (768px - 1024px)
- 💻 Desktops (> 1024px)
- 🖥️ Large screens (> 1280px)

## 🎯 Next Steps

1. Customize the content with your own information
2. Replace placeholder images with your own
3. Update social links to your profiles
4. Add your real projects
5. Deploy to Vercel, Netlify, or your preferred platform

## 💡 Tips

- **Ctrl+K** opens command palette
- Hover over elements to see animations
- Try the interactive terminal at the bottom
- Check the GitHub activity visualization
- View the 3D project cards

---

## 🌟 Enjoy Your Amazing Portfolio! 🚀

This portfolio features cutting-edge web technologies and stunning animations that will impress anyone who sees it!

**Created with ❤️ and lots of ☕**
