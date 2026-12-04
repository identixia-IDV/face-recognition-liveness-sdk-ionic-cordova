import { IonBackButton, IonButtons, IonContent, IonFooter, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React from 'react';

/** A top-level tab screen: a large inline header, then scrolling content. */
export function ScrollScreen({ title, eyebrow, subtitle, leading, children }: { title: string; eyebrow?: string; subtitle?: string; leading?: React.ReactNode; children: React.ReactNode }) {
  return (
    <IonPage>
      <IonContent>
        <div style={{ padding: '18px var(--ix-gutter) 0' }}>
          {leading ? <div style={{ marginBottom: 16 }}>{leading}</div> : null}
          {eyebrow ? <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: 1.1, textTransform: 'uppercase', color: 'var(--ix-primary)', marginBottom: 8 }}>{eyebrow}</div> : null}
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, color: 'var(--ix-on-surface)' }}>{title}</div>
          {subtitle ? <div style={{ marginTop: 10, fontSize: 14, lineHeight: '20px', color: 'var(--ix-on-surface-variant)' }}>{subtitle}</div> : null}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '22px var(--ix-gutter) 40px' }}>{children}</div>
      </IonContent>
    </IonPage>
  );
}

/** A pushed detail screen with a native back bar and optional footer action. */
export function DetailScreen({ title, subtitle, children, right, bottomBar, defaultHref = '/overview' }: { title: string; subtitle?: string; children: React.ReactNode; right?: React.ReactNode; bottomBar?: React.ReactNode; defaultHref?: string }) {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start"><IonBackButton defaultHref={defaultHref} /></IonButtons>
          <IonTitle>{title}</IonTitle>
          {right ? <IonButtons slot="end">{right}</IonButtons> : null}
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '12px var(--ix-gutter) 32px' }}>
          {subtitle ? <div style={{ fontSize: 14, lineHeight: '20px', color: 'var(--ix-on-surface-variant)' }}>{subtitle}</div> : null}
          {children}
        </div>
      </IonContent>
      {bottomBar ? (
        <IonFooter>
          <div style={{ padding: '10px var(--ix-gutter) 14px', background: 'var(--ix-surface)' }}>{bottomBar}</div>
        </IonFooter>
      ) : null}
    </IonPage>
  );
}
