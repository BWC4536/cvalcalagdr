import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router';
import { Menu, X } from 'lucide-react';
import logoImg from '../../imports/image-2.png';

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/equipos', label: 'Equipos' },
  { to: '/calendario', label: 'Calendario' },
  { to: '/el-club', label: 'El Club' },
  { to: '/inscripciones', label: 'Inscripciones' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.3s ease',
        backgroundColor: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 1px 0 rgba(0,0,0,0.08)' : 'none',
      }}
    >
      <nav style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, overflow: 'hidden', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src={logoImg} alt="CV Alcalá" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, fontWeight: 800, color: '#1D4ED8', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              CV ALCALÁ
            </div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, fontWeight: 500, color: '#6B7280', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Guadaíra CV
            </div>
          </div>
        </Link>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="hidden-mobile">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              style={({ isActive }) => ({
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 14,
                fontWeight: 600,
                color: isActive ? '#1D4ED8' : scrolled ? '#374151' : '#fff',
                textDecoration: 'none',
                padding: '8px 14px',
                borderRadius: 8,
                transition: 'all 0.2s',
                background: isActive ? '#EFF6FF' : 'transparent',
              })}
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/inscripciones"
            style={{
              marginLeft: 8,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              color: '#fff',
              background: '#1D4ED8',
              textDecoration: 'none',
              padding: '9px 20px',
              borderRadius: 10,
              transition: 'all 0.2s',
            }}
          >
            Únete
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="show-mobile"
          style={{
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            color: scrolled ? '#111827' : '#fff',
            padding: 8,
            borderRadius: 8,
          }}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: '#fff',
          borderTop: '1px solid #E5E7EB',
          padding: '16px 24px 24px',
        }}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              style={({ isActive }) => ({
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 16,
                fontWeight: 600,
                color: isActive ? '#1D4ED8' : '#374151',
                textDecoration: 'none',
                display: 'block',
                padding: '12px 0',
                borderBottom: '1px solid #F3F4F6',
              })}
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/inscripciones"
            onClick={() => setOpen(false)}
            style={{
              display: 'block',
              marginTop: 16,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 15,
              fontWeight: 700,
              color: '#fff',
              background: '#1D4ED8',
              textDecoration: 'none',
              padding: '12px 20px',
              borderRadius: 10,
              textAlign: 'center',
            }}
          >
            Únete al Club
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
      `}</style>
    </header>
  );
}
