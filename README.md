# Akshay Kadakol — Portfolio

> Salesforce Developer & AI Engineer · Dallas, TX

Built with **Next.js 15 + TypeScript + Tailwind** — the same stack as top-tier developer portfolios.

## ✨ Features
- WebGL particle universe background (mouse-reactive)
- Animated video intro card with floating avatar, waveform, and fake video player
- Typewriter role switcher (6 rotating titles)
- Live terminal typewriter cycling real facts
- 3D tilt project cards (mouse perspective tracking)
- Animated skill bars with intersection observer
- Expandable experience timeline
- AI twin chat (keyword-aware, knows your full resume)
- Custom cursor with trailing ring
- Smooth scroll + sticky nav
- Mobile responsive

## 🚀 Local Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## 🌍 Deploy to Vercel (free, 1 min)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```
Or: push to GitHub, then go to vercel.com → New Project → Import your repo → Deploy.

## 📁 Structure
```
app/
  components/
    Cursor.tsx          # Custom cursor
    ParticleUniverse.tsx # WebGL/Canvas particle bg
    Nav.tsx             # Sticky navbar
    Hero.tsx            # Hero + animated intro card + terminal
    Skills.tsx          # Skill cards + animated bars + marquee
    Experience.tsx      # Timeline (expandable)
    Projects.tsx        # 3D tilt project cards
    Certifications.tsx  # Cert grid
    AiChat.tsx          # AI twin chat
  layout.tsx
  page.tsx
  globals.css
```

## 🖼️ Adding Your Real Photo
In `Hero.tsx`, find the avatar div with "AK" and replace:
```tsx
<img src="/photo.jpg" alt="Akshay Kadakol"
  style={{ width:96, height:96, borderRadius:'50%', objectFit:'cover' }} />
```
Put your photo in `/public/photo.jpg`.

## 🎬 Adding Real Video
The intro card is ready for a real `<video>` tag:
```tsx
<video autoPlay muted loop playsInline style={{ width:'100%', borderRadius:'12px' }}>
  <source src="/intro.mp4" type="video/mp4" />
</video>
```
Put your video in `/public/intro.mp4`. Tools: Loom, ScreenFlow, or record with OBS.

## 📬 Contact
- **Email:** akshaykadakol0696@gmail.com  
- **LinkedIn:** linkedin.com/in/akshay-kadakol1996  
- **GitHub:** github.com/akshaykadakol17-lang

---
*Built with Next.js, TypeScript, Tailwind, and Claude Code*
