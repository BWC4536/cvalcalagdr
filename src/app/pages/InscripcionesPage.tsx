import { useState } from 'react';
import { Check, Mail, Phone, MapPin, ChevronRight, ChevronDown, AlertCircle, CheckCircle2 } from 'lucide-react';

const BLUE = '#1D4ED8';
const BLUE_DARK = '#0F2878';

const categories = [
  'Alevín (2015-2016)',
  'Benjamín (2017-2018)',
  'Infantil (2013-2014)',
  'Cadete (2011-2012)',
  'Juvenil (2008-2010)',
  'Junior (2006-2007)',
  'Senior (+18 años)',
];

const pricingFeatures = [
  '8 meses de competición (Sep–May)',
  'Licencia federativa incluida',
  'Material técnico de entrenamiento',
  'Acceso a todos los entrenamientos',
  'Seguro deportivo completo',
  'Seguimiento psicopedagógico',
  'Acceso a torneos y eventos del club',
  'Camiseta oficial del equipo',
];

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  category: string;
  message: string;
  gdpr: boolean;
  imageRights: boolean;
}

const emptyForm: FormData = {
  firstName: '', lastName: '', email: '', phone: '',
  birthDate: '', category: '', message: '', gdpr: false, imageRights: false,
};

export function InscripcionesPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormData, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) { setStep(step + 1); return; }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ background: '#fff', paddingTop: 72, minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: 480, padding: '0 24px' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <CheckCircle2 size={40} color="#059669" />
          </div>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.03em', margin: '0 0 12px' }}>¡Solicitud recibida!</h2>
          <p style={{ fontSize: 17, color: '#6B7280', lineHeight: 1.6, marginBottom: 32 }}>
            Hemos recibido tu solicitud de inscripción para <strong>{form.firstName} {form.lastName}</strong>. Nos pondremos en contacto contigo en las próximas 48 horas.
          </p>
          <button
            onClick={() => { setSubmitted(false); setForm(emptyForm); setStep(1); }}
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: BLUE, color: '#fff', border: 'none', padding: '12px 28px', borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: 'pointer' }}
          >
            Nueva inscripción
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#fff', paddingTop: 72 }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0F2878 0%, #1D4ED8 100%)', padding: 'clamp(60px, 8vw, 100px) 24px clamp(40px, 5vw, 60px)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#93C5FD', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 12px' }}>Únete al Equipo</p>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', margin: '0 0 16px' }}>Inscripciones & Contacto</h1>
          <p style={{ fontSize: 18, color: '#BFDBFE', maxWidth: 540, margin: 0, lineHeight: 1.6 }}>
            Inicia tu proceso de inscripción online. Primera semana de entrenamiento gratuita sin compromiso.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '60px 24px 100px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) clamp(300px, 400px, 100%)', gap: 48, alignItems: 'start' }} className="ins-grid">
          {/* Left — Pricing + Form */}
          <div>
            {/* Pricing card */}
            <div style={{ background: '#F8FAFC', borderRadius: 24, padding: '36px 32px', border: '1px solid #E5E7EB', marginBottom: 40 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: BLUE, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 8px' }}>Cuota Temporada</p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 52, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.04em' }}>150€</span>
                <span style={{ fontSize: 18, color: '#6B7280', fontWeight: 600 }}>/temporada</span>
              </div>
              <p style={{ fontSize: 15, color: '#6B7280', margin: '0 0 28px', lineHeight: 1.5 }}>
                Cuota Integral — cubre los 8 meses de la temporada oficial (Septiembre a Mayo). Posibilidad de fraccionamiento en cuotas mensuales de <strong>19€/mes</strong>.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {pricingFeatures.map((f) => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Check size={11} color="#059669" strokeWidth={3} />
                    </div>
                    <span style={{ fontSize: 13, color: '#374151', fontWeight: 500 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Multi-step form */}
            <div style={{ background: '#fff', borderRadius: 24, border: '1px solid #E5E7EB', overflow: 'hidden' }}>
              {/* Step indicator */}
              <div style={{ background: '#F8FAFC', borderBottom: '1px solid #E5E7EB', padding: '20px 32px', display: 'flex', gap: 0 }}>
                {['Datos personales', 'Categoría', 'Confirmación'].map((label, i) => {
                  const stepNum = i + 1;
                  const active = step === stepNum;
                  const done = step > stepNum;
                  return (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                          background: done ? '#059669' : active ? BLUE : '#E5E7EB',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 12, fontWeight: 800, color: done || active ? '#fff' : '#9CA3AF',
                        }}>
                          {done ? <Check size={13} strokeWidth={3} /> : stepNum}
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 700, color: active ? BLUE : done ? '#059669' : '#9CA3AF', whiteSpace: 'nowrap' }}>
                          {label}
                        </span>
                      </div>
                      {i < 2 && <div style={{ flex: 1, height: 1, background: done ? '#059669' : '#E5E7EB', margin: '0 12px' }} />}
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} style={{ padding: '32px' }}>
                {step === 1 && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                    <FieldGroup label="Nombre *" htmlFor="firstName">
                      <Input id="firstName" placeholder="Ej. María" value={form.firstName} onChange={(v) => update('firstName', v)} required />
                    </FieldGroup>
                    <FieldGroup label="Apellidos *" htmlFor="lastName">
                      <Input id="lastName" placeholder="Ej. García López" value={form.lastName} onChange={(v) => update('lastName', v)} required />
                    </FieldGroup>
                    <FieldGroup label="Email *" htmlFor="email">
                      <Input id="email" type="email" placeholder="correo@ejemplo.com" value={form.email} onChange={(v) => update('email', v)} required />
                    </FieldGroup>
                    <FieldGroup label="Teléfono *" htmlFor="phone">
                      <Input id="phone" type="tel" placeholder="600 000 000" value={form.phone} onChange={(v) => update('phone', v)} required />
                    </FieldGroup>
                    <FieldGroup label="Fecha de nacimiento *" htmlFor="birthDate" style={{ gridColumn: '1 / -1' }}>
                      <Input id="birthDate" type="date" value={form.birthDate} onChange={(v) => update('birthDate', v)} required />
                    </FieldGroup>
                  </div>
                )}

                {step === 2 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    <FieldGroup label="Categoría deseada *" htmlFor="category">
                      <div style={{ position: 'relative' }}>
                        <select
                          id="category"
                          value={form.category}
                          onChange={(e) => update('category', e.target.value)}
                          required
                          style={{
                            width: '100%', fontFamily: "'Plus Jakarta Sans', sans-serif",
                            padding: '12px 40px 12px 14px',
                            borderRadius: 12, border: '1.5px solid #E5E7EB',
                            fontSize: 15, color: form.category ? '#0F172A' : '#9CA3AF',
                            background: '#fff', appearance: 'none', outline: 'none', cursor: 'pointer',
                          }}
                        >
                          <option value="">Selecciona tu categoría...</option>
                          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <ChevronDown size={16} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: '#6B7280', pointerEvents: 'none' }} />
                      </div>
                    </FieldGroup>
                    <FieldGroup label="Mensaje / Experiencia previa" htmlFor="message">
                      <textarea
                        id="message"
                        value={form.message}
                        onChange={(e) => update('message', e.target.value)}
                        placeholder="Cuéntanos tu experiencia previa con el voleibol o cualquier información que quieras que sepamos..."
                        rows={5}
                        style={{
                          width: '100%', fontFamily: "'Plus Jakarta Sans', sans-serif",
                          padding: '12px 14px', borderRadius: 12,
                          border: '1.5px solid #E5E7EB', fontSize: 15, color: '#0F172A',
                          resize: 'vertical', outline: 'none', boxSizing: 'border-box',
                        }}
                      />
                    </FieldGroup>
                    <div style={{ background: '#FFF7ED', borderRadius: 12, padding: '14px 16px', display: 'flex', gap: 10, alignItems: 'flex-start', border: '1px solid #FDE68A' }}>
                      <AlertCircle size={18} color="#D97706" style={{ flexShrink: 0, marginTop: 1 }} />
                      <p style={{ fontSize: 13, color: '#92400E', margin: 0, lineHeight: 1.5 }}>
                        Primera semana de entrenamiento completamente gratuita. Después podrás formalizar la inscripción con total tranquilidad.
                      </p>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    {/* Summary */}
                    <div style={{ background: '#F8FAFC', borderRadius: 16, padding: '24px', border: '1px solid #E5E7EB' }}>
                      <h3 style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', margin: '0 0 16px' }}>Resumen de inscripción</h3>
                      {[
                        ['Nombre completo', `${form.firstName} ${form.lastName}`],
                        ['Email', form.email],
                        ['Teléfono', form.phone],
                        ['Fecha de nacimiento', form.birthDate],
                        ['Categoría', form.category],
                      ].map(([label, value]) => (
                        <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #E5E7EB' }}>
                          <span style={{ fontSize: 13, color: '#6B7280', fontWeight: 600 }}>{label}</span>
                          <span style={{ fontSize: 13, color: '#0F172A', fontWeight: 700 }}>{value}</span>
                        </div>
                      ))}
                    </div>

                    {/* GDPR */}
                    <CheckboxField
                      checked={form.gdpr}
                      onChange={(v) => update('gdpr', v)}
                      label={
                        <span style={{ fontSize: 13, color: '#374151', lineHeight: 1.5 }}>
                          He leído y acepto la <a href="#" style={{ color: BLUE, fontWeight: 600 }}>Política de Privacidad</a> y el tratamiento de mis datos conforme a la <strong>LOPDGDD</strong>. *
                        </span>
                      }
                    />
                    <CheckboxField
                      checked={form.imageRights}
                      onChange={(v) => update('imageRights', v)}
                      label={
                        <span style={{ fontSize: 13, color: '#374151', lineHeight: 1.5 }}>
                          Autorizo el uso de imágenes y vídeos en actividades del club para fines informativos y promocionales.
                        </span>
                      }
                    />
                  </div>
                )}

                {/* Navigation buttons */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32, gap: 12 }}>
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        padding: '12px 24px', borderRadius: 12,
                        border: '1.5px solid #E5E7EB', background: '#fff',
                        fontSize: 15, fontWeight: 700, color: '#374151', cursor: 'pointer',
                      }}
                    >
                      Atrás
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={step === 3 && !form.gdpr}
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      marginLeft: 'auto',
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      padding: '12px 28px', borderRadius: 12,
                      background: step === 3 && !form.gdpr ? '#9CA3AF' : BLUE,
                      color: '#fff', border: 'none',
                      fontSize: 15, fontWeight: 700, cursor: step === 3 && !form.gdpr ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    {step === 3 ? 'Enviar solicitud' : 'Continuar'}
                    <ChevronRight size={16} />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right — Contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'sticky', top: 96 }}>
            <div style={{ background: BLUE_DARK, borderRadius: 24, padding: '32px 28px', color: '#fff' }}>
              <h3 style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', margin: '0 0 8px' }}>¿Necesitas ayuda?</h3>
              <p style={{ fontSize: 14, color: '#BFDBFE', margin: '0 0 28px', lineHeight: 1.5 }}>
                Estamos disponibles para resolver cualquier duda sobre el proceso de inscripción o las categorías disponibles.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <a href="mailto:c.voleibol.alcala@gmail.com" style={{ display: 'flex', alignItems: 'flex-start', gap: 14, textDecoration: 'none' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Mail size={18} color="#60A5FA" />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#93C5FD', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 2 }}>Email</div>
                    <div style={{ fontSize: 14, color: '#fff', fontWeight: 600 }}>c.voleibol.alcala@gmail.com</div>
                  </div>
                </a>
                <a href="tel:636354471" style={{ display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Phone size={18} color="#60A5FA" />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#93C5FD', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 2 }}>Teléfono</div>
                    <div style={{ fontSize: 14, color: '#fff', fontWeight: 600 }}>636 35 44 71</div>
                  </div>
                </a>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MapPin size={18} color="#60A5FA" />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#93C5FD', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 2 }}>Dirección</div>
                    <div style={{ fontSize: 14, color: '#fff', fontWeight: 600, lineHeight: 1.4 }}>Pabellón Plácido Fernández Viagas<br />Alcalá de Guadaíra, Sevilla</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Schedule */}
            <div style={{ background: '#fff', borderRadius: 24, padding: '28px 24px', border: '1px solid #E5E7EB' }}>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: '#0F172A', margin: '0 0 20px' }}>Horarios de Entrenamiento</h3>
              {[
                { days: 'Lun / Mié / Vie', time: '17:00 — 19:00', team: 'Base (Alevín–Cadete)' },
                { days: 'Mar / Jue', time: '19:00 — 21:00', team: 'Juvenil & Junior' },
                { days: 'Mar / Jue / Sáb', time: '20:30 — 22:30', team: 'Senior' },
              ].map((h, i) => (
                <div key={i} style={{ padding: '14px 0', borderBottom: i < 2 ? '1px solid #F1F5F9' : 'none' }}>
                  <div style={{ fontSize: 13, color: '#6B7280', fontWeight: 600, marginBottom: 3 }}>{h.team}</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', marginBottom: 2 }}>{h.days}</div>
                  <div style={{ fontSize: 13, color: BLUE, fontWeight: 700 }}>{h.time}</div>
                </div>
              ))}
            </div>

            {/* Social proof */}
            <div style={{ background: '#ECFDF5', borderRadius: 16, padding: '20px 20px', border: '1px solid #BBF7D0', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <CheckCircle2 size={20} color="#059669" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <p style={{ fontSize: 14, fontWeight: 800, color: '#065F46', margin: '0 0 4px' }}>+200 deportistas activos</p>
                <p style={{ fontSize: 13, color: '#047857', margin: 0, lineHeight: 1.4 }}>Forma parte de la comunidad de voleibol más grande de la provincia.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FieldGroup({ label, htmlFor, children, style }: { label: string; htmlFor: string; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={style}>
      <label htmlFor={htmlFor} style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#374151', marginBottom: 6 }}>{label}</label>
      {children}
    </div>
  );
}

function Input({ id, type = 'text', placeholder, value, onChange, required }: {
  id: string; type?: string; placeholder?: string; value: string;
  onChange: (v: string) => void; required?: boolean;
}) {
  return (
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      style={{
        width: '100%', fontFamily: "'Plus Jakarta Sans', sans-serif",
        padding: '12px 14px', borderRadius: 12,
        border: '1.5px solid #E5E7EB', fontSize: 15, color: '#0F172A',
        outline: 'none', boxSizing: 'border-box', background: '#fff',
        transition: 'border-color 0.2s',
      }}
      onFocus={(e) => { e.target.style.borderColor = '#1D4ED8'; }}
      onBlur={(e) => { e.target.style.borderColor = '#E5E7EB'; }}
    />
  );
}

function CheckboxField({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: React.ReactNode }) {
  return (
    <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer' }}>
      <div
        onClick={() => onChange(!checked)}
        style={{
          width: 20, height: 20, borderRadius: 6, border: checked ? 'none' : '1.5px solid #D1D5DB',
          background: checked ? '#1D4ED8' : '#fff', display: 'flex', alignItems: 'center',
          justifyContent: 'center', flexShrink: 0, marginTop: 2, cursor: 'pointer',
          transition: 'all 0.2s',
        }}
      >
        {checked && <Check size={12} color="#fff" strokeWidth={3} />}
      </div>
      <div>{label}</div>
    </label>
  );
}
