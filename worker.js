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
<title>GapGuard Pro — Stop Losing Everything Between Your Car Seats</title>
<meta name="description" content="The $39 fix that installs in 30 seconds, works in ANY car, and never slides out of place.">
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;font-size:16px}
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Oxygen,Ubuntu,sans-serif;background:#0a0a0a;color:#e0e0e0;line-height:1.6;overflow-x:hidden}
img{max-width:100%;height:auto;display:block}
a{color:#00d4ff;text-decoration:none}
a:hover{text-decoration:underline}
.container{width:100%;max-width:640px;margin:0 auto;padding:0 20px}
:root{--neon:#00d4ff;--neon-dim:#0088aa;--neon-glow:0 0 10px rgba(0,212,255,0.5),0 0 40px rgba(0,212,255,0.2);--bg-dark:#0a0a0a;--bg-card:#141414;--bg-card-hover:#1a1a1a;--border:#2a2a2a;--text:#e0e0e0;--text-dim:#888;--danger:#ff3b3b;--success:#00ff41;--warning:#ffaa00}
h1{font-size:clamp(1.5rem,4vw,2.2rem);font-weight:800;line-height:1.15;color:#fff}
h2{font-size:clamp(1.25rem,3.5vw,1.8rem);font-weight:700;line-height:1.2;color:#fff}
h3{font-size:clamp(1rem,2.5vw,1.3rem);font-weight:600;color:#fff}
.section-label{display:inline-block;font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.15em;color:var(--neon);margin-bottom:0.75rem;padding:4px 12px;border:1px solid var(--neon-dim);border-radius:4px}
.section{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:60px 0;position:relative}
.section-dark{background:var(--bg-dark)}
.section-card{background:var(--bg-card);border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
.section-cta{background:linear-gradient(180deg,var(--bg-card) 0%,var(--bg-dark) 100%)}
.hero-badge{display:inline-flex;align-items:center;gap:6px;background:rgba(0,212,255,0.1);border:1px solid var(--neon-dim);border-radius:50px;padding:6px 16px;font-size:0.8rem;font-weight:600;color:var(--neon);margin-bottom:1.5rem}
.hero-badge .dot{width:8px;height:8px;background:var(--neon);border-radius:50%;box-shadow:var(--neon-glow);animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}}
.hero-hook{margin-bottom:1.5rem}
.hero-sub{font-size:1.1rem;color:var(--text-dim);margin-bottom:2rem;max-width:520px}
.hero-cta{display:inline-block;background:var(--neon);color:#000;font-weight:700;font-size:1.1rem;padding:16px 40px;border-radius:8px;border:none;cursor:pointer;text-transform:uppercase;letter-spacing:0.05em;box-shadow:var(--neon-glow);transition:transform 0.2s,box-shadow 0.2s}
.hero-cta:hover{transform:translateY(-2px);box-shadow:0 0 20px rgba(0,212,255,0.6),0 0 60px rgba(0,212,255,0.3);text-decoration:none}
.hero-image{width:100%;height:260px;background:linear-gradient(135deg,#0d1b2a,#1b2838,#0d1b2a);border-radius:12px;display:flex;align-items:center;justify-content:center;margin:2rem 0;border:1px solid var(--border);position:relative;overflow:hidden}
.hero-image .placeholder-text{position:relative;z-index:1;color:var(--text-dim);font-size:0.85rem;text-align:center;padding:20px}
.pain-grid{display:grid;grid-template-columns:1fr;gap:12px;margin-top:1.5rem}
@media(min-width:480px){.pain-grid{grid-template-columns:1fr 1fr}}
.pain-card{background:var(--bg-card);border:1px solid var(--border);border-radius:10px;padding:20px;position:relative;overflow:hidden}
.pain-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:var(--danger);opacity:0.5}
.pain-card .icon{font-size:1.5rem;margin-bottom:0.5rem}
.pain-card h4{font-size:0.95rem;font-weight:700;color:#fff;margin-bottom:0.25rem}
.pain-card p{font-size:0.85rem;color:var(--text-dim)}
.offer-card{background:var(--bg-card);border:1px solid var(--neon-dim);border-radius:16px;padding:32px 24px;text-align:center;box-shadow:var(--neon-glow);position:relative}
.offer-card .ribbon{position:absolute;top:16px;right:-8px;background:var(--danger);color:#fff;font-size:0.7rem;font-weight:800;padding:4px 16px;text-transform:uppercase;letter-spacing:0.1em;border-radius:4px 0 0 4px}
.price-block{margin:1.5rem 0}
.price-old{font-size:1.1rem;color:var(--text-dim);text-decoration:line-through}
.price-new{font-size:3rem;font-weight:900;color:#fff;line-height:1}
.price-new .dollar{font-size:1.5rem;vertical-align:super}
.price-note{font-size:0.85rem;color:var(--text-dim);margin-top:0.25rem}
.offer-features{list-style:none;text-align:left;margin:1.5rem 0}
.offer-features li{padding:6px 0;font-size:0.9rem;color:var(--text-dim);border-bottom:1px solid var(--border)}
.offer-features li::before{content:'✓ ';color:var(--success);font-weight:700}
.offer-guarantee{display:flex;align-items:center;gap:10px;background:rgba(0,255,65,0.05);border:1px solid rgba(0,255,65,0.2);border-radius:8px;padding:12px 16px;font-size:0.8rem;color:var(--success);margin-top:1.5rem}
.offer-guarantee .shield{font-size:1.5rem}
.checkout-form{margin-top:1.5rem}
.form-group{margin-bottom:1rem;text-align:left}
.form-group label{display:block;font-size:0.8rem;font-weight:600;color:var(--text-dim);margin-bottom:0.25rem;text-transform:uppercase;letter-spacing:0.05em}
.form-group input{width:100%;padding:14px 16px;background:var(--bg-dark);border:1px solid var(--border);border-radius:8px;color:#fff;font-size:1rem;transition:border-color 0.2s}
.form-group input:focus{outline:none;border-color:var(--neon);box-shadow:0 0 0 3px rgba(0,212,255,0.1)}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.checkout-btn{width:100%;background:var(--neon);color:#000;font-weight:800;font-size:1.1rem;padding:16px;border-radius:8px;border:none;cursor:pointer;text-transform:uppercase;letter-spacing:0.05em;box-shadow:var(--neon-glow);transition:transform 0.2s,box-shadow 0.2s;margin-top:0.5rem}
.checkout-btn:hover{transform:translateY(-2px);box-shadow:0 0 20px rgba(0,212,255,0.6),0 0 60px rgba(0,212,255,0.3)}
.checkout-disclaimer{font-size:0.7rem;color:var(--text-dim);text-align:center;margin-top:0.75rem}
.checkout-disclaimer .lock{color:var(--success)}
.bump-card{background:var(--bg-card);border:2px dashed var(--warning);border-radius:16px;padding:24px;text-align:center;margin-top:1.5rem;position:relative}
.bump-badge{display:inline-block;background:var(--warning);color:#000;font-weight:800;font-size:0.7rem;padding:4px 12px;border-radius:4px;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:1rem}
.bump-card h3{color:var(--warning)}
.bump-price{font-size:2rem;font-weight:900;color:var(--warning);margin:0.75rem 0}
.bump-add-btn{display:inline-block;background:var(--warning);color:#000;font-weight:700;padding:10px 28px;border-radius:6px;cursor:pointer;border:none;font-size:0.9rem;text-transform:uppercase;letter-spacing:0.05em;transition:transform 0.2s}
.bump-add-btn:hover{transform:scale(1.03)}
.bump-add-btn.added{background:var(--success);color:#fff}
.bump-desc{font-size:0.85rem;color:var(--text-dim);margin-top:0.75rem}
.upsell-card{background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:32px 24px;text-align:center;margin-top:1.5rem}
.upsell-card .premium-tag{display:inline-block;background:linear-gradient(135deg,#6b21a8,#9333ea);color:#fff;font-weight:700;font-size:0.7rem;padding:4px 14px;border-radius:4px;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:1rem}
.upsell-price{font-size:2.5rem;font-weight:900;color:#fff;margin:1rem 0}
.upsell-price s{font-size:1rem;color:var(--text-dim);font-weight:400;margin-right:8px}
.upsell-add-btn{display:inline-block;background:#9333ea;color:#fff;font-weight:700;padding:10px 28px;border-radius:6px;cursor:pointer;border:none;font-size:0.9rem;text-transform:uppercase;letter-spacing:0.05em;transition:transform 0.2s,background 0.2s}
.upsell-add-btn:hover{background:#7c3aed;transform:scale(1.03)}
.upsell-add-btn.added{background:var(--success)}
.upsell-skip{display:block;color:var(--text-dim);font-size:0.85rem;margin-top:1rem;cursor:pointer;background:none;border:none;text-decoration:underline;font-family:inherit}
.upsell-skip:hover{color:#fff}
.thank-you{text-align:center;padding:40px 0}
.thank-you .check-icon{font-size:4rem;margin-bottom:1rem}
.thank-you .order-number{display:inline-block;background:var(--bg-card);border:1px solid var(--border);border-radius:8px;padding:8px 20px;font-family:monospace;font-size:0.9rem;color:var(--neon);margin:1rem 0}
.thank-you .details{font-size:0.9rem;color:var(--text-dim);margin-top:1.5rem;line-height:1.8}
.trust-bar{display:flex;justify-content:center;align-items:center;gap:16px;flex-wrap:wrap;padding:16px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border);margin:1.5rem 0}
.trust-bar span{font-size:0.75rem;color:var(--text-dim);display:flex;align-items:center;gap:4px}
.testimonial{background:var(--bg-card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-top:1.5rem;position:relative}
.testimonial::before{content:'"';position:absolute;top:8px;left:16px;font-size:4rem;color:var(--neon-dim);opacity:0.15;font-family:Georgia,serif;line-height:1}
.testimonial p{font-size:0.9rem;color:var(--text-dim);font-style:italic;position:relative;z-index:1}
.testimonial .author{font-size:0.8rem;color:var(--neon);margin-top:0.75rem;font-style:normal;font-weight:600}
.testimonial .stars{color:var(--warning)}
.progress-container{position:fixed;top:0;left:0;right:0;height:3px;background:var(--bg-card);z-index:1000}
.progress-bar{height:100%;background:var(--neon);box-shadow:var(--neon-glow);transition:width 0.3s ease;width:0%}
.section-nav{position:fixed;right:16px;top:50%;transform:translateY(-50%);z-index:100;display:flex;flex-direction:column;gap:12px}
.section-nav .dot{width:10px;height:10px;border-radius:50%;background:var(--border);cursor:pointer;transition:background 0.3s}
.section-nav .dot.active{background:var(--neon);box-shadow:var(--neon-glow)}
.hidden-section{display:none}
.hidden-section.visible{display:block}
@media(max-width:400px){.hero-cta{width:100%;text-align:center}.checkout-btn{width:100%}.form-row{grid-template-columns:1fr}.offer-card{padding:24px 16px}}
.fade-in{animation:fadeIn 0.5s ease forwards}
@keyframes fadeIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.compare-table{width:100%;border-collapse:collapse;margin:1.5rem 0;font-size:0.85rem}
.compare-table th,.compare-table td{padding:12px;border-bottom:1px solid var(--border);text-align:center}
.compare-table th{color:var(--text-dim);font-weight:600;text-transform:uppercase;font-size:0.7rem;letter-spacing:0.05em}
.compare-table td:first-child{text-align:left}
.compare-table .ours{color:var(--success);font-weight:700}
.compare-table .theirs{color:var(--danger)}
.compare-table thead th:last-child{color:var(--neon)}
.order-summary{background:var(--bg-card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-top:1rem}
.order-summary .line{display:flex;justify-content:space-between;padding:6px 0;font-size:0.9rem}
.order-summary .line.total{font-weight:800;font-size:1.1rem;border-top:1px solid var(--border);padding-top:12px;margin-top:6px;color:#fff}
.order-summary .line.discount{color:var(--warning)}
</style>
</head>
<body>
<div class="progress-container"><div class="progress-bar" id="progressBar"></div></div>
<nav class="section-nav" id="sectionNav">
  <div class="dot active" data-section="landing"></div>
  <div class="dot" data-section="offer"></div>
  <div class="dot" data-section="upsell"></div>
  <div class="dot" data-section="thankyou"></div>
</nav>
<section class="section section-dark" id="landing">
  <div class="container">
    <div class="hero-badge"><span class="dot"></span> AS SEEN IN CAR ENTHUSIAST CIRCLES</div>
    <div class="hero-hook"><h1>Stop Losing Your Phone Between Your Car Seat — The <span style="color:var(--neon)">$39 Fix</span> That Installs In 30 Seconds, Works In ANY Car, And Never Slides Out Of Place</h1></div>
    <p class="hero-sub">Plus: The car organization secret that makes every passenger ask <em>"Where did you get that?"</em></p>
    <a href="#offer" class="hero-cta">GET GAPGUARD PRO →</a>
    <div class="hero-image"><div class="placeholder-text"><div style="font-size:3rem;margin-bottom:0.5rem">🚗 ⬇️ 📱</div><div>The "black hole" between your seat and console — gone forever</div></div></div>
    <div class="pain-grid">
      <div class="pain-card"><div class="icon">📱</div><h4>Phone Eater</h4><p>Your $1,000 phone vanishes into the gap 3+ times a week. Awkward parking lot fishing expeditions.</p></div>
      <div class="pain-card"><div class="icon">🔑</div><h4>Key Abyss</h4><p>Keys, credit cards, AirPods — the gap doesn't discriminate. Retrieving them is a contortion act.</p></div>
      <div class="pain-card"><div class="icon">⚠️</div><h4>Dangerous Distraction</h4><p>Reaching for fallen items while driving is a leading cause of distracted driving incidents.</p></div>
      <div class="pain-card"><div class="icon">😤</div><h4>Daily Frustration</h4><p>You spend 300+ hours a year in your car. It should work FOR you, not against you.</p></div>
    </div>
    <div class="testimonial">
      <p>I dropped my phone between the seat and center console at a red light — again. My 4-year-old in the backseat said 'Mommy, why does that keep happening?' That's when I knew I needed a real fix. GapGuard installed in literally 20 seconds and NOTHING has fallen since. My son now says 'Mommy fixed the car!'</p>
      <div class="author"><span class="stars">★★★★★</span> — Sarah K., Honda CR-V owner, verified buyer</div>
    </div>
    <div class="trust-bar">
      <span>🔒 Secure Checkout</span><span>📦 Free Shipping</span><span>🔄 60-Day Returns</span><span>⭐ 4.8/5 Rating</span>
    </div>
  </div>
</section>
<section class="section section-card" id="offer">
  <div class="container">
    <span class="section-label">THE OFFER</span>
    <div class="offer-card">
      <div class="ribbon">BEST SELLER</div>
      <h2>GapGuard Pro</h2>
      <p style="color:var(--text-dim);margin-top:0.5rem">Universal Car Seat Gap Filler — 2-Pack</p>
      <div class="price-block">
        <div class="price-old">$79.00</div>
        <div class="price-new"><span class="dollar">$</span>39<span style="font-size:1rem;color:var(--text-dim)">/pair</span></div>
        <div class="price-note">+ Free Shipping • 60-Day Money-Back Guarantee</div>
      </div>
      <ul class="offer-features">
        <li>Universal fit — works in cars, trucks, SUVs, and minivans</li>
        <li>Installs in under 30 seconds — no tools, no adhesive, no damage</li>
        <li>Premium PU leather + memory foam — won't melt in summer heat</li>
        <li>Stays in place — engineered grip base, never slides out</li>
        <li>2-pack covers both driver AND passenger sides</li>
        <li>Matches your interior — available in black, gray, and beige</li>
      </ul>
      <div class="offer-guarantee">
        <span class="shield">🛡️</span>
        <span><strong>GapGuard Guarantee:</strong> If it doesn't fit, slides out, or fails to stop items from falling — full refund + we pay return shipping. You keep any bonuses.</span>
      </div>
      <form class="checkout-form" id="checkoutForm">
        <div class="form-group"><label>Full Name</label><input type="text" placeholder="John Doe" required></div>
        <div class="form-group"><label>Email</label><input type="email" placeholder="you@email.com" required></div>
        <div class="form-row">
          <div class="form-group"><label>Card Number</label><input type="text" placeholder="4242 4242 4242 4242" maxlength="19" required></div>
          <div class="form-group"><label>Expiry</label><input type="text" placeholder="MM/YY" maxlength="5" required></div>
        </div>
        <div class="form-group"><label>CVC</label><input type="text" placeholder="123" maxlength="4" required></div>
        <button type="submit" class="checkout-btn">Complete Order — $39.00</button>
        <div class="checkout-disclaimer"><span class="lock">🔒</span> This is a demo checkout. No real charges. SSL encrypted.</div>
      </form>
    </div>
    <div class="bump-card" id="bumpOffer">
      <span class="bump-badge">🔥 SPECIAL ONE-TIME OFFER</span>
      <h3>GapGuard LED Light Strip (Pair)</h3>
      <p style="color:var(--text-dim);font-size:0.9rem">USB-powered illuminated gap lighting — transforms your car's interior with ambient glow</p>
      <div class="bump-price">+$24</div>
      <p style="font-size:0.8rem;color:var(--text-dim);margin-bottom:0.75rem">Normally $39 — <strong>40% OFF</strong> only with your GapGuard order</p>
      <button class="bump-add-btn" id="bumpBtn" onclick="toggleBump()">YES — ADD LED LIGHT STRIPS</button>
      <p class="bump-desc">Mounts inside the gap filler channel • 7 colors + breathing mode • No extra wiring — plugs into USB</p>
    </div>
    <table class="compare-table">
      <thead><tr><th>Feature</th><th>GapGuard</th><th>Amazon Generic</th></tr></thead>
      <tbody>
        <tr><td>Universal Fit</td><td class="ours">✓</td><td class="theirs">✗ "Didn't fit my CR-V"</td></tr>
        <tr><td>Heat-Resistant</td><td class="ours">✓ Up to 185°F</td><td class="theirs">✗ Melts in summer</td></tr>
        <tr><td>No-Slip Base</td><td class="ours">✓ Grippy silicone</td><td class="theirs">✗ Slides around</td></tr>
        <tr><td>Install Time</td><td class="ours">30 seconds</td><td class="theirs">"Figure it out"</td></tr>
        <tr><td>Guarantee</td><td class="ours">60 days, no questions</td><td class="theirs">30 days, restock fee</td></tr>
        <tr><td>2-Pack Included</td><td class="ours">✓ Both sides</td><td class="theirs">Single only</td></tr>
      </tbody>
    </table>
  </div>
</section>
<section class="section section-cta hidden-section" id="upsell">
  <div class="container">
    <span class="section-label">UPGRADE YOUR ENTIRE CAR</span>
    <h2 style="text-align:center">While We're Preparing Your GapGuard…</h2>
    <p style="text-align:center;color:var(--text-dim);margin-top:0.5rem;margin-bottom:1.5rem">Take your car organization to the next level with the complete system.</p>
    <div class="upsell-card">
      <span class="premium-tag">⭐ PREMIUM BUNDLE</span>
      <h3>CarCommand Center</h3>
      <p style="color:var(--text-dim);font-size:0.9rem;margin-top:0.5rem">Full Console &amp; Seat Organizer System</p>
      <div class="upsell-price"><s>$199</s> $119</div>
      <p style="font-size:0.85rem;color:var(--text-dim);margin-bottom:1rem">40% OFF — exclusive for GapGuard customers</p>
      <ul class="offer-features">
        <li>Leather console side pocket — fits phones up to 6.9"</li>
        <li>Seat-back organizer with tablet holder — keeps kids entertained</li>
        <li>Headrest hook set (4-pack) — groceries, bags, purses</li>
        <li>Visor organizer — documents, sunglasses, cards</li>
        <li>Universal fit — straps secure in 60 seconds, no tools</li>
        <li>Premium PU leather matches your GapGuard finish</li>
      </ul>
      <div style="margin-top:1.5rem"><button class="upsell-add-btn" id="upsellBtn" onclick="toggleUpsell()">YES — ADD THE COMMAND CENTER</button></div>
      <button class="upsell-skip" onclick="skipUpsell()">No thanks, I'll just take the GapGuard →</button>
    </div>
    <div class="testimonial">
      <p>I got the GapGuard first — loved it. Then added the Command Center a week later. Game-changer. My CR-V went from 'family chaos mobile' to 'organized cockpit' in about 5 minutes. The seat-back organizer alone is worth it — my kids' tablets and snacks have a HOME now.</p>
      <div class="author"><span class="stars">★★★★★</span> — Mike T., Toyota RAV4, verified buyer</div>
    </div>
  </div>
</section>
<section class="section section-dark hidden-section" id="thankyou">
  <div class="container">
    <div class="thank-you">
      <div class="check-icon">✅</div>
      <h2>Order Confirmed!</h2>
      <p style="color:var(--text-dim);margin-top:0.5rem">Your GapGuard Pro is on the way.</p>
      <div class="order-number" id="orderNumber">ORDER #GG-<span id="orderId">------</span></div>
      <div class="order-summary" id="orderSummary">
        <div class="line"><span>GapGuard Pro (2-Pack)</span><span>$39.00</span></div>
        <div class="line discount" id="bumpLine" style="display:none"><span>+ LED Light Strips</span><span>+$24.00</span></div>
        <div class="line discount" id="upsellLine" style="display:none"><span>+ CarCommand Center</span><span>+$119.00</span></div>
        <div class="line"><span>Shipping</span><span style="color:var(--success)">FREE</span></div>
        <div class="line total"><span>Total</span><span id="totalPrice">$39.00</span></div>
      </div>
      <div class="details">
        <p>📧 Confirmation sent to <strong id="confirmEmail">your email</strong></p>
        <p>📦 Estimated delivery: <strong>3-5 business days</strong></p>
        <p>🔄 60-day money-back guarantee — risk free</p>
        <p style="margin-top:1rem;font-size:0.8rem">Questions? Contact support@gapguard.co</p>
      </div>
    </div>
  </div>
</section>
<script>
(function(){
  var bumpAdded=false,upsellAdded=false,basePrice=39,bumpPrice=24,upsellPrice=119;
  var orderId='GG-'+Math.random().toString(36).substring(2,8).toUpperCase();
  var sections=['landing','offer','upsell','thankyou'];
  function showSection(id){
    document.querySelectorAll('.section').forEach(function(s){s.classList.add('hidden-section')});
    var t=document.getElementById(id);if(t){t.classList.remove('hidden-section');t.classList.add('visible')}
    updateNav(id);updateProgress(id);
  }
  function updateNav(id){
    document.querySelectorAll('.section-nav .dot').forEach(function(d){d.classList.toggle('active',d.getAttribute('data-section')===id)});
  }
  function updateProgress(id){
    var i=sections.indexOf(id),p=i>=0?((i+1)/sections.length)*100:0;
    document.getElementById('progressBar').style.width=p+'%';
  }
  document.getElementById('sectionNav').addEventListener('click',function(e){
    var d=e.target.closest('.dot');if(!d)return;
    var sid=d.getAttribute('data-section');if(sid)showSection(sid);
  });
  document.querySelector('a[href="#offer"]').addEventListener('click',function(e){
    e.preventDefault();showSection('offer');document.getElementById('offer').scrollIntoView({behavior:'smooth'});
  });
  window.toggleBump=function(){
    bumpAdded=!bumpAdded;var b=document.getElementById('bumpBtn');
    b.textContent=bumpAdded?'✓ LED LIGHT STRIPS ADDED':'YES — ADD LED LIGHT STRIPS';
    b.classList.toggle('added',bumpAdded);updateCheckoutBtn();
  };
  window.toggleUpsell=function(){
    upsellAdded=!upsellAdded;var b=document.getElementById('upsellBtn');
    b.textContent=upsellAdded?'✓ COMMAND CENTER ADDED':'YES — ADD THE COMMAND CENTER';
    b.classList.toggle('added',upsellAdded);updateCheckoutBtn();
  };
  window.skipUpsell=function(){upsellAdded=false;showCheckoutSuccess();};
  function updateCheckoutBtn(){
    var t=basePrice+(bumpAdded?bumpPrice:0)+(upsellAdded?upsellPrice:0);
    var b=document.querySelector('.checkout-btn');if(b)b.textContent='Complete Order — $'+t.toFixed(2);
  }
  document.getElementById('checkoutForm').addEventListener('submit',function(e){
    e.preventDefault();
    var em=this.querySelector('input[type="email"]').value;
    document.getElementById('confirmEmail').textContent=em||'your email';
    document.getElementById('orderId').textContent=orderId;
    var total=basePrice;
    if(bumpAdded){document.getElementById('bumpLine').style.display='flex';total+=bumpPrice;}
    if(upsellAdded){document.getElementById('upsellLine').style.display='flex';total+=upsellPrice;}
    document.getElementById('totalPrice').textContent='$'+total.toFixed(2);
    if(!upsellAdded){showSection('upsell');document.getElementById('upsell').scrollIntoView({behavior:'smooth'})}
    else showCheckoutSuccess();
  });
  function showCheckoutSuccess(){
    showSection('thankyou');document.getElementById('thankyou').scrollIntoView({behavior:'smooth'});
    document.getElementById('progressBar').style.width='100%';
  }
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){updateNav(e.target.id);updateProgress(e.target.id)}});
  },{threshold:0.3});
  document.querySelectorAll('.section').forEach(function(s){if(!s.classList.contains('hidden-section'))obs.observe(s)});
  document.getElementById('orderId').textContent=orderId;
})();
</script>
</body>
</html>`;
