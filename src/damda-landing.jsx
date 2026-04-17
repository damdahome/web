// Damda Landing Page — v1.0
// Last updated: 2026-04-10
// Brand compliance: strictly follows CLAUDE.md
//   - No pure white backgrounds (cotton / linen only)
//   - No CSS gradients (solid colors at low opacity + blur instead)
//   - No emoji (inline SVG icons only)
//   - Lora + Noto Serif KR for headings, Inter + Noto Sans KR for body
// Before each deploy: update the CONTACT constant with real phone / email / Calendly / Instagram.

import { useState } from "react";

// Brand tokens — strictly follows CLAUDE.md color palette
const BRAND = {
  sage: "#3D5A47",   // Primary — logo, headings, CTAs
  terra: "#C7956D",  // Secondary — accents, highlights
  linen: "#E8E0D6",  // Background accent — cards, secondary sections
  cotton: "#FAF7F3", // Main background (NEVER pure white)
  black: "#1A1A1A",  // Body text (NEVER pure black)
  muted: "#6B7B6E",  // Secondary text, captions
};

// Font stack — CLAUDE.md: Lora for EN headings, Noto Serif KR for Korean.
// Fonts loaded in index.html via Google Fonts.
const FONT = {
  serif: "'Lora', 'Noto Serif KR', Georgia, serif",
  sans: "'Inter', 'Noto Sans KR', -apple-system, 'Segoe UI', sans-serif",
};

// ---- Contact — all infrastructure confirmed as of 2026-04-17, ready to deploy ----
// Phone:     OpenPhone confirmed (D-021) — 778-200-0033
// Email:     Google Workspace active (D-022) — hello@damdahome.ca
// Instagram: @damda_ca confirmed (D-023) — franchise-scalable underscore pattern
// Calendly:  calendly.com/damda_ca confirmed (D-024) — aligned with Instagram handle
const CONTACT = {
  phone: "+17782000033",
  phoneDisplay: "(778) 200-0033",
  email: "hello@damdahome.ca",
  calendly: "https://calendly.com/damda_ca",
  instagram: "https://instagram.com/damda_ca",
  instagramHandle: "@damda_ca",
};

// V3 Serif ㄷ — the Damda mark (symbol).
// Renders the actual Noto Serif KR ㄷ glyph (weight 900) so the mark is an extension
// of the brand typography system rather than a separate asset.
function LogoMark({ size = 32, color = BRAND.sage }) {
  return (
    <span
      aria-hidden="true"
      style={{
        fontFamily: "'Noto Serif KR', serif",
        fontSize: size,
        fontWeight: 900,
        color: color,
        lineHeight: 1,
        display: "inline-block",
      }}
    >
      ㄷ
    </span>
  );
}

// Stacked logo lockup — ㄷ mark on top, DAMDA wordmark below.
// Used in Nav and Footer so viewers instantly read "that's the company's logo."
function LogoLockup({ markSize = 26, wordSize = 9, letterSpacing = 4, gap = 2, color = BRAND.sage, ariaLabel = "Damda" }) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1,
      }}
    >
      <LogoMark size={markSize} color={color} />
      <span
        style={{
          fontSize: wordSize,
          letterSpacing: letterSpacing,
          color: color,
          fontWeight: 700,
          marginTop: gap,
          paddingLeft: letterSpacing,
        }}
      >
        DAMDA
      </span>
    </div>
  );
}

// Minimal inline SVG icon set — Lucide style, single-color stroke.
// Replaces emoji per CLAUDE.md brand voice rules.
function Icon({ name, size = 24 }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (name) {
    case "package":
      return (
        <svg {...props}>
          <path d="M16.5 9.4l-9-5.19" />
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      );
    case "home":
      return (
        <svg {...props}>
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case "gift":
      return (
        <svg {...props}>
          <polyline points="20 12 20 22 4 22 4 12" />
          <rect width="20" height="5" x="2" y="7" />
          <line x1="12" y1="22" x2="12" y2="7" />
          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...props}>
          <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case "phone":
      return (
        <svg {...props}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case "mail":
      return (
        <svg {...props}>
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...props}>
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return null;
  }
}

function Nav({ scrollTo }) {
  const links = [
    ["Services", "services"],
    ["How It Works", "how"],
    ["For Realtors", "realtors"],
    ["About", "about"],
    ["Book", "book"],
  ];
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, backgroundColor: BRAND.cotton + "F0", backdropFilter: "blur(12px)", borderBottom: `1px solid ${BRAND.linen}` }}>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "10px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <LogoLockup markSize={30} wordSize={9} letterSpacing={4} gap={1} color={BRAND.sage} />
        <div className="nav-links" style={{ display: "flex", gap: 24, alignItems: "center" }}>
          {links.map(([label, id]) => (
            <a key={id} onClick={() => scrollTo(id)} style={{ fontSize: 13, color: id === "book" ? BRAND.cotton : BRAND.muted, cursor: "pointer", textDecoration: "none", fontWeight: id === "book" ? 600 : 400, backgroundColor: id === "book" ? BRAND.sage : "transparent", padding: id === "book" ? "8px 18px" : 0, borderRadius: id === "book" ? 8 : 0, transition: "color 0.2s" }}>{label}</a>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Hero({ scrollTo }) {
  return (
    <section style={{ minHeight: "90vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "120px 24px 80px", backgroundColor: BRAND.cotton, position: "relative", overflow: "hidden" }}>
      {/* Atmospheric blurred circles — solid colors only, no CSS gradients per CLAUDE.md */}
      <div aria-hidden="true" style={{ position: "absolute", top: "8%", right: "-8%", width: 440, height: 440, borderRadius: "50%", backgroundColor: BRAND.linen, opacity: 0.55, filter: "blur(90px)", pointerEvents: "none" }} />
      <div aria-hidden="true" style={{ position: "absolute", bottom: "2%", left: "-10%", width: 340, height: 340, borderRadius: "50%", backgroundColor: BRAND.terra, opacity: 0.13, filter: "blur(90px)", pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 13, letterSpacing: 4, color: BRAND.terra, marginBottom: 16, fontWeight: 500 }}>PREMIUM HOME SETUP · METRO VANCOUVER</div>
        <h1 style={{ fontFamily: FONT.serif, fontSize: "clamp(40px, 8vw, 64px)", color: BRAND.sage, lineHeight: 1.1, marginBottom: 20, fontWeight: 700 }}>
          Come home<br />to done.
        </h1>
        <p style={{ fontSize: 18, color: BRAND.black, maxWidth: 520, margin: "0 auto 10px", lineHeight: 1.6, fontWeight: 400 }}>
          The movers leave. We arrive. Every box opened, every room organized, all packing materials removed — your home, fully set up on night one.
        </p>
        <p style={{ fontSize: 14, color: BRAND.muted, maxWidth: 480, margin: "0 auto 40px", lineHeight: 1.6, fontStyle: "italic" }}>
          이사 첫날 밤, 박스 없이.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => scrollTo("book")} style={{ backgroundColor: BRAND.sage, color: BRAND.cotton, border: "none", padding: "16px 36px", borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: "pointer", transition: "transform 0.2s", boxShadow: `0 4px 20px ${BRAND.sage}30` }}>
            Book a Free Consultation
          </button>
          <button onClick={() => scrollTo("how")} style={{ backgroundColor: "transparent", color: BRAND.sage, border: `2px solid ${BRAND.sage}30`, padding: "14px 32px", borderRadius: 12, fontSize: 15, fontWeight: 500, cursor: "pointer" }}>
            How It Works
          </button>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const items = [
    {
      icon: "package",
      title: "Fresh Start Unpack",
      titleKr: "새 집 셋업",
      desc: "Full unpacking + Korean-style organization of your new home. Kitchen zoned by usage frequency. Closets sorted by category. Pantry labeled. All boxes and packing materials removed.",
      price: "From $1,150",
    },
    {
      icon: "home",
      title: "K-NEST Organizing",
      titleKr: "정리수납",
      desc: "Not moving? We transform your existing spaces. Kitchen, closets, pantry, garage, home office — organized with systems designed for how you actually live.",
      price: "From $850",
    },
    {
      icon: "gift",
      title: "Realtor Closing Gift",
      titleKr: "리얼터 선물",
      desc: "Give your clients the gift they'll never forget. Tiered packages from a single-room welcome touch to full home setup. The closing gift that generates referrals.",
      price: "From $400",
    },
  ];

  return (
    <section id="services" style={{ padding: "80px 24px", backgroundColor: BRAND.cotton }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 12, letterSpacing: 4, color: BRAND.terra, marginBottom: 8, fontWeight: 500 }}>SERVICES</div>
          <h2 style={{ fontFamily: FONT.serif, fontSize: 32, color: BRAND.sage, marginBottom: 6 }}>Home, fully set up</h2>
          <div style={{ fontFamily: FONT.serif, fontSize: 14, color: BRAND.terra, marginBottom: 14, fontStyle: "italic" }}>새 집에 삶을 담다</div>
          <p style={{ color: BRAND.muted, fontSize: 15, maxWidth: 500, margin: "0 auto" }}>We don't just unpack boxes. We fill your home with the feeling of home.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          {items.map((item, i) => (
            <div key={i} style={{ backgroundColor: BRAND.linen, borderRadius: 16, padding: 28, border: `1px solid ${BRAND.linen}`, transition: "transform 0.2s, box-shadow 0.2s" }}>
              <div style={{ marginBottom: 14, color: BRAND.sage }}>
                <Icon name={item.icon} size={32} />
              </div>
              <h3 style={{ fontFamily: FONT.serif, fontSize: 20, color: BRAND.sage, marginBottom: 4 }}>{item.title}</h3>
              <div style={{ fontSize: 13, color: BRAND.terra, marginBottom: 12 }}>{item.titleKr}</div>
              <p style={{ fontSize: 14, color: BRAND.muted, lineHeight: 1.7, marginBottom: 16 }}>{item.desc}</p>
              <div style={{ fontSize: 15, fontWeight: 600, color: BRAND.sage }}>{item.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { num: "01", title: "Book a Consultation", titleKr: "상담 예약", desc: "Quick 15-minute call or video chat. Tell us about your home and your move timeline." },
    { num: "02", title: "We Plan Your Setup", titleKr: "맞춤 설계", desc: "Based on your home size and needs, we create a custom plan and confirm your flat-rate price. No surprises." },
    { num: "03", title: "Movers Leave, We Arrive", titleKr: "이사업체 출발, 담다 도착", desc: "After the movers finish delivering, our trained crew arrives with all supplies and gets to work." },
    { num: "04", title: "Come Home to Done", titleKr: "첫날밤, 완벽한 집", desc: "Return that evening to a fully organized, box-free home. Kitchen works. Closets are set. Life starts." },
  ];

  return (
    <section id="how" style={{ padding: "80px 24px", backgroundColor: BRAND.cotton, borderTop: `1px solid ${BRAND.linen}` }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 12, letterSpacing: 4, color: BRAND.terra, marginBottom: 8, fontWeight: 500 }}>HOW IT WORKS</div>
          <h2 style={{ fontFamily: FONT.serif, fontSize: 32, color: BRAND.sage }}>Four steps to home</h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {steps.map((step, i) => (
            <div key={i} style={{ display: "flex", gap: 20, padding: "24px 0", borderBottom: i < steps.length - 1 ? `1px solid ${BRAND.linen}` : "none" }}>
              <div style={{ fontFamily: FONT.serif, fontSize: 32, color: BRAND.terra, fontWeight: 700, opacity: 0.4, minWidth: 48 }}>{step.num}</div>
              <div>
                <h3 style={{ fontSize: 17, fontWeight: 600, color: BRAND.sage, marginBottom: 2 }}>{step.title}</h3>
                <div style={{ fontSize: 12, color: BRAND.terra, marginBottom: 8 }}>{step.titleKr}</div>
                <p style={{ fontSize: 14, color: BRAND.muted, lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Realtors() {
  const tiers = [
    {
      name: "Welcome Touch",
      price: "$400",
      includes: [
        "Primary bedroom closet fully unpacked and organized by category",
        "Primary bathroom set up — products placed, toiletries zoned, towels folded",
        "Bed made fresh with the client's own linens",
        "All packing materials removed from both rooms",
      ],
      best: "The \"sleep well tonight\" gift · Repeat buyers who know unpacking is the worst part · Clients skipping a hotel on move night",
    },
    {
      name: "Culinary Reset",
      price: "$750",
      includes: [
        "Every cabinet wiped clean before anything goes in",
        "Full kitchen unpacked: cookware, dishes, small appliances",
        "Pantry zoned by frequency (daily · weekly · occasional)",
        "Fridge and freezer organized around how the client actually cooks",
        "Coffee station ready for morning one",
      ],
      best: "Clients who live in their kitchen · Dinner-party hosts · Families with hundreds of kitchen items · Anyone saying \"just get my kitchen working\"",
      featured: true,
    },
    {
      name: "Executive Arrival",
      price: "$1,400",
      includes: [
        "Everything in Culinary Reset, plus:",
        "Primary bedroom and closet fully set up",
        "Primary bathroom fully set up",
        "Main living area made functional — seating, side tables, key items accessible",
        "Before/After photo set delivered as a client keepsake",
      ],
      best: "Too-busy-to-unpack clients · Senior downsizers · Out-of-town buyers arriving same-day · High-touch VIP gifts where first impression matters most",
    },
  ];

  return (
    <section id="realtors" style={{ padding: "80px 24px", backgroundColor: BRAND.sage }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 12, letterSpacing: 4, color: BRAND.terra, marginBottom: 8, fontWeight: 500 }}>FOR REALTORS</div>
          <h2 style={{ fontFamily: FONT.serif, fontSize: 32, color: BRAND.cotton, marginBottom: 12 }}>The closing gift they'll<br />actually tell friends about</h2>
          <p style={{ color: BRAND.linen, fontSize: 15, maxWidth: 500, margin: "0 auto" }}>
            Wine is forgotten in a week. This experience is remembered every time they open their kitchen.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, alignItems: "stretch" }}>
          {tiers.map((tier, i) => (
            <div key={i} style={{ backgroundColor: tier.featured ? BRAND.cotton : "transparent", borderRadius: 16, padding: 28, border: tier.featured ? "none" : `1px solid ${BRAND.muted}50`, transform: tier.featured ? "scale(1.02)" : "none", boxShadow: tier.featured ? `0 8px 32px rgba(0,0,0,0.18)` : "none", display: "flex", flexDirection: "column" }}>
              {tier.featured && <div style={{ fontSize: 10, letterSpacing: 2, color: BRAND.terra, fontWeight: 600, marginBottom: 10 }}>MOST POPULAR</div>}
              <h3 style={{ fontFamily: FONT.serif, fontSize: 22, color: tier.featured ? BRAND.sage : BRAND.cotton, marginBottom: 4 }}>{tier.name}</h3>
              <div style={{ fontSize: 26, fontWeight: 700, color: tier.featured ? BRAND.sage : BRAND.terra, marginBottom: 16 }}>{tier.price}</div>
              <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 600, color: tier.featured ? BRAND.muted : BRAND.linen, marginBottom: 10, textTransform: "uppercase" }}>What's included</div>
              <ul style={{ listStyle: "none", padding: 0, marginBottom: 20, flex: 1 }}>
                {tier.includes.map((item, j) => (
                  <li key={j} style={{ fontSize: 13.5, color: tier.featured ? BRAND.black : BRAND.cotton, lineHeight: 1.65, paddingLeft: 16, position: "relative", marginBottom: 8 }}>
                    <span style={{ position: "absolute", left: 0, top: 0, color: tier.featured ? BRAND.terra : BRAND.terra, fontWeight: 700 }}>·</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div style={{ paddingTop: 14, borderTop: `1px solid ${tier.featured ? BRAND.linen : BRAND.muted + "40"}` }}>
                <div style={{ fontSize: 10, letterSpacing: 3, fontWeight: 600, color: BRAND.terra, marginBottom: 6, textTransform: "uppercase" }}>Best for</div>
                <div style={{ fontSize: 12.5, color: tier.featured ? BRAND.muted : BRAND.linen, lineHeight: 1.6 }}>{tier.best}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <p style={{ color: BRAND.linen, fontSize: 14, marginBottom: 16 }}>
            Partner agents get priority booking + co-branded Before/After photos for your marketing.
          </p>
          <a href={`mailto:${CONTACT.email}?subject=Realtor%20Partnership%20Inquiry`} style={{ display: "inline-block", backgroundColor: BRAND.terra, color: BRAND.cotton, padding: "14px 32px", borderRadius: 12, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>
            Partner With Us
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={{ padding: "80px 24px", backgroundColor: BRAND.cotton }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 12, letterSpacing: 4, color: BRAND.terra, marginBottom: 8, fontWeight: 500 }}>WHY KOREAN-STYLE?</div>
          <h2 style={{ fontFamily: FONT.serif, fontSize: 32, color: BRAND.sage, marginBottom: 6 }}>This is the norm in Korea</h2>
          <div style={{ fontFamily: FONT.serif, fontSize: 14, color: BRAND.terra, fontStyle: "italic" }}>한국에서는 이게 당연합니다</div>
        </div>

        <div style={{ backgroundColor: BRAND.linen, borderRadius: 16, padding: 32, marginBottom: 24, borderLeft: `4px solid ${BRAND.terra}` }}>
          <p style={{ fontSize: 16, color: BRAND.black, lineHeight: 1.8, marginBottom: 16 }}>
            In Korea, when you move, a professional crew comes in and sets up your entire home. They organize your kitchen by how often you use each item. They arrange your closets by season and category. By evening, you're living in a fully set up home. No boxes. First night.
          </p>
          <p style={{ fontSize: 16, color: BRAND.black, lineHeight: 1.8 }}>
            That doesn't exist in Canada. Movers drop your stuff and leave. You live in boxes for weeks. <strong style={{ color: BRAND.sage }}>We're bringing the Korean standard to Vancouver.</strong>
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {[
            { label: "Insured & Bonded", desc: "$2M Commercial General Liability" },
            { label: "Background Checked", desc: "Every crew member verified" },
            { label: "Trained Professionals", desc: "40-hour onboarding program" },
            { label: "Shoe Covers · Always", desc: "Every home. Every crew. Every time." },
            { label: "Walk-Through Promise", desc: "We leave only when you approve" },
            { label: "Eco-Friendly", desc: "Non-toxic, sustainable products" },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: "center", padding: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: BRAND.sage, marginBottom: 4 }}>{item.label}</div>
              <div style={{ fontSize: 12, color: BRAND.muted }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  return (
    <section id="book" style={{ padding: "80px 24px", backgroundColor: BRAND.cotton, borderTop: `1px solid ${BRAND.linen}` }}>
      <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontSize: 12, letterSpacing: 4, color: BRAND.terra, marginBottom: 8, fontWeight: 500 }}>READY?</div>
        <h2 style={{ fontFamily: FONT.serif, fontSize: 36, color: BRAND.sage, marginBottom: 12 }}>
          Let's set up your home
        </h2>
        <p style={{ color: BRAND.muted, fontSize: 15, marginBottom: 32, lineHeight: 1.7 }}>
          Book a free 15-minute consultation. We'll learn about your space, your timeline, and give you a flat-rate quote with no surprises.
        </p>

        <div style={{ backgroundColor: BRAND.linen, borderRadius: 20, padding: 32, marginBottom: 24 }}>
          <div style={{ marginBottom: 24 }}>
            <a href={CONTACT.calendly} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10, backgroundColor: BRAND.sage, color: BRAND.cotton, padding: "18px 36px", borderRadius: 12, fontSize: 16, fontWeight: 600, textDecoration: "none", boxShadow: `0 4px 20px ${BRAND.sage}30` }}>
              <Icon name="calendar" size={20} />
              Book Free Consultation
            </a>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <div style={{ flex: 1, height: 1, backgroundColor: BRAND.cotton }} />
            <span style={{ fontSize: 12, color: BRAND.muted }}>or contact directly</span>
            <div style={{ flex: 1, height: 1, backgroundColor: BRAND.cotton }} />
          </div>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href={`tel:${CONTACT.phone}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 10, backgroundColor: BRAND.cotton, textDecoration: "none", color: BRAND.sage, fontSize: 14, fontWeight: 500 }}>
              <Icon name="phone" size={16} />
              {CONTACT.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 10, backgroundColor: BRAND.cotton, textDecoration: "none", color: BRAND.sage, fontSize: 14 }}>
              <Icon name="mail" size={16} />
              {CONTACT.email}
            </a>
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 10, backgroundColor: BRAND.cotton, textDecoration: "none", color: BRAND.sage, fontSize: 14 }}>
              <Icon name="instagram" size={16} />
              {CONTACT.instagramHandle}
            </a>
          </div>
        </div>

        <div style={{ fontSize: 13, color: BRAND.muted }}>
          Serving Metro Vancouver · Langley · Surrey · Burnaby · Coquitlam · Vancouver
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ padding: "48px 24px", backgroundColor: BRAND.sage, textAlign: "center" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
        <LogoLockup markSize={42} wordSize={11} letterSpacing={5} gap={4} color={BRAND.cotton} />
      </div>
      <p style={{ fontSize: 13, color: BRAND.linen, marginBottom: 4 }}>새 집에 삶을 담다</p>
      <p style={{ fontSize: 13, color: BRAND.linen, marginBottom: 16 }}>Premium Home Setup & Organization · Metro Vancouver</p>
      <div style={{ fontSize: 11, color: BRAND.muted }}>
        © 2026 Damda Home Services Ltd. · Insured & Bonded · All rights reserved
      </div>
    </footer>
  );
}

export default function App() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: FONT.sans, color: BRAND.black, WebkitFontSmoothing: "antialiased", backgroundColor: BRAND.cotton }}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body {
          background-color: ${BRAND.cotton};
          color: ${BRAND.black};
          font-family: ${FONT.sans};
        }
        html { scroll-behavior: smooth; }
        a:hover { opacity: 0.85; }
        button:hover { opacity: 0.9; transform: translateY(-1px); }
        @media (max-width: 768px) {
          .nav-links a:not(:last-child) { display: none !important; }
        }
      `}</style>
      <Nav scrollTo={scrollTo} />
      <Hero scrollTo={scrollTo} />
      <Services />
      <HowItWorks />
      <Realtors />
      <About />
      <Booking />
      <Footer />
    </div>
  );
}
