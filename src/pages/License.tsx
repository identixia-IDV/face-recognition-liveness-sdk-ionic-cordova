import { IonButton, useIonToast } from '@ionic/react';
import { useState } from 'react';

import { useApp } from '../sdk/SdkContext';
import { Button, Card, KVRow, SectionHeader, VerdictBanner } from '../ui/components';
import { DetailScreen } from '../ui/Screens';

export default function License() {
  const app = useApp();
  const [key, setKey] = useState(app.settings.licenseKey);
  const [applying, setApplying] = useState(false);
  const [presentToast] = useIonToast();
  const lic = app.license;
  const licensed = lic?.licensed ?? false;

  const apply = async () => {
    setApplying(true);
    await app.applyLicense(key.trim());
    setApplying(false);
    presentToast({ message: 'License applied — engine restarted', duration: 1800 });
  };

  const copyCode = () => {
    navigator.clipboard?.writeText(app.machineCode).catch(() => undefined);
    presentToast({ message: 'Machine code copied', duration: 1400 });
  };

  return (
    <DetailScreen title="License" defaultHref="/settings" bottomBar={<Button title="Apply license & restart" onClick={apply} loading={applying} />}>
      <VerdictBanner verdict={licensed ? 'pass' : 'fail'} title={licensed ? 'Licensed' : 'Not licensed'} detail={lic?.label || 'Paste a key below to activate.'} />
      <Card>
        <SectionHeader title="Capabilities" eyebrow="Entitlements" />
        <div style={{ height: 8 }} />
        <KVRow label="Level" value={lic ? `${lic.levelName} (${lic.level})` : '–'} />
        <KVRow label="Recognition" value={lic?.recognition ? 'Enabled' : 'Off'} />
        <KVRow label="Liveness" value={lic?.liveness ? 'Enabled' : 'Off'} />
      </Card>
      <Card>
        <SectionHeader title="Machine code" eyebrow="This device" trailing={<IonButton fill="clear" size="small" onClick={copyCode}>Copy</IonButton>} />
        <div style={{ height: 8 }} />
        <div style={{ fontFamily: 'monospace', color: 'var(--ix-on-surface)', lineHeight: '20px', wordBreak: 'break-all' }}>{app.machineCode || '…'}</div>
      </Card>
      <textarea
        value={key}
        onChange={(e) => setKey(e.target.value)}
        placeholder="License key"
        rows={3}
        style={{ border: '1px solid var(--ix-outline-variant)', borderRadius: 'var(--ix-radius-md)', background: 'var(--ix-surface-lowest)', color: 'var(--ix-on-surface)', padding: 14, fontSize: 14, resize: 'vertical', fontFamily: 'inherit' }}
      />
    </DetailScreen>
  );
}
