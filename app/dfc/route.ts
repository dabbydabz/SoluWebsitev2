import { NextResponse } from "next/server"

const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cycle-Synced Workout Planner | Solu</title>
<meta name="description" content="A free workout planner that matches your training to your cycle phase — so you train smarter, recover better, and stop fighting your own hormones.">
<link rel="canonical" href="https://www.solu.ae/dfc">
<meta property="og:type" content="website">
<meta property="og:title" content="Cycle-Synced Workout Planner | Solu">
<meta property="og:description" content="A free workout planner that matches your training to your cycle phase — so you train smarter, recover better, and stop fighting your own hormones.">
<meta property="og:url" content="https://www.solu.ae/dfc">
<meta property="og:site_name" content="Solu">
<meta property="og:image" content="https://www.solu.ae/opengraph-image">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Cycle-Synced Workout Planner | Solu">
<meta name="twitter:description" content="A free workout planner that matches your training to your cycle phase — so you train smarter, recover better, and stop fighting your own hormones.">
<meta name="twitter:image" content="https://www.solu.ae/opengraph-image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">
<script type="application/ld+json">
{"@context":"https://schema.org","@graph":[
{"@type":"BreadcrumbList","@id":"https://www.solu.ae/dfc#breadcrumb","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://www.solu.ae"},{"@type":"ListItem","position":2,"name":"Cycle-Synced Workout Planner","item":"https://www.solu.ae/dfc"}]},
{"@type":"FAQPage","@id":"https://www.solu.ae/dfc#webpage","url":"https://www.solu.ae/dfc","name":"Cycle-Synced Workout Planner | Solu","description":"A free workout planner that matches your training to your cycle phase — so you train smarter, recover better, and stop fighting your own hormones.","inLanguage":"en","isPartOf":{"@id":"https://www.solu.ae/#website"},"publisher":{"@id":"https://www.solu.ae/#organization"},"mainEntity":[
{"@type":"Question","name":"What is cycle syncing for exercise?","acceptedAnswer":{"@type":"Answer","text":"Cycle syncing means planning your workouts around the four phases of your menstrual cycle — menstrual, follicular, ovulatory, and luteal. Each phase brings different hormone levels that affect energy, strength, and recovery. Training with those shifts instead of against them means you do harder sessions when your body is primed for them and lighter sessions when it needs to recover."}},
{"@type":"Question","name":"Can you exercise on your period?","acceptedAnswer":{"@type":"Answer","text":"Yes. Light movement such as walking, gentle yoga or easy stretching is usually fine and can even reduce cramps. If your symptoms are severe, rest is the right call. Listen to your body, and if pain is unusual or extreme, speak to a doctor."}},
{"@type":"Question","name":"When is the best time to train hard in your cycle?","acceptedAnswer":{"@type":"Answer","text":"Most women feel strongest in the follicular phase (roughly days 6 to 13) and around ovulation. Oestrogen and testosterone are rising, recovery is faster, and motivation tends to be higher. This is a good time for heavy lifting, intervals, or new personal bests."}},
{"@type":"Question","name":"Why am I so tired before my period?","acceptedAnswer":{"@type":"Answer","text":"In the luteal phase, progesterone rises and your body temperature goes up slightly. Your heart rate is higher at the same effort level, and fatigue comes faster. Swapping intense sessions for steady cardio, pilates or longer walks in this phase often makes training feel much more manageable."}},
{"@type":"Question","name":"Does cycle syncing actually work?","acceptedAnswer":{"@type":"Answer","text":"The underlying hormonal variation is well-established. Oestrogen improves muscle recovery and pain tolerance; progesterone does the opposite. Many women find that matching training intensity to their phase improves how they feel and perform, even if the science is still building. The simplest test is to track your own cycle and notice patterns — Solu is built to help you do exactly that."}},
{"@type":"Question","name":"What should I eat around my workouts?","acceptedAnswer":{"@type":"Answer","text":"Something small and easy to digest before is enough for most sessions — a banana, a date or two, or a small handful of nuts. After training, protein and carbohydrates help recovery. In the luteal phase, appetite often increases; that is normal and not a reason to restrict food."}},
{"@type":"Question","name":"How much water should I drink when exercising?","acceptedAnswer":{"@type":"Answer","text":"Start hydrated, sip regularly during your session, and drink more in warm weather. In the luteal phase, some women retain more water and feel bloated — hydration still helps. Thirst is a good guide if you are paying attention to it."}},
{"@type":"Question","name":"Can exercising too much stop your period?","acceptedAnswer":{"@type":"Answer","text":"It can, especially when high training loads combine with not eating enough or not recovering enough. This is called hypothalamic amenorrhoea. If your periods become irregular or stop, speak to a doctor."}}
]}
]}
</script>
<style>
:root{--cream:#FFFAF1;--butter:#FBECB5;--orange:#F7941D;--deep:#C06A05;--green:#1F6F5C;--ink:#1A1A1A;--muted:#6B5A4C;--line:#EAD9BE}
*{box-sizing:border-box}
body{margin:0;background:var(--cream);color:var(--ink);font:400 17px/1.55 "Space Grotesk",system-ui,sans-serif}
.wrap{max-width:860px;margin:0 auto;padding:0 20px}
h1,h2,h3{font-family:Fredoka,system-ui,sans-serif;line-height:1.12;margin:0}
.hero{padding:56px 0 28px}
.eyebrow{font-weight:700;letter-spacing:.14em;font-size:13px;color:var(--deep);margin:0 0 12px}
h1{font-size:clamp(34px,7vw,58px);font-weight:700}
h1 span{color:var(--orange)}
.lead{font-size:19px;color:var(--muted);margin:16px 0 0;max-width:580px}
.phases{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin:32px 0}
.phase{border-radius:20px;padding:18px 20px}
.phase-period{background:#F9DAD2}.phase-rising{background:#DCEFE3}.phase-peak{background:var(--butter)}.phase-winding{background:#F6E2C6}
.phase b{display:block;font-family:Fredoka;font-size:18px;margin-bottom:4px}
.phase small{font-size:13px;color:var(--muted)}
.card{background:#fff;border:2px solid var(--line);border-radius:24px;padding:26px}
.card h3{font-size:22px;margin-bottom:16px}
form{display:grid;grid-template-columns:1fr 1fr 120px auto;gap:14px;align-items:end}
label{display:block;font-weight:700;font-size:15px;margin-bottom:6px}
input,select{width:100%;font:inherit;padding:11px 14px;border:2px solid var(--line);border-radius:14px;background:var(--cream);color:var(--ink)}
button,.btn{font:600 17px Fredoka,system-ui,sans-serif;background:var(--orange);color:#fff;border:0;border-radius:999px;padding:12px 24px;cursor:pointer;text-decoration:none;display:inline-block;white-space:nowrap}
button:hover,.btn:hover{background:var(--deep)}
.note{font-size:14px;color:var(--muted);margin:14px 0 0}
.err{color:#B23A1E;font-weight:700;margin:14px 0 0}
#result{margin-top:26px}
.day{display:grid;grid-template-columns:100px 1fr;gap:14px;padding:14px 0;border-top:1px solid var(--line)}
.day:first-child{border-top:0}
.date{font-weight:700}
.date small{display:block;font-weight:400;color:var(--muted)}
.tag{display:inline-block;font-size:13px;font-weight:700;border-radius:999px;padding:2px 10px;margin-bottom:4px}
.period{background:#F9DAD2}.rising{background:#DCEFE3}.peak{background:var(--butter)}.winding{background:#F6E2C6}
.cta{background:var(--green);color:var(--cream);border-radius:24px;padding:26px;margin-top:24px}
.cta h3{font-size:24px;margin-bottom:8px;color:#fff}.cta p{margin:0 0 16px}
section{margin-top:52px}
h2{font-size:34px;margin-bottom:16px}
details{background:#fff;border:2px solid var(--line);border-radius:18px;padding:16px 20px;margin-bottom:12px}
summary{font-weight:700;cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}
details p{margin:10px 0 0;color:var(--muted)}
a{color:var(--deep)}
footer{margin:56px 0 40px;font-size:14px;color:var(--muted)}
@media(max-width:680px){form{grid-template-columns:1fr}.day{grid-template-columns:76px 1fr}}
</style>
</head>
<body>
<div class="wrap">
  <header class="hero">
    <p class="eyebrow">SOLU · TRAIN WITH YOUR CYCLE</p>
    <h1>Work out <span>with your cycle</span>,<br>not against it</h1>
    <p class="lead">Your hormones shift every week. This planner matches your training to those shifts — so you do more when your body is ready, and less when it needs to recover.</p>
  </header>

  <!-- Phase guide -->
  <div class="phases">
    <div class="phase phase-period"><b>🩸 Menstrual</b><small>Rest, walk, gentle yoga. Your body is working.</small></div>
    <div class="phase phase-rising"><b>🌱 Follicular</b><small>Energy climbs. Good for strength and new challenges.</small></div>
    <div class="phase phase-peak"><b>☀️ Ovulatory</b><small>Peak power. Intervals, runs, heavy lifts.</small></div>
    <div class="phase phase-winding"><b>🍂 Luteal</b><small>Slow down. Steady cardio, pilates, longer walks.</small></div>
  </div>

  <!-- Planner -->
  <div class="card">
    <h3>Build your personal plan</h3>
    <form id="f">
      <div><label for="last">First day of your last period</label><input id="last" type="date" required></div>
      <div><label for="len">Usual cycle length (days)</label><input id="len" type="number" min="21" max="40" value="28" required></div>
      <div><label for="weeks">Plan for</label><select id="weeks"><option value="2">2 weeks</option><option value="4" selected>4 weeks</option><option value="8">8 weeks</option><option value="12">12 weeks</option></select></div>
      <button type="submit">Build plan</button>
    </form>
    <p class="note">Your dates stay on this device. They are not sent or saved anywhere.</p>
    <p class="err" id="err" hidden></p>
    <div id="result"></div>
    <div class="cta" id="cta" hidden>
      <h3>Get this in your pocket</h3>
      <p>Solu tracks your phase in real time and adapts your daily guidance every day — movement, nutrition, rest and mindset, all in sync with your cycle.</p>
      <a class="btn" href="https://solu.ae/early-access" rel="noopener">Join First Circle access</a>
    </div>
  </div>

  <!-- FAQ -->
  <section>
    <h2>Your questions, answered</h2>
    <details open><summary>What is cycle syncing for exercise?</summary><p>Cycle syncing means planning your workouts around the four phases of your menstrual cycle — menstrual, follicular, ovulatory, and luteal. Each phase brings different hormone levels that affect energy, strength, and recovery. Training with those shifts instead of against them means you do harder sessions when your body is primed for them and lighter ones when it needs to recover.</p></details>
    <details><summary>Can you exercise on your period?</summary><p>Yes. Light movement such as walking, gentle yoga or easy stretching is usually fine and can even reduce cramps. If your symptoms are severe, rest is the right call. Listen to your body, and if pain is unusual or extreme, speak to a doctor. <a href="https://www.solu.ae/blog/can-you-do-the-dubai-fitness-challenge-on-your-period">Read more</a></p></details>
    <details><summary>When is the best time to train hard in your cycle?</summary><p>Most women feel strongest in the follicular phase — roughly days 6 to 13 — and around ovulation. Oestrogen and testosterone are rising, recovery is faster, and motivation tends to be higher. This is a good time for heavy lifting, intervals, or pushing for a new personal best.</p></details>
    <details><summary>Why am I so tired before my period?</summary><p>In the luteal phase, progesterone rises and your body temperature goes up slightly. Your heart rate is higher at the same effort level, and fatigue comes faster. Swapping intense sessions for steady cardio, pilates or longer walks in this phase makes training feel much more manageable.</p></details>
    <details><summary>Does cycle syncing actually work?</summary><p>The underlying hormonal variation is well-established. Oestrogen improves muscle recovery and pain tolerance; progesterone does the opposite. Many women find that matching training intensity to their phase improves how they feel and perform. The simplest test is to track your own cycle and notice patterns — Solu is built to help you do exactly that.</p></details>
    <details><summary>What should I eat around my workouts?</summary><p>Something small and easy to digest before is enough for most sessions — a banana, a couple of dates, or a small handful of nuts. After training, protein and carbohydrates help recovery. In the luteal phase appetite often increases; that is normal and not a reason to restrict food. <a href="https://www.solu.ae/blog/how-much-protein-do-women-actually-need">How much protein do women actually need?</a></p></details>
    <details><summary>How much water should I drink when exercising?</summary><p>Start hydrated, sip regularly during your session, and drink more in warm weather. In the luteal phase some women retain more water and feel bloated — staying hydrated still helps. Thirst is a good guide if you are paying attention to it.</p></details>
    <details><summary>Can exercising too much stop your period?</summary><p>It can, especially when high training loads combine with not eating enough or not recovering enough. This is called hypothalamic amenorrhoea. If your periods become irregular or stop, speak to a doctor. <a href="https://www.solu.ae/blog/can-exercising-too-much-stop-your-period">Read more</a></p></details>
  </section>

  <footer>
    <p>Phases are estimates based on the dates you enter, and every cycle is different — go by how you feel. This planner is general wellness information, not medical advice, and is not suitable for predicting fertility or preventing pregnancy.</p>
    <p><a href="/">Solu home</a> · <a href="/blog">Health blog</a> · <a href="/early-access">First Circle access</a> · <a href="/contact">Contact</a></p>
  </footer>
</div>

<script>
const DAY = 86400000;
const PHASES = {
  period:  {label: '🩸 Menstrual',  cls: 'period',  ideas: ['Easy walk', 'Gentle yoga', 'Light stretching', 'Slow beach walk', 'Rest day — you have earned it']},
  rising:  {label: '🌱 Follicular', cls: 'rising',  ideas: ['Strength: squats, lunges, push-ups', 'Bike ride or run', 'Dance class', 'Upper body strength', 'Try something new']},
  peak:    {label: '☀️ Ovulatory',  cls: 'peak',    ideas: ['Run or HIIT intervals', 'Heavy lifting session', 'Padel or a team sport', 'Sprint intervals', 'Circuit training']},
  winding: {label: '🍂 Luteal',     cls: 'winding', ideas: ['Steady swim', 'Pilates', 'Steady bike ride', 'Long walk', 'Yoga or stretching']}
};
const fmt = new Intl.DateTimeFormat('en-GB', {day: 'numeric', month: 'short', timeZone: 'UTC'});
const wk  = new Intl.DateTimeFormat('en-GB', {weekday: 'short', timeZone: 'UTC'});

function utc(d) { return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); }

function phaseFor(cycleDay, len) {
  const ov = len - 14;
  if (cycleDay <= 5)       return 'period';
  if (cycleDay < ov - 1)   return 'rising';
  if (cycleDay <= ov + 1)  return 'peak';
  return 'winding';
}

function build(lastISO, len, weeks) {
  const [y, m, d] = lastISO.split('-').map(Number);
  const last = Date.UTC(y, m - 1, d), today = utc(new Date());
  if (last > today) return {error: 'That date is in the future. Please enter your most recent period start date.'};
  if (!(len >= 21 && len <= 40)) return {error: 'Please enter a cycle length between 21 and 40 days.'};
  const end = today + weeks * 7 * DAY;
  const days = [], counts = {period: 0, rising: 0, peak: 0, winding: 0};
  for (let t = today; t <= end; t += DAY) {
    const cycleDay = ((Math.round((t - last) / DAY) % len) + len) % len + 1;
    const phase = phaseFor(cycleDay, len);
    const ideas = PHASES[phase].ideas;
    days.push({t, phase, idea: ideas[counts[phase]++ % ideas.length]});
  }
  return {days};
}

document.getElementById('f').addEventListener('submit', ev => {
  ev.preventDefault();
  const err = document.getElementById('err'), out = document.getElementById('result'), cta = document.getElementById('cta');
  const weeks = Number(document.getElementById('weeks').value);
  const r = build(document.getElementById('last').value, Number(document.getElementById('len').value), weeks);
  err.hidden = !r.error; err.textContent = r.error || '';
  cta.hidden = !!r.error;
  out.innerHTML = r.error ? '' : r.days.map(x =>
    '<div class="day">' +
      '<div class="date">' + fmt.format(x.t) + '<small>' + wk.format(x.t) + '</small></div>' +
      '<div><span class="tag ' + PHASES[x.phase].cls + '">' + PHASES[x.phase].label + '</span>' +
      '<div style="margin-top:3px">' + x.idea + '</div></div>' +
    '</div>'
  ).join('');
});
</script>
</body>
</html>`

export async function GET() {
  return new NextResponse(HTML, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  })
}
