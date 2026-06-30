export default {
  async fetch(request, env, ctx) {
    return new Response(HTML, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    });
  },
};

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GapGuard Pro — Stop Losing Your Phone Between Your Car Seat</title>
  <meta name="description" content="The $39 fix that installs in 30 seconds, works in ANY car, and never slides out of place. Universal car seat gap filler that ends the black hole forever.">
  <style>
/* ============================================================
   GapGuard Pro — Click Funnel Styles
   Theme: Dark dashboard + neon accent
   Mobile-first responsive
   ============================================================ */

/* ---------- Reset & Base ---------- */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --bg-deep: #08080f;
  --bg-card: #0e0e1a;
  --bg-card-hover: #121225;
  --bg-surface: #14142a;
  --neon-cyan: #00e5ff;
  --neon-blue: #448aff;
  --neon-green: #00e676;
  --neon-pink: #ff4081;
  --text-primary: #e8e8f0;
  --text-secondary: #a0a0b8;
  --text-muted: #606078;
  --border-subtle: #1e1e35;
  --border-glow: rgba(0, 229, 255, 0.3);
  --shadow-glow: 0 0 30px rgba(0, 229, 255, 0.15);
  --shadow-card: 0 4px 24px rgba(0, 0, 0, 0.4);
  --radius: 12px;
  --radius-lg: 20px;
  --font-heading: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  font-family: var(--font-body);
  background: var(--bg-deep);
  color: var(--text-primary);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

/* ---------- Typography ---------- */
h1, h2, h3, h4 {
  font-family: var(--font-heading);
  font-weight: 800;
  line-height: 1.2;
}

strong {
  font-weight: 700;
  color: #fff;
}

.neon-text {
  color: var(--neon-cyan);
  text-shadow: 0 0 20px rgba(0, 229, 255, 0.4);
}

/* ---------- Layout ---------- */
.section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 16px;
  position: relative;
}

.container {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
}

/* ---------- Buttons ---------- */
.btn {
  display: inline-block;
  padding: 16px 36px;
  border-radius: 50px;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 1.05rem;
  text-decoration: none;
  text-align: center;
  cursor: pointer;
  transition: all 0.25s ease;
  border: 2px solid transparent;
  letter-spacing: -0.01em;
}

.btn-primary {
  background: var(--neon-cyan);
  color: #000;
  border-color: var(--neon-cyan);
}

.btn-primary:hover,
.btn-primary:focus-visible {
  background: #00f0ff;
  box-shadow: 0 0 40px rgba(0, 229, 255, 0.5), 0 0 80px rgba(0, 229, 255, 0.2);
  transform: translateY(-2px);
}

.btn-accent {
  background: var(--neon-green);
  color: #000;
  border-color: var(--neon-green);
}

.btn-accent:hover,
.btn-accent:focus-visible {
  background: #00ff80;
  box-shadow: 0 0 40px rgba(0, 230, 118, 0.5);
  transform: translateY(-2px);
}

.btn-upsell {
  background: linear-gradient(135deg, var(--neon-pink), var(--neon-blue));
  color: #fff;
  border: none;
  font-size: 1.1rem;
  padding: 20px 40px;
}

.btn-upsell:hover,
.btn-upsell:focus-visible {
  box-shadow: 0 0 50px rgba(255, 64, 129, 0.5), 0 0 100px rgba(68, 138, 255, 0.3);
  transform: translateY(-2px);
}

.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
  border-color: var(--border-subtle);
  padding: 14px 24px;
  font-size: 0.9rem;
}

.btn-ghost:hover,
.btn-ghost:focus-visible {
  border-color: var(--text-muted);
  color: var(--text-primary);
}

.btn-outline {
  background: transparent;
  color: var(--neon-cyan);
  border-color: var(--neon-cyan);
}

.btn-outline:hover,
.btn-outline:focus-visible {
  background: rgba(0, 229, 255, 0.1);
  box-shadow: 0 0 30px rgba(0, 229, 255, 0.3);
}

.btn-glow {
  box-shadow: var(--shadow-glow);
}

.btn-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
}

/* ---------- Section 1: Landing ---------- */
.landing {
  text-align: center;
  background: radial-gradient(ellipse at 50% 30%, rgba(0, 229, 255, 0.06) 0%, transparent 70%),
              var(--bg-deep);
}

.trust-badges {
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.badge {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  font-size: 0.8rem;
  padding: 6px 14px;
  border-radius: 50px;
  font-weight: 500;
}

.hero-headline {
  font-size: clamp(1.8rem, 5vw, 3rem);
  font-weight: 900;
  letter-spacing: -0.02em;
  margin-bottom: 16px;
  color: #fff;
  line-height: 1.15;
}

.hero-subheadline {
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto 36px;
  line-height: 1.5;
}

.hero-problem-box {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-left: 4px solid var(--neon-pink);
  border-radius: var(--radius);
  padding: 24px;
  margin: 0 auto 40px;
  max-width: 600px;
  text-align: left;
}

.problem-icon {
  font-size: 1.5rem;
  margin-bottom: 8px;
}

.problem-text {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.7;
}

.hero-cta-wrapper {
  margin-bottom: 50px;
}

.hero-visual {
  margin: 0 auto 40px;
  max-width: 560px;
}

.before-after-strip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}

.ba-card {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  padding: 24px 20px;
  min-width: 180px;
  flex: 1;
  max-width: 220px;
}

.ba-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  margin-bottom: 16px;
  padding: 4px 10px;
  border-radius: 4px;
  display: inline-block;
}

.ba-before .ba-label {
  background: rgba(255, 64, 129, 0.15);
  color: var(--neon-pink);
}

.ba-after .ba-label {
  background: rgba(0, 230, 118, 0.15);
  color: var(--neon-green);
}

.ba-graphic {
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 12px;
  border-radius: 8px;
  background: var(--bg-surface);
}

.gap-void {
  width: 30px;
  height: 100%;
  background: rgba(255, 64, 129, 0.2);
  border-radius: 4px;
}

.falling-item {
  position: absolute;
  font-size: 2rem;
  animation: fall 2s ease-in infinite;
}

@keyframes fall {
  0%, 100% { transform: translateY(-20px); opacity: 1; }
  50% { transform: translateY(20px); opacity: 0.3; }
}

.gap-sealed {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(0, 230, 118, 0.3), rgba(0, 229, 255, 0.2));
  border-radius: 6px;
}

.secure-item {
  position: absolute;
  font-size: 2rem;
  animation: pulse-secure 2s ease-in-out infinite;
}

@keyframes pulse-secure {
  0%, 100% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.1); opacity: 1; }
}

.ba-arrow {
  font-size: 2rem;
  color: var(--neon-cyan);
  flex-shrink: 0;
}

.ba-caption {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.scroll-indicator {
  text-align: center;
  color: var(--text-muted);
  font-size: 0.8rem;
}

.scroll-arrow {
  font-size: 1.2rem;
  animation: bounce 1.5s ease infinite;
  margin-top: 4px;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(8px); }
}

/* ---------- Section 2: Offer ---------- */
.offer {
  background: var(--bg-deep);
}

.section-title {
  font-size: clamp(1.6rem, 4vw, 2.4rem);
  text-align: center;
  margin-bottom: 8px;
}

.section-subtitle {
  text-align: center;
  color: var(--text-muted);
  font-size: 0.95rem;
  margin-bottom: 50px;
}

.offer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
}

.offer-image-card {
  text-align: center;
}

.product-showcase {
  background: var(--bg-card);
  border: 1px solid var(--border-glow);
  border-radius: var(--radius-lg);
  padding: 40px 20px;
  margin-bottom: 20px;
  box-shadow: var(--shadow-glow);
}

.product-graphic {
  width: 100%;
  height: 160px;
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.gg-seat {
  position: absolute;
  bottom: 0;
  left: 50px;
  width: 120px;
  height: 140px;
  background: linear-gradient(to top, #1a1a30, #252545);
  border-radius: 12px 12px 0 0;
}

.gg-console {
  position: absolute;
  bottom: 0;
  right: 50px;
  width: 80px;
  height: 130px;
  background: linear-gradient(to top, #1a1a2e, #202038);
  border-radius: 10px 10px 0 0;
}

.gg-filler {
  position: absolute;
  bottom: 0;
  left: 170px;
  width: 20px;
  height: 100px;
  background: linear-gradient(to bottom, var(--neon-cyan), rgba(0, 229, 255, 0.3));
  border-radius: 4px;
  box-shadow: 0 0 20px rgba(0, 229, 255, 0.3);
}

.gg-label {
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%);
  font-family: var(--font-mono);
  font-size: 0.65rem;
  letter-spacing: 0.2em;
  color: var(--neon-cyan);
  text-transform: uppercase;
}

.feature-badges {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.feature-badge {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  font-size: 0.8rem;
  padding: 6px 14px;
  border-radius: 50px;
}

.offer-headline {
  font-size: 1.3rem;
  margin-bottom: 16px;
  color: #fff;
}

.offer-body {
  color: var(--text-secondary);
  margin-bottom: 24px;
  line-height: 1.7;
  font-size: 0.95rem;
}

.feature-list {
  list-style: none;
  margin-bottom: 28px;
}

.feature-list li {
  padding: 8px 0;
  color: var(--text-secondary);
  font-size: 0.9rem;
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  gap: 10px;
}

.feature-list li:last-child {
  border-bottom: none;
}

.feature-list.compact li {
  padding: 6px 0;
  font-size: 0.85rem;
}

.check {
  color: var(--neon-green);
  font-weight: 700;
  flex-shrink: 0;
}

.price-block {
  background: var(--bg-card);
  border: 1px solid var(--border-glow);
  border-radius: var(--radius);
  padding: 24px;
  text-align: center;
  margin-bottom: 24px;
}

.price-old {
  font-size: 1.1rem;
  color: var(--text-muted);
  text-decoration: line-through;
  margin-bottom: 4px;
}

.price-new {
  font-size: 2.5rem;
  font-weight: 900;
  color: var(--neon-cyan);
  line-height: 1;
  margin-bottom: 8px;
}

.price-save {
  font-size: 0.85rem;
  color: var(--neon-green);
  font-weight: 600;
  margin-bottom: 4px;
}

.price-shipping {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.guarantee-box {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  padding: 20px;
  margin-bottom: 28px;
  display: flex;
  gap: 14px;
  align-items: flex-start;
}

.guarantee-icon {
  font-size: 1.8rem;
  flex-shrink: 0;
  margin-top: 2px;
}

.guarantee-box p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.6;
}

.trust-strip {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-top: 16px;
  color: var(--text-muted);
  font-size: 0.8rem;
}

.offer-details .btn-primary {
  display: block;
  width: 100%;
}

/* ---------- Section 3: Bump ---------- */
.bump {
  background: radial-gradient(ellipse at 50% 50%, rgba(0, 230, 118, 0.05) 0%, transparent 70%),
              var(--bg-deep);
}

.bump-banner {
  text-align: center;
  margin-bottom: 40px;
}

.bump-badge {
  display: inline-block;
  background: rgba(0, 230, 118, 0.15);
  color: var(--neon-green);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  padding: 6px 16px;
  border-radius: 50px;
  margin-bottom: 16px;
}

.bump-headline {
  font-size: clamp(1.4rem, 3.5vw, 1.8rem);
  color: #fff;
  margin-bottom: 8px;
}

.bump-subtitle {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.bump-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
}

.bump-visual {
  text-align: center;
}

.bump-graphic {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 40px 20px;
  margin-bottom: 12px;
}

.led-strip-demo {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.led-glow {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  opacity: 0.8;
  animation: ledPulse 2s ease-in-out infinite;
}

.led-cyan {
  background: var(--neon-cyan);
  box-shadow: 0 0 30px rgba(0, 229, 255, 0.6);
  animation-delay: 0s;
}

.led-blue {
  background: var(--neon-blue);
  box-shadow: 0 0 30px rgba(68, 138, 255, 0.6);
  animation-delay: 0.4s;
}

.led-green {
  background: var(--neon-green);
  box-shadow: 0 0 30px rgba(0, 230, 118, 0.6);
  animation-delay: 0.8s;
}

@keyframes ledPulse {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.15); }
}

.bump-caption {
  color: var(--text-muted);
  font-size: 0.8rem;
}

.bump-product-sub {
  font-weight: 400;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.social-proof {
  margin: 24px 0;
  padding: 20px;
  background: var(--bg-card);
  border-left: 3px solid var(--neon-green);
  border-radius: 0 var(--radius) var(--radius) 0;
}

.quote {
  font-style: italic;
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-bottom: 8px;
  line-height: 1.6;
}

.quote-attrib {
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 600;
}

.bump-actions {
  text-align: center;
}

.bump-price {
  margin-bottom: 20px;
}

.bump-price-label {
  display: block;
  color: var(--text-muted);
  font-size: 0.8rem;
  margin-bottom: 4px;
}

.bump-price-value {
  font-size: 2rem;
  font-weight: 900;
  color: var(--neon-green);
  display: block;
}

.bump-price-note {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.bump-actions .btn-group {
  gap: 8px;
}

.bump-actions .btn-accent {
  width: 100%;
  max-width: 400px;
}

.bump-actions .btn-ghost {
  font-size: 0.85rem;
  padding: 12px 20px;
}

/* ---------- Section 4: Upsell ---------- */
.upsell {
  background: radial-gradient(ellipse at 50% 60%, rgba(255, 64, 129, 0.06) 0%, transparent 60%),
              radial-gradient(ellipse at 30% 40%, rgba(68, 138, 255, 0.04) 0%, transparent 50%),
              var(--bg-deep);
}

.upsell-banner {
  text-align: center;
  margin-bottom: 40px;
}

.upsell-badge {
  display: inline-block;
  background: rgba(255, 64, 129, 0.15);
  color: var(--neon-pink);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  padding: 6px 16px;
  border-radius: 50px;
  margin-bottom: 16px;
}

.upsell-headline {
  font-size: clamp(1.4rem, 3.5vw, 1.8rem);
  color: #fff;
  margin-bottom: 8px;
}

.upsell-subtitle {
  color: var(--neon-pink);
  font-size: 0.9rem;
  font-weight: 500;
}

.upsell-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
}

.upsell-visual {
  text-align: center;
}

.upsell-graphic {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 50px 20px;
}

.command-center {
  width: 200px;
  height: 200px;
  margin: 0 auto;
  background: linear-gradient(135deg, rgba(255, 64, 129, 0.2), rgba(68, 138, 255, 0.2));
  border: 2px solid rgba(255, 64, 129, 0.4);
  border-radius: 50%;
  position: relative;
  animation: orbit 8s linear infinite;
}

.command-center::after {
  content: 'CC';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: var(--font-mono);
  font-size: 2rem;
  font-weight: 900;
  color: var(--neon-pink);
  text-shadow: 0 0 20px rgba(255, 64, 129, 0.5);
}

@keyframes orbit {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.upsell-product-sub {
  font-weight: 400;
  color: var(--text-muted);
  font-size: 0.85rem;
}

.upsell-body {
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.7;
  margin-bottom: 20px;
}

.upsell-actions {
  text-align: center;
  margin-top: 8px;
}

.upsell-price {
  margin-bottom: 24px;
}

.upsell-price-old {
  font-size: 1rem;
  color: var(--text-muted);
  text-decoration: line-through;
  margin-bottom: 2px;
}

.upsell-price-new {
  font-size: 2.5rem;
  font-weight: 900;
  background: linear-gradient(135deg, var(--neon-pink), var(--neon-blue));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 4px;
}

.upsell-price-save {
  font-size: 0.85rem;
  color: var(--neon-pink);
  font-weight: 600;
}

.upsell-actions .btn-group {
  gap: 10px;
}

.upsell-actions .btn-upsell {
  width: 100%;
  max-width: 420px;
}

/* ---------- Section 5: Thank You ---------- */
.thank-you {
  background: radial-gradient(ellipse at 50% 30%, rgba(0, 229, 255, 0.05) 0%, transparent 60%),
              var(--bg-deep);
  text-align: center;
}

.thank-you-card {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 50px 28px;
  max-width: 650px;
  margin: 0 auto 50px;
}

.thank-icon {
  font-size: 3.5rem;
  margin-bottom: 20px;
  animation: popIn 0.5s ease-out;
}

@keyframes popIn {
  0% { transform: scale(0); }
  70% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

.thank-headline {
  font-size: clamp(1.5rem, 4vw, 2rem);
  color: #fff;
  margin-bottom: 8px;
}

.thank-subtitle {
  color: var(--text-secondary);
  margin-bottom: 30px;
}

.order-summary {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  padding: 24px;
  margin-bottom: 30px;
  text-align: left;
}

.order-summary .order-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid var(--border-subtle);
  font-size: 0.9rem;
}

.order-summary .order-item:last-of-type {
  border-bottom: none;
}

.order-summary .order-total {
  display: flex;
  justify-content: space-between;
  padding: 14px 0 0;
  font-weight: 700;
  font-size: 1.05rem;
  border-top: 2px solid var(--border-glow);
  margin-top: 4px;
}

.order-item-name {
  color: var(--text-secondary);
}

.order-item-price {
  color: #fff;
  font-weight: 600;
}

.order-total-label {
  color: var(--text-primary);
}

.order-total-value {
  color: var(--neon-cyan);
  font-size: 1.1rem;
}

.next-steps {
  text-align: left;
  margin-bottom: 30px;
}

.step {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 12px 0;
  border-bottom: 1px solid var(--border-subtle);
}

.step:last-child {
  border-bottom: none;
}

.step-num {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--neon-cyan);
  color: #000;
  font-weight: 900;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.step-text {
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.5;
}

.thank-guarantee {
  padding: 20px;
  background: rgba(0, 229, 255, 0.05);
  border: 1px solid var(--border-glow);
  border-radius: var(--radius);
  margin-bottom: 30px;
}

.thank-guarantee p {
  color: var(--text-secondary);
  font-size: 0.85rem;
  line-height: 1.6;
}

.thank-cta {
  margin-top: 10px;
}

.thank-cta-text {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-bottom: 12px;
}

/* ---------- Footer ---------- */
.site-footer {
  text-align: center;
  color: var(--text-muted);
  font-size: 0.75rem;
  padding-top: 40px;
}

.footer-disclaimer {
  margin-top: 8px;
  font-size: 0.7rem;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.5;
}

/* ---------- Responsive — Tablet+ ---------- */
@media (min-width: 640px) {
  .btn-group {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .bump-actions .btn-accent {
    width: auto;
  }

  .upsell-actions .btn-upsell {
    width: auto;
  }

  .offer-grid,
  .bump-grid,
  .upsell-grid {
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }

  .offer-details .btn-primary {
    display: inline-block;
    width: 100%;
  }

  .hero-headline {
    font-size: 3rem;
  }
}

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

</style>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@700&display=swap" rel="stylesheet">
</head>
<body>

  <!-- ========== SECTION 1: LANDING (HERO) ========== -->
  <section id="landing" class="section landing">
    <div class="container">
      <div class="trust-badges">
        <span class="badge">&#9733; 4.8/5 from 12,400+ drivers</span>
        <span class="badge">&#128274; 60-Day Money-Back Guarantee</span>
      </div>

      <h1 class="hero-headline">
        Stop Losing Your Phone Between Your Car Seat
      </h1>
      <p class="hero-subheadline">
        The <strong>$39 fix</strong> that installs in <strong>30 seconds</strong>, works in <strong>ANY car</strong>, and never slides out of place.
      </p>

      <div class="hero-problem-box">
        <div class="problem-icon">&#9888;</div>
        <p class="problem-text">
          <strong>The Black Hole.</strong> Every car has one — that gap between your seat and the center console that swallows your phone, keys, credit cards, and sunglasses. You've bent over awkwardly in a parking lot. You've driven distracted reaching for something that fell. It happens <em>every single day</em> to millions of drivers. Until now.
        </p>
      </div>

      <div class="hero-cta-wrapper">
        <a href="#offer" class="btn btn-primary btn-glow scroll-link">
          Fix Your Car Now — Only $39 &#8595;
        </a>
      </div>

      <div class="hero-visual">
        <div class="before-after-strip">
          <div class="ba-card ba-before">
            <div class="ba-label">BEFORE</div>
            <div class="ba-graphic before-graphic">
              <div class="gap-void"></div>
              <span class="falling-item">&#128241;</span>
            </div>
            <p class="ba-caption">Phone lost. Again.</p>
          </div>
          <div class="ba-arrow">&#10132;</div>
          <div class="ba-card ba-after">
            <div class="ba-label">AFTER</div>
            <div class="ba-graphic after-graphic">
              <div class="gap-sealed"></div>
              <span class="secure-item">&#128241;</span>
            </div>
            <p class="ba-caption">Gap sealed. Phone safe.</p>
          </div>
        </div>
      </div>

      <div class="scroll-indicator">
        <span>See how it works</span>
        <div class="scroll-arrow">&#8595;</div>
      </div>
    </div>
  </section>

  <!-- ========== SECTION 2: OFFER (MAIN PRODUCT) ========== -->
  <section id="offer" class="section offer">
    <div class="container">
      <h2 class="section-title">
        <span class="neon-text">GapGuard Pro</span>
      </h2>
      <p class="section-subtitle">Universal Car Seat Gap Filler — 2-Pack</p>

      <div class="offer-grid">
        <div class="offer-image-card">
          <div class="product-showcase">
            <div class="product-graphic">
              <div class="gg-seat"></div>
              <div class="gg-console"></div>
              <div class="gg-filler"></div>
              <span class="gg-label">INSTALLED</span>
            </div>
          </div>
          <div class="feature-badges">
            <span class="feature-badge">&#9989; Fits ANY vehicle</span>
            <span class="feature-badge">&#9989; 30-second install</span>
            <span class="feature-badge">&#9989; No tools required</span>
          </div>
        </div>

        <div class="offer-details">
          <h3 class="offer-headline">Why Didn't Anyone Think Of This Sooner?</h3>
          <p class="offer-body">
            Car manufacturers spend billions on design — and <strong>nobody</strong> fixed the gap. A team of automotive engineers with 40 combined years of experience finally built the solution. PU leather exterior, memory foam core. Slides in, stays put, looks factory-installed. And it costs less than a tank of gas.
          </p>

          <ul class="feature-list">
            <li><span class="check">&#10003;</span> Universal fit — works in sedans, SUVs, trucks, and minivans</li>
            <li><span class="check">&#10003;</span> Memory foam core conforms to your specific gap width</li>
            <li><span class="check">&#10003;</span> Premium PU leather matches any interior — black, tan, or gray</li>
            <li><span class="check">&#10003;</span> Blocks debris, coins, and food crumbs from falling through</li>
            <li><span class="check">&#10003;</span> Won't interfere with seat adjustment or seatbelt operation</li>
            <li><span class="check">&#10003;</span> Removable in seconds — zero permanent modification</li>
          </ul>

          <div class="price-block">
            <div class="price-old">$59.00</div>
            <div class="price-new">$39.00</div>
            <div class="price-save">You save $20 — 34% OFF</div>
            <div class="price-shipping">+ FREE shipping</div>
          </div>

          <div class="guarantee-box">
            <div class="guarantee-icon">&#128737;</div>
            <p><strong>60-Day "It Fits Or It's Free" Guarantee.</strong> If GapGuard Pro doesn't fit your car, slides out of place, or fails to stop items from falling — we'll refund every penny AND send you a prepaid return label. No questions asked.</p>
          </div>

          <a href="#bump" class="btn btn-primary btn-glow scroll-link">
            Get GapGuard Pro — $39 &#8594;
          </a>

          <div class="trust-strip">
            <span>&#9733;&#9733;&#9733;&#9733;&#9733; 12,400+ Reviews</span>
            <span>&#128666; 50,000+ Cars Protected</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ========== SECTION 3: BUMP (ORDER BUMP) ========== -->
  <section id="bump" class="section bump">
    <div class="container">
      <div class="bump-banner">
        <span class="bump-badge">SPECIAL OFFER</span>
        <h2 class="bump-headline">WAIT — Add Illuminated Gap Lighting?</h2>
        <p class="bump-subtitle">Customers who add the LED Light Strip rate their experience 40% higher.</p>
      </div>

      <div class="bump-grid">
        <div class="bump-visual">
          <div class="bump-graphic">
            <div class="led-strip-demo">
              <div class="led-glow led-cyan"></div>
              <div class="led-glow led-blue"></div>
              <div class="led-glow led-green"></div>
            </div>
          </div>
          <p class="bump-caption">Choose your glow color — mounts inside the gap filler channel</p>
        </div>

        <div class="bump-details">
          <h3>GapGuard LED Light Strip <span class="bump-product-sub">— Pair</span></h3>

          <ul class="feature-list compact">
            <li><span class="check">&#10003;</span> 3 color modes — cool cyan, deep blue, or soft green</li>
            <li><span class="check">&#10003;</span> USB-powered — plug into any car USB port</li>
            <li><span class="check">&#10003;</span> Auto-on with ignition, auto-off when parked</li>
            <li><span class="check">&#10003;</span> Illuminates the footwell AND the gap</li>
            <li><span class="check">&#10003;</span> Fits seamlessly inside GapGuard Pro channel</li>
          </ul>

          <div class="social-proof">
            <p class="quote">"The LED strip is what makes passengers ask about it. My Uber passengers literally take photos of it."</p>
            <p class="quote-attrib">— Marcus D., verified buyer</p>
          </div>

          <div class="bump-actions">
            <div class="bump-price">
              <span class="bump-price-label">Add to your order:</span>
              <span class="bump-price-value">$24.00</span>
              <span class="bump-price-note">(normally $39)</span>
            </div>
            <div class="btn-group">
              <a href="#upsell" class="btn btn-accent scroll-link" id="accept-bump">
                &#10003; YES — Add LED Strip ($24)
              </a>
              <a href="#upsell" class="btn btn-ghost scroll-link" id="decline-bump">
                No thanks, I'll pass on this
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ========== SECTION 4: UPSELL ========== -->
  <section id="upsell" class="section upsell">
    <div class="container">
      <div class="upsell-banner">
        <span class="upsell-badge">ONE-TIME OFFER</span>
        <h2 class="upsell-headline">Complete Your Car's Transformation</h2>
        <p class="upsell-subtitle">This offer disappears after you leave this page. You won't see it again.</p>
      </div>

      <div class="upsell-grid">
        <div class="upsell-visual">
          <div class="upsell-graphic">
            <div class="command-center"></div>
          </div>
        </div>

        <div class="upsell-details">
          <h3>CarCommand Center <span class="upsell-product-sub">— Full Console &amp; Seat Organizer System</span></h3>

          <p class="upsell-body">
            GapGuard seals the gap. CarCommand Center organizes <em>everything else</em>. This 6-piece system transforms your car into the cockpit it should be — every item has a place, every passenger notices.
          </p>

          <ul class="feature-list">
            <li><span class="check">&#10003;</span> Leather console side pocket — holds phone, wallet, parking pass</li>
            <li><span class="check">&#10003;</span> Seat-back organizer with tablet holder — passengers can watch hands-free</li>
            <li><span class="check">&#10003;</span> Headrest hook set (2-pack) — groceries, bags, dry cleaning stay off the floor</li>
            <li><span class="check">&#10003;</span> Visor organizer — sunglasses, registration, cards, pen</li>
            <li><span class="check">&#10003;</span> Universal fit — works with GapGuard Pro or standalone</li>
            <li><span class="check">&#10003;</span> Premium materials match GapGuard Pro aesthetic</li>
          </ul>

          <div class="social-proof">
            <p class="quote">"My CR-V finally feels like a grown-up's car. The console pocket alone is worth it — I haven't lost my parking pass since installing."</p>
            <p class="quote-attrib">— Jordan (yes, really — that Jordan from the ad)</p>
          </div>

          <div class="upsell-actions">
            <div class="upsell-price">
              <div class="upsell-price-old">$199.00</div>
              <div class="upsell-price-new">$119.00</div>
              <div class="upsell-price-save">40% OFF — one-time pricing</div>
            </div>
            <div class="btn-group">
              <a href="#thank-you" class="btn btn-upsell scroll-link" id="accept-upsell">
                &#10003; YES — Upgrade My Order ($119)
              </a>
              <a href="#thank-you" class="btn btn-ghost scroll-link" id="decline-upsell">
                No thanks, just the GapGuard for me
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ========== SECTION 5: THANK YOU ========== -->
  <section id="thank-you" class="section thank-you">
    <div class="container">
      <div class="thank-you-card">
        <div class="thank-icon">&#9989;</div>
        <h2 class="thank-headline">You're All Set, Jordan!</h2>
        <p class="thank-subtitle">Your order is confirmed. Here's what happens next.</p>

        <div class="order-summary" id="order-summary">
          <!-- Filled dynamically by JS -->
        </div>

        <div class="next-steps">
          <div class="step">
            <div class="step-num">1</div>
            <div class="step-text">
              <strong>Order confirmation</strong> — sent to your email. Check your inbox.
            </div>
          </div>
          <div class="step">
            <div class="step-num">2</div>
            <div class="step-text">
              <strong>Ships within 24 hours</strong> — tracking number emailed when it leaves the warehouse.
            </div>
          </div>
          <div class="step">
            <div class="step-num">3</div>
            <div class="step-text">
              <strong>Arrives in 3-5 business days</strong> — installs in 30 seconds flat.
            </div>
          </div>
          <div class="step">
            <div class="step-num">4</div>
            <div class="step-text">
              <strong>First passenger reaction</strong> — average time until they ask about it: 14 seconds.
            </div>
          </div>
        </div>

        <div class="thank-guarantee">
          <p>Remember: you're covered by the <strong>60-Day "It Fits Or It's Free" Guarantee.</strong> If anything isn't perfect, we'll make it right — no questions asked.</p>
        </div>

        <div class="thank-cta">
          <p class="thank-cta-text">Want to see GapGuard in action before it arrives?</p>
          <a href="#" class="btn btn-outline">Watch the Installation Video (30 sec)</a>
        </div>
      </div>

      <footer class="site-footer">
        <p>&copy; 2026 GapGuard. All rights reserved.</p>
        <p class="footer-disclaimer">
          GapGuard is not affiliated with Honda, Toyota, Ford, or any auto manufacturer. 
          "Drop Stop" is a registered trademark of Drop Stop LLC. 
          GapGuard uses a distinct PU leather + memory foam design.
        </p>
      </footer>
    </div>
  </section>

  <script>
/* ============================================================
   GapGuard Pro — Funnel Interaction Logic
   ============================================================ */

(function () {
  'use strict';

  // ---------- Order State ----------
  var state = {
    main: { name: 'GapGuard Pro (2-Pack)', price: 39 },
    bump: { name: 'GapGuard LED Light Strip (Pair)', price: 24, accepted: false },
    upsell: { name: 'CarCommand Center System', price: 119, accepted: false }
  };

  // ---------- Smooth Scroll ----------
  function initSmoothScroll() {
    var links = document.querySelectorAll('.scroll-link');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (!href || href === '#') return;

        var target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Track funnel progression
        trackStep(href);
      });
    }
  }

  function trackStep(href) {
    var stepNames = {
      '#offer': 'offer_view',
      '#bump': 'bump_view',
      '#upsell': 'upsell_view',
      '#thank-you': 'checkout_complete'
    };
    if (stepNames[href]) {
      console.log('[Funnel] Step:', stepNames[href]);
    }
  }

  // ---------- Bump Accept/Decline ----------
  function initBumpButtons() {
    var acceptBtn = document.getElementById('accept-bump');
    var declineBtn = document.getElementById('decline-bump');

    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        state.bump.accepted = true;
        console.log('[Funnel] Bump accepted: +$' + state.bump.price);
      });
    }

    if (declineBtn) {
      declineBtn.addEventListener('click', function () {
        state.bump.accepted = false;
        console.log('[Funnel] Bump declined');
      });
    }
  }

  // ---------- Upsell Accept/Decline ----------
  function initUpsellButtons() {
    var acceptBtn = document.getElementById('accept-upsell');
    var declineBtn = document.getElementById('decline-upsell');

    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        state.upsell.accepted = true;
        console.log('[Funnel] Upsell accepted: +$' + state.upsell.price);
      });
    }

    if (declineBtn) {
      declineBtn.addEventListener('click', function () {
        state.upsell.accepted = false;
        console.log('[Funnel] Upsell declined');
      });
    }
  }

  // ---------- Build Order Summary on Thank You Page ----------
  function buildOrderSummary() {
    var container = document.getElementById('order-summary');
    if (!container) return;

    var items = [];
    var total = 0;

    // Main product always included
    items.push({ name: state.main.name, price: state.main.price });
    total += state.main.price;

    if (state.bump.accepted) {
      items.push({ name: state.bump.name, price: state.bump.price });
      total += state.bump.price;
    }

    if (state.upsell.accepted) {
      items.push({ name: state.upsell.name, price: state.upsell.price });
      total += state.upsell.price;
    }

    var html = '';
    for (var i = 0; i < items.length; i++) {
      html += '<div class="order-item">';
      html += '<span class="order-item-name">' + items[i].name + '</span>';
      html += '<span class="order-item-price">$' + items[i].price.toFixed(2) + '</span>';
      html += '</div>';
    }

    html += '<div class="order-total">';
    html += '<span class="order-total-label">Total</span>';
    html += '<span class="order-total-value">$' + total.toFixed(2) + '</span>';
    html += '</div>';

    container.innerHTML = html;
  }

  // ---------- Intersection Observer for Section Visibility ----------
  function initSectionTracking() {
    if (!('IntersectionObserver' in window)) return;

    var sections = document.querySelectorAll('.section');
    var observer = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            var id = entries[i].target.id;
            console.log('[Funnel] Section visible:', id);

            // Build order summary when thank-you becomes visible
            if (id === 'thank-you') {
              buildOrderSummary();
            }
          }
        }
      },
      { threshold: 0.3 }
    );

    for (var j = 0; j < sections.length; j++) {
      observer.observe(sections[j]);
    }
  }

  // ---------- Placeholder Checkout (on any "buy" click to #thank-you) ----------
  function showPlaceholderCheckoutAlert() {
    // Attach to the final links that go to #thank-you
    var checkoutLinks = document.querySelectorAll(
      '#accept-bump, #decline-bump, #accept-upsell, #decline-upsell'
    );

    for (var i = 0; i < checkoutLinks.length; i++) {
      // The scroll-link already handles navigation; we just log
      checkoutLinks[i].addEventListener('click', function () {
        var action = this.id;
        if (action === 'accept-bump' || action === 'accept-upsell') {
          // Brief delay to let state update before summary builds
          setTimeout(buildOrderSummary, 50);
        }
        if (action === 'decline-bump' || action === 'decline-upsell') {
          setTimeout(buildOrderSummary, 50);
        }
      });
    }
  }

  // ---------- Init ----------
  function init() {
    initSmoothScroll();
    initBumpButtons();
    initUpsellButtons();
    initSectionTracking();
    showPlaceholderCheckoutAlert();

    console.log('[Funnel] GapGuard Pro funnel initialized');
    console.log('[Funnel] Pattern: Tripwire Funnel (DotCom Secrets Ch.8-9)');
    console.log('[Funnel] Pages: landing → offer → bump → upsell → thank_you');
    console.log('[Funnel] Main: $' + state.main.price + ' | Bump: $' + state.bump.price + ' | Upsell: $' + state.upsell.price);
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

</script>
</body>
</html>
`;
