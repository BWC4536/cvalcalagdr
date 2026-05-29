import { Heart, Users, Target, Award, MapPin } from 'lucide-react';
import facilityImg1 from '../../imports/image-1.png';
import facilityImg2 from '../../imports/image-6.png';
import facilityImg3 from '../../imports/image-5.png';
import facilityImg4 from '../../imports/image.png';

const BLUE = '#1D4ED8';
const BLUE_DARK = '#0F2878';

const board = [
  { name: 'Sonia Sanabria Roldán', role: 'Presidenta', initials: 'SS', color: '#1D4ED8' },
  { name: 'Levit Hornillo Mejías', role: 'Vicepresidente', initials: 'LH', color: '#059669' },
  { name: 'María Carmen Ruiz López', role: 'Secretaria', initials: 'MC', color: '#7C3AED' },
  { name: 'Antonio García Fernández', role: 'Tesorero', initials: 'AG', color: '#D97706' },
  { name: 'Patricia Medina Torres', role: 'Vocal — Formación', initials: 'PM', color: '#DC2626' },
  { name: 'Rodrigo Fuentes Blanco', role: 'Vocal — Deportivo', initials: 'RF', color: '#0891B2' },
];

const values = [
  { icon: Heart, title: 'Bienestar Integral', desc: 'Priorizamos la salud mental y emocional de nuestros deportistas. El deporte es un medio, no un fin en sí mismo.' },
  { icon: Users, title: 'Comunidad y Pertenencia', desc: 'Construimos una familia donde cada persona, independientemente de su nivel, se siente valorada y parte del proyecto.' },
  { icon: Target, title: 'Excelencia Formativa', desc: 'Metodología pedagógica avanzada que desarrolla habilidades técnicas, tácticas y psicológicas de forma progresiva.' },
  { icon: Award, title: 'Compromiso y Constancia', desc: 'Enseñamos que el esfuerzo sostenido y la disciplina son los verdaderos cimientos del éxito deportivo y personal.' },
];

const facilities = [
  { img: facilityImg2, caption: 'Pista principal de competición — cancha olímpica reglamentaria' },
  { img: facilityImg1, caption: 'Gradas con capacidad para 800 espectadores' },
  { img: facilityImg3, caption: 'Zona de calentamiento y entrenamientos técnicos' },
  { img: facilityImg4, caption: 'Ambiente de base — formación desde benjamín' },
];

export function ElClubPage() {
  return (
    <div style={{ background: '#fff', paddingTop: 72 }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0F2878 0%, #1D4ED8 100%)', padding: 'clamp(60px, 8vw, 100px) 24px clamp(40px, 5vw, 60px)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#93C5FD', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 12px' }}>Quiénes Somos</p>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', margin: '0 0 16px' }}>El Club</h1>
          <p style={{ fontSize: 18, color: '#BFDBFE', maxWidth: 600, margin: 0, lineHeight: 1.6 }}>
            Más que un club de voleibol — un ecosistema de crecimiento personal, deportivo y humano en el corazón de Alcalá de Guadaíra.
          </p>
        </div>
      </div>

      {/* ── PHILOSOPHY ── */}
      <section style={{ maxWidth: 1280, margin: '0 auto', padding: 'clamp(60px, 8vw, 100px) 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 60, alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: BLUE, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 16px' }}>Nuestra Filosofía</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.03em', margin: '0 0 24px', lineHeight: 1.1 }}>
              Personas primero,<br />deportistas después
            </h2>
            <p style={{ fontSize: 17, color: '#4B5563', lineHeight: 1.75, margin: '0 0 20px' }}>
              En CV Alcalá y Guadaíra CV creemos firmemente que el deporte tiene el poder de transformar vidas. Nuestra misión no se limita a ganar campeonatos — aspiramos a formar personas íntegras, resilientes y con valores sólidos.
            </p>
            <p style={{ fontSize: 17, color: '#4B5563', lineHeight: 1.75, margin: '0 0 20px' }}>
              Desde 2008, el Pabellón Plácido Fernández Viagas ha sido el escenario donde cientos de jóvenes han descubierto su pasión por el voleibol, aprendiendo que el trabajo en equipo, la constancia y el respeto son las herramientas más valiosas que pueden llevarse consigo.
            </p>
            <p style={{ fontSize: 17, color: '#4B5563', lineHeight: 1.75 }}>
              El bienestar mental y emocional de nuestros deportistas es tan prioritario como su rendimiento técnico. Trabajamos con psicólogos deportivos y pedagogos para ofrecer un entorno seguro, inclusivo y estimulante.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {values.map((v, i) => (
              <div
                key={i}
                style={{
                  background: i % 2 === 0 ? '#F8FAFC' : BLUE_DARK,
                  borderRadius: 20,
                  padding: '28px 22px',
                  border: i % 2 === 0 ? '1px solid #E5E7EB' : 'none',
                }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: i % 2 === 0 ? BLUE : 'rgba(255,255,255,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 16,
                }}>
                  <v.icon size={20} color="#fff" />
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: i % 2 === 0 ? '#0F172A' : '#fff', margin: '0 0 8px', letterSpacing: '-0.01em' }}>{v.title}</h3>
                <p style={{ fontSize: 13, color: i % 2 === 0 ? '#6B7280' : '#BFDBFE', margin: 0, lineHeight: 1.6 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GOVERNANCE ── */}
      <section style={{ background: '#F8FAFC', padding: 'clamp(60px, 8vw, 100px) 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: BLUE, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 12px' }}>Estructura</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.03em', margin: '0 0 16px' }}>Junta Directiva</h2>
            <p style={{ fontSize: 17, color: '#6B7280', maxWidth: 520, margin: '0 auto', lineHeight: 1.6 }}>
              Un equipo de profesionales comprometidos con el desarrollo del voleibol en Alcalá de Guadaíra.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
            {board.map((member, i) => (
              <div
                key={i}
                style={{
                  background: '#fff',
                  borderRadius: 20,
                  padding: '28px 24px',
                  border: '1px solid #E5E7EB',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                  transition: 'all 0.25s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 32px ${member.color}20`;
                  (e.currentTarget as HTMLElement).style.borderColor = member.color;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
                  (e.currentTarget as HTMLElement).style.borderColor = '#E5E7EB';
                }}
              >
                {/* Avatar */}
                <div style={{
                  width: 64, height: 64, borderRadius: 16, flexShrink: 0,
                  background: `${member.color}18`,
                  border: `2px solid ${member.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, fontWeight: 800, color: member.color,
                  letterSpacing: '-0.02em',
                }}>
                  {member.initials}
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: member.color, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>{member.role}</div>
                  <div style={{ fontSize: 17, fontWeight: 800, color: '#0F172A', lineHeight: 1.2 }}>{member.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FACILITIES ── */}
      <section style={{ maxWidth: 1280, margin: '0 auto', padding: 'clamp(60px, 8vw, 100px) 24px' }}>
        <div style={{ marginBottom: 48 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: BLUE, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 12px' }}>Nuestras Instalaciones</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.03em', margin: 0 }}>
              Pabellón Plácido<br />Fernández Viagas
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#6B7280', fontSize: 14 }}>
              <MapPin size={16} color={BLUE} />
              <span>Alcalá de Guadaíra, Sevilla</span>
            </div>
          </div>
        </div>

        {/* Gallery grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gridAutoRows: '300px', gap: 12 }}>
          <div style={{ borderRadius: 20, overflow: 'hidden', position: 'relative' }}>
            <img src={facilities[0].img} alt={facilities[0].caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(15,40,120,0.85) 0%, transparent 60%)', padding: '32px 24px 24px' }}>
              <p style={{ color: '#fff', fontSize: 14, fontWeight: 600, margin: 0 }}>{facilities[0].caption}</p>
            </div>
          </div>
          {facilities.slice(1).map((f, i) => (
            <div key={i} style={{ borderRadius: 20, overflow: 'hidden', position: 'relative' }}>
              <img src={f.img} alt={f.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(15,40,120,0.85) 0%, transparent 60%)', padding: '24px 20px 18px' }}>
                <p style={{ color: '#fff', fontSize: 13, fontWeight: 600, margin: 0 }}>{f.caption}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Facility specs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginTop: 24 }}>
          {[
            { value: '2', label: 'Canchas reglamentarias' },
            { value: '800', label: 'Aforo en gradas' },
            { value: 'WiFi', label: 'Conectividad' },
            { value: 'PMR', label: 'Accesibilidad' },
          ].map((spec) => (
            <div key={spec.value} style={{ background: '#EFF6FF', borderRadius: 16, padding: '20px 24px', border: '1px solid #BFDBFE' }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: BLUE, letterSpacing: '-0.03em' }}>{spec.value}</div>
              <div style={{ fontSize: 13, color: '#3B82F6', fontWeight: 600, marginTop: 4 }}>{spec.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HISTORY TIMELINE ── */}
      <section style={{ background: BLUE_DARK, padding: 'clamp(60px, 8vw, 100px) 24px' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#93C5FD', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 12px', textAlign: 'center' }}>Historia</p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', margin: '0 0 56px', textAlign: 'center' }}>Hitos del Club</h2>
          {[
            { year: '2008', event: 'Fundación de Club Voleibol Alcalá con 3 equipos en categorías de base.' },
            { year: '2012', event: 'Primer ascenso del equipo Senior Masculino a División de Honor Andaluza.' },
            { year: '2016', event: 'Creación de Guadaíra CV como entidad hermana para ampliar la base deportiva.' },
            { year: '2019', event: 'Primer título autonómico del equipo Juvenil Femenino en Almería.' },
            { year: '2022', event: 'Inauguración de la segunda cancha en el Pabellón Plácido Fernández Viagas.' },
            { year: '2025', event: 'Récord histórico: 16 equipos federados y más de 200 deportistas activos.' },
          ].map((h, i) => (
            <div key={i} style={{ display: 'flex', gap: 24, marginBottom: 36, alignItems: 'flex-start' }}>
              <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: '#93C5FD' }}>
                  {h.year}
                </div>
                {i < 5 && <div style={{ width: 1, height: 28, background: 'rgba(255,255,255,0.15)' }} />}
              </div>
              <div style={{ paddingTop: 14 }}>
                <p style={{ fontSize: 16, color: '#BFDBFE', margin: 0, lineHeight: 1.6 }}>{h.event}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
