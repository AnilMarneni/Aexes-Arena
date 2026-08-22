---
name: retro-ui-design
description: >-
  Expert guidelines and design system for crafting distinctive, authentic Retro,
  Industrial Arcade, CRT Phosphor, and Tactical Cyber UI. Use whenever designing,
  refactoring, or styling user interfaces, components, color palettes, and visual effects
  to avoid generic purple/pink neon gradients.
---

# Authentic Retro & Tactical Arcade UI Design System

## 🚫 Anti-Patterns (What to NEVER Use)
1. **No Cliché Purple/Pink Gradients**: Avoid the generic web3 "purple-to-pink linear-gradient" aesthetic.
2. **No Blurry Glassmorphism**: Avoid excessive `backdrop-filter: blur(20px)` with generic white transparency.
3. **No Float-Only Flat Cards**: Avoid flat rounded cards without tactile borders or mechanical structure.
4. **No Generic Sans-Serif**: Avoid unstyled modern Inter/Roboto sans-serif without retro/monospace personality.

---

## 🎨 Authentic Retro Color Palettes

### Palette A: Phosphor Green CRT / Cold War Terminal (Recommended)
- **Background Core**: `#0a0f0d` (Deep CRT cathode tube black/green)
- **Panel Surfaces**: `#0f1814` with `#1a2b22` borders
- **Primary Phosphor Glow**: `#33ff66` / `#00ff41` (P1 Phosphor Green)
- **Secondary Telemetry**: `#70e000` / `#9ef01a`
- **Warning / Alert**: `#ffb703` (Amber Warning) & `#d90429` (Emergency Red)

### Palette B: Industrial NASA / Cyber-Tactical Telemetry
- **Chassis / Frame**: `#12161a` (Matte Industrial Slate) & `#1c232b`
- **Hardware Accents**: `#2c3947` (Brushed steel bevels)
- **Safety Signal**: `#ff5c00` (Safety / Hazard Orange)
- **Data Signal**: `#00d4ff` (Cold Cobalt Cyan)
- **Status Indicator**: `#ffb800` (Hazard Yellow)

### Palette C: Amber Monolith (P3 Phosphor CRT)
- **Background Core**: `#0d0802`
- **Panel Chassis**: `#1c1205`
- **Amber Glow**: `#ffb000` (Warm Phosphor 590nm)
- **Highlight**: `#ffd166`
- **Muted Grid**: `#5c3d00`

---

## 🕹️ Typography Stack
Import distinctive bitmap, segmented, and retro-mechanical typefaces:
- **Display & Main Headers**: `'Press Start 2P'`, `'Silkscreen'`, `'VT323'`, or `'Orbitron'`
- **Telemetry & Data Counters**: `'VT323'`, `'DSEG7 Classic'` (7-Segment LCD), or `'Space Mono'`
- **Terminal Logs**: `'Share Tech Mono'`, `'Courier New'`, or `'Space Mono'`

---

## 🧱 Component Design Blueprints

### 1. Tactile 3D Beveled Buttons (Arcade Micro-Switch Feel)
```css
.retro-btn {
  font-family: 'Press Start 2P', monospace;
  font-size: 0.75rem;
  color: #000;
  background: #ff5c00;
  border: none;
  padding: 10px 18px;
  position: relative;
  cursor: pointer;
  text-transform: uppercase;
  /* 3D Mechanical Bevel Depth */
  box-shadow: 
    inset 2px 2px 0px rgba(255, 255, 255, 0.4),
    inset -2px -2px 0px rgba(0, 0, 0, 0.5),
    0 4px 0px #8f3400,
    0 6px 10px rgba(0, 0, 0, 0.6);
  transition: all 0.05s ease-out;
}

.retro-btn:hover {
  filter: brightness(1.15);
}

.retro-btn:active {
  transform: translateY(3px);
  box-shadow: 
    inset 2px 2px 0px rgba(0, 0, 0, 0.5),
    inset -2px -2px 0px rgba(255, 255, 255, 0.2),
    0 1px 0px #8f3400;
}
```

### 2. Industrial Panel with Hazard Stripes & Stamped Hardware
```css
.industrial-panel {
  background: #141a21;
  border: 2px solid #2a3847;
  border-radius: 2px;
  position: relative;
  padding: 20px;
  /* Screw Rivets on Corners */
  box-shadow: 
    inset 0 0 0 1px #0d1217,
    0 10px 25px rgba(0, 0, 0, 0.7);
}

/* Yellow/Black Safety Hazard Header */
.hazard-stripe {
  background: repeating-linear-gradient(
    -45deg,
    #ffb800,
    #ffb800 10px,
    #181818 10px,
    #181818 20px
  );
  height: 6px;
  width: 100%;
}
```

### 3. CRT Scanline Raster & Screen Curvature
```css
.crt-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 20;
  background: linear-gradient(
    rgba(18, 16, 16, 0) 50%, 
    rgba(0, 0, 0, 0.35) 50%
  ), linear-gradient(
    90deg,
    rgba(255, 0, 0, 0.04),
    rgba(0, 255, 0, 0.02),
    rgba(0, 0, 255, 0.04)
  );
  background-size: 100% 3px, 6px 100%;
}
```

### 4. Segmented 7-Segment / LCD Telemetry Readouts
- Use fixed character widths: `font-variant-numeric: tabular-nums;`
- Inactive LED segments rendered in faint dim color behind active bright numbers:
```css
.lcd-display {
  background: #08100c;
  border: 2px inset #1c3327;
  color: #00ff41;
  font-family: 'VT323', monospace;
  font-size: 1.8rem;
  padding: 6px 12px;
  letter-spacing: 0.15em;
  text-shadow: 0 0 8px rgba(0, 255, 65, 0.7);
}
```

---

## ⚡ Interactive Feedback Rules
- **Sound**: Trigger mechanical micro-switch clicks, relay snaps, or 8-bit blips on clicks/keys.
- **Instant Snap**: Avoid mushy, slow CSS transitions (>0.3s) on button states. Retro hardware responds instantly (50ms snap).
- **Physical Indicators**: Use green/red/amber LED dots with radial glow (`box-shadow: 0 0 8px #00ff41`) to represent system status and live connections.
