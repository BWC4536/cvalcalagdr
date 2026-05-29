import { useState } from 'react';
import { MapPin, Navigation, ChevronDown, Calendar, Clock, Trophy } from 'lucide-react';

const BLUE = '#1D4ED8';

interface Match {
  date: string;
  time: string;
  home: string;
  homeScore: number | null;
  awayScore: number | null;
  away: string;
  league: string;
  venue: string;
  result: 'win' | 'loss' | 'draw' | 'pending';
  team: string;
}

const matches: Match[] = [
  { date: '07/06/2025', time: '18:00', home: 'Guadaíra CV', homeScore: null, awayScore: null, away: 'Cludeca', league: 'División de Honor Andaluza', venue: 'Pab. Plácido Fernández Viagas', result: 'pending', team: 'Senior Masculino' },
  { date: '01/06/2025', time: '12:00', home: 'CV Alcalá Juvenil F', homeScore: null, awayScore: null, away: 'Kairós', league: 'Final de Liga Provincial', venue: 'Pab. Plácido Fernández Viagas', result: 'pending', team: 'Juvenil Femenino' },
  { date: '25/05/2025', time: '11:00', home: 'CV Alcalá Inf. M', homeScore: 3, awayScore: 1, away: 'Molares', league: 'Liga Provincial Infantil', venue: 'Pab. Municipal Molares', result: 'win', team: 'Infantil Masculino' },
  { date: '18/05/2025', time: '18:30', home: 'Guadaíra CV', homeScore: 3, awayScore: 0, away: 'Sevilla VC', league: 'División de Honor Andaluza', venue: 'Pab. Plácido Fernández Viagas', result: 'win', team: 'Senior Masculino' },
  { date: '11/05/2025', time: '19:00', home: 'CV Montequinto', homeScore: 1, awayScore: 3, away: 'CV Alcalá Senior F', league: 'Primera Andaluza', venue: 'Pab. Municipal Dos Hermanas', result: 'win', team: 'Senior Femenino' },
  { date: '04/05/2025', time: '10:00', home: 'CV Alcalá Juve. M', homeScore: 2, awayScore: 3, away: 'Alcores', league: 'Liga Provincial Juvenil', venue: 'Pab. Plácido Fernández Viagas', result: 'loss', team: 'Juvenil Masculino' },
  { date: '27/04/2025', time: '11:30', home: 'Guadaíra CV', homeScore: 3, awayScore: 2, away: 'Unicaja VC', league: 'División de Honor Andaluza', venue: 'Pab. Plácido Fernández Viagas', result: 'win', team: 'Senior Masculino' },
  { date: '20/04/2025', time: '10:00', home: 'CV Alcalá Inf. F', homeScore: 0, awayScore: 3, away: 'Kairós', league: 'Campeonato Autonómico', venue: 'Pab. Municipal Almería', result: 'loss', team: 'Infantil Femenino' },
  { date: '13/04/2025', time: '18:00', home: 'CV Alcalá Cad. F', homeScore: 3, awayScore: 1, away: 'Rio Grande VC', league: 'Liga Provincial Cadete', venue: 'Pab. Plácido Fernández Viagas', result: 'win', team: 'Cadete Femenino' },
  { date: '06/04/2025', time: '19:30', home: 'Cludeca', homeScore: 2, awayScore: 3, away: 'Guadaíra CV', league: 'División de Honor Andaluza', venue: 'Pab. Municipal Coria del Río', result: 'win', team: 'Senior Masculino' },
  { date: '30/03/2025', time: '11:00', home: 'CV Alcalá Juve. F', homeScore: 3, awayScore: 0, away: 'CV Morón', league: 'Final Liga Provincial', venue: 'Pab. Plácido Fernández Viagas', result: 'win', team: 'Juvenil Femenino' },
];

const teams = ['Todos los equipos', 'Senior Masculino', 'Senior Femenino', 'Juvenil Femenino', 'Juvenil Masculino', 'Infantil Masculino', 'Infantil Femenino', 'Cadete Femenino'];

export function CalendarioPage() {
  const [selectedTeam, setSelectedTeam] = useState('Todos los equipos');
  const [activeTab, setActiveTab] = useState<'proximos' | 'resultados'>('proximos');

  const filtered = matches.filter(m => {
    const teamMatch = selectedTeam === 'Todos los equipos' || m.team === selectedTeam;
    if (activeTab === 'proximos') return teamMatch && m.result === 'pending';
    return teamMatch && m.result !== 'pending';
  });

  const nextMatch = matches.find(m => m.result === 'pending');

  return (
    <div style={{ background: '#fff', paddingTop: 72 }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0F2878 0%, #1D4ED8 100%)', padding: 'clamp(60px, 8vw, 100px) 24px clamp(40px, 5vw, 60px)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#93C5FD', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 12px' }}>Temporada 2024/25</p>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', margin: '0 0 16px' }}>Calendario & Resultados</h1>
          <p style={{ fontSize: 18, color: '#BFDBFE', maxWidth: 540, margin: 0, lineHeight: 1.6 }}>
            Sigue todos los partidos de nuestros equipos en las distintas competiciones provinciales y autonómicas.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '60px 24px 100px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) clamp(280px, 340px, 100%)', gap: 40, alignItems: 'start' }} className="cal-grid">
          {/* Left column */}
          <div>
            {/* Controls */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 32, alignItems: 'center' }}>
              {/* Tabs */}
              <div style={{ display: 'flex', background: '#F1F5F9', borderRadius: 12, padding: 4, gap: 2 }}>
                {[
                  { id: 'proximos', label: 'Próximos partidos' },
                  { id: 'resultados', label: 'Resultados' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as 'proximos' | 'resultados')}
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      padding: '8px 18px',
                      border: 'none',
                      borderRadius: 9,
                      cursor: 'pointer',
                      fontSize: 14,
                      fontWeight: 700,
                      background: activeTab === tab.id ? '#fff' : 'transparent',
                      color: activeTab === tab.id ? BLUE : '#6B7280',
                      boxShadow: activeTab === tab.id ? '0 1px 4px rgba(0,0,0,0.1)' : 'none',
                      transition: 'all 0.2s',
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Team filter */}
              <div style={{ position: 'relative' }}>
                <select
                  value={selectedTeam}
                  onChange={(e) => setSelectedTeam(e.target.value)}
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    padding: '9px 36px 9px 14px',
                    borderRadius: 10,
                    border: '1.5px solid #E5E7EB',
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#374151',
                    background: '#fff',
                    cursor: 'pointer',
                    appearance: 'none',
                    outline: 'none',
                  }}
                >
                  {teams.map((t) => <option key={t}>{t}</option>)}
                </select>
                <ChevronDown size={14} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: '#6B7280', pointerEvents: 'none' }} />
              </div>
            </div>

            {/* Table */}
            <div style={{ borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden' }}>
              {/* Table header */}
              <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr 90px 1fr 1fr', gap: 0, background: '#F8FAFC', borderBottom: '1px solid #E5E7EB', padding: '12px 20px' }}>
                {['Fecha', 'Local', 'Resultado', 'Visitante', 'Liga'].map((h) => (
                  <div key={h} style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{h}</div>
                ))}
              </div>

              {filtered.length === 0 ? (
                <div style={{ padding: '48px 24px', textAlign: 'center', color: '#9CA3AF', fontSize: 15 }}>
                  No hay partidos para mostrar en esta selección.
                </div>
              ) : (
                filtered.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '110px 1fr 90px 1fr 1fr',
                      gap: 0,
                      padding: '16px 20px',
                      borderBottom: i < filtered.length - 1 ? '1px solid #F1F5F9' : 'none',
                      alignItems: 'center',
                      background: m.result === 'pending' ? '#FAFBFF' : '#fff',
                      transition: 'background 0.15s',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#F8FAFC'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = m.result === 'pending' ? '#FAFBFF' : '#fff'; }}
                  >
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>{m.date}</div>
                      <div style={{ fontSize: 12, color: '#9CA3AF', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                        <Clock size={10} />{m.time}
                      </div>
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', paddingRight: 8 }}>{m.home}</div>
                    <div style={{ textAlign: 'center' }}>
                      {m.result === 'pending' ? (
                        <span style={{ fontSize: 13, fontWeight: 700, color: BLUE, background: '#EFF6FF', padding: '4px 10px', borderRadius: 8 }}>vs</span>
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                          <span style={{ fontSize: 18, fontWeight: 800, color: m.result === 'win' ? '#059669' : '#DC2626' }}>{m.homeScore}</span>
                          <span style={{ fontSize: 13, color: '#9CA3AF' }}>—</span>
                          <span style={{ fontSize: 18, fontWeight: 800, color: m.result === 'loss' ? '#059669' : '#DC2626' }}>{m.awayScore}</span>
                        </div>
                      )}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#374151', paddingLeft: 8 }}>{m.away}</div>
                    <div>
                      <div style={{ fontSize: 12, color: '#6B7280', fontWeight: 500 }}>{m.league}</div>
                      <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{m.team}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right column — Next match card + map */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {nextMatch && (
              <div style={{ background: 'linear-gradient(135deg, #0F2878 0%, #1D4ED8 100%)', borderRadius: 20, padding: 28, color: '#fff' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ADE80', boxShadow: '0 0 6px #4ADE80' }} />
                  <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', color: '#93C5FD', textTransform: 'uppercase' }}>Próximo Partido</span>
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 4, lineHeight: 1.2 }}>
                  {nextMatch.home}
                </div>
                <div style={{ fontSize: 13, color: '#93C5FD', marginBottom: 8 }}>vs</div>
                <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 20, lineHeight: 1.2 }}>
                  {nextMatch.away}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Calendar size={15} color="#60A5FA" />
                    <span style={{ fontSize: 14, color: '#BFDBFE' }}>{nextMatch.date} · {nextMatch.time}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <MapPin size={15} color="#60A5FA" />
                    <span style={{ fontSize: 14, color: '#BFDBFE' }}>{nextMatch.venue}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Trophy size={15} color="#60A5FA" />
                    <span style={{ fontSize: 14, color: '#BFDBFE' }}>{nextMatch.league}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Map card — upcoming away match */}
            <div style={{ background: '#fff', borderRadius: 20, border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div style={{ padding: '20px 20px 0' }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 6px' }}>Desplazamiento</p>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', margin: '0 0 4px' }}>vs Cludeca · Coria del Río</h3>
                <p style={{ fontSize: 13, color: '#6B7280', margin: '0 0 16px' }}>Pabellón Municipal de Coria del Río · 7 Jun · 18:00h</p>
              </div>
              {/* Map placeholder */}
              <div style={{ position: 'relative', height: 200, background: 'linear-gradient(135deg, #E8F0FE 0%, #C7D7F9 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px', boxShadow: '0 4px 16px rgba(29,78,216,0.4)' }}>
                    <MapPin size={22} color="#fff" />
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#1E3A8A' }}>Coria del Río, Sevilla</div>
                  <div style={{ fontSize: 12, color: '#4B72C4', marginTop: 4 }}>Pabellón Municipal</div>
                </div>
                {/* Decorative grid lines */}
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(29,78,216,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(29,78,216,0.08) 1px, transparent 1px)', backgroundSize: '40px 40px', pointerEvents: 'none' }} />
              </div>
              <div style={{ padding: '16px 20px 20px' }}>
                <a
                  href="https://maps.google.com/?q=Pabellon+Municipal+Coria+del+Rio+Sevilla"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    background: BLUE,
                    color: '#fff',
                    borderRadius: 12,
                    padding: '11px 20px',
                    fontSize: 14,
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  <Navigation size={15} />
                  Cómo llegar
                </a>
              </div>
            </div>

            {/* Legend */}
            <div style={{ background: '#F8FAFC', borderRadius: 16, padding: '18px 20px', border: '1px solid #E5E7EB' }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#6B7280', margin: '0 0 12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Leyenda</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { color: '#059669', label: 'Victoria local' },
                  { color: '#DC2626', label: 'Derrota local' },
                  { color: BLUE, label: 'Partido pendiente' },
                ].map((l) => (
                  <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: l.color }} />
                    <span style={{ fontSize: 13, color: '#374151', fontWeight: 500 }}>{l.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
