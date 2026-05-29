import { Link } from 'react-router';
import { useEffect, useRef } from 'react';
import { ArrowRight, Trophy, Users, Calendar, ChevronRight, Star, TrendingUp } from 'lucide-react';
import heroImg from '../../imports/image-6.png';
import newsImg1 from '../../imports/image.png';
import newsImg2 from '../../imports/image-1.png';
import newsImg3 from '../../imports/image-5.png';
import newsImg4 from '../../imports/image-3.png';

const BLUE = '#1D4ED8';
const BLUE_DARK = '#0F2878';
const BLUE_LIGHT = '#EFF6FF';

const news = [
  {
    img: newsImg1,
    tag: 'Juvenil Femenino',
    tagColor: '#059669',
    title: 'Histórico: Campeonas de Liga',
    excerpt: 'El equipo Juvenil Femenino cierra una temporada perfecta coronándose campeonas en una final memorable disputada en el Pabellón Plácido Fernández Viagas.',
    date: '18 Mayo 2025',
    icon: Trophy,
  },
  {
    img: newsImg2,
    tag: 'Infantil Masculino',
    tagColor: BLUE,
    title: 'Victoria Clave en la Jornada 14',
    excerpt: 'Nuestro Infantil Masculino consiguió una victoria crucial que los coloca en puestos de playoff con tres jornadas por disputar.',
    date: '12 Mayo 2025',
    icon: TrendingUp,
  },
  {
    img: newsImg3,
    tag: 'Infantil Masculino',
    tagColor: '#D97706',
    title: 'Bronce Autonómico en Almería',
    excerpt: 'Tercer puesto en el Campeonato de Andalucía para el equipo Infantil Masculino, que demostró un nivel excepcional durante todo el torneo.',
    date: '5 Mayo 2025',
    icon: Star,
  },
  {
    img: newsImg4,
    tag: 'Selección',
    tagColor: '#7C3AED',
    title: 'Pablo López Convocado',
    excerpt: 'Nuestro jugador Pablo López Ramírez recibe su primera convocatoria con la Selección Andaluza Sub-18, un orgullo para todo el club.',
    date: '28 Abril 2025',
    icon: Users,
  },
];

const sponsors = [
  'Molten', 'Howden', 'Vulkano', 'CSD', 'Junta de Andalucía',
  'Ayuntamiento de Alcalá', 'FAV', 'Diputación de Sevilla',
];

const stats = [
  { value: '16+', label: 'Equipos en competición' },
  { value: '200+', label: 'Deportistas federados' },
  { value: '17', label: 'Años de historia' },
  { value: '8', label: 'Títulos autonómicos' },
];

export function HomePage() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let x = 0;
    let raf: number;
    const step = () => {
      x -= 0.6;
      if (marqueeRef.current) {
        const totalWidth = marqueeRef.current.scrollWidth / 2;
        if (Math.abs(x) >= totalWidth) x = 0;
        marqueeRef.current.style.transform = `translateX(${x}px)`;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div style={{ background: '#fff' }}>
      {/* ── HERO ── */}
      <section style={{ position: 'relative', height: '100vh', minHeight: 600, overflow: 'hidden' }}>
        <img
          src={heroImg}
          alt="Voleibol en Alcalá de Guadaíra"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(15,40,120,0.85) 0%, rgba(29,78,216,0.6) 50%, rgba(0,0,0,0.55) 100%)' }} />

        <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', alignItems: 'center', maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ maxWidth: 760 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 100, padding: '6px 16px', marginBottom: 28 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ADE80', boxShadow: '0 0 8px #4ADE80' }} />
              <span style={{ color: '#fff', fontSize: 13, fontWeight: 600, letterSpacing: '0.04em' }}>Temporada 2024/25 · En competición</span>
            </div>

            <h1 style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.05, margin: '0 0 24px' }}>
              El corazón del Voleibol en Alcalá de Guadaíra
            </h1>

            <p style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: 'rgba(255,255,255,0.85)', lineHeight: 1.6, maxWidth: 580, marginBottom: 40 }}>
              Guadaíra CV & CV Alcalá — dos clubes, un ecosistema, una familia. Formando campeones dentro y fuera de la cancha.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <Link
                to="/inscripciones"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: '#1D4ED8', color: '#fff',
                  padding: '14px 28px', borderRadius: 12,
                  fontWeight: 700, fontSize: 16, textDecoration: 'none',
                  boxShadow: '0 8px 32px rgba(29,78,216,0.45)',
                  transition: 'all 0.2s',
                }}
              >
                Únete al club <ArrowRight size={18} />
              </Link>
              <Link
                to="/calendario"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: 'rgba(255,255,255,0.12)', color: '#fff',
                  border: '1.5px solid rgba(255,255,255,0.4)',
                  padding: '14px 28px', borderRadius: 12,
                  fontWeight: 600, fontSize: 16, textDecoration: 'none',
                  backdropFilter: 'blur(8px)',
                  transition: 'all 0.2s',
                }}
              >
                <Calendar size={18} />
                Próximo partido: Guadaíra CV vs CV Alcalá S
              </Link>
            </div>
          </div>
        </div>

        {/* Stats overlay */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 2,
          background: 'linear-gradient(to top, rgba(15,40,120,0.9) 0%, transparent 100%)',
          padding: '40px 0 32px',
        }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', flexWrap: 'wrap', gap: 0 }}>
            {stats.map((s, i) => (
              <div key={i} style={{ flex: '1 1 140px', textAlign: 'center', padding: '0 20px', borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.15)' : 'none' }}>
                <div style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em' }}>{s.value}</div>
                <div style={{ fontSize: 13, color: '#93C5FD', fontWeight: 500, marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWS GRID ── */}
      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '100px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: BLUE, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 8px' }}>Actualidad</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.03em', margin: 0 }}>
              Últimas Noticias
            </h2>
          </div>
          <Link to="/calendario" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: BLUE, fontSize: 14, fontWeight: 700, textDecoration: 'none' }}>
            Ver todo <ChevronRight size={16} />
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
          {news.map((n, i) => (
            <article
              key={i}
              style={{
                background: '#fff',
                borderRadius: 20,
                overflow: 'hidden',
                border: '1px solid #E5E7EB',
                boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                transition: 'all 0.25s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(29,78,216,0.12)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)';
              }}
            >
              <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
                <img src={n.img} alt={n.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }} />
                <div style={{ position: 'absolute', top: 14, left: 14 }}>
                  <span style={{ background: n.tagColor, color: '#fff', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 100, letterSpacing: '0.04em' }}>
                    {n.tag}
                  </span>
                </div>
              </div>
              <div style={{ padding: '20px 22px 24px' }}>
                <p style={{ fontSize: 12, color: '#9CA3AF', fontWeight: 500, margin: '0 0 8px' }}>{n.date}</p>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em', margin: '0 0 10px', lineHeight: 1.25 }}>
                  {n.title}
                </h3>
                <p style={{ fontSize: 14, color: '#6B7280', lineHeight: 1.6, margin: '0 0 16px' }}>{n.excerpt}</p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: BLUE, fontSize: 13, fontWeight: 700 }}>
                  Leer más <ChevronRight size={14} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section style={{ background: BLUE, margin: '0 24px 80px', borderRadius: 24, maxWidth: 1232, marginLeft: 'auto', marginRight: 'auto' }}>
        <div style={{ padding: 'clamp(40px, 6vw, 72px) clamp(24px, 5vw, 80px)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 32 }}>
          <div>
            <h2 style={{ fontSize: 'clamp(24px, 4vw, 40px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', margin: '0 0 10px' }}>
              ¿Listo para unirte al equipo?
            </h2>
            <p style={{ fontSize: 16, color: '#BFDBFE', margin: 0, maxWidth: 500 }}>
              Categorías desde Alevín hasta Senior. Cuota integral de 150€/temporada (8 meses). Primera semana gratuita.
            </p>
          </div>
          <Link
            to="/inscripciones"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: '#fff', color: BLUE,
              padding: '14px 28px', borderRadius: 12,
              fontWeight: 800, fontSize: 16, textDecoration: 'none',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              whiteSpace: 'nowrap',
            }}
          >
            Solicitar plaza <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ── SPONSOR CAROUSEL ── */}
      <section style={{ padding: '60px 0 80px', borderTop: '1px solid #F1F5F9', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px 32px', textAlign: 'center' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#9CA3AF', letterSpacing: '0.12em', textTransform: 'uppercase', margin: 0 }}>
            Patrocinadores & Entidades Colaboradoras
          </p>
        </div>
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          {/* Left/right fades */}
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 120, background: 'linear-gradient(to right, #fff, transparent)', zIndex: 2, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 120, background: 'linear-gradient(to left, #fff, transparent)', zIndex: 2, pointerEvents: 'none' }} />
          <div ref={marqueeRef} style={{ display: 'flex', alignItems: 'center', willChange: 'transform', width: 'max-content' }}>
            {[...sponsors, ...sponsors].map((s, i) => (
              <div
                key={i}
                style={{
                  margin: '0 32px',
                  padding: '16px 32px',
                  background: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  borderRadius: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: 160,
                  height: 64,
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 700, color: '#94A3B8', letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
