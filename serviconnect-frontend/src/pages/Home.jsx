import { useNavigate } from 'react-router-dom';
import bgImage from '../assets/image5.png';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --navy:     #0d1117;
    --navy2:    #161b27;
    --navy3:    #1e2438;
    --blue:     #2563eb;
    --blue2:    #60a5fa;
    --bordeaux: #8b1a3a;
    --bordeaux2:#c0274f;
    --white:    #e8edf5;
    --muted:    #6b7a99;
    --border:   rgba(37,99,235,0.18);
    --borderB:  rgba(139,26,58,0.25);
  }

  html { scroll-behavior: smooth; }
  body { background: var(--navy); color: var(--white); font-family: 'DM Sans', sans-serif; overflow-x: hidden; }

  @keyframes fadeUp   { from { opacity:0; transform:translateY(32px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
  @keyframes float    { 0%,100%{ transform:translateY(0);    } 50%{ transform:translateY(-12px); } }
  @keyframes pulse    { 0%,100%{ opacity:.4; transform:scale(1);    } 50%{ opacity:.85; transform:scale(1.05); } }

  .sc-nav {
    position:fixed; top:0; left:0; right:0; z-index:100;
    display:flex; align-items:center; justify-content:space-between;
    padding:20px 60px;
    background:rgba(13,17,23,0.88);
    backdrop-filter:blur(20px);
    border-bottom:1px solid var(--border);
    animation:fadeIn 0.6s ease;
  }
  .sc-nav-logo { font-family:'Syne',sans-serif; font-weight:800; font-size:22px; color:var(--blue2); letter-spacing:-0.5px; }
  .sc-nav-logo span { color:var(--white); }
  .sc-nav-actions { display:flex; gap:12px; align-items:center; }

  .sc-btn-ghost {
    padding:9px 22px; border:1px solid rgba(255,255,255,0.15); border-radius:8px;
    background:transparent; color:var(--white); font-family:'DM Sans',sans-serif;
    font-size:14px; cursor:pointer; transition:all 0.25s;
  }
  .sc-btn-ghost:hover { background:rgba(255,255,255,0.06); border-color:rgba(255,255,255,0.3); }

  .sc-btn-blue {
    padding:9px 22px; border:1px solid var(--blue); border-radius:8px;
    background:var(--blue); color:#fff; font-family:'DM Sans',sans-serif;
    font-size:14px; font-weight:500; cursor:pointer; transition:all 0.25s;
  }
  .sc-btn-blue:hover { background:var(--blue2); border-color:var(--blue2); transform:translateY(-1px); }

  .sc-hero {
    min-height:100vh; display:flex; align-items:center; justify-content:center;
    position:relative; overflow:hidden; padding:120px 60px 80px;
    background-size:cover; background-position:center; background-repeat:no-repeat;
  }
  .sc-hero-overlay {
    position:absolute; inset:0;
    background:rgba(13,17,23,0.75);
    z-index:1;
  }
  .sc-hero-bg {
    position:absolute; inset:0; z-index:2;
    background:
      radial-gradient(ellipse 80% 60% at 50% 0%,   rgba(37,99,235,0.10) 0%, transparent 70%),
      radial-gradient(ellipse 50% 40% at 85% 80%,  rgba(139,26,58,0.08) 0%, transparent 60%);
  }
  .sc-hero-grid {
    position:absolute; inset:0; opacity:0.04; z-index:2;
    background-image:
      linear-gradient(rgba(37,99,235,0.6) 1px, transparent 1px),
      linear-gradient(90deg, rgba(37,99,235,0.6) 1px, transparent 1px);
    background-size:60px 60px;
  }
  .sc-orb { position:absolute; border-radius:50%; filter:blur(80px); animation:pulse 6s ease-in-out infinite; z-index:2; }
  .sc-orb1 { width:520px; height:520px; background:rgba(37,99,235,0.09);  top:-120px; right:-80px;  animation-delay:0s; }
  .sc-orb2 { width:400px; height:400px; background:rgba(139,26,58,0.07); bottom:-100px; left:-60px; animation-delay:3s; }

  .sc-hero-inner {
    position:relative; z-index:3; max-width:760px; text-align:center;
    animation:fadeUp 0.9s ease both;
  }
  .sc-hero-badge {
    display:inline-flex; align-items:center; gap:8px;
    padding:6px 16px 6px 8px; border-radius:100px;
    background:rgba(37,99,235,0.12); border:1px solid rgba(37,99,235,0.3);
    font-size:13px; color:var(--blue2); margin-bottom:32px;
  }
  .sc-badge-dot { width:8px; height:8px; border-radius:50%; background:var(--blue); animation:pulse 2s infinite; }

  .sc-hero-h1 {
    font-family:'Syne',sans-serif; font-weight:800;
    font-size:clamp(42px,6vw,72px); line-height:1.05;
    letter-spacing:-2px; color:var(--white); margin-bottom:24px;
  }
  .sc-accent {
    background:linear-gradient(135deg, var(--blue) 0%, var(--blue2) 100%);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
  }
  .sc-hero-sub {
    font-size:18px; color:var(--muted); line-height:1.7;
    max-width:520px; margin:0 auto 44px; font-weight:300;
  }
  .sc-hero-ctas { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; }

  .sc-hero-btn-main {
    padding:14px 36px; border-radius:10px; background:var(--blue);
    color:#fff; font-family:'DM Sans',sans-serif; font-weight:500;
    font-size:16px; border:none; cursor:pointer; transition:all 0.25s;
  }
  .sc-hero-btn-main:hover {
    background:var(--blue2); transform:translateY(-2px);
    box-shadow:0 12px 40px rgba(37,99,235,0.35);
  }
  .sc-hero-btn-sec {
    padding:14px 36px; border-radius:10px; background:transparent;
    color:var(--white); font-family:'DM Sans',sans-serif; font-weight:400;
    font-size:16px; border:1px solid rgba(255,255,255,0.15); cursor:pointer; transition:all 0.25s;
  }
  .sc-hero-btn-sec:hover { background:rgba(255,255,255,0.06); border-color:rgba(255,255,255,0.3); }

  .sc-scroll-ind {
    position:absolute; bottom:36px; left:50%; transform:translateX(-50%);
    display:flex; flex-direction:column; align-items:center; gap:8px;
    animation:float 2.5s ease-in-out infinite; z-index:3;
  }
  .sc-scroll-dot { width:6px; height:6px; border-radius:50%; background:var(--blue); }
  .sc-scroll-line { width:1px; height:48px; background:linear-gradient(to bottom, transparent, var(--blue), transparent); }

  .sc-stats {
    background:var(--navy2);
    border-top:1px solid var(--border); border-bottom:1px solid var(--border);
    padding:56px 60px;
  }
  .sc-stats-inner {
    max-width:900px; margin:0 auto;
    display:grid; grid-template-columns:repeat(3,1fr);
  }
  .sc-stat-item { text-align:center; padding:0 40px; border-right:1px solid var(--border); }
  .sc-stat-item:last-child { border-right:none; }
  .sc-stat-num {
    font-family:'Syne',sans-serif; font-weight:800; font-size:52px;
    background:linear-gradient(135deg, var(--blue) 0%, var(--blue2) 100%);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
    letter-spacing:-2px; line-height:1; margin-bottom:8px;
  }
  .sc-stat-label { font-size:14px; color:var(--muted); font-weight:300; letter-spacing:0.5px; }

  .sc-section { padding:100px 60px; }
  .sc-section-tag {
    font-size:12px; font-weight:500; letter-spacing:3px; text-transform:uppercase;
    color:var(--bordeaux2); margin-bottom:16px; display:block;
  }
  .sc-section-title {
    font-family:'Syne',sans-serif; font-weight:700;
    font-size:clamp(30px,4vw,48px); color:var(--white);
    line-height:1.1; letter-spacing:-1px; margin-bottom:16px;
  }
  .sc-section-sub { font-size:16px; color:var(--muted); font-weight:300; max-width:500px; line-height:1.7; }
  .sc-section-head { margin-bottom:64px; text-align:center; }

  .sc-services-bg { background:var(--navy); }
  .sc-services-grid {
    display:grid; grid-template-columns:repeat(3,1fr);
    gap:2px; max-width:1080px; margin:0 auto;
  }
  .sc-service-card {
    background:var(--navy2); padding:36px 32px;
    border:1px solid rgba(255,255,255,0.04);
    transition:all 0.3s; cursor:pointer; position:relative; overflow:hidden;
  }
  .sc-service-card::before {
    content:''; position:absolute; inset:0;
    background:linear-gradient(135deg, rgba(37,99,235,0.07) 0%, transparent 60%);
    opacity:0; transition:opacity 0.3s;
  }
  .sc-service-card:hover::before { opacity:1; }
  .sc-service-card:hover { background:var(--navy3); transform:translateY(-2px); border-color:var(--border); }

  .sc-service-icon {
    width:52px; height:52px; border-radius:12px;
    background:rgba(37,99,235,0.1); border:1px solid rgba(37,99,235,0.25);
    display:flex; align-items:center; justify-content:center;
    font-size:22px; margin-bottom:24px;
  }
  .sc-service-title { font-family:'Syne',sans-serif; font-weight:600; font-size:18px; color:var(--white); margin-bottom:8px; }
  .sc-service-desc { font-size:14px; color:var(--muted); line-height:1.6; font-weight:300; }
  .sc-service-arrow {
    position:absolute; bottom:32px; right:32px;
    width:32px; height:32px; border-radius:50%;
    background:rgba(37,99,235,0.12);
    display:flex; align-items:center; justify-content:center;
    font-size:14px; color:var(--blue2);
    opacity:0; transition:all 0.3s; transform:translateX(-8px);
  }
  .sc-service-card:hover .sc-service-arrow { opacity:1; transform:translateX(0); }

  .sc-how-bg { background:var(--navy2); }
  .sc-steps {
    display:grid; grid-template-columns:repeat(3,1fr);
    position:relative; max-width:900px; margin:0 auto;
  }
  .sc-steps::before {
    content:''; position:absolute; top:28px;
    left:calc(16.66% + 20px); right:calc(16.66% + 20px);
    height:1px;
    background:linear-gradient(to right, var(--bordeaux), rgba(139,26,58,0.2), var(--bordeaux));
  }
  .sc-step { padding:0 32px; text-align:center; }
  .sc-step-num-wrap { margin-bottom:32px; position:relative; display:inline-block; }
  .sc-step-num {
    width:56px; height:56px; border-radius:50%;
    background:var(--bordeaux); color:#fff;
    font-family:'Syne',sans-serif; font-weight:800; font-size:16px;
    display:flex; align-items:center; justify-content:center;
    margin:0 auto; position:relative; z-index:2;
  }
  .sc-step-num-ring {
    position:absolute; inset:-6px; border-radius:50%;
    border:1px solid rgba(139,26,58,0.35); animation:pulse 3s ease-in-out infinite;
  }
  .sc-step-title { font-family:'Syne',sans-serif; font-weight:600; font-size:18px; color:var(--white); margin-bottom:10px; }
  .sc-step-desc { font-size:14px; color:var(--muted); line-height:1.7; font-weight:300; }

  .sc-cta-section { background:var(--navy); padding:100px 60px; }
  .sc-cta-inner { max-width:700px; margin:0 auto; text-align:center; }
  .sc-cta-box {
    background:var(--navy2); border:1px solid var(--borderB);
    border-radius:24px; padding:72px 60px; position:relative; overflow:hidden;
  }
  .sc-cta-box::before {
    content:''; position:absolute; top:0; left:50%; transform:translateX(-50%);
    width:200px; height:1px;
    background:linear-gradient(to right, transparent, var(--bordeaux2), transparent);
  }
  .sc-cta-title {
    font-family:'Syne',sans-serif; font-weight:800;
    font-size:42px; letter-spacing:-1.5px; color:var(--white); margin-bottom:16px;
  }
  .sc-cta-sub { font-size:16px; color:var(--muted); font-weight:300; line-height:1.7; margin-bottom:36px; }
  .sc-cta-btn {
    padding:14px 36px; border-radius:10px;
    background:linear-gradient(135deg, var(--bordeaux) 0%, var(--bordeaux2) 100%);
    color:#fff; font-family:'DM Sans',sans-serif; font-weight:500;
    font-size:16px; border:none; cursor:pointer; transition:all 0.25s;
  }
  .sc-cta-btn:hover { transform:translateY(-2px); box-shadow:0 12px 40px rgba(139,26,58,0.4); }

  .sc-footer {
    background:var(--navy2); border-top:1px solid var(--border);
    padding:40px 60px; display:flex; align-items:center; justify-content:space-between;
  }
  .sc-footer-logo { font-family:'Syne',sans-serif; font-weight:800; font-size:18px; color:var(--blue2); }
  .sc-footer-copy { font-size:13px; color:var(--muted); }
  .sc-footer-links { display:flex; gap:24px; }
  .sc-footer-link {
    font-size:13px; color:var(--muted); cursor:pointer; transition:color 0.2s;
    background:none; border:none; font-family:'DM Sans',sans-serif;
  }
  .sc-footer-link:hover { color:var(--white); }

  @media (max-width:768px) {
    .sc-nav             { padding:16px 24px; }
    .sc-hero            { padding:100px 24px 60px; }
    .sc-stats           { padding:40px 24px; }
    .sc-stats-inner     { grid-template-columns:1fr; gap:32px; }
    .sc-stat-item       { border-right:none; border-bottom:1px solid var(--border); padding-bottom:32px; }
    .sc-stat-item:last-child { border-bottom:none; }
    .sc-section         { padding:60px 24px; }
    .sc-services-grid   { grid-template-columns:1fr; }
    .sc-steps           { grid-template-columns:1fr; gap:40px; }
    .sc-steps::before   { display:none; }
    .sc-cta-box         { padding:40px 24px; }
    .sc-cta-title       { font-size:30px; }
    .sc-footer          { flex-direction:column; gap:16px; text-align:center; padding:32px 24px; }
    .sc-footer-links    { justify-content:center; }
  }
`;

const services = [
  { icon: '🔧', title: 'Plomberie',         desc: 'Réparation et installation rapide et fiable' },
  { icon: '⚡', title: 'Électricité',        desc: 'Installation et dépannage électrique certifié' },
  { icon: '📚', title: 'Cours particuliers', desc: 'Soutien scolaire à domicile personnalisé' },
  { icon: '💻', title: 'Informatique',       desc: 'Dépannage et assistance PC professionnelle' },
  { icon: '🧹', title: 'Nettoyage',          desc: 'Ménage et entretien de locaux soigné' },
  { icon: '🌿', title: 'Jardinage',          desc: "Entretien d'espaces verts et paysagisme" },
];

const steps = [
  { num: '01', title: 'Créez votre compte',    desc: "Inscrivez-vous en tant que client ou prestataire en moins d'une minute." },
  { num: '02', title: 'Trouvez un service',    desc: 'Parcourez les services disponibles près de chez vous et comparez.' },
  { num: '03', title: 'Contactez & planifiez', desc: 'Discutez directement et planifiez votre intervention.' },
];

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <style>{styles}</style>

      <nav className="sc-nav">
        <div className="sc-nav-logo">Horray<span>Service</span></div>
        <div className="sc-nav-actions">
          <button className="sc-btn-ghost" onClick={() => navigate('/login')}>Se connecter</button>
          <button className="sc-btn-blue"  onClick={() => navigate('/register')}>S'inscrire</button>
        </div>
      </nav>

      <section
        className="sc-hero"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="sc-hero-overlay" />
        <div className="sc-hero-bg" />
        <div className="sc-hero-grid" />
        <div className="sc-orb sc-orb1" />
        <div className="sc-orb sc-orb2" />
        <div className="sc-hero-inner">
          <div className="sc-hero-badge">
            <div className="sc-badge-dot" />
            🇩🇯 La plateforme de services locaux à Djibouti
          </div>
          <h1 className="sc-hero-h1">
            Trouvez le bon<br />prestataire{' '}
            <span className="sc-accent">près de chez vous</span>
          </h1>
          <p className="sc-hero-sub">
            HorrayService connecte les clients avec des prestataires locaux qualifiés pour tous vos besoins du quotidien.
          </p>
          <div className="sc-hero-ctas">
            <button className="sc-hero-btn-main" onClick={() => navigate('/register')}>
              Commencer maintenant
            </button>
            <button className="sc-hero-btn-sec" onClick={() => navigate('/services')}>
              Voir les services →
            </button>
          </div>
        </div>
        <div className="sc-scroll-ind">
          <div className="sc-scroll-dot" />
          <div className="sc-scroll-line" />
        </div>
      </section>

      <div className="sc-stats">
        <div className="sc-stats-inner">
          {[['500+','Prestataires actifs'],['1200+','Services disponibles'],['98%','Clients satisfaits']].map(([n,l],i)=>(
            <div className="sc-stat-item" key={i}>
              <div className="sc-stat-num">{n}</div>
              <div className="sc-stat-label">{l}</div>
            </div>
          ))}
        </div>
      </div>

      <section className="sc-section sc-services-bg">
        <div className="sc-section-head">
          <span className="sc-section-tag">Catégories</span>
          <h2 className="sc-section-title">Nos services disponibles</h2>
          <p className="sc-section-sub" style={{ margin:'0 auto' }}>
            Trouvez le professionnel qu'il vous faut en quelques clics
          </p>
        </div>
        <div className="sc-services-grid">
          {services.map((s, i) => (
            <div key={i} className="sc-service-card" onClick={() => navigate('/services')}>
              <div className="sc-service-icon">{s.icon}</div>
              <div className="sc-service-title">{s.title}</div>
              <div className="sc-service-desc">{s.desc}</div>
              <div className="sc-service-arrow">→</div>
            </div>
          ))}
        </div>
      </section>

      <section className="sc-section sc-how-bg">
        <div className="sc-section-head">
          <span className="sc-section-tag">Processus</span>
          <h2 className="sc-section-title">Comment ça marche ?</h2>
          <p className="sc-section-sub" style={{ margin:'0 auto' }}>
            Simple, rapide et efficace en 3 étapes
          </p>
        </div>
        <div className="sc-steps">
          {steps.map((step, i) => (
            <div key={i} className="sc-step">
              <div className="sc-step-num-wrap">
                <div className="sc-step-num">{step.num}</div>
                <div className="sc-step-num-ring" />
              </div>
              <div className="sc-step-title">{step.title}</div>
              <div className="sc-step-desc">{step.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="sc-cta-section">
        <div className="sc-cta-inner">
          <div className="sc-cta-box">
            <h2 className="sc-cta-title">Prêt à commencer ?</h2>
            <p className="sc-cta-sub">
              Rejoignez des centaines d'utilisateurs qui font confiance à HorrayService pour leurs besoins quotidiens.
            </p>
            <button className="sc-cta-btn" onClick={() => navigate('/register')}>
              Créer mon compte gratuitement
            </button>
          </div>
        </div>
      </section>

      <footer className="sc-footer">
        <div className="sc-footer-logo">HorrayService</div>
        <div className="sc-footer-links">
          <button className="sc-footer-link">À propos</button>
          <button className="sc-footer-link">Services</button>
          <button className="sc-footer-link">Contact</button>
        </div>
        <div className="sc-footer-copy">© 2026 HorrayService — Djibouti.  Youssouf Mahdi Houssein</div>
      </footer>
    </>
  );
}

export default Home;