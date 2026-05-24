import { Link } from 'react-router-dom';
import { MdLocalPharmacy } from 'react-icons/md';
import { FiBox, FiShoppingCart, FiAlertCircle, FiPieChart, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { useEffect, useRef, useState } from 'react';


const S = {
  root: {
    fontFamily: "'Outfit', 'Segoe UI', sans-serif",
    background: '#f8faf9',
    color: '#1a2620',
    minHeight: '100vh',
    overflowX: 'hidden',
  },

  /* NAV */
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 50,
    background: 'rgba(248,250,249,0.85)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(15,110,86,0.1)',
    padding: '0 2rem',
    height: '64px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: 800,
    fontSize: '1.2rem',
    color: '#0f6e56',
    letterSpacing: '-0.03em',
    textDecoration: 'none',
  },
  navLinks: { display: 'flex', alignItems: 'center', gap: '12px' },
  navLogin: {
    fontSize: '0.875rem',
    fontWeight: 500,
    color: '#4a6358',
    textDecoration: 'none',
    padding: '8px 16px',
    borderRadius: '8px',
    transition: 'background 0.2s',
  },
  navCta: {
    fontSize: '0.875rem',
    fontWeight: 600,
    color: '#fff',
    background: 'linear-gradient(135deg, #0f6e56 0%, #1d9e75 100%)',
    textDecoration: 'none',
    padding: '9px 20px',
    borderRadius: '10px',
    boxShadow: '0 2px 12px rgba(15,110,86,0.3)',
    transition: 'opacity 0.2s, transform 0.15s',
  },

  /* HERO */
  hero: {
    background: 'linear-gradient(160deg, #04342c 0%, #0f6e56 55%, #085041 100%)',
    padding: '5rem 2rem 0',
    overflow: 'hidden',
    position: 'relative',
  },
  heroGlow: {
    position: 'absolute',
    top: '-80px',
    right: '-80px',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(29,158,117,0.25) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  heroGlow2: {
    position: 'absolute',
    bottom: '80px',
    left: '-60px',
    width: '350px',
    height: '350px',
    background: 'radial-gradient(circle, rgba(29,158,117,0.15) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  heroInner: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: '3rem',
  },
  heroCopy: { flex: '1', paddingBottom: '4rem' },
  heroBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    background: 'rgba(29,158,117,0.2)',
    border: '1px solid rgba(29,158,117,0.4)',
    color: '#9fe1cb',
    fontSize: '0.75rem',
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    padding: '5px 14px',
    borderRadius: '100px',
    marginBottom: '1.5rem',
  },
  heroBadgeDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: '#1d9e75',
    animation: 'pulse 2s infinite',
  },
  heroH1: {
    fontSize: 'clamp(2.4rem, 5vw, 4rem)',
    fontWeight: 800,
    color: '#fff',
    lineHeight: 1.08,
    letterSpacing: '-0.04em',
    margin: '0 0 1.25rem',
  },
  heroAccent: {
    background: 'linear-gradient(90deg, #5dcaa5, #9fe1cb)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  heroSub: {
    fontSize: '1.05rem',
    color: 'rgba(255,255,255,0.65)',
    lineHeight: 1.7,
    marginBottom: '2.25rem',
    maxWidth: '440px',
  },
  heroActions: { display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' },
  heroPrimary: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: '#1d9e75',
    color: '#fff',
    fontWeight: 700,
    fontSize: '0.95rem',
    padding: '14px 28px',
    borderRadius: '12px',
    textDecoration: 'none',
    boxShadow: '0 4px 20px rgba(29,158,117,0.45)',
    transition: 'transform 0.15s, box-shadow 0.15s',
  },
  heroSecondary: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.2)',
    color: 'rgba(255,255,255,0.85)',
    fontWeight: 600,
    fontSize: '0.95rem',
    padding: '13px 24px',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  heroTrustRow: {
    marginTop: '2rem',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    flexWrap: 'wrap',
  },
  heroTrustItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: 'rgba(255,255,255,0.5)',
    fontSize: '0.8rem',
  },

  /* HERO CARD MOCKUP */
  heroCard: {
    flex: '0 0 420px',
    alignSelf: 'flex-end',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '20px 20px 0 0',
    padding: '1.5rem',
    backdropFilter: 'blur(8px)',
    transform: 'translateY(0)',
  },
  heroCardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.25rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
  },
  heroCardTitle: { color: 'rgba(255,255,255,0.9)', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '-0.01em' },
  heroCardSub: { color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', marginTop: '2px' },
  heroCardBadge: {
    background: 'rgba(29,158,117,0.25)',
    color: '#5dcaa5',
    fontSize: '0.72rem',
    fontWeight: 600,
    padding: '4px 10px',
    borderRadius: '6px',
  },
  heroStats: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '1rem' },
  heroStatCard: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '12px',
    padding: '14px',
  },
  heroStatLabel: { color: 'rgba(255,255,255,0.45)', fontSize: '0.7rem', fontWeight: 500, marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.06em' },
  heroStatValue: { color: '#fff', fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.03em' },
  heroStatChange: { color: '#5dcaa5', fontSize: '0.7rem', fontWeight: 600, marginTop: '2px' },
  heroStatAlert: { color: '#f09595', fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.03em' },
  heroRows: { display: 'flex', flexDirection: 'column', gap: '8px' },
  heroRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 12px',
    background: 'rgba(255,255,255,0.04)',
    borderRadius: '10px',
    border: '1px solid rgba(255,255,255,0.06)',
  },
  heroRowLeft: { display: 'flex', alignItems: 'center', gap: '10px' },
  heroRowIcon: {
    width: '32px',
    height: '32px',
    background: 'rgba(29,158,117,0.15)',
    border: '1px solid rgba(29,158,117,0.2)',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroRowName: { color: 'rgba(255,255,255,0.75)', fontSize: '0.8rem', fontWeight: 500 },
  heroRowSku: { color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem' },
  heroRowBadge: {
    fontSize: '0.68rem',
    fontWeight: 600,
    padding: '3px 8px',
    borderRadius: '5px',
  },

  /* SOCIAL PROOF STRIP */
  strip: {
    background: '#fff',
    borderBottom: '1px solid rgba(15,110,86,0.1)',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'center',
    gap: '3rem',
    flexWrap: 'wrap',
  },
  stripItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#4a6358',
    fontSize: '0.82rem',
    fontWeight: 500,
  },
  stripNum: { fontWeight: 800, color: '#0f6e56', fontSize: '1rem' },

  /* FEATURES */
  features: { padding: '5rem 2rem', background: '#f8faf9' },
  featuresInner: { maxWidth: '1200px', margin: '0 auto' },
  sectionLabel: {
    display: 'inline-block',
    color: '#0f6e56',
    fontWeight: 700,
    fontSize: '0.75rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    marginBottom: '0.75rem',
  },
  sectionH2: {
    fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
    fontWeight: 800,
    color: '#0d1f18',
    letterSpacing: '-0.03em',
    lineHeight: 1.15,
    marginBottom: '0.75rem',
    margin: '0 0 0.75rem',
  },
  sectionSub: {
    color: '#5a7a6a',
    fontSize: '1rem',
    lineHeight: 1.7,
    maxWidth: '480px',
    margin: '0 0 3rem',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '1.25rem',
  },
  featureCard: {
    background: '#fff',
    border: '1px solid rgba(15,110,86,0.1)',
    borderRadius: '16px',
    padding: '1.75rem',
    transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
    cursor: 'default',
  },
  featureIcon: {
    width: '48px',
    height: '48px',
    background: 'linear-gradient(135deg, #e1f5ee 0%, #9fe1cb 100%)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1.25rem',
    color: '#0f6e56',
    fontSize: '1.2rem',
  },
  featureH3: { fontSize: '1.05rem', fontWeight: 700, color: '#0d1f18', letterSpacing: '-0.02em', marginBottom: '0.5rem' },
  featureDesc: { fontSize: '0.875rem', color: '#5a7a6a', lineHeight: 1.65 },
  featureTag: {
    display: 'inline-block',
    marginTop: '1rem',
    fontSize: '0.72rem',
    fontWeight: 700,
    color: '#0f6e56',
    background: '#e1f5ee',
    padding: '3px 10px',
    borderRadius: '5px',
    letterSpacing: '0.04em',
  },

  /* HOW IT WORKS */
  how: { padding: '5rem 2rem', background: '#fff' },
  howInner: { maxWidth: '1200px', margin: '0 auto' },
  howGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    position: 'relative',
  },
  howCard: {
    background: '#f8faf9',
    border: '1px solid rgba(15,110,86,0.1)',
    borderRadius: '16px',
    padding: '2rem',
    position: 'relative',
    overflow: 'hidden',
  },
  howNumber: {
    position: 'absolute',
    top: '1.25rem',
    right: '1.5rem',
    fontSize: '5rem',
    fontWeight: 900,
    color: 'rgba(15,110,86,0.06)',
    lineHeight: 1,
    letterSpacing: '-0.05em',
    userSelect: 'none',
  },
  howStep: {
    width: '36px',
    height: '36px',
    background: 'linear-gradient(135deg, #0f6e56, #1d9e75)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontWeight: 800,
    fontSize: '0.85rem',
    marginBottom: '1rem',
    boxShadow: '0 4px 12px rgba(15,110,86,0.3)',
  },
  howTitle: { fontSize: '1.1rem', fontWeight: 700, color: '#0d1f18', letterSpacing: '-0.02em', marginBottom: '0.5rem' },
  howDesc: { fontSize: '0.875rem', color: '#5a7a6a', lineHeight: 1.7 },

  /* CTA BANNER */
  cta: {
    background: 'linear-gradient(135deg, #04342c 0%, #0f6e56 100%)',
    padding: '4rem 2rem',
    position: 'relative',
    overflow: 'hidden',
  },
  ctaGlow: {
    position: 'absolute',
    top: '-50%',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '700px',
    height: '400px',
    background: 'radial-gradient(ellipse, rgba(29,158,117,0.3) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  ctaInner: {
    maxWidth: '650px',
    margin: '0 auto',
    textAlign: 'center',
    position: 'relative',
  },
  ctaH2: {
    fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
    fontWeight: 800,
    color: '#fff',
    letterSpacing: '-0.04em',
    lineHeight: 1.1,
    marginBottom: '1rem',
  },
  ctaSub: { color: 'rgba(255,255,255,0.6)', fontSize: '1rem', lineHeight: 1.65, marginBottom: '2rem' },
  ctaBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: '#fff',
    color: '#0f6e56',
    fontWeight: 800,
    fontSize: '0.95rem',
    padding: '15px 32px',
    borderRadius: '12px',
    textDecoration: 'none',
    boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
    transition: 'transform 0.15s',
  },

  /* FOOTER */
  footer: {
    background: '#04342c',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
  },
  footerLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: 800,
    fontSize: '1rem',
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: '-0.02em',
  },
  footerLinks: { display: 'flex', gap: '1.5rem' },
  footerLink: { color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem', textDecoration: 'none' },
  footerCopy: { color: 'rgba(255,255,255,0.25)', fontSize: '0.78rem' },
};

/* ─── Row data for hero mockup ──────────────────────────────────────────── */
const rows = [
  { name: 'Amoxicillin 500mg', sku: 'MED-0021', stock: 142, status: 'In Stock', ok: true },
  { name: 'Paracetamol 650mg', sku: 'MED-0034', stock: 8, status: 'Low Stock', ok: false },
  { name: 'Cetirizine 10mg', sku: 'MED-0056', stock: 67, status: 'In Stock', ok: true },
];

/* ─── Animated counter ──────────────────────────────────────────────────── */
function useCounter(target, duration = 1200) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = null;
        const step = (ts) => {
          if (!start) start = ts;
          const p = Math.min((ts - start) / duration, 1);
          setVal(Math.floor(p * target));
          if (p < 1) requestAnimationFrame(step);
          else setVal(target);
        };
        requestAnimationFrame(step);
        observer.disconnect();
      }
    }, { threshold: 0.4 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);
  return [val, ref];
}

/* ─── Feature data ──────────────────────────────────────────────────────── */
const features = [
  { icon: <FiBox />, title: 'Smart Inventory', desc: 'Track stock levels, batch IDs, and expiry dates. Automated reorder triggers keep shelves full without manual counting.', tag: 'Core Module' },
  { icon: <FiShoppingCart />, title: 'Sales & Billing', desc: 'Fast POS checkout with itemized invoices, discount support, and printable receipts. Fully GST-ready.', tag: 'Core Module' },
  { icon: <FiAlertCircle />, title: 'Alerts & Monitoring', desc: 'Real-time notifications for low-stock thresholds and near-expiry batches — before they become a problem.', tag: 'Core Module' },
  { icon: <FiPieChart />, title: 'Analytics Dashboard', desc: 'Daily revenue charts, top-selling medicines, margin tracking, and exportable reports for informed decisions.', tag: 'Core Module' },
];

const steps = [
  { step: '1', title: 'Add Your Medicines', desc: 'Upload inventory with batch numbers, supplier details, expiry dates, and MRP in one clean form.' },
  { step: '2', title: 'Generate Bills', desc: 'Scan or search medicines at the POS, apply discounts, and generate GST invoices instantly.' },
  { step: '3', title: 'Track & Act on Alerts', desc: 'The system watches expiry and stock levels 24/7 and notifies you so you can respond before it\'s urgent.' },
];

/* ─── Main component ─────────────────────────────────────────────────────── */
const LandingPage = () => {
  const [pharmaciesCount, pharmaciesRef] = useCounter(1200);
  const [billsCount, billsRef] = useCounter(500000);
  const [uptimeCount, uptimeRef] = useCounter(99);

  return (
    <>
      {/* Outfit font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap');
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .hero-copy { animation: fadeUp 0.7s ease both; }
        .hero-card { animation: fadeUp 0.7s 0.2s ease both; }
        .feature-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(15,110,86,0.12); border-color: rgba(15,110,86,0.25) !important; }
        .cta-btn:hover { transform: scale(1.03); }
        .hero-primary:hover { transform: scale(1.02); box-shadow: 0 6px 28px rgba(29,158,117,0.55) !important; }
      `}</style>

      <div style={S.root}>

        {/* NAV */}
        <nav style={S.nav}>
          <a href="/" style={S.navLogo}>
            <MdLocalPharmacy style={{ fontSize: '1.4rem' }} />
            PharmaSmart
          </a>
          <div style={S.navLinks}>
            <Link to="/login" style={S.navLogin}>Login</Link>
            <Link to="/dashboard" style={S.navCta} className="cta-btn">Get Started</Link>
          </div>
        </nav>

        {/* HERO */}
        <section style={S.hero}>
          <div style={S.heroGlow} />
          <div style={S.heroGlow2} />
          <div style={{ ...S.heroInner, flexWrap: 'wrap' }}>

            {/* Copy */}
            <div style={S.heroCopy} className="hero-copy">
              <div style={S.heroBadge}>
                <span style={S.heroBadgeDot} />
                Intelligent Pharmacy Platform
              </div>
              <h1 style={S.heroH1}>
                Run your pharmacy<br />
                <span style={S.heroAccent}>smarter, faster.</span>
              </h1>
              <p style={S.heroSub}>
                One unified system for inventory, billing, and analytics — designed specifically for modern pharmacies that want to stop firefighting and start scaling.
              </p>
              <div style={S.heroActions}>
                <Link to="/dashboard" style={S.heroPrimary} className="hero-primary">
                  Get Started Free <FiArrowRight />
                </Link>
                <button style={S.heroSecondary}>View Demo</button>
              </div>
              <div style={S.heroTrustRow}>
                {['No credit card required', 'Free during beta', 'Setup in minutes'].map((t) => (
                  <span key={t} style={S.heroTrustItem}>
                    <FiCheckCircle style={{ color: '#5dcaa5', fontSize: '0.9rem' }} />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Mockup card */}
            <div style={S.heroCard} className="hero-card">
              <div style={S.heroCardHeader}>
                <div>
                  <div style={S.heroCardTitle}>Inventory Overview</div>
                  <div style={S.heroCardSub}>Updated just now</div>
                </div>
                <div style={S.heroCardBadge}>Live</div>
              </div>

              <div style={S.heroStats}>
                <div style={S.heroStatCard}>
                  <div style={S.heroStatLabel}>Today's Sales</div>
                  <div style={S.heroStatValue}>₹18,450</div>
                  <div style={S.heroStatChange}>↑ 12% vs yesterday</div>
                </div>
                <div style={S.heroStatCard}>
                  <div style={S.heroStatLabel}>Low Stock</div>
                  <div style={S.heroStatAlert}>8 Items</div>
                  <div style={{ ...S.heroStatChange, color: '#f09595' }}>Needs action</div>
                </div>
              </div>

              <div style={S.heroRows}>
                {rows.map((r) => (
                  <div key={r.sku} style={S.heroRow}>
                    <div style={S.heroRowLeft}>
                      <div style={S.heroRowIcon}>
                        <FiBox style={{ color: '#5dcaa5', fontSize: '0.85rem' }} />
                      </div>
                      <div>
                        <div style={S.heroRowName}>{r.name}</div>
                        <div style={S.heroRowSku}>{r.sku} · Qty {r.stock}</div>
                      </div>
                    </div>
                    <span style={{
                      ...S.heroRowBadge,
                      background: r.ok ? 'rgba(29,158,117,0.15)' : 'rgba(240,149,149,0.15)',
                      color: r.ok ? '#5dcaa5' : '#f09595',
                    }}>
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SOCIAL PROOF STRIP */}
        <div style={S.strip}>
          <div style={S.stripItem} ref={pharmaciesRef}>
            <span style={S.stripNum}>{pharmaciesCount.toLocaleString()}+</span> Pharmacies Onboarded
          </div>
          <div style={S.stripItem} ref={billsRef}>
            <span style={S.stripNum}>{(billsCount / 1000).toFixed(0)}K+</span> Bills Generated
          </div>
          <div style={S.stripItem} ref={uptimeRef}>
            <span style={S.stripNum}>{uptimeCount}%</span> Uptime SLA
          </div>
          <div style={S.stripItem}>
            <span style={S.stripNum}>6</span> Core Modules
          </div>
        </div>

        {/* FEATURES */}
        <section style={S.features}>
          <div style={S.featuresInner}>
            <span style={S.sectionLabel}>What's Inside</span>
            <h2 style={S.sectionH2}>Everything your pharmacy needs</h2>
            <p style={S.sectionSub}>
              Four integrated modules working as one — no juggling separate tools or spreadsheets.
            </p>
            <div style={S.featuresGrid}>
              {features.map((f) => (
                <div key={f.title} style={S.featureCard} className="feature-card">
                  <div style={S.featureIcon}>{f.icon}</div>
                  <h3 style={S.featureH3}>{f.title}</h3>
                  <p style={S.featureDesc}>{f.desc}</p>
                  <span style={S.featureTag}>{f.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section style={S.how}>
          <div style={S.howInner}>
            <span style={S.sectionLabel}>How It Works</span>
            <h2 style={{ ...S.sectionH2, marginBottom: '0.75rem' }}>Up and running in three steps</h2>
            <p style={S.sectionSub}>No lengthy onboarding. No confusing setup. Get your pharmacy live in an afternoon.</p>
            <div style={S.howGrid}>
              {steps.map((s) => (
                <div key={s.step} style={S.howCard}>
                  <div style={S.howNumber}>{s.step}</div>
                  <div style={S.howStep}>{s.step}</div>
                  <h3 style={S.howTitle}>{s.title}</h3>
                  <p style={S.howDesc}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section style={S.cta}>
          <div style={S.ctaGlow} />
          <div style={S.ctaInner}>
            <h2 style={S.ctaH2}>Ready to modernize your pharmacy?</h2>
            <p style={S.ctaSub}>
              Join pharmacies already using PharmaSmart to reduce errors, cut manual work, and serve patients faster.
            </p>
            <Link to="/dashboard" style={S.ctaBtn} className="cta-btn">
              Start for Free <FiArrowRight />
            </Link>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={S.footer}>
          <div style={S.footerLogo}>
            <MdLocalPharmacy />
            PharmaSmart
          </div>
          <div style={S.footerLinks}>
            {['Privacy', 'Terms', 'Contact'].map((l) => (
              <a key={l} href="#" style={S.footerLink}>{l}</a>
            ))}
          </div>
          <p style={S.footerCopy}>&copy; {new Date().getFullYear()} PharmaSmart. All rights reserved.</p>
        </footer>

      </div>
    </>
  );
};

export default LandingPage;