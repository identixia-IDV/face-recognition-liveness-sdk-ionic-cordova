import { IonIcon, IonSpinner } from '@ionic/react';
import {
  homeOutline, home, peopleOutline, people, scanOutline, scan, flaskOutline, flask,
  settingsOutline, settings, personAddOutline, pulseOutline, happyOutline, sparklesOutline,
  swapHorizontalOutline, locateOutline, videocamOutline, appsOutline, cardOutline,
  informationCircleOutline, cameraOutline, imagesOutline, trashOutline, createOutline,
  refreshOutline, copyOutline, searchOutline, chevronForward, arrowForward, checkmarkCircle,
  closeCircle, helpCircle, cameraReverseOutline, lockClosedOutline,
} from 'ionicons/icons';
import React from 'react';

export type Verdict = 'pass' | 'fail' | 'unknown';

const ICONS: Record<string, string> = {
  home, homeOutline, people, peopleOutline, identify: scan, identifyOutline: scanOutline,
  lab: flask, labOutline: flaskOutline, settings, settingsOutline,
  enroll: personAddOutline, liveness: pulseOutline, active: happyOutline, analyze: sparklesOutline,
  compare: swapHorizontalOutline, tracker: locateOutline, ipcamera: videocamOutline, frame: appsOutline,
  license: cardOutline, about: informationCircleOutline, camera: cameraOutline, gallery: imagesOutline,
  delete: trashOutline, edit: createOutline, refresh: refreshOutline, copy: copyOutline,
  match: searchOutline, chevron: chevronForward, arrow: arrowForward, pass: checkmarkCircle,
  fail: closeCircle, unknown: helpCircle, flip: cameraReverseOutline, lock: lockClosedOutline,
};

export function Icon({ name, size = 18, color }: { name: string; size?: number; color?: string }) {
  return <IonIcon icon={ICONS[name] ?? helpCircle} style={{ fontSize: size, color: color ?? 'inherit' }} />;
}

export function verdictColors(v: Verdict) {
  switch (v) {
    case 'pass':
      return { bg: 'var(--ix-secondary-container)', fg: 'var(--ix-on-secondary-container)', dot: 'var(--ix-secondary)' };
    case 'fail':
      return { bg: 'var(--ix-error-container)', fg: 'var(--ix-on-error-container)', dot: 'var(--ix-error)' };
    default:
      return { bg: 'var(--ix-surface-high)', fg: 'var(--ix-on-surface-variant)', dot: 'var(--ix-on-surface-variant)' };
  }
}

export function Eyebrow({ children, color }: { children: React.ReactNode; color?: string }) {
  return (
    <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: 1.1, textTransform: 'uppercase', color: color ?? 'var(--ix-on-surface-variant)' }}>
      {children}
    </div>
  );
}

export function SectionHeader({ title, eyebrow, subtitle, trailing }: { title: string; eyebrow?: string; subtitle?: string; trailing?: React.ReactNode }) {
  return (
    <div>
      {eyebrow ? <div style={{ marginBottom: 6 }}><Eyebrow>{eyebrow}</Eyebrow></div> : null}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ flex: 1, fontSize: 20, fontWeight: 700, letterSpacing: -0.2, color: 'var(--ix-on-surface)' }}>{title}</div>
        {trailing}
      </div>
      {subtitle ? <div style={{ marginTop: 6, fontSize: 14, lineHeight: '20px', color: 'var(--ix-on-surface-variant)' }}>{subtitle}</div> : null}
    </div>
  );
}

export function Card({ children, color, onClick, padding = 18, style }: { children: React.ReactNode; color?: string; onClick?: () => void; padding?: number; style?: React.CSSProperties }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: color ?? 'var(--ix-surface-lowest)',
        border: '1px solid var(--ix-outline-variant)',
        borderRadius: 'var(--ix-radius-lg)',
        padding,
        cursor: onClick ? 'pointer' : undefined,
        ...style,
      }}>
      {children}
    </div>
  );
}

export function MetricTile({ label, value, caption }: { label: string; value: string; caption?: string }) {
  return (
    <div>
      <Eyebrow>{label}</Eyebrow>
      <div style={{ marginTop: 6, fontSize: 24, fontWeight: 700, color: 'var(--ix-on-surface)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</div>
      {caption ? <div style={{ marginTop: 2, fontSize: 12, color: 'var(--ix-on-surface-variant)' }}>{caption}</div> : null}
    </div>
  );
}

export function StatusPill({ text, verdict }: { text: string; verdict: Verdict }) {
  const v = verdictColors(verdict);
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', background: v.bg, borderRadius: 999, padding: '7px 11px' }}>
      <span style={{ width: 7, height: 7, borderRadius: 4, background: v.dot, marginRight: 7 }} />
      <span style={{ fontSize: 12.5, fontWeight: 600, color: v.fg }}>{text}</span>
    </div>
  );
}

export function Tag({ text, glyph }: { text: string; glyph?: string }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', background: 'var(--ix-surface-high)', borderRadius: 999, padding: '6px 11px' }}>
      {glyph ? <span style={{ marginRight: 5, display: 'inline-flex' }}><Icon name={glyph} size={13} color="var(--ix-on-surface-variant)" /></span> : null}
      <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ix-on-surface-variant)' }}>{text}</span>
    </div>
  );
}

export function OverlayTag({ label }: { label: string }) {
  return (
    <span style={{ position: 'absolute', top: -20, left: 0, color: '#fff', fontSize: 12, fontWeight: 700, background: 'rgba(0,0,0,0.5)', padding: '0 4px', borderRadius: 4, whiteSpace: 'nowrap' }}>
      {label}
    </span>
  );
}

export function ActionRow({ glyph, title, body, onClick }: { glyph: string; title: string; body: string; onClick: () => void }) {
  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', background: 'var(--ix-surface-lowest)', border: '1px solid var(--ix-outline-variant)', borderRadius: 'var(--ix-radius-lg)', padding: 14, cursor: 'pointer' }}>
      <div style={{ width: 42, height: 42, borderRadius: 'var(--ix-radius-md)', background: 'var(--ix-primary-container)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={glyph} size={20} color="var(--ix-on-primary-container)" />
      </div>
      <div style={{ flex: 1, margin: '0 13px' }}>
        <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--ix-on-surface)' }}>{title}</div>
        <div style={{ marginTop: 2, fontSize: 13, lineHeight: '18px', color: 'var(--ix-on-surface-variant)' }}>{body}</div>
      </div>
      <Icon name="chevron" size={18} color="var(--ix-on-surface-variant)" />
    </div>
  );
}

export function VerdictBanner({ verdict, title, detail }: { verdict: Verdict; title: string; detail?: string }) {
  const v = verdictColors(verdict);
  return (
    <div style={{ display: 'flex', alignItems: 'center', background: v.bg, borderRadius: 'var(--ix-radius-lg)', padding: 16 }}>
      <Icon name={verdict} size={28} color={v.dot} />
      <div style={{ flex: 1, marginLeft: 14 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: v.fg }}>{title}</div>
        {detail ? <div style={{ marginTop: 2, fontSize: 12.5, color: v.fg }}>{detail}</div> : null}
      </div>
    </div>
  );
}

export function ImagePreview({ base64, dataUrl, label, height = 220 }: { base64?: string | null; dataUrl?: string | null; label?: string; height?: number }) {
  const src = dataUrl ?? (base64 ? `data:image/jpeg;base64,${base64}` : null);
  return (
    <div style={{ height, borderRadius: 'var(--ix-radius-lg)', overflow: 'hidden', background: 'var(--ix-surface-high)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {src ? <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ color: 'var(--ix-on-surface-variant)' }}>{label ?? 'No image'}</span>}
    </div>
  );
}

export function KVRow({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <div style={{ display: 'flex', padding: '7px 0', alignItems: 'flex-start' }}>
      <div style={{ flex: 1, fontSize: 14, color: 'var(--ix-on-surface-variant)' }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 600, color: valueColor ?? 'var(--ix-on-surface)', textAlign: 'right' }}>{value}</div>
    </div>
  );
}

export function Button({ title, onClick, variant = 'filled', glyph, disabled, loading, danger, style }: { title: string; onClick: () => void; variant?: 'filled' | 'outlined' | 'text'; glyph?: string; disabled?: boolean; loading?: boolean; danger?: boolean; style?: React.CSSProperties }) {
  const base = danger ? 'var(--ix-error)' : 'var(--ix-primary)';
  const isDisabled = disabled || loading;
  const bg = variant === 'filled' ? base : 'transparent';
  const fg = variant === 'filled' ? (danger ? 'var(--ix-on-error)' : 'var(--ix-on-primary)') : base;
  return (
    <button
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
      style={{
        minHeight: 50, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        borderRadius: 'var(--ix-radius-md)', padding: '0 18px', background: bg, color: fg,
        border: variant === 'outlined' ? '1px solid var(--ix-outline)' : 'none',
        fontSize: 15, fontWeight: 600, opacity: isDisabled ? 0.5 : 1, cursor: isDisabled ? 'default' : 'pointer',
        ...style,
      }}>
      {loading ? <IonSpinner name="crescent" style={{ width: 20, height: 20, color: fg }} /> : (
        <>
          {glyph ? <Icon name={glyph} size={16} color={fg} /> : null}
          <span>{title}</span>
        </>
      )}
    </button>
  );
}

export function Stepper({ label, value, min, max, step = 0.01, onChange }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void }) {
  const clamp = (v: number) => Math.min(max, Math.max(min, Math.round(v * 100) / 100));
  const pct = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ flex: 1, fontSize: 16, fontWeight: 600, color: 'var(--ix-on-surface)' }}>{label}</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ix-primary)' }}>{value.toFixed(2)}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', marginTop: 10, gap: 12 }}>
        <Round glyph="–" onClick={() => onChange(clamp(value - step))} />
        <div style={{ flex: 1, height: 6, borderRadius: 3, background: 'var(--ix-surface-highest)' }}>
          <div style={{ width: `${pct * 100}%`, height: 6, borderRadius: 3, background: 'var(--ix-primary)' }} />
        </div>
        <Round glyph="+" onClick={() => onChange(clamp(value + step))} />
      </div>
    </div>
  );
}

function Round({ glyph, onClick }: { glyph: string; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{ width: 36, height: 36, borderRadius: 18, border: '1px solid var(--ix-outline)', background: 'transparent', color: 'var(--ix-on-surface)', fontSize: 20, fontWeight: 700, cursor: 'pointer', lineHeight: '20px' }}>
      {glyph}
    </button>
  );
}
