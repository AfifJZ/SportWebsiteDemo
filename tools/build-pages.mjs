// Generates every HTML page of the Firehawk demo site.
// Edit the data below (business details, sports, copy), then run:
//   node tools/build-pages.mjs
// Output goes into "Group Project/". The generated pages are plain static HTML.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "Group Project");
const UPDATED = "11 December 2026";
const YEAR = 2026;

// ---------------------------------------------------------------------------
// Business details. Placeholders: replace with the real company's details.
// ---------------------------------------------------------------------------
const BIZ = {
  brand: "Firehawk",
  legalName: "Firehawk Adventures Sdn. Bhd.",
  regNo: "202401012345 (1234567-X)",
  address: ["Unit 3-2, Wisma Contoh", "Jalan Contoh 1", "50450 Kuala Lumpur", "Malaysia"],
  phone: "+60 3-0000 0000",
  phoneHref: "+60300000000",
  email: "hello@firehawk.example",
  privacyEmail: "privacy@firehawk.example",
  hours: ["Monday to Friday: 9am to 6pm", "Saturday: 9am to 1pm", "Sunday and public holidays: closed"],
};

// ---------------------------------------------------------------------------
// Sports. Prices and session details are demo values.
// ---------------------------------------------------------------------------
const CATEGORIES = {
  water: {
    name: "Water sports",
    file: "WaterBased.html",
    image: "6.jpg",
    alt: "Surfer paddling out between dark green waves",
    intro:
      "Sessions on the sea and on rivers. You need to be able to swim for every water session, and you wear a buoyancy aid or wetsuit the whole time.",
  },
  land: {
    name: "Land sports",
    file: "LandBased.html",
    image: "7.jpg",
    alt: "Motocross rider on a dirt trail through autumn woodland",
    intro:
      "Climbing, skating and riding on solid ground. Helmets and protective gear are included and are worn for the whole session.",
  },
  air: {
    name: "Air sports",
    file: "AirBased.html",
    image: "4.jpg",
    alt: "Paraglider flying above a beach and turquoise sea",
    intro:
      "Tandem skydiving with a licensed drop zone. You do not need any experience: you jump attached to a qualified tandem instructor.",
  },
};

const SPORTS = [
  {
    id: "surfing",
    file: "surfing.html",
    name: "Surfing",
    category: "water",
    card: "2.jpg",
    cardAlt: "Surfer riding along the face of a breaking wave",
    figure: "12.jpg",
    figureAlt: "Surfer carving a turn on a wave and throwing spray",
    video: "surf.mp4",
    summary: "A two hour lesson on small, slow waves. Most people stand up at least once in their first lesson.",
    overview: [
      "You start on the beach with how to lie on the board, paddle and stand up. Then you go into waist deep water with your coach and catch white water waves, which are slower and more forgiving than open waves.",
      "We use long foam boards for beginners because they float well and do not hurt if they hit you. Coaches choose the beach on the day based on swell, wind and tide, so the meeting point is confirmed the evening before.",
    ],
    steps: [
      "Safety briefing on rips, other surfers and how to fall off safely.",
      "Pop up practice on the sand.",
      "Catching white water waves with your coach pushing you into them.",
      "Paddling and catching waves on your own, if conditions allow.",
    ],
    details: { Duration: "2 hours", "Minimum age": "12 years", "Group size": "Up to 6 per coach", Price: "RM 150 per person" },
    includes: ["Foam surfboard and leash", "Rash vest", "Coach in the water with you"],
    requirements: ["You can swim 50 metres without stopping.", "Bring sunscreen, a towel and water."],
  },
  {
    id: "kayaking",
    file: "kayaking.html",
    name: "Kayaking",
    category: "water",
    card: "13.jpg",
    cardAlt: "Kayaker in a helmet paddling through white water",
    figure: "13.jpg",
    figureAlt: "Kayaker in a helmet paddling through white water",
    video: "kayak.mp4",
    summary: "A half day river trip in stable sit-on-top kayaks, with one grade 2 rapid for those who want it.",
    overview: [
      "Kayaking uses a double bladed paddle and a small boat you sit in. Our river trips start on flat water so you can learn to steer, stop and turn before the current picks up.",
      "The trip finishes with one easy rapid. You can walk around it on the bank if you prefer. Guides carry a throw line and first aid kit and stay in sight of every boat.",
    ],
    steps: [
      "Fitting your buoyancy aid and helmet.",
      "Paddle strokes and capsize drill in calm water.",
      "Paddling downstream with your guide.",
      "Optional grade 2 rapid, then pick up by van.",
    ],
    details: { Duration: "4 hours", "Minimum age": "10 years", "Group size": "Up to 8", Price: "RM 120 per person" },
    includes: ["Kayak and paddle", "Buoyancy aid and helmet", "Dry bag", "Transport back to the start point"],
    requirements: ["You can swim 50 metres without stopping.", "Wear clothes that can get wet and shoes that stay on your feet."],
  },
  {
    id: "snorkelling",
    file: "snorkelling.html",
    name: "Snorkelling",
    category: "water",
    card: "14.jpg",
    cardAlt: "Diver in a wetsuit and mask floating at the water surface",
    figure: "14.jpg",
    figureAlt: "Diver in a wetsuit and mask floating at the water surface",
    video: "snorkel.mp4",
    summary: "A three hour boat trip to two shallow reef sites. Good for families and first timers.",
    overview: [
      "Snorkelling means floating face down on the surface with a mask, snorkel and fins, looking at the reef below. It needs no training beyond a short briefing, and you can stop and rest at any time.",
      "We visit two reef sites chosen on the day for calm water and good visibility. A guide stays in the water with the group. Please do not touch or stand on coral.",
    ],
    steps: [
      "Briefing and mask fitting on the jetty.",
      "Boat ride to the first reef site.",
      "Around 45 minutes in the water at each site.",
      "Return to the jetty.",
    ],
    details: { Duration: "3 hours", "Minimum age": "8 years", "Group size": "Up to 8 per guide", Price: "RM 90 per person" },
    includes: ["Mask, snorkel and fins", "Life jacket", "Boat transfer", "Drinking water"],
    requirements: [
      "You are comfortable in water out of your depth while wearing a life jacket.",
      "Children under 12 must be with an adult in the water.",
    ],
  },
  {
    id: "rock-climbing",
    file: "rockclimbing.html",
    name: "Rock climbing",
    category: "land",
    card: "11.jpg",
    cardAlt: "Climber standing on a rocky ledge above a forested valley",
    figure: "11.jpg",
    figureAlt: "Climber standing on a rocky ledge above a forested valley",
    video: "rock.mp4",
    summary: "A half day introduction on an outdoor crag, climbing on a top rope that your instructor controls.",
    overview: [
      "On a top rope, the rope runs from your harness up to an anchor at the top of the route and back down to your instructor. If you slip, the rope holds you straight away, so you can try moves without a long fall.",
      "You will climb three to five short routes of increasing difficulty and learn the basic knots and calls. Strength helps, but footwork and balance matter more.",
    ],
    steps: [
      "Fitting harness, helmet and climbing shoes.",
      "Figure of eight knot and climbing calls.",
      "Climbing short routes on a top rope.",
      "Learning to be lowered and, if you want, to belay a partner under supervision.",
    ],
    details: { Duration: "4 hours", "Minimum age": "12 years", "Group size": "Up to 6", Price: "RM 130 per person" },
    includes: ["Harness, helmet and climbing shoes", "Ropes and anchors", "Instructor"],
    requirements: ["Wear clothes you can stretch in.", "Tell us your shoe size when we confirm your booking."],
  },
  {
    id: "skateboarding",
    file: "skateboard.html",
    name: "Skateboarding",
    category: "land",
    card: "1.jpg",
    cardAlt: "Skateboarder riding up the wall of a concrete bowl",
    figure: "1.jpg",
    figureAlt: "Skateboarder riding up the wall of a concrete bowl",
    video: "skate.mp4",
    summary: "A 90 minute skatepark session covering stance, pushing, turning and stopping.",
    overview: [
      "Skateboarding started in California in the 1950s and is now an Olympic sport. You do not need to learn tricks to enjoy it: most first sessions focus on rolling, steering and stopping with control.",
      "Sessions run at a public skatepark early in the day, when it is quieter. Riders who already skate can work on drop-ins and basic ollies.",
    ],
    steps: [
      "Finding your stance and foot position.",
      "Pushing and riding in a straight line.",
      "Carving turns and kick turns.",
      "Stopping safely and falling safely.",
    ],
    details: { Duration: "90 minutes", "Minimum age": "8 years", "Group size": "Up to 6", Price: "RM 80 per person" },
    includes: ["Skateboard", "Helmet", "Knee, elbow and wrist pads"],
    requirements: ["Wear flat soled trainers.", "Riders under 18 need a parent or guardian to sign the consent form."],
  },
  {
    id: "motocross",
    file: "motorcross.html",
    name: "Motocross",
    category: "land",
    card: "3.jpg",
    cardAlt: "Two motocross riders in the air over a dirt jump",
    figure: "3.jpg",
    figureAlt: "Two motocross riders in the air over a dirt jump",
    video: "motorcross.mp4",
    summary: "A half day of off-road riding on a closed training track, on bikes sized to your height.",
    overview: [
      "Motocross is off-road motorcycle riding on a dirt track with corners, bumps and jumps. Our sessions happen on a closed training track, so you do not need a road licence.",
      "You start on a flat loop to learn the clutch, throttle and brakes, then move to small rollers and berms as your control improves. Jumps are only for riders who already have off-road experience.",
    ],
    steps: [
      "Kit fitting and bike controls.",
      "Riding position, braking and gear changes on a flat loop.",
      "Cornering and riding over small bumps.",
      "Timed laps if you want a challenge.",
    ],
    details: { Duration: "4 hours", "Minimum age": "16 years", "Group size": "Up to 4", Price: "RM 280 per person" },
    includes: ["Motocross bike and fuel", "Helmet, goggles, boots and body armour", "Instructor"],
    requirements: [
      "Riders aged 16 and 17 need a parent or guardian to sign the consent form.",
      "Wear long trousers and a long sleeved top under the armour.",
    ],
  },
  {
    id: "skydiving",
    file: "skydiving.html",
    name: "Tandem skydiving",
    category: "air",
    card: "5.jpg",
    cardAlt: "Tandem skydivers in free fall above farmland, smiling at the camera",
    figure: "5.jpg",
    figureAlt: "Tandem skydivers in free fall above farmland, smiling at the camera",
    video: "skydiving.mp4",
    summary: "A tandem jump from around 10,000 feet with a licensed drop zone. Plan for a full day on site.",
    overview: [
      "In a tandem skydive you are attached by a harness to a qualified tandem instructor, who controls the freefall and the parachute. Freefall from 10,000 feet lasts around 30 seconds, followed by about 5 minutes under the parachute.",
      "Jumps depend on the weather. If cloud or wind stops jumping on your day, we move your booking to another date at no cost. Firehawk books your place; the jump itself is run by the drop zone operator under their own licence and rules.",
    ],
    steps: [
      "Check in, health declaration and weight check.",
      "Ground briefing on body position and landing.",
      "Flight to altitude with your instructor.",
      "Freefall, parachute ride and landing.",
    ],
    details: { Duration: "Full day on site", "Minimum age": "18 years", "Maximum weight": "100 kg", Price: "RM 1,500 per person" },
    includes: ["Tandem jump with instructor", "Jumpsuit, goggles and harness", "Ground briefing"],
    requirements: [
      "You must complete the drop zone's health declaration. Some conditions need a doctor's note.",
      "Do not scuba dive in the 24 hours before your jump.",
    ],
  },
];

// ---------------------------------------------------------------------------
// Shared pieces
// ---------------------------------------------------------------------------
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const MARK = `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="4" fill="#c8361a"/><path d="M4.5 20.5 16 7l11.5 13.5-6.3-2.9L16 25l-5.2-7.4z" fill="#ffffff"/></svg>`;
const CHEVRON = `<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;

const sportHref = (s) => `../Sport/${s.file}`;
const catHref = (key) => `../Detail/${CATEGORIES[key].file}`;
const bizAddress = BIZ.address.map(esc).join("<br>");

function head({ title, description }) {
  return `<!DOCTYPE html>
<html lang="en-MY">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#121a17">
  <link rel="preload" href="../Assets/fonts/barlow-condensed-800.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="../Assets/fonts/barlow-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="icon" href="../Assets/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="../Assets/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="../Assets/apple-touch-icon.png">
  <link rel="stylesheet" href="../Assets/css/site.css">
  <script src="../Assets/js/site.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to main content</a>`;
}

function header(current) {
  const link = (href, label, key) =>
    `<li><a class="nav-link" href="${href}"${current === key ? ' aria-current="page"' : ""}>${label}</a></li>`;
  const groups = Object.entries(CATEGORIES)
    .map(([key, cat]) => {
      const items = SPORTS.filter((s) => s.category === key)
        .map((s) => `<li><a href="${sportHref(s)}"${current === s.id ? ' aria-current="page"' : ""}>${s.name}</a></li>`)
        .join("\n              ");
      return `<li class="group-label"><a href="${catHref(key)}"${current === key ? ' aria-current="page"' : ""}>${cat.name}</a></li>
              ${items}`;
    })
    .join("\n              ");
  return `
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="../Home/home.html">${MARK}<span>${BIZ.brand}</span></a>
      <button class="btn btn--light btn--small nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav id="site-nav" class="site-nav" aria-label="Main">
        <ul>
          <li class="has-menu">
            <button class="menu-button" type="button" aria-expanded="false" aria-controls="sports-menu">Sports ${CHEVRON}</button>
            <ul id="sports-menu" class="submenu" hidden>
              ${groups}
            </ul>
          </li>
          ${link("../Tips/tips.html", "Safety", "tips")}
          ${link("../About/about.html", "About", "about")}
          ${link("../Contact/contact.html", "Contact", "contact")}
        </ul>
        <a class="btn btn--small" href="../Home/home.html#sports">Book a session</a>
      </nav>
    </div>
  </header>`;
}

function footer() {
  const sportLinks = SPORTS.map((s) => `<li><a href="${sportHref(s)}">${s.name}</a></li>`).join("\n            ");
  return `
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <a class="brand" href="../Home/home.html">${MARK}<span>${BIZ.brand}</span></a>
          <address>
            ${esc(BIZ.legalName)}<br>
            Company no. ${esc(BIZ.regNo)}<br>
            ${bizAddress}<br>
            <a href="tel:${BIZ.phoneHref}">${esc(BIZ.phone)}</a><br>
            <a href="mailto:${BIZ.email}">${esc(BIZ.email)}</a>
          </address>
        </div>
        <div>
          <h2>Sports</h2>
          <ul>
            ${sportLinks}
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li><a href="../About/about.html">About us</a></li>
            <li><a href="../Tips/tips.html">Safety guidance</a></li>
            <li><a href="../Contact/contact.html">Contact</a></li>
          </ul>
        </div>
        <div>
          <h2>Legal</h2>
          <ul>
            <li><a href="../Legal/terms.html">Terms and Conditions</a></li>
            <li><a href="../Legal/privacy.html">Privacy Policy</a></li>
            <li><a href="../Legal/refund.html">Refund Policy</a></li>
            <li><a href="../Legal/cookies.html">Cookie Policy</a></li>
            <li><button class="link-button" type="button" data-cookie-settings>Cookie settings</button></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; ${YEAR} ${esc(BIZ.legalName)}</p>
        <p>Student project and demo website. The company, business details, prices and policies are placeholders and do not describe a real business. Photos and videos are real footage from external sources, credited on the <a href="../About/about.html#credits-title">About page</a>. No AI generated images are used.</p>
      </div>
    </div>
  </footer>

  <section id="cookie-banner" class="cookie-banner" aria-labelledby="cookie-title" hidden>
    <h2 id="cookie-title">Cookies on this site</h2>
    <p>This site only uses storage it needs to work, such as remembering this choice. There are no analytics or advertising cookies. If optional cookies are added later, they stay off unless you accept them.</p>
    <div class="btn-row">
      <button class="btn btn--small" type="button" data-consent="essential">Use essential only</button>
      <button class="btn btn--small" type="button" data-consent="all">Accept optional cookies</button>
    </div>
    <a class="btn btn--ghost btn--small btn--block" href="../Legal/cookies.html" style="margin-top:0.75rem">Read the Cookie Policy</a>
  </section>
</body>
</html>
`;
}

function page({ file, title, description, current, body }) {
  const out = head({ title, description }) + header(current) + `\n  <main id="main">\n${body}\n  </main>` + footer();
  const path = join(ROOT, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, out);
}

function breadcrumb(items) {
  const li = items
    .map(([label, href]) => (href ? `<li><a href="${href}">${label}</a></li>` : `<li aria-current="page">${label}</li>`))
    .join("");
  return `<nav aria-label="Breadcrumb"><ol class="breadcrumb">${li}</ol></nav>`;
}

function sportCard(s) {
  const cat = CATEGORIES[s.category].name.replace(" sports", "");
  return `<li class="card" data-category="${s.category}">
            <div class="card-media">
              <img src="../Assets/Image/${s.card}" alt="${esc(s.cardAlt)}" loading="lazy" width="1600" height="1067">
              <span class="tag">${cat}</span>
            </div>
            <div class="card-body">
              <h3>${s.name}</h3>
              <p>${s.summary}</p>
              <dl class="card-meta">
                <div><dt>Duration</dt><dd>${s.details.Duration}</dd></div>
                <div class="price"><dt>From</dt><dd>${s.details.Price.replace(" per person", "")}</dd></div>
              </dl>
              <a class="btn btn--block" href="${sportHref(s)}">View session<span class="visually-hidden">: ${s.name}</span></a>
            </div>
          </li>`;
}

function sportCards(list) {
  return `<ul class="cards">
          ${list.map(sportCard).join("\n          ")}
        </ul>`;
}

const ICONS = {
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><path d="M12 3 4 6v6c0 4.4 3.4 8.3 8 9 4.6-.7 8-4.6 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>`,
  group: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9.5" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.3c3.2-.4 6 1.7 6 5"/></svg>`,
  weather: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><path d="M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.4 1.6A3.8 3.8 0 0 1 17 18z"/><path d="m13 12-2 3.5h3L12 19"/></svg>`,
};

function banner({ crumbs, title, lead, image, alt, chips }) {
  const img = image ? `<img src="../Assets/Image/${image}" alt="${esc(alt || "")}" width="1600" height="1067">` : "";
  const chipList = chips
    ? `<ul class="chips">${chips.map(([k, v, hot]) => `<li${hot ? ' class="chip--hot"' : ""}>${k ? `<span>${k}</span> ` : ""}${v}</li>`).join("")}</ul>`
    : "";
  return `
    <section class="banner${image ? "" : " banner--plain"}">
      ${img}
      <div class="wrap">
        ${breadcrumb(crumbs)}
        <h1>${title}</h1>
        ${lead ? `<p class="lead">${lead}</p>` : ""}
        ${chipList}
      </div>
    </section>`;
}

const legalLink = (file, label) => `<a href="../Legal/${file}" target="_blank" rel="noopener">${label}<span class="visually-hidden"> (opens in a new tab)</span></a>`;

function bookingDialog(selected) {
  const options = SPORTS.map(
    (s) => `<option value="${s.id}"${s.id === selected ? " selected" : ""}>${s.name} (${s.details.Price.replace(" per person", "")})</option>`,
  ).join("\n              ");
  return `
    <dialog id="booking-dialog" class="booking" aria-labelledby="booking-title">
      <div class="dialog-head">
        <h2 id="booking-title">Request a booking</h2>
        <button class="btn btn--light btn--small" type="button" data-close>Close</button>
      </div>
      <div class="dialog-body">
        <p class="small">This is a demo form. Nothing you type is sent or saved.</p>
        <form class="form" data-demo-form data-success="Demo only: this request was not sent and nothing was saved. On a live site you would get an email within 2 working days to confirm the date and take payment.">
          <p class="required-note">All fields are required unless marked optional.</p>
          <div class="field">
            <label for="b-name">Full name</label>
            <input id="b-name" name="name" type="text" autocomplete="name" maxlength="80" required data-label="your full name" aria-describedby="b-name-error">
            <span class="error" id="b-name-error"></span>
          </div>
          <div class="field">
            <label for="b-email">Email</label>
            <input id="b-email" name="email" type="email" autocomplete="email" maxlength="120" required data-label="your email" aria-describedby="b-email-hint b-email-error">
            <span class="hint" id="b-email-hint">We send the booking confirmation here.</span>
            <span class="error" id="b-email-error"></span>
          </div>
          <div class="field">
            <label for="b-sport">Session</label>
            <select id="b-sport" name="sport" required data-label="a session" aria-describedby="b-sport-error">
              <option value="">Choose a session</option>
              ${options}
            </select>
            <span class="error" id="b-sport-error"></span>
          </div>
          <div class="form-row">
            <div class="field">
              <label for="b-date">Preferred date</label>
              <input id="b-date" name="date" type="date" required data-label="a date" aria-describedby="b-date-error">
              <span class="error" id="b-date-error"></span>
            </div>
            <div class="field">
              <label for="b-people">Number of people</label>
              <input id="b-people" name="people" type="number" inputmode="numeric" min="1" max="8" value="1" required data-label="the number of people" aria-describedby="b-people-hint b-people-error">
              <span class="hint" id="b-people-hint">1 to 8. Larger groups: contact us.</span>
              <span class="error" id="b-people-error"></span>
            </div>
          </div>
          <div class="field">
            <label for="b-notes">Anything we should know? (optional)</label>
            <textarea id="b-notes" name="notes" maxlength="500" aria-describedby="b-notes-hint"></textarea>
            <span class="hint" id="b-notes-hint">For example your experience level. Please do not add medical details here: we send a separate health form for sessions that need one.</span>
          </div>
          <div class="field check">
            <input id="b-consent" name="consent" type="checkbox" required data-label="the consent box" aria-describedby="b-consent-error">
            <label for="b-consent">I have read the ${legalLink("terms.html", "Terms and Conditions")}, ${legalLink("refund.html", "Refund Policy")} and ${legalLink("privacy.html", "Privacy Policy")}.</label>
            <span></span>
            <span class="error" id="b-consent-error"></span>
          </div>
          <div class="btn-row">
            <button class="btn" type="submit">Send booking request</button>
          </div>
          <div class="form-status" role="status" tabindex="-1"></div>
        </form>
      </div>
    </dialog>`;
}

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------

function homePage() {
  const filters = [["all", "All"], ...Object.entries(CATEGORIES).map(([k, c]) => [k, c.name.replace(" sports", "")])]
    .map(([k, label], i) => `<button class="filter" type="button" data-filter="${k}" aria-pressed="${i === 0}">${label}</button>`)
    .join("\n          ");
  page({
    file: "Home/home.html",
    title: "Firehawk | Guided extreme sports sessions in Malaysia",
    description:
      "Book guided surfing, kayaking, snorkelling, rock climbing, skateboarding, motocross and tandem skydiving sessions in Malaysia. Gear included, beginners welcome.",
    current: "home",
    body: `
    <section class="hero" aria-labelledby="hero-title">
      <img src="../Assets/Image/12.jpg" alt="Surfer carving a turn on a wave and throwing spray" width="1600" height="900" fetchpriority="high">
      <div class="wrap">
        <p class="eyebrow">Guided sessions in Malaysia</p>
        <h1 id="hero-title">Learn to surf, climb, ride <span>and skydive</span></h1>
        <p class="lead">Seven sessions, from a 90 minute skate lesson to a full day tandem skydive. Small groups, all safety gear included, no experience needed.</p>
        <div class="btn-row">
          <a class="btn" href="#sports">See sessions and prices</a>
          <a class="btn btn--light" href="#safety">How we keep you safe</a>
        </div>
      </div>
    </section>

    <section class="facts-band" aria-labelledby="facts-title">
      <h2 id="facts-title" class="visually-hidden">What every session includes</h2>
      <ul class="wrap facts">
        <li>${ICONS.shield}<div><h3>Gear is in the price</h3><p>Helmets, buoyancy aids, boards, bikes and harnesses.</p></div></li>
        <li>${ICONS.group}<div><h3>Small groups</h3><p>4 to 8 people per instructor. Skydives are one to one.</p></div></li>
        <li>${ICONS.weather}<div><h3>Free weather changes</h3><p>If we cancel for weather, pick a new date or a full refund.</p></div></li>
      </ul>
    </section>

    <section id="sports" class="section" aria-labelledby="sports-title">
      <div class="wrap">
        <div class="section-head">
          <div>
            <p class="eyebrow">Sessions</p>
            <h2 id="sports-title">Pick your session</h2>
          </div>
          <div class="filters" role="group" aria-label="Filter sessions by type">
          ${filters}
          </div>
        </div>
        ${sportCards(SPORTS)}
        <p class="filter-status visually-hidden" role="status"></p>
      </div>
    </section>

    <section class="section section--dark" aria-labelledby="how-title">
      <div class="wrap">
        <p class="eyebrow">Booking</p>
        <h2 id="how-title">Three steps to the water</h2>
        <ol class="steps">
          <li><h3>Send a request</h3><p>Pick a session and a preferred date. You pay nothing yet.</p></li>
          <li><h3>We confirm by email</h3><p>Within 2 working days: date, meeting point, price and a payment link.</p></li>
          <li><h3>Turn up and go</h3><p>Arrive 20 minutes early for the safety briefing and kit fitting.</p></li>
        </ol>
      </div>
    </section>

    <section id="safety" class="section" aria-labelledby="safety-title">
      <div class="wrap split">
        <img src="../Assets/Image/gear.jpg" alt="Riders in motocross helmets and goggles waiting at the start" loading="lazy" width="1600" height="1067">
        <div>
          <p class="eyebrow">Safety</p>
          <h2 id="safety-title">Every session starts with a briefing</h2>
          <p>Your instructor checks your gear and walks you through what to do if something goes wrong. If the weather or the conditions are not safe, we do not run the session.</p>
          <ul class="checklist">
            <li>Helmets and buoyancy aids on for the whole session</li>
            <li>Sessions stop if there is lightning nearby</li>
            <li>You can stop at any time, no questions asked</li>
          </ul>
          <div class="btn-row">
            <a class="btn btn--ghost" href="../Tips/tips.html">Read the safety guidance</a>
          </div>
        </div>
      </div>
    </section>
${ctaBand()}`,
  });
}

function ctaBand() {
  return `
    <section class="cta-band" aria-labelledby="cta-title">
      <div class="wrap">
        <div>
          <h2 id="cta-title">Not sure where to start?</h2>
          <p>Tell us your experience and what you want to try. We reply within 2 working days with a suggestion.</p>
        </div>
        <div class="btn-row">
          <a class="btn btn--white" href="../Contact/contact.html">Contact us</a>
          <a class="btn btn--light" href="tel:${BIZ.phoneHref}">Call ${esc(BIZ.phone)}</a>
        </div>
      </div>
    </section>`;
}

function categoryPage(key) {
  const cat = CATEGORIES[key];
  const sports = SPORTS.filter((s) => s.category === key);
  const others = Object.entries(CATEGORIES)
    .filter(([k]) => k !== key)
    .map(([k, c]) => `<a class="btn btn--ghost" href="${catHref(k)}">${c.name}</a>`)
    .join("\n            ");
  page({
    file: `Detail/${cat.file}`,
    title: `${cat.name} | Firehawk`,
    description: `${cat.name} sessions with Firehawk: ${sports.map((s) => s.name.toLowerCase()).join(", ")}. ${cat.intro}`,
    current: key,
    body: `${banner({ crumbs: [["Home", "../Home/home.html"], [cat.name]], title: cat.name, lead: cat.intro, image: cat.image, alt: cat.alt })}

    <section class="section" aria-labelledby="list-title">
      <div class="wrap">
        <h2 id="list-title">${sports.length === 1 ? "The session" : "The sessions"}</h2>
        ${sportCards(sports)}
      </div>
    </section>

    <section class="section section--sand" aria-labelledby="more-title">
      <div class="wrap">
        <h2 id="more-title">Looking for something else?</h2>
        <div class="btn-row">
            ${others}
            <a class="btn btn--ghost" href="../Home/home.html#sports">All sessions</a>
        </div>
      </div>
    </section>
${ctaBand()}`,
  });
}

function sportPage(s) {
  const cat = CATEGORIES[s.category];
  const detailRows = Object.entries(s.details)
    .filter(([k]) => k !== "Price")
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
    .join("\n            ");
  const [amount] = s.details.Price.split(" per ");
  const group = s.details["Group size"] || s.details["Maximum weight"];
  const chips = [["Duration", s.details.Duration], ["Age", s.details["Minimum age"].replace(" years", "+")], [s.details["Group size"] ? "Group" : "Max weight", group], ["", s.details.Price, true]];
  const others = SPORTS.filter((o) => o.id !== s.id && o.category === s.category);
  const related = others.length ? others : SPORTS.filter((o) => o.id !== s.id).slice(0, 2);
  page({
    file: `Sport/${s.file}`,
    title: `${s.name} session | Firehawk`,
    description: `${s.summary} ${s.details.Price}. Minimum age ${s.details["Minimum age"]}.`,
    current: s.id,
    body: `${banner({ crumbs: [["Home", "../Home/home.html"], [cat.name, catHref(s.category)], [s.name]], title: s.name, lead: s.summary, image: s.card, alt: s.cardAlt, chips })}

    <section class="section">
      <div class="wrap sport-layout">
        <div>
          <img class="sport-figure" src="../Assets/Image/${s.figure}" alt="${esc(s.figureAlt)}" width="1600" height="900">
          <h2>About the session</h2>
          ${s.overview.map((p) => `<p>${p}</p>`).join("\n          ")}

          <h2>What you will do</h2>
          <ol class="step-cards">
            ${s.steps.map((x) => `<li>${x}</li>`).join("\n            ")}
          </ol>

          <div class="two-col">
            <div>
              <h2>Included</h2>
              <ul class="checklist">
                ${s.includes.map((x) => `<li>${x}</li>`).join("\n                ")}
              </ul>
            </div>
            <div>
              <h2>Before you book</h2>
              <ul class="checklist checklist--alert">
                ${s.requirements.map((x) => `<li>${x}</li>`).join("\n                ")}
              </ul>
            </div>
          </div>

          <div class="video-block">
            <h2>Video</h2>
            <video controls preload="none" poster="../Assets/Image/${s.card}" width="1600" height="900" aria-describedby="${s.id}-video-desc">
              <source src="../Assets/Image/${s.video}" type="video/mp4">
              Your browser cannot play this video.
            </video>
            <p class="small" id="${s.id}-video-desc">Short clip of ${s.name.toLowerCase()}, no sound. It only loads when you press play.</p>
          </div>
        </div>

        <aside class="details-box" aria-labelledby="details-title">
          <h2 id="details-title">Session details</h2>
          <p class="price-big">${amount} <span>per person</span></p>
          <dl>
            ${detailRows}
          </dl>
          <button class="btn btn--block" type="button" data-book="${s.id}">Request a booking</button>
          <p class="small">No payment now. We confirm the date by email first.</p>
          <div class="btn-pair">
            <a class="btn btn--ghost btn--small" href="../Tips/tips.html">Safety guide</a>
            <a class="btn btn--ghost btn--small" href="../Legal/refund.html">Refund policy</a>
          </div>
        </aside>
      </div>
    </section>

    <section class="section section--sand" aria-labelledby="others-title">
      <div class="wrap">
        <h2 id="others-title">${others.length ? `Other ${cat.name.toLowerCase()}` : "You might also like"}</h2>
        <ul class="related">
          ${related
            .map(
              (o) => `<li>
            <img src="../Assets/Image/${o.card}" alt="${esc(o.cardAlt)}" loading="lazy" width="1600" height="1067">
            <div>
              <h3>${o.name}</h3>
              <p>${o.details.Duration}. <strong>${o.details.Price.replace(" per person", "")}</strong></p>
              <a class="btn btn--small" href="${sportHref(o)}">View ${o.name.toLowerCase()}</a>
            </div>
          </li>`,
            )
            .join("\n          ")}
        </ul>
      </div>
    </section>
${bookingDialog(s.id)}`,
  });
}

function tipsPage() {
  page({
    file: "Tips/tips.html",
    title: "Safety guidance | Firehawk",
    description: "How to prepare for an extreme sports session: gear, weather, health, hydration and when to stop.",
    current: "tips",
    body: `
    <section class="banner banner--plain">
      <div class="wrap">
        ${breadcrumb([["Home", "../Home/home.html"], ["Safety guidance"]])}
        <h1>Safety guidance</h1>
        <p class="lead">Read this before your session. Your instructor will go through the details for your sport at the briefing.</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="split">
          <img src="../Assets/Image/gear.jpg" alt="Riders in motocross helmets and goggles waiting at the start" loading="lazy" width="1600" height="1067">
          <div>
            <h2>Wear the gear, and wear it properly</h2>
            <p>We provide all safety gear for your session and check the fit before you start. Keep it on and fastened until your instructor says the session is over.</p>
            <ul class="checklist">
              <li>Water sessions: buoyancy aid or life jacket, done up at all times.</li>
              <li>Climbing, skating and motocross: helmet with the strap fastened under your chin.</li>
              <li>Tell us if anything feels loose or rubs. We have spare sizes.</li>
            </ul>
          </div>
        </div>

        <div class="split split--flip">
          <img src="../Assets/Image/weather.jpg" alt="Blue sky with scattered white clouds" loading="lazy" width="1600" height="1067">
          <div>
            <h2>Weather decides the day</h2>
            <p>Wind, rain, lightning, swell and river levels all change how safe a session is. Instructors check the forecast the day before and the conditions again on site.</p>
            <ul class="checklist">
              <li>We stop all outdoor sessions if there is lightning nearby.</li>
              <li>If we cancel for weather, you choose a new date or a full refund.</li>
              <li>If you are not comfortable with the conditions, tell your instructor. You can stop at any time.</li>
            </ul>
          </div>
        </div>

        <div class="split">
          <img src="../Assets/Image/hydrated.jpg" alt="Two people resting between exercises at an indoor gym" loading="lazy" width="1600" height="2400">
          <div>
            <h2>Health, water and knowing when to stop</h2>
            <p>Malaysian heat and humidity add up quickly when you are working hard. Drink before you arrive and bring at least 1 litre of water.</p>
            <ul class="checklist">
              <li>Tell us before the session about heart conditions, asthma, epilepsy, recent injuries, surgery or pregnancy.</li>
              <li>Do not take part after drinking alcohol. We will not let you start.</li>
              <li>Stop and tell your instructor if you feel dizzy, sick, confused or very tired.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--sand" aria-labelledby="emergency-title">
      <div class="wrap narrow">
        <h2 id="emergency-title">In an emergency</h2>
        <p>Follow your instructor's instructions. Every instructor carries a first aid kit and a phone. If you are on your own and someone is hurt, call <strong>999</strong> (or <strong>112</strong> from a mobile phone).</p>
      </div>
    </section>`,
  });
}

function aboutPage() {
  page({
    file: "About/about.html",
    title: "About us | Firehawk",
    description: "Who runs Firehawk, how the sessions started and who you will meet on the day.",
    current: "about",
    body: `
    <section class="banner banner--plain">
      <div class="wrap">
        ${breadcrumb([["Home", "../Home/home.html"], ["About us"]])}
        <h1>About Firehawk</h1>
        <p class="lead">A small team that started with river kayaking trips and added more sports as people asked for them.</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap split">
        <div>
          <h2>How it started</h2>
          <p>Firehawk began as a group of friends who went kayaking together on Malaysian rivers. Other people kept asking to join, so the group started running guided trips with proper boats, buoyancy aids and a safety plan.</p>
          <p>Rock climbing, surfing and motocross came next, each run by someone who already practised the sport. Tandem skydiving is booked through a licensed drop zone, because jumps need an aircraft and qualified tandem instructors.</p>
          <h2>How we run sessions</h2>
          <ul class="checklist">
            <li>Small groups, so the instructor can watch everyone.</li>
            <li>A safety briefing at the start of every session.</li>
            <li>We cancel when conditions are unsafe, and you do not lose money when we do.</li>
            <li>We leave beaches, rivers and crags as we found them.</li>
          </ul>
        </div>
        <img src="../Assets/Image/9.jpg" alt="Group of hikers walking up a rocky mountain ridge" loading="lazy" width="1600" height="1067">
      </div>
    </section>

    <section class="section section--sand" aria-labelledby="team-title">
      <div class="wrap">
        <h2 id="team-title">The team</h2>
        <ul class="team">
          <li>
            <img src="../Contact/Dan.jpg" alt="Portrait of Muhammad Danial" loading="lazy" width="299" height="354">
            <div><h3>Muhammad Danial</h3><p>From Kedah. Leads land sessions.</p></div>
          </li>
          <li>
            <img src="../Contact/Afif.jpg" alt="Portrait of Afif Jazimin" loading="lazy" width="266" height="354">
            <div><h3>Afif Jazimin</h3><p>From Sarawak. Leads water sessions.</p></div>
          </li>
          <li>
            <img src="../Contact/Mankal.jpg" alt="Portrait of Aiman Haykal" loading="lazy" width="299" height="354">
            <div><h3>Aiman Haykal</h3><p>From Johor Bahru. Coordinates skydiving bookings.</p></div>
          </li>
        </ul>
      </div>
    </section>

    <section class="section" aria-labelledby="credits-title">
      <div class="wrap narrow">
        <h2 id="credits-title">Photo and video credits</h2>
        <div class="notice">
          <p>This site is a student project. The photos and videos are real footage taken from external free-to-use sources, and none of them are AI generated. List each photographer and source link here. Before using the site for a real business, confirm every licence allows commercial use, and replace any file whose source cannot be confirmed.</p>
        </div>
      </div>
    </section>`,
  });
}

function contactPage() {
  page({
    file: "Contact/contact.html",
    title: "Contact us | Firehawk",
    description: `Contact Firehawk by email, phone or the contact form. Office hours: ${BIZ.hours[0]}.`,
    current: "contact",
    body: `
    <section class="banner banner--plain">
      <div class="wrap">
        ${breadcrumb([["Home", "../Home/home.html"], ["Contact"]])}
        <h1>Contact us</h1>
        <p class="lead">Questions about a session, a group booking or an existing booking. We reply within 2 working days.</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap contact-grid">
        <div class="contact-card">
          <h2>Business details</h2>
          <dl class="business-details">
            <div><dt>Company</dt><dd>${esc(BIZ.legalName)}<br>Company no. ${esc(BIZ.regNo)}</dd></div>
            <div><dt>Office address</dt><dd>${bizAddress}</dd></div>
            <div><dt>Phone</dt><dd><a href="tel:${BIZ.phoneHref}">${esc(BIZ.phone)}</a></dd></div>
            <div><dt>Email</dt><dd><a href="mailto:${BIZ.email}">${esc(BIZ.email)}</a></dd></div>
            <div><dt>Office hours</dt><dd>${BIZ.hours.map(esc).join("<br>")}</dd></div>
          </dl>
          <div class="btn-row">
            <a class="btn" href="mailto:${BIZ.email}">Email us</a>
            <a class="btn btn--light" href="tel:${BIZ.phoneHref}">Call us</a>
          </div>
          <p class="small">Sessions take place at outdoor sites, not at the office. Your meeting point is in your confirmation email.</p>
        </div>

        <div class="form-card">
          <h2>Send a message</h2>
          <form class="form" data-demo-form data-success="Demo only: your message was not sent and nothing was saved. On a live site we would reply by email within 2 working days.">
            <p class="required-note">All fields are required.</p>
            <div class="form-row">
              <div class="field">
                <label for="c-name">Name</label>
                <input id="c-name" name="name" type="text" autocomplete="name" maxlength="80" required data-label="your name" aria-describedby="c-name-error">
                <span class="error" id="c-name-error"></span>
              </div>
              <div class="field">
                <label for="c-email">Email</label>
                <input id="c-email" name="email" type="email" autocomplete="email" maxlength="120" required data-label="your email" aria-describedby="c-email-error">
                <span class="error" id="c-email-error"></span>
              </div>
            </div>
            <div class="field">
              <label for="c-topic">Topic</label>
              <select id="c-topic" name="topic" required data-label="a topic" aria-describedby="c-topic-error">
                <option value="">Choose a topic</option>
                <option>Question about a session</option>
                <option>Group or private booking</option>
                <option>Change or cancel a booking</option>
                <option>Privacy or data request</option>
                <option>Something else</option>
              </select>
              <span class="error" id="c-topic-error"></span>
            </div>
            <div class="field">
              <label for="c-message">Message</label>
              <textarea id="c-message" name="message" maxlength="2000" required data-label="your message" aria-describedby="c-message-hint c-message-error"></textarea>
              <span class="hint" id="c-message-hint">Please do not include payment card or medical details.</span>
              <span class="error" id="c-message-error"></span>
            </div>
            <p class="small">We use your name and email only to reply to this message, and delete the message 12 months after the conversation ends. Details are in our <a href="../Legal/privacy.html">Privacy Policy</a>.</p>
            <div class="btn-row">
              <button class="btn" type="submit">Send message</button>
            </div>
            <div class="form-status" role="status" tabindex="-1"></div>
          </form>
        </div>
      </div>
    </section>`,
  });
}

// ---------------------------------------------------------------------------
// Legal pages. Template text: have a Malaysian lawyer review before real use.
// ---------------------------------------------------------------------------
function legalPage({ file, title, description, intro, sections }) {
  const toc = sections.map(([h], i) => `<li><a href="#s${i + 1}">${h}</a></li>`).join("\n            ");
  const body = sections.map(([h, html], i) => `<h2 id="s${i + 1}">${i + 1}. ${h}</h2>\n          ${html}`).join("\n\n          ");
  page({
    file: `Legal/${file}`,
    title: `${title} | Firehawk`,
    description,
    current: file,
    body: `
    <section class="banner banner--plain">
      <div class="wrap">
        ${breadcrumb([["Home", "../Home/home.html"], [title]])}
        <h1>${title}</h1>
        <p class="lead">Last updated: ${UPDATED}</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap narrow prose">
        <div class="notice">
          <p><strong>Template text.</strong> This demo policy is written for a Malaysian business and has not been reviewed by a lawyer. Check it against current Malaysian law and your own operations before using it.</p>
        </div>
        <p style="margin-top:1.5rem">${intro}</p>
        <nav class="toc" aria-label="On this page">
          <strong>On this page</strong>
          <ol>
            ${toc}
          </ol>
        </nav>
          ${body}
      </div>
    </section>`,
  });
}

const CONTACT_LINE = `${esc(BIZ.legalName)}, ${BIZ.address.map(esc).join(", ")}. Email <a href="mailto:${BIZ.email}">${BIZ.email}</a>, phone <a href="tel:${BIZ.phoneHref}">${esc(BIZ.phone)}</a>.`;

function legalPages() {
  legalPage({
    file: "terms.html",
    title: "Terms and Conditions",
    description: "The terms that apply when you book and take part in a Firehawk session.",
    intro: `These terms apply when you book or take part in a session with ${esc(BIZ.legalName)} ("Firehawk", "we", "us"). By sending a booking request you agree to them. Please read them with our <a href="refund.html">Refund Policy</a> and <a href="privacy.html">Privacy Policy</a>.`,
    sections: [
      ["Who we are", `<p>${CONTACT_LINE} Company no. ${esc(BIZ.regNo)}.</p>`],
      [
        "Bookings",
        `<ul>
            <li>A booking request is not a confirmed booking. Your booking is confirmed when we email you a confirmation and you have paid.</li>
            <li>The person who books must be 18 or over and is responsible for everyone in the booking.</li>
            <li>Prices are in Malaysian Ringgit (RM) and include all charges shown on the session page, unless the confirmation says otherwise.</li>
          </ul>`,
      ],
      [
        "Age, health and fitness",
        `<ul>
            <li>Each session has a minimum age, shown on its page. Participants under 18 need a parent or guardian to sign a consent form.</li>
            <li>You must tell us about medical conditions, injuries or pregnancy that could affect your safety before the session. Some sessions need a health declaration.</li>
            <li>We may refuse or stop participation if we believe someone is unwell, under the influence of alcohol or drugs, or unable to follow safety instructions. If this happens, the Refund Policy explains what you get back.</li>
          </ul>`,
      ],
      [
        "Safety and your responsibilities",
        `<ul>
            <li>Extreme sports carry a risk of injury. Our instructors reduce that risk but cannot remove it.</li>
            <li>You must follow the instructor's safety instructions and wear the gear we provide for the whole session.</li>
            <li>You are responsible for loss or damage to equipment caused by deliberate misuse.</li>
          </ul>`,
      ],
      [
        "Changes and cancellations",
        `<p>We may change or cancel a session for weather, unsafe conditions, or reasons outside our control. What happens to your payment, and how you can cancel, is set out in the <a href="refund.html">Refund Policy</a>.</p>`,
      ],
      [
        "Third party operators",
        `<p>Tandem skydives are run by a licensed drop zone operator. You will need to accept their own terms and waiver on the day. We are responsible for your booking with us; the operator is responsible for running the jump.</p>`,
      ],
      [
        "Our liability",
        `<p>Nothing in these terms limits liability that cannot be limited by law, including liability for death or personal injury caused by our negligence, or your rights under the Consumer Protection Act 1999. Otherwise, our total liability to you for a booking is limited to the price you paid for it.</p>`,
      ],
      ["Photos and videos", `<p>We do not use photos or videos of you for marketing unless you give us separate permission.</p>`],
      ["Changes to these terms", `<p>We may update these terms. The version that applies to your booking is the one shown on the date we confirm it.</p>`],
      ["Law and disputes", `<p>These terms are governed by the laws of Malaysia. If you have a complaint, contact us first. You may also contact the Tribunal for Consumer Claims Malaysia.</p>`],
    ],
  });

  legalPage({
    file: "privacy.html",
    title: "Privacy Policy",
    description: "What personal data Firehawk collects, why, how long we keep it and your rights under the Personal Data Protection Act 2010.",
    intro: `This notice explains how ${esc(BIZ.legalName)} handles your personal data, as required by the Personal Data Protection Act 2010 (PDPA). We collect only what we need to run your booking and answer your messages.`,
    sections: [
      ["Who is responsible for your data", `<p>${CONTACT_LINE} For privacy requests, email <a href="mailto:${BIZ.privacyEmail}">${BIZ.privacyEmail}</a>.</p>`],
      [
        "What we collect and why",
        `<div class="table-wrap" tabindex="0" role="region" aria-label="Table (scrolls sideways on small screens)"><table>
            <thead><tr><th scope="col">Data</th><th scope="col">When</th><th scope="col">Why</th></tr></thead>
            <tbody>
              <tr><td>Name and email</td><td>Booking request or contact form</td><td>To confirm your booking or reply to you</td></tr>
              <tr><td>Session, date, group size, optional notes</td><td>Booking request</td><td>To plan the session</td></tr>
              <tr><td>Health declaration</td><td>Before sessions that need one</td><td>To check it is safe for you to take part</td></tr>
              <tr><td>Emergency contact name and phone</td><td>On the day</td><td>To contact someone if you are hurt</td></tr>
              <tr><td>Payment confirmation</td><td>When you pay</td><td>To record payment and issue refunds. Card details are handled by the payment provider and never reach us.</td></tr>
            </tbody>
          </table></div>
          <p>We do not ask for your IC or passport number, unless a third party operator, such as the skydiving drop zone, requires it by law. We do not sell your data or use it for advertising.</p>`,
      ],
      [
        "Health data",
        `<p>Health information is sensitive personal data under the PDPA. We collect it only with your explicit consent on the health form, share it only with your instructor or the operator running your session, and delete it 30 days after your session unless there was an incident.</p>`,
      ],
      [
        "Who we share data with",
        `<ul>
            <li>Instructors and partner operators running your session.</li>
            <li>Our email and payment providers, who process data on our instructions.</li>
            <li>Authorities, if the law requires it.</li>
          </ul>`,
      ],
      [
        "How long we keep it",
        `<ul>
            <li>Booking records: 7 years, for tax and accounting.</li>
            <li>Contact form messages: 12 months after the conversation ends.</li>
            <li>Health declarations: 30 days after the session, or longer if there was an incident.</li>
          </ul>`,
      ],
      [
        "Your rights",
        `<p>Under the PDPA you can ask to see the personal data we hold about you, correct it, withdraw consent, and limit how we use it for direct marketing. Email <a href="mailto:${BIZ.privacyEmail}">${BIZ.privacyEmail}</a>. We reply within 21 days. You can also complain to the Personal Data Protection Department (JPDP).</p>`,
      ],
      [
        "Cookies and tracking",
        `<p>This website does not use analytics, advertising or social media tracking, and does not load fonts, maps or videos from other websites. See the <a href="cookies.html">Cookie Policy</a>.</p>`,
      ],
      ["Security", `<p>We limit access to booking data to staff who need it, and use providers that encrypt data in transit.</p>`],
      ["Changes", `<p>We will update this page if we change how we use personal data, and show the date at the top.</p>`],
    ],
  });

  legalPage({
    file: "refund.html",
    title: "Refund Policy",
    description: "When you can cancel a Firehawk booking, what you get back, and what happens if we cancel for weather.",
    intro: "This policy explains what happens to your payment if you cancel, if you miss your session, or if we cancel it.",
    sections: [
      [
        "If you cancel",
        `<div class="table-wrap" tabindex="0" role="region" aria-label="Table (scrolls sideways on small screens)"><table>
            <thead><tr><th scope="col">When you cancel</th><th scope="col">What you get back</th></tr></thead>
            <tbody>
              <tr><td>72 hours or more before the session</td><td>Full refund, or a free move to another date</td></tr>
              <tr><td>Between 24 and 72 hours before</td><td>50% refund, or a free move to another date</td></tr>
              <tr><td>Less than 24 hours before, or you do not arrive</td><td>No refund</td></tr>
            </tbody>
          </table></div>
          <p>Tandem skydiving uses the drop zone's own cancellation rules, which we send with your confirmation.</p>`,
      ],
      [
        "If we cancel",
        `<p>If we cancel for weather, unsafe conditions or any other reason, you choose either a new date or a full refund. We do not charge a fee.</p>`,
      ],
      [
        "If you cannot take part on the day",
        `<p>If your instructor stops you taking part because you did not meet the requirements on the session page (for example age, alcohol, or not declaring a health condition), we do not give a refund. If you are unwell and tell us before the session starts, we will move you to another date.</p>`,
      ],
      [
        "How refunds are paid",
        `<p>Refunds go back to the payment method you used, within 14 days of being agreed. Your bank may take a few more days to show it.</p>`,
      ],
      ["How to cancel", `<p>Email <a href="mailto:${BIZ.email}">${BIZ.email}</a> with your name and booking date, or call <a href="tel:${BIZ.phoneHref}">${esc(BIZ.phone)}</a> during office hours. The time we receive your email counts as the cancellation time.</p>`],
      ["Your legal rights", `<p>This policy does not affect your rights under the Consumer Protection Act 1999.</p>`],
    ],
  });

  legalPage({
    file: "cookies.html",
    title: "Cookie Policy",
    description: "Which cookies and browser storage this website uses, and how to change your choice.",
    intro: "Cookies are small files a website stores in your browser. Similar technology, such as local storage, works the same way. This page lists everything this site stores.",
    sections: [
      [
        "What this site stores",
        `<div class="table-wrap" tabindex="0" role="region" aria-label="Table (scrolls sideways on small screens)"><table>
            <thead><tr><th scope="col">Name</th><th scope="col">Type</th><th scope="col">Purpose</th><th scope="col">How long</th></tr></thead>
            <tbody>
              <tr><td>firehawk-cookie-choice</td><td>Local storage, essential</td><td>Remembers your answer to the cookie banner so it does not appear on every page</td><td>Until you clear your browser data</td></tr>
            </tbody>
          </table></div>
          <p>That is the only item. The site does not use analytics, advertising or social media cookies, and it does not load content from other websites.</p>`,
      ],
      [
        "Optional cookies",
        `<p>If we add optional cookies in future, such as analytics, we will list them here and they will stay off unless you choose "Accept optional cookies". Choosing "Use essential only" keeps them off.</p>`,
      ],
      [
        "Change your choice",
        `<p>You can change your choice at any time: <button class="btn btn--ghost btn--small" type="button" data-cookie-settings>Open cookie settings</button></p>
          <p>You can also delete stored data in your browser settings.</p>`,
      ],
      ["Contact", `<p>Questions about this policy: <a href="mailto:${BIZ.privacyEmail}">${BIZ.privacyEmail}</a>.</p>`],
    ],
  });
}

homePage();
Object.keys(CATEGORIES).forEach(categoryPage);
SPORTS.forEach(sportPage);
tipsPage();
aboutPage();
contactPage();
legalPages();
console.log("Built pages into", ROOT);
