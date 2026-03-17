# StarPM Remotion Animations

Brand animations for StarPM products, built with [Remotion](https://remotion.dev/).

## Compositions

### 1. DataPMDemo (7s @ 30fps)
Demo of the DataPM artifact generation flow:
- Logo fade-in on dark `#0B0514` background
- Project name types in character by character
- "Project Charter" card highlights with glow effect
- Loading spinner animation
- Document slides up with typewriter text reveal
- "Generated in 8s ⚡" badge + "Download DOCX" button pulse

### 2. StarPMIntro (7s @ 30fps)
Brand intro animation:
- "StarPM" wordmark assembles letter by letter with spring physics
- Tagline fades in: "Tools built for data professionals"
- Three product cards slide in: DataPM, PostPM, + (coming soon)
- Website URL fades in

## Brand Colors
- Background: `#0B0514`
- Accent (lime): `#C6F135`
- Secondary (pink): `#FF4D8D`
- Text: `#F5F0FF`

## Usage

```bash
# Install dependencies
npm install

# Preview in browser
npm start

# Render MP4s
npm run build:datapm    # → out/datapm-demo.mp4
npm run build:intro     # → out/starpm-intro.mp4
npm run build:all       # → both

# Headless server rendering (use swiftshader)
npx remotion render src/index.ts DataPMDemo out/datapm-demo.mp4 --gl=swiftshader
```

## Pre-rendered
Pre-rendered MP4s are in `out/` (not committed to git).
