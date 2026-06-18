import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/index'
import { IconLogo, IconHeadphones, IconBook, IconEdit, IconMic, IconZap, IconTarget, IconTrophy } from '../assets/icons/index'

const modules = [
  { icon: <IconHeadphones size={22} color="#7c5cfc" />, label: 'Listening', desc: 'Anti-distractor engine — highlights traps in real time' },
  { icon: <IconBook size={22} color="#1fd9a0" />,       label: 'Reading',   desc: 'Live synonym parser with split-screen mode' },
  { icon: <IconEdit size={22} color="#f9a825" />,       label: 'Writing',   desc: 'Structure linter — checks Overview, Thesis, cohesion' },
  { icon: <IconMic size={22} color="#f75c5c" />,        label: 'Speaking',  desc: 'AI fluency coach — detects pauses over 2.2 s' },
]

const colors = ['#7c5cfc', '#1fd9a0', '#f9a825', '#f75c5c']

export default function Landing() {
  const nav = useNavigate()
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Nav */}
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 48px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <IconLogo size={34} />
          <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 20, letterSpacing: '-0.02em' }}>
            IELTS <span style={{ color: 'var(--accent)' }}>AllInOne</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Button variant="ghost" onClick={() => nav('/login')}>Sign in</Button>
          <Button onClick={() => nav('/register')}>Get started</Button>
        </div>
      </nav>

      {/* Hero */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '96px 24px 64px', textAlign: 'center' }}>
        {/* Glow orb */}
        <div style={{
          position: 'fixed', top: '10%', left: '50%', transform: 'translateX(-50%)',
          width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,92,252,0.12) 0%, transparent 70%)',
          pointerEvents: 'none', zIndex: 0,
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="fade-up" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 16px', borderRadius: 99,
            border: '1px solid rgba(124,92,252,0.3)',
            background: 'rgba(124,92,252,0.08)',
            marginBottom: 32,
          }}>
            <IconZap size={14} color="#7c5cfc" />
            <span style={{ fontSize: 13, fontWeight: 500, color: '#9d7dff' }}>Smart IELTS prep platform</span>
          </div>

          <h1 className="fade-up-2" style={{
            fontFamily: "'Space Grotesk',sans-serif",
            fontSize: 'clamp(40px, 6vw, 76px)',
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            marginBottom: 24,
            maxWidth: 800,
          }}>
            Stop guessing.<br />
            <span style={{ color: 'var(--accent)' }}>Fix your weak zones.</span>
          </h1>

          <p className="fade-up-3" style={{
            fontSize: 18, color: 'var(--text-secondary)',
            maxWidth: 520, margin: '0 auto 48px', lineHeight: 1.7,
          }}>
            Built on research with 64 students and a Band 9.0 expert. Every error is tracked, analysed, and eliminated.
          </p>

          <div className="fade-up-4" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button onClick={() => nav('/register')} style={{ padding: '14px 36px', fontSize: 16 }}>
              Start for free
            </Button>
            <Button variant="ghost" onClick={() => nav('/login')} style={{ padding: '14px 36px', fontSize: 16 }}>
              Sign in
            </Button>
          </div>

          {/* Score badge */}
          <div style={{ marginTop: 56, display: 'inline-flex', gap: 32, padding: '20px 40px', background: 'var(--bg-card)', borderRadius: 20, border: '1px solid var(--border)' }}>
            {[['7.5 → 8.5', 'avg score lift'], ['64', 'students surveyed'], ['Band 9.0', 'expert interview']].map(([val, lbl]) => (
              <div key={lbl} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 22, color: 'var(--text-primary)' }}>{val}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Modules grid */}
        <div style={{ marginTop: 96, width: '100%', maxWidth: 900, position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 600, marginBottom: 40, letterSpacing: '-0.02em' }}>
            One platform, four modules
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            {modules.map((m, i) => (
              <div key={m.label} style={{
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                borderRadius: 20, padding: '28px 24px',
                transition: 'border-color 0.2s, transform 0.2s',
                cursor: 'default',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = colors[i]; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none' }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${colors[i]}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  {m.icon}
                </div>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 17, marginBottom: 8 }}>{m.label}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{m.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div style={{ marginTop: 96, width: '100%', maxWidth: 900, position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 600, marginBottom: 40, letterSpacing: '-0.02em' }}>
            What makes it different
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { icon: <IconTarget size={20} color="#7c5cfc"/>, title: 'Micro-targeting', desc: 'System memorises which task type you keep failing — builds a drill from only those.' },
              { icon: <IconCalendar size={20} color="#1fd9a0"/>, title: 'Deadline adapter', desc: '2 weeks left? Dashboard shows only Mock tests. 3 months? Full roadmap, no burnout.' },
              { icon: <IconTrophy size={20} color="#f9a825"/>, title: 'Live leaderboard', desc: 'See real people preparing for the same exam. Hard to quit when someone just passed you.' },
            ].map(f => (
              <div key={f.title} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, padding: '28px 24px' }}>
                <div style={{ marginBottom: 12 }}>{f.icon}</div>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, marginBottom: 8 }}>{f.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer style={{ padding: '24px 48px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: 13 }}>
        <span>IELTS AllInOne — Future Code 2026</span>
        <span>Қайырбек Нұрбек · NIS IB Astana</span>
      </footer>
    </div>
  )
}

// missing import fix
function IconCalendar({ size, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  )
}
