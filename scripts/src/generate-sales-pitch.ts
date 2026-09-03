import PDFDocument from "pdfkit";
import fs from "node:fs";
import path from "node:path";

const OUTPUT = path.resolve("Desert_Hawk_Gym_Website_Proposal.pdf");

const ORANGE = "#FF6B1A";
const BLACK = "#0A0A0A";
const DARK = "#1A1A1A";
const GRAY = "#6B6B6B";
const LIGHT = "#F5F5F5";
const WHITE = "#FFFFFF";

const doc = new PDFDocument({
  size: "A4",
  margin: 0,
  info: {
    Title: "Professional Gym Website — Proposal",
    Author: "Web Development Services",
    Subject: "Website proposal for fitness businesses",
  },
});

doc.pipe(fs.createWriteStream(OUTPUT));

const PAGE_W = doc.page.width;
const PAGE_H = doc.page.height;
const MARGIN = 50;
const CONTENT_W = PAGE_W - MARGIN * 2;

function bg(color: string) {
  doc.rect(0, 0, PAGE_W, PAGE_H).fill(color);
}

function orangeBar(y: number, w = 60, h = 4) {
  doc.rect(MARGIN, y, w, h).fill(ORANGE);
}

function pageFooter(num: number) {
  doc.fillColor(GRAY).fontSize(8).font("Helvetica");
  doc.text(`Page ${num}`, MARGIN, PAGE_H - 30, {
    width: CONTENT_W,
    align: "right",
  });
  doc.fillColor(ORANGE).fontSize(8).font("Helvetica-Bold");
  doc.text("DESERT HAWK GYM — WEBSITE PROPOSAL", MARGIN, PAGE_H - 30, {
    width: CONTENT_W,
    align: "left",
  });
}

// =============== PAGE 1 — COVER ===============
bg(BLACK);

doc.rect(0, 0, PAGE_W, 8).fill(ORANGE);
doc.rect(0, PAGE_H - 8, PAGE_W, 8).fill(ORANGE);

doc.fillColor(ORANGE).font("Helvetica-Bold").fontSize(11);
doc.text("WEBSITE PROPOSAL", MARGIN, 120, { characterSpacing: 4 });

doc.fillColor(WHITE).font("Helvetica-Bold").fontSize(54);
doc.text("Take Your Gym", MARGIN, 160, { width: CONTENT_W });
doc.fillColor(ORANGE).text("Online.", MARGIN, doc.y - 5);

doc.moveDown(0.3);
doc.fillColor("#CCCCCC").font("Helvetica").fontSize(16);
doc.text(
  "A modern, mobile-ready website built specifically for fitness businesses in the UAE.",
  MARGIN,
  doc.y,
  { width: CONTENT_W - 50, lineGap: 4 },
);

// Stats row
const statsY = 480;
const statBoxW = (CONTENT_W - 30) / 3;
const stats = [
  { num: "5+", label: "Pages Included" },
  { num: "100%", label: "Mobile Ready" },
  { num: "24h", label: "Setup Time" },
];
stats.forEach((s, i) => {
  const x = MARGIN + i * (statBoxW + 15);
  doc.rect(x, statsY, statBoxW, 90).fill(DARK);
  doc.fillColor(ORANGE).font("Helvetica-Bold").fontSize(28);
  doc.text(s.num, x, statsY + 18, { width: statBoxW, align: "center" });
  doc.fillColor("#AAAAAA").font("Helvetica").fontSize(10);
  doc.text(s.label.toUpperCase(), x, statsY + 55, {
    width: statBoxW,
    align: "center",
    characterSpacing: 1,
  });
});

doc.fillColor(WHITE).font("Helvetica-Bold").fontSize(11);
doc.text("PRESENTED TO", MARGIN, 640, { characterSpacing: 3 });
doc.fillColor(ORANGE).fontSize(20);
doc.text("Desert Hawk Gym", MARGIN, 660);
doc.fillColor("#999999").font("Helvetica").fontSize(11);
doc.text("Tiger 1 Building, Al Taawun St, Sharjah, UAE", MARGIN, 690);

doc.fillColor("#666666").fontSize(9);
doc.text(`Prepared ${new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long" })}`, MARGIN, PAGE_H - 60);

// =============== PAGE 2 — WHY YOUR GYM NEEDS A WEBSITE ===============
doc.addPage();
bg(WHITE);
orangeBar(MARGIN);
doc.fillColor(BLACK).font("Helvetica-Bold").fontSize(28);
doc.text("Why your gym needs a", MARGIN, MARGIN + 20);
doc.fillColor(ORANGE).text("professional website.", MARGIN, doc.y);

doc.moveDown(1);
doc.fillColor("#444444").font("Helvetica").fontSize(12);
doc.text(
  "In 2026, the first thing a potential member does is Google your gym. If they don't find a strong, professional website — they find your competitor instead.",
  MARGIN,
  doc.y,
  { width: CONTENT_W, lineGap: 5 },
);

const problems = [
  {
    title: "Members can't find you online",
    text: "Without a real website, your gym is invisible to anyone who searches for fitness centers in Sharjah.",
  },
  {
    title: "Instagram alone isn't enough",
    text: "Social media is great for posts — but customers expect a real website with pricing, trainers, location, and contact info.",
  },
  {
    title: "Competitors look more credible",
    text: "Modern gyms in Dubai and Sharjah have polished sites. A weak online presence costs you trust before they even visit.",
  },
  {
    title: "You miss leads every single day",
    text: "Without a contact form, online enquiries, and visible pricing, you're losing potential members to gyms with better online setups.",
  },
];

let y = 280;
problems.forEach((p, i) => {
  doc.fillColor(ORANGE).font("Helvetica-Bold").fontSize(28);
  doc.text(`0${i + 1}`, MARGIN, y);
  doc.fillColor(BLACK).font("Helvetica-Bold").fontSize(13);
  doc.text(p.title, MARGIN + 50, y + 5, { width: CONTENT_W - 50 });
  doc.fillColor("#555555").font("Helvetica").fontSize(11);
  doc.text(p.text, MARGIN + 50, doc.y + 2, { width: CONTENT_W - 50, lineGap: 3 });
  y = doc.y + 18;
});

pageFooter(2);

// =============== PAGE 3 — WHAT'S INCLUDED ===============
doc.addPage();
bg(WHITE);
orangeBar(MARGIN);
doc.fillColor(BLACK).font("Helvetica-Bold").fontSize(28);
doc.text("Everything included.", MARGIN, MARGIN + 20);

doc.moveDown(0.5);
doc.fillColor("#666666").font("Helvetica").fontSize(11);
doc.text("A complete, ready-to-launch website system.", MARGIN, doc.y);

const features = [
  { title: "Home Page", text: "Bold hero section, gym highlights, member testimonials, and a strong call to action." },
  { title: "Trainers Page", text: "Showcase every coach with a photo, bio, specialty, and weekly availability schedule." },
  { title: "Pricing Page", text: "Clear membership tiers and packages — built to convert visitors into paying members." },
  { title: "Programs / Classes", text: "Highlight your group classes, personal training, and special programs." },
  { title: "Contact Page", text: "Full address, map, phone, WhatsApp link, social icons, and a working contact form." },
  { title: "Mobile Responsive", text: "Looks perfect on every iPhone, Android, tablet, and desktop browser." },
  { title: "Email Notifications", text: "Every contact form submission emails you instantly — no leads lost." },
  { title: "Online Payments (Optional)", text: "Stripe integration so members can pay for memberships online." },
  { title: "Social Media Links", text: "Instagram, YouTube, WhatsApp, TikTok, and more, fully integrated." },
  { title: "Custom Domain", text: "Connect your own domain like yourgym.fit or yourgym.ae." },
  { title: "SSL & Security", text: "HTTPS encryption included — Google requires it, members expect it." },
  { title: "Fast Loading", text: "Optimized for speed — pages load in under 2 seconds, even on slow connections." },
];

const colW = (CONTENT_W - 20) / 2;
const startY = 200;
features.forEach((f, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = MARGIN + col * (colW + 20);
  const yy = startY + row * 92;

  doc.rect(x, yy, colW, 80).fill(LIGHT);
  doc.rect(x, yy, 4, 80).fill(ORANGE);

  doc.fillColor(BLACK).font("Helvetica-Bold").fontSize(11);
  doc.text(f.title, x + 16, yy + 12, { width: colW - 24 });
  doc.fillColor("#555555").font("Helvetica").fontSize(9);
  doc.text(f.text, x + 16, doc.y + 2, { width: colW - 24, lineGap: 2 });
});

pageFooter(3);

// =============== PAGE 4 — PRICING ===============
doc.addPage();
bg(WHITE);
orangeBar(MARGIN);
doc.fillColor(BLACK).font("Helvetica-Bold").fontSize(28);
doc.text("Simple, honest pricing.", MARGIN, MARGIN + 20);
doc.moveDown(0.5);
doc.fillColor("#666666").font("Helvetica").fontSize(11);
doc.text("Pick the plan that fits your gym. Prices in AED.", MARGIN, doc.y);

const plans = [
  {
    name: "STARTER",
    price: "1,500",
    yearly: "600",
    desc: "Perfect for new gyms",
    features: [
      "5 professional pages",
      "Mobile responsive",
      "Contact form + email",
      "Social media links",
      "Free .replit.app domain",
      "1 round of revisions",
    ],
    highlight: false,
  },
  {
    name: "PROFESSIONAL",
    price: "2,500",
    yearly: "900",
    desc: "Most popular for established gyms",
    features: [
      "Everything in Starter",
      "Custom domain (yourgym.ae)",
      "Trainer profile system",
      "Pricing page with tiers",
      "Business email setup",
      "3 rounds of revisions",
      "Google Maps integration",
    ],
    highlight: true,
  },
  {
    name: "PREMIUM",
    price: "4,500",
    yearly: "1,500",
    desc: "For gyms ready to scale",
    features: [
      "Everything in Professional",
      "Online payments (Stripe)",
      "Member sign-up forms",
      "Class booking system",
      "Monthly content updates",
      "Priority support",
      "Analytics dashboard",
    ],
    highlight: false,
  },
];

const planY = 200;
const planW = (CONTENT_W - 30) / 3;
const planH = 480;

plans.forEach((p, i) => {
  const x = MARGIN + i * (planW + 15);
  const bgC = p.highlight ? BLACK : WHITE;
  const fgC = p.highlight ? WHITE : BLACK;
  const subC = p.highlight ? "#BBBBBB" : "#666666";

  if (p.highlight) {
    doc.rect(x, planY - 25, planW, 25).fill(ORANGE);
    doc.fillColor(WHITE).font("Helvetica-Bold").fontSize(9);
    doc.text("MOST POPULAR", x, planY - 18, {
      width: planW,
      align: "center",
      characterSpacing: 2,
    });
  }

  doc.rect(x, planY, planW, planH).fill(bgC);
  if (!p.highlight) {
    doc.rect(x, planY, planW, planH).strokeColor("#E5E5E5").lineWidth(1).stroke();
  }

  doc.fillColor(ORANGE).font("Helvetica-Bold").fontSize(11);
  doc.text(p.name, x, planY + 25, {
    width: planW,
    align: "center",
    characterSpacing: 3,
  });

  doc.fillColor(subC).font("Helvetica").fontSize(9);
  doc.text(p.desc, x, planY + 50, { width: planW, align: "center" });

  doc.fillColor(fgC).font("Helvetica-Bold").fontSize(38);
  doc.text(p.price, x, planY + 80, { width: planW, align: "center" });
  doc.fillColor(subC).font("Helvetica").fontSize(9);
  doc.text("AED setup", x, planY + 130, { width: planW, align: "center" });

  doc.fillColor(ORANGE).fontSize(10).font("Helvetica-Bold");
  doc.text(`+ ${p.yearly} AED / year`, x, planY + 150, {
    width: planW,
    align: "center",
  });
  doc.fillColor(subC).font("Helvetica").fontSize(8);
  doc.text("hosting & maintenance", x, planY + 165, {
    width: planW,
    align: "center",
  });

  doc.rect(x + 20, planY + 195, planW - 40, 1).fill(p.highlight ? "#333333" : "#E5E5E5");

  let fy = planY + 215;
  p.features.forEach((feat) => {
    doc.fillColor(ORANGE).font("Helvetica-Bold").fontSize(10);
    doc.text("✓", x + 18, fy);
    doc.fillColor(fgC).font("Helvetica").fontSize(9.5);
    doc.text(feat, x + 32, fy, { width: planW - 42, lineGap: 2 });
    fy = doc.y + 8;
  });
});

pageFooter(4);

// =============== PAGE 5 — PROCESS + WHY ME ===============
doc.addPage();
bg(WHITE);
orangeBar(MARGIN);
doc.fillColor(BLACK).font("Helvetica-Bold").fontSize(28);
doc.text("How it works.", MARGIN, MARGIN + 20);

const steps = [
  { n: "1", t: "Discovery Call (Free)", d: "30-minute call to understand your gym, your members, and your goals." },
  { n: "2", t: "Content Collection", d: "You send photos, trainer info, pricing, and any text. I handle the rest." },
  { n: "3", t: "Design & Build", d: "Your site is built using a proven template, branded for your gym. 3–7 days." },
  { n: "4", t: "Review & Revisions", d: "You review the live preview. We adjust anything you want changed." },
  { n: "5", t: "Launch", d: "Domain connected, email set up, site goes live to the public." },
  { n: "6", t: "Ongoing Support", d: "I keep your site running, secure, and updated as long as you stay subscribed." },
];

let sy = 200;
steps.forEach((s) => {
  doc.circle(MARGIN + 16, sy + 16, 16).fill(ORANGE);
  doc.fillColor(WHITE).font("Helvetica-Bold").fontSize(12);
  doc.text(s.n, MARGIN + 8, sy + 10, { width: 16, align: "center" });

  doc.fillColor(BLACK).font("Helvetica-Bold").fontSize(13);
  doc.text(s.t, MARGIN + 50, sy + 4);
  doc.fillColor("#555555").font("Helvetica").fontSize(10.5);
  doc.text(s.d, MARGIN + 50, doc.y + 2, { width: CONTENT_W - 60, lineGap: 2 });
  sy += 60;
});

// Why work with me
doc.rect(MARGIN, sy + 20, CONTENT_W, 130).fill(BLACK);
doc.fillColor(ORANGE).font("Helvetica-Bold").fontSize(11);
doc.text("WHY WORK WITH ME", MARGIN + 25, sy + 40, { characterSpacing: 3 });
doc.fillColor(WHITE).fontSize(15);
doc.text("Local. Fast. Honest pricing.", MARGIN + 25, sy + 60);
doc.fillColor("#BBBBBB").font("Helvetica").fontSize(10);
doc.text(
  "Based in the UAE. I speak your market. No hidden costs, no agency overhead, no long contracts. Just a clean, professional website that earns you members.",
  MARGIN + 25,
  sy + 85,
  { width: CONTENT_W - 50, lineGap: 3 },
);

pageFooter(5);

// =============== PAGE 6 — CONTACT / CTA ===============
doc.addPage();
bg(BLACK);
doc.rect(0, 0, PAGE_W, 8).fill(ORANGE);

doc.fillColor(ORANGE).font("Helvetica-Bold").fontSize(11);
doc.text("READY TO START?", MARGIN, 180, { characterSpacing: 4 });

doc.fillColor(WHITE).font("Helvetica-Bold").fontSize(48);
doc.text("Let's build", MARGIN, 220);
doc.fillColor(ORANGE).text("something great.", MARGIN, doc.y - 5);

doc.fillColor("#CCCCCC").font("Helvetica").fontSize(13);
doc.moveDown(1);
doc.text(
  "Book a free 30-minute discovery call. No pressure, no commitment. We'll talk about your gym and what would work best for you.",
  MARGIN,
  doc.y,
  { width: CONTENT_W - 80, lineGap: 4 },
);

// Contact box
const cy = 480;
doc.rect(MARGIN, cy, CONTENT_W, 180).fill(DARK);
doc.rect(MARGIN, cy, 6, 180).fill(ORANGE);

doc.fillColor(ORANGE).font("Helvetica-Bold").fontSize(10);
doc.text("CONTACT", MARGIN + 30, cy + 30, { characterSpacing: 3 });

const contacts = [
  { label: "WhatsApp", value: "Available on request" },
  { label: "Email", value: "Available on request" },
  { label: "Location", value: "Sharjah, United Arab Emirates" },
  { label: "Live Demo", value: "Available on request" },
];
let cyi = cy + 60;
contacts.forEach((c) => {
  doc.fillColor("#888888").font("Helvetica").fontSize(9);
  doc.text(c.label.toUpperCase(), MARGIN + 30, cyi, { characterSpacing: 2 });
  doc.fillColor(WHITE).font("Helvetica-Bold").fontSize(11);
  doc.text(c.value, MARGIN + 150, cyi - 1);
  cyi += 22;
});

doc.fillColor("#555555").font("Helvetica").fontSize(8);
doc.text("This proposal is valid for 30 days from the date issued.", MARGIN, PAGE_H - 50, {
  width: CONTENT_W,
  align: "center",
});

doc.rect(0, PAGE_H - 8, PAGE_W, 8).fill(ORANGE);

doc.end();

doc.on("end", () => {
  console.log(`✅ PDF generated: ${OUTPUT}`);
});
