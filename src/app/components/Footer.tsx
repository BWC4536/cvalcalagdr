import { Link } from 'react-router';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer style={{ background: '#0F2878', color: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '64px 24px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48, paddingBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', color: '#fff', marginBottom: 8 }}>
              CV ALCALÁ
            </div>
            <div style={{ fontSize: 12, fontWeight: 500, color: '#93C5FD', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>
              Guadaíra CV
            </div>
            <p style={{ fontSize: 14, color: '#BFDBFE', lineHeight: 1.6, maxWidth: 260 }}>
              El corazón del voleibol en Alcalá de Guadaíra. Formando campeones dentro y fuera de la cancha desde 2008.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: 'rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#93C5FD',
                    transition: 'all 0.2s',
                    textDecoration: 'none',
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#93C5FD', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20 }}>
              Navegación
            </div>
            {[
              { to: '/', label: 'Inicio' },
              { to: '/equipos', label: 'Nuestros Equipos' },
              { to: '/calendario', label: 'Calendario' },
              { to: '/el-club', label: 'El Club' },
              { to: '/inscripciones', label: 'Inscripciones' },
            ].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                style={{ display: 'block', fontSize: 14, color: '#BFDBFE', textDecoration: 'none', marginBottom: 10, transition: 'color 0.2s' }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#93C5FD', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20 }}>
              Contacto
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <a href="mailto:c.voleibol.alcala@gmail.com" style={{ display: 'flex', alignItems: 'flex-start', gap: 10, textDecoration: 'none', color: '#BFDBFE', fontSize: 14 }}>
                <Mail size={16} style={{ marginTop: 2, color: '#60A5FA', flexShrink: 0 }} />
                c.voleibol.alcala@gmail.com
              </a>
              <a href="tel:636354471" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: '#BFDBFE', fontSize: 14 }}>
                <Phone size={16} style={{ color: '#60A5FA', flexShrink: 0 }} />
                636 35 44 71
              </a>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, color: '#BFDBFE', fontSize: 14 }}>
                <MapPin size={16} style={{ marginTop: 2, color: '#60A5FA', flexShrink: 0 }} />
                <span>Pabellón Plácido Fernández Viagas<br />Alcalá de Guadaíra, Sevilla</span>
              </div>
            </div>
          </div>

          {/* Legal */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#93C5FD', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20 }}>
              Legal
            </div>
            {['Política de Privacidad', 'Aviso Legal', 'Política de Cookies', 'LOPDGDD'].map((t) => (
              <a
                key={t}
                href="#"
                style={{ display: 'block', fontSize: 14, color: '#BFDBFE', textDecoration: 'none', marginBottom: 10 }}
              >
                {t}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '20px 0', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <p style={{ fontSize: 13, color: '#93C5FD', margin: 0 }}>
            © 2024 Club Voleibol Alcalá · Guadaíra CV. Todos los derechos reservados.
          </p>
          <p style={{ fontSize: 13, color: '#93C5FD', margin: 0 }}>
            Inscrito en el Registro de Entidades Deportivas de Andalucía
          </p>
        </div>
      </div>
    </footer>
  );
}
