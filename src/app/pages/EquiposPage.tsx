import { useState } from 'react';
import { Users, ChevronRight, X, Award, ArrowLeft, Shield } from 'lucide-react';
import teamImg1 from '../../imports/image.png';
import teamImg2 from '../../imports/image-1.png';
import teamImg3 from '../../imports/image-5.png';
import teamImg4 from '../../imports/image-6.png';

const BLUE = '#1D4ED8';
const BLUE_DARK = '#0F2878';

interface Player {
  name: string;
  number: number;
  position: string;
  age?: number;
}

interface Team {
  id: string;
  category: string;
  name: string;
  gender: 'M' | 'F' | 'MF';
  league: string;
  wins: number;
  losses: number;
  image: string;
  color: string;
  bgColor: string;
  players: Player[];
  coach: string;
  standing: string;
}

const teams: Team[] = [
  {
    id: 'senior-m',
    category: 'Senior',
    name: 'Guadaíra CV Senior Masculino',
    gender: 'M',
    league: 'División de Honor Andaluza',
    wins: 14,
    losses: 4,
    image: teamImg4,
    color: BLUE,
    bgColor: '#EFF6FF',
    coach: 'Carlos Martínez',
    standing: '2.º clasificado',
    players: [
      { name: 'Pablo López Ramírez', number: 1, position: 'Colocador', age: 19 },
      { name: 'Alejandro Ruiz Gómez', number: 4, position: 'Libero', age: 22 },
      { name: 'Daniel Moreno Ortiz', number: 7, position: 'Central', age: 24 },
      { name: 'Marcos García Pérez', number: 10, position: 'Opuesto', age: 21 },
      { name: 'Iván Fernández Soto', number: 12, position: 'Receptor', age: 23 },
      { name: 'Adrián Jiménez Vela', number: 15, position: 'Receptor', age: 20 },
      { name: 'Sergio Torres Blanco', number: 3, position: 'Central', age: 25 },
      { name: 'Luis Herrera Campos', number: 6, position: 'Colocador', age: 22 },
      { name: 'Roberto Navarro Cruz', number: 9, position: 'Opuesto', age: 20 },
      { name: 'Miguel Ángel Díaz', number: 11, position: 'Receptor', age: 26 },
      { name: 'Javier Castillo Ramos', number: 14, position: 'Libero', age: 23 },
      { name: 'Óscar Reyes Lara', number: 18, position: 'Central', age: 21 },
    ],
  },
  {
    id: 'senior-f',
    category: 'Senior',
    name: 'CV Alcalá Senior Femenino',
    gender: 'F',
    league: 'Primera Andaluza',
    wins: 11,
    losses: 7,
    image: teamImg2,
    color: '#7C3AED',
    bgColor: '#F5F3FF',
    coach: 'Laura Sánchez',
    standing: '4.ª clasificada',
    players: [
      { name: 'Ana González Mora', number: 2, position: 'Colocadora', age: 22 },
      { name: 'Sofía Romero Vidal', number: 5, position: 'Libero', age: 20 },
      { name: 'Carmen López Ruiz', number: 8, position: 'Central', age: 24 },
      { name: 'María García Torres', number: 11, position: 'Opuesta', age: 21 },
      { name: 'Elena Martín Díaz', number: 14, position: 'Receptora', age: 23 },
      { name: 'Paula Jiménez Fuentes', number: 17, position: 'Receptora', age: 19 },
      { name: 'Laura Fernández Ríos', number: 3, position: 'Central', age: 25 },
      { name: 'Cristina Morales Peña', number: 6, position: 'Colocadora', age: 22 },
      { name: 'Nuria Castillo León', number: 9, position: 'Opuesta', age: 20 },
      { name: 'Patricia Herrero Vega', number: 12, position: 'Receptora', age: 24 },
    ],
  },
  {
    id: 'juvenil-f',
    category: 'Juvenil',
    name: 'CV Alcalá Juvenil Femenino',
    gender: 'F',
    league: 'Liga Provincial Juvenil',
    wins: 16,
    losses: 1,
    image: teamImg1,
    color: '#059669',
    bgColor: '#ECFDF5',
    coach: 'Sonia Sanabria Roldán',
    standing: '🏆 Campeonas',
    players: [
      { name: 'Valeria Ruiz Castro', number: 1, position: 'Colocadora', age: 17 },
      { name: 'Lucía Moreno Álvarez', number: 4, position: 'Libero', age: 16 },
      { name: 'Andrea García Soto', number: 7, position: 'Central', age: 17 },
      { name: 'Claudia López Vera', number: 10, position: 'Opuesta', age: 16 },
      { name: 'Marina Fernández Nieto', number: 13, position: 'Receptora', age: 17 },
      { name: 'Alba Torres Mendoza', number: 16, position: 'Receptora', age: 16 },
      { name: 'Sara Jiménez Bravo', number: 2, position: 'Central', age: 17 },
      { name: 'Irene Martín Cano', number: 5, position: 'Colocadora', age: 16 },
      { name: 'Noa Castillo Prieto', number: 8, position: 'Opuesta', age: 17 },
      { name: 'Emma Herrero Palma', number: 11, position: 'Receptora', age: 16 },
      { name: 'Daniela Navarro Rey', number: 14, position: 'Central', age: 17 },
      { name: 'Marta González Haro', number: 17, position: 'Libero', age: 16 },
    ],
  },
  {
    id: 'juvenil-m',
    category: 'Juvenil',
    name: 'CV Alcalá Juvenil Masculino',
    gender: 'M',
    league: 'Liga Provincial Juvenil',
    wins: 9,
    losses: 6,
    image: teamImg3,
    color: '#D97706',
    bgColor: '#FFFBEB',
    coach: 'Levit Hornillo Mejías',
    standing: '3.º clasificado',
    players: [
      { name: 'Hugo García Ruiz', number: 1, position: 'Colocador', age: 17 },
      { name: 'Mateo López Sanz', number: 4, position: 'Libero', age: 16 },
      { name: 'Nico Moreno Blanco', number: 7, position: 'Central', age: 17 },
      { name: 'Leo Fernández Cruz', number: 10, position: 'Opuesto', age: 16 },
      { name: 'Bruno Torres Vega', number: 13, position: 'Receptor', age: 17 },
      { name: 'Álvaro Jiménez Mas', number: 16, position: 'Receptor', age: 16 },
      { name: 'Samuel Castillo Río', number: 3, position: 'Central', age: 17 },
      { name: 'Rubén Herrero Pons', number: 6, position: 'Colocador', age: 16 },
      { name: 'Víctor Navarro Sol', number: 9, position: 'Opuesto', age: 17 },
      { name: 'Diego Martín Ávila', number: 12, position: 'Receptor', age: 16 },
    ],
  },
  {
    id: 'cadete-f',
    category: 'Cadete',
    name: 'CV Alcalá Cadete Femenino',
    gender: 'F',
    league: 'Liga Provincial Cadete',
    wins: 12,
    losses: 3,
    image: teamImg1,
    color: '#DC2626',
    bgColor: '#FFF5F5',
    coach: 'Patricia Medina',
    standing: '1.ª clasificada',
    players: [
      { name: 'Julia Sánchez Mora', number: 1, position: 'Colocadora', age: 15 },
      { name: 'Carla Ruiz Vidal', number: 4, position: 'Libero', age: 14 },
      { name: 'Inés López Díaz', number: 7, position: 'Central', age: 15 },
      { name: 'Vera García Soto', number: 10, position: 'Opuesta', age: 14 },
      { name: 'Candela Martín Cruz', number: 13, position: 'Receptora', age: 15 },
      { name: 'Aroa Torres Alba', number: 16, position: 'Receptora', age: 14 },
      { name: 'Sofía Jiménez Cano', number: 2, position: 'Central', age: 15 },
      { name: 'Alejandra Castro Rey', number: 5, position: 'Colocadora', age: 14 },
    ],
  },
  {
    id: 'infantil-m',
    category: 'Infantil',
    name: 'CV Alcalá Infantil Masculino',
    gender: 'M',
    league: 'Liga Provincial Infantil',
    wins: 10,
    losses: 5,
    image: teamImg3,
    color: '#0891B2',
    bgColor: '#ECFEFF',
    coach: 'Rodrigo Fuentes',
    standing: '2.º clasificado',
    players: [
      { name: 'Martín García Sanz', number: 1, position: 'Colocador', age: 13 },
      { name: 'Pablo López Ruiz', number: 4, position: 'Libero', age: 12 },
      { name: 'Lucas Moreno Vega', number: 7, position: 'Central', age: 13 },
      { name: 'Adrián Torres Cruz', number: 10, position: 'Opuesto', age: 12 },
      { name: 'Dario Fernández Rey', number: 13, position: 'Receptor', age: 13 },
      { name: 'Samuel Jiménez Mas', number: 16, position: 'Receptor', age: 12 },
      { name: 'Joel Castillo Cano', number: 3, position: 'Central', age: 13 },
      { name: 'Iker Herrero Pons', number: 6, position: 'Colocador', age: 12 },
    ],
  },
  {
    id: 'infantil-f',
    category: 'Infantil',
    name: 'CV Alcalá Infantil Femenino',
    gender: 'F',
    league: 'Liga Provincial Infantil',
    wins: 8,
    losses: 6,
    image: teamImg1,
    color: '#9333EA',
    bgColor: '#FAF5FF',
    coach: 'Elena Romero',
    standing: '🥉 Bronce Autonómico',
    players: [
      { name: 'Alma García Torres', number: 2, position: 'Colocadora', age: 13 },
      { name: 'Laia Ruiz Castro', number: 5, position: 'Libero', age: 12 },
      { name: 'Nora López Álvarez', number: 8, position: 'Central', age: 13 },
      { name: 'Celia Moreno Soto', number: 11, position: 'Opuesta', age: 12 },
      { name: 'Aina Fernández Vera', number: 14, position: 'Receptora', age: 13 },
      { name: 'Vega Torres Nieto', number: 17, position: 'Receptora', age: 12 },
      { name: 'Ona Jiménez Bravo', number: 1, position: 'Central', age: 13 },
      { name: 'Ayla Martín Cano', number: 4, position: 'Receptora', age: 12 },
    ],
  },
  {
    id: 'alevin-mf',
    category: 'Alevín',
    name: 'CV Alcalá Alevín',
    gender: 'MF',
    league: 'Liga Provincial Alevín',
    wins: 5,
    losses: 3,
    image: teamImg1,
    color: '#F59E0B',
    bgColor: '#FFFBEB',
    coach: 'Marta Delgado',
    standing: 'En formación',
    players: [
      { name: 'Marcos Vidal Sanz', number: 1, position: 'En formación', age: 10 },
      { name: 'Lucia Ramos Cruz', number: 2, position: 'En formación', age: 11 },
      { name: 'Hugo Cano Torres', number: 3, position: 'En formación', age: 10 },
      { name: 'Vera Solís Reyes', number: 4, position: 'En formación', age: 11 },
      { name: 'Leo Mora Blanco', number: 5, position: 'En formación', age: 10 },
      { name: 'Sara Pinto Ríos', number: 6, position: 'En formación', age: 11 },
    ],
  },
];

const categories = ['Todos', 'Senior', 'Juvenil', 'Cadete', 'Infantil', 'Alevín'];
const positionColors: Record<string, string> = {
  'Colocador': '#1D4ED8',
  'Colocadora': '#1D4ED8',
  'Libero': '#059669',
  'Central': '#D97706',
  'Opuesto': '#DC2626',
  'Opuesta': '#DC2626',
  'Receptor': '#7C3AED',
  'Receptora': '#7C3AED',
  'En formación': '#9CA3AF',
};

export function EquiposPage() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

  const filtered = activeCategory === 'Todos' ? teams : teams.filter(t => t.category === activeCategory);

  if (selectedTeam) {
    return <TeamRoster team={selectedTeam} onBack={() => setSelectedTeam(null)} />;
  }

  return (
    <div style={{ background: '#fff', paddingTop: 72 }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0F2878 0%, #1D4ED8 100%)', padding: 'clamp(60px, 8vw, 100px) 24px clamp(40px, 5vw, 60px)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#93C5FD', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 12px' }}>
            Ecosistema Deportivo
          </p>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', margin: '0 0 16px' }}>
            Nuestros Equipos
          </h1>
          <p style={{ fontSize: 18, color: '#BFDBFE', maxWidth: 560, margin: 0, lineHeight: 1.6 }}>
            Más de 16 equipos organizados por categoría de edad y nivel competitivo, abarcando toda la pirámide formativa del voleibol andaluz.
          </p>
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ position: 'sticky', top: 72, background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #E5E7EB', zIndex: 30 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', gap: 4, overflowX: 'auto', scrollbarWidth: 'none' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                padding: '14px 20px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: 700,
                color: activeCategory === cat ? BLUE : '#6B7280',
                borderBottom: activeCategory === cat ? `2px solid ${BLUE}` : '2px solid transparent',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Teams grid */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '60px 24px 100px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
          {filtered.map((team) => (
            <div
              key={team.id}
              onClick={() => setSelectedTeam(team)}
              style={{
                background: '#fff',
                borderRadius: 20,
                overflow: 'hidden',
                border: '1px solid #E5E7EB',
                cursor: 'pointer',
                transition: 'all 0.25s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 40px rgba(29,78,216,0.14)`;
                (e.currentTarget as HTMLElement).style.borderColor = team.color;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)';
                (e.currentTarget as HTMLElement).style.borderColor = '#E5E7EB';
              }}
            >
              {/* Team image banner */}
              <div style={{ position: 'relative', height: 180, overflow: 'hidden' }}>
                <img src={team.image} alt={team.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' }} />
                <div style={{ position: 'absolute', top: 14, left: 14 }}>
                  <span style={{ background: team.color, color: '#fff', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 100 }}>
                    {team.category}
                  </span>
                </div>
                <div style={{ position: 'absolute', bottom: 14, left: 14, right: 14 }}>
                  <div style={{ fontSize: 13, color: '#fff', fontWeight: 600, opacity: 0.9 }}>{team.standing}</div>
                </div>
              </div>

              <div style={{ padding: '20px 22px 22px' }}>
                <h3 style={{ fontSize: 17, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em', margin: '0 0 6px', lineHeight: 1.25 }}>
                  {team.name}
                </h3>
                <p style={{ fontSize: 13, color: '#6B7280', margin: '0 0 16px' }}>{team.league}</p>

                <div style={{ display: 'flex', gap: 16, marginBottom: 18 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: team.color }}>{team.wins}</div>
                    <div style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Victorias</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: '#6B7280' }}>{team.losses}</div>
                    <div style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Derrotas</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: '#0F172A' }}>{team.players.length}</div>
                    <div style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Jugadores</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6B7280' }}>
                    <Users size={14} />
                    <span>Entrenador/a: <strong style={{ color: '#374151' }}>{team.coach}</strong></span>
                  </div>
                  <div style={{ color: team.color, display: 'flex', alignItems: 'center' }}>
                    <ChevronRight size={18} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TeamRoster({ team, onBack }: { team: Team; onBack: () => void }) {
  return (
    <div style={{ background: '#fff', paddingTop: 72 }}>
      {/* Team banner */}
      <div style={{ position: 'relative', height: 'clamp(240px, 35vw, 380px)', overflow: 'hidden' }}>
        <img src={team.image} alt={team.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${team.color}CC 0%, rgba(0,0,0,0.7) 100%)` }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', maxWidth: 1280, margin: '0 auto', padding: '0 24px 40px' }}>
          <div style={{ width: '100%' }}>
            <button
              onClick={onBack}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
                color: '#fff', padding: '8px 16px', borderRadius: 8,
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 600,
                cursor: 'pointer', marginBottom: 24, backdropFilter: 'blur(8px)',
              }}
            >
              <ArrowLeft size={14} /> Volver a Equipos
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid rgba(255,255,255,0.4)' }}>
                <Shield size={28} color="#fff" />
              </div>
              <div>
                <span style={{ background: team.color, color: '#fff', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 100, display: 'inline-block', marginBottom: 8 }}>{team.category}</span>
                <h1 style={{ fontSize: 'clamp(20px, 3.5vw, 36px)', fontWeight: 800, color: '#fff', margin: 0, letterSpacing: '-0.02em' }}>{team.name}</h1>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, margin: '4px 0 0' }}>{team.league} · {team.standing}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '48px 24px 100px' }}>
        {/* Stats row */}
        <div style={{ display: 'flex', gap: 16, marginBottom: 48, flexWrap: 'wrap' }}>
          {[
            { label: 'Victorias', value: team.wins, color: '#059669' },
            { label: 'Derrotas', value: team.losses, color: '#DC2626' },
            { label: 'Jugadores', value: team.players.length, color: team.color },
            { label: 'Entrenador/a', value: team.coach, color: '#374151', isText: true },
          ].map((s, i) => (
            <div key={i} style={{ flex: '1 1 160px', background: '#F8FAFC', borderRadius: 16, padding: '20px 24px', border: '1px solid #E5E7EB' }}>
              <div style={{ fontSize: 13, color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{s.label}</div>
              <div style={{ fontSize: s.isText ? 18 : 32, fontWeight: 800, color: s.color, letterSpacing: '-0.02em' }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Player grid */}
        <h2 style={{ fontSize: 28, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em', marginBottom: 32 }}>Plantilla</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
          {team.players.map((player, i) => (
            <div
              key={i}
              style={{
                background: '#fff',
                borderRadius: 16,
                padding: '24px 20px',
                border: '1px solid #E5E7EB',
                textAlign: 'center',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = team.color;
                (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${team.color}22`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = '#E5E7EB';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)';
              }}
            >
              {/* Avatar */}
              <div style={{
                width: 72, height: 72, borderRadius: '50%', margin: '0 auto 14px',
                background: `${team.color}18`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 26, fontWeight: 800, color: team.color,
                border: `2px solid ${team.color}30`,
              }}>
                {player.number}
              </div>
              <div style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', marginBottom: 4, lineHeight: 1.2 }}>{player.name}</div>
              {player.age && <div style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 8 }}>{player.age} años</div>}
              <span style={{
                display: 'inline-block',
                background: `${positionColors[player.position] || '#6B7280'}18`,
                color: positionColors[player.position] || '#6B7280',
                fontSize: 11, fontWeight: 700,
                padding: '4px 10px', borderRadius: 100,
                letterSpacing: '0.04em',
              }}>
                {player.position}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
