import React, { useEffect } from 'react';

// --- MODAL COMPONENT ---
export function Modal({
  open,
  onClose,
  title,
  subtitle,
  icon,
  variant = "default",
  footer,
  children,
}) {
  useEffect(() => {
    if (!open) return;
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  const accentColor = {
    default: "var(--accent)",
    success: "var(--success)",
    info:    "var(--info)",
    danger:  "var(--accent)",
  }[variant] ?? "var(--accent)";

  const overlayStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
    alignItems: 'center', justifyContent: 'center', zIndex: 1000,
    padding: '20px'
  };

  const modalBoxStyle = {
    background: 'var(--paper, #fff)',
    borderRadius: '8px',
    width: '100%',
    maxWidth: '500px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
    overflow: 'hidden',
    position: 'relative'
  };

  return (
    <div
      style={overlayStyle}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div style={modalBoxStyle}>
        {/* Accent bar */}
        <div style={{ height: '4px', background: accentColor }} />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', padding: '20px 20px 12px 20px' }}>
          {icon && (
            <div
              style={{ 
                width: '40px', height: '40px', borderRadius: '50%', 
                display: 'flex', alignItems: 'center', justifyContent: 'center', 
                fontSize: '20px', flexShrink: 0,
                background: "var(--warm)", border: "1.5px solid var(--border)" 
              }}
            >
              {icon}
            </div>
          )}

          <div style={{ flex: 1 }}>
            <h2
              id="modal-title"
              style={{ fontWeight: 800, fontSize: '1.05rem', margin: 0, letterSpacing: '-0.02em', lineHeight: 1.2 }}
            >
              {title}
            </h2>
            {subtitle && (
              <p style={{ fontSize: '0.68rem', marginTop: '2px', fontFamily: "'DM Mono', monospace", color: "var(--muted)" }}>
                {subtitle}
              </p>
            )}
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            style={{
              flexShrink: 0, width: '28px', height: '28px', display: 'flex', 
              alignItems: 'center', justifyContent: 'center', fontSize: '14px', 
              borderRadius: '4px', border: "1px solid var(--border)",
              color: "var(--muted)", background: "transparent", cursor: "pointer"
            }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        {children && (
          <div style={{ padding: '0 20px 20px 20px', fontSize: '14px', lineHeight: 1.6, color: "#444" }}>
            {children}
          </div>
        )}

        {/* Footer */}
        {footer && (
          <div style={{ 
            padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', 
            gap: '10px', flexWrap: 'wrap', borderTop: "1px solid var(--warm)", background: "var(--paper)" 
          }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

// --- CARD COMPONENT ---
export function Card({ children, hoverable = false, dark = false, accentBar = false, onClick }) {
  const cardStyle = {
    position: 'relative',
    background: dark ? 'var(--ink, #111)' : 'var(--paper, #fff)',
    color: dark ? '#fff' : 'inherit',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    overflow: 'hidden',
    cursor: onClick ? 'pointer' : 'default',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    borderTop: accentBar ? '4px solid var(--accent)' : '1px solid var(--border)'
  };

  return (
    <div style={cardStyle} onClick={onClick}>
      {children}
    </div>
  );
}

Card.Header = ({ children }) => <div style={{ padding: '20px 20px 0 20px' }}>{children}</div>;

Card.Eyebrow = ({ children }) => (
  <p style={{ marginBottom: '6px', fontSize: '0.62rem', letterSpacing: '0.18em', uppercase: 'true', fontFamily: "'DM Mono', monospace", color: "var(--muted)" }}>
    {children}
  </p>
);

Card.Title = ({ children }) => (
  <h3 style={{ fontWeight: 800, fontSize: '1.05rem', lineHeight: 1.2, letterSpacing: '-0.02em', margin: '0 0 4px 0' }}>
    {children}
  </h3>
);

Card.Subtitle = ({ children }) => (
  <p style={{ fontSize: '0.72rem', fontFamily: "'DM Mono', monospace", color: "var(--muted)", margin: 0 }}>
    {children}
  </p>
);

Card.Image = ({ emoji = "🖼", alt = "" }) => (
  <div
    style={{ 
      width: '100%', height: '144px', display: 'flex', alignItems: 'center', 
      justifyContent: 'center', fontSize: '40px', userSelect: 'none',
      background: "linear-gradient(135deg, var(--warm) 0%, var(--border) 100%)" 
    }}
    role={alt ? "img" : "presentation"}
    aria-label={alt || undefined}
  >
    {emoji}
  </div>
);

Card.Body = ({ children }) => (
  <div style={{ padding: '16px 20px', fontSize: '14px', lineHeight: 1.6, color: "#444" }}>
    {children}
  </div>
);

Card.Footer = ({ children }) => (
  <div style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', borderTop: "1px solid var(--warm)" }}>
    {children}
  </div>
);

Card.Badge = ({ children }) => (
  <span style={{ 
    position: 'absolute', top: '14px', right: '14px', fontSize: '0.58rem', 
    fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', 
    padding: '2px 8px', borderRadius: '2px', color: '#fff',
    fontFamily: "'DM Mono', monospace", background: "var(--accent)" 
  }}>
    {children}
  </span>
);

export function StatCard({ label, value, delta, up = true }) {
  return (
    <Card accentBar>
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <p style={{ fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase', margin: '0 0 4px 0', fontFamily: "'DM Mono', monospace", color: "var(--muted)" }}>
          {label}
        </p>
        <span style={{ fontSize: '2.4rem', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.05em' }}>
          {value}
        </span>
        <span style={{ fontSize: '12px', fontFamily: "'DM Mono', monospace", color: up ? "var(--success)" : "var(--accent)" }}>
          {up ? "▲" : "▼"} {delta}
        </span>
      </div>
    </Card>
  );
}

// --- BUTTON COMPONENT ---
export function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  icon,
  onClick,
  type = "button",
}) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary': return { background: 'var(--warm)', color: 'var(--ink)', border: '1px solid var(--border)' };
      case 'danger':    return { background: 'var(--accent)', color: '#fff', border: 'none' };
      case 'success':   return { background: 'var(--success)', color: '#fff', border: 'none' };
      case 'ghost':     return { background: 'transparent', color: 'var(--muted)', border: 'none' };
      default:          return { background: 'var(--ink)', color: '#fff', border: 'none' };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm': return { padding: '4px 10px', fontSize: '12px' };
      case 'lg': return { padding: '12px 24px', fontSize: '16px' };
      default:   return { padding: '8px 16px', fontSize: '14px' };
    }
  };

  const baseStyle = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', 
    gap: '8px', fontWeight: 600, borderRadius: '4px', cursor: (disabled || loading) ? 'not-allowed' : 'pointer',
    opacity: (disabled || loading) ? 0.6 : 1, transition: 'all 0.2s',
    ...getVariantStyles(),
    ...getSizeStyles()
  };

  return (
    <button type={type} style={baseStyle} disabled={disabled || loading} onClick={onClick}>
      {loading && (
        <span style={{
            width: '12px', height: '12px', borderRadius: '50%',
            border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "currentColor",
            animation: 'spin 0.8s linear infinite'
          }}
        />
      )}
      {!loading && icon && <span style={{ lineHeight: 1 }}>{icon}</span>}
      {children}
    </button>
  );
}
