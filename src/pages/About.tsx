import { useApp } from '../sdk/SdkContext';
import { Card, Icon, KVRow, SectionHeader } from '../ui/components';
import { DetailScreen } from '../ui/Screens';
import logo from '../assets/identixia_logo.png';

export default function About() {
  const app = useApp();
  const v = app.version;

  return (
    <DetailScreen title="About" defaultHref="/settings">
      <Card>
        <img src={logo} alt="Identixia" style={{ height: 26 }} />
        <div style={{ marginTop: 14, fontSize: 20, fontWeight: 700, color: 'var(--ix-on-surface)' }}>Identixia Face SDK</div>
        <div style={{ marginTop: 6, fontSize: 14, lineHeight: '21px', color: 'var(--ix-on-surface-variant)' }}>
          On-device face detection, recognition and liveness. This Ionic sample calls the published binder — the same engine as the native app.
        </div>
      </Card>
      <Card>
        <SectionHeader title="Build" eyebrow="Version" />
        <div style={{ height: 8 }} />
        <KVRow label="SDK version" value={v?.sdkVersion || '–'} />
        <KVRow label="Model" value={v?.modelId || '–'} />
        <KVRow label="Template format" value={v ? `v${v.templateFormatVersion}` : '–'} />
        <KVRow label="Template size" value={v ? `${v.templateSizeBytes} B` : '–'} />
      </Card>
      <Card color="var(--ix-secondary-container)">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Icon name="lock" size={20} color="var(--ix-on-secondary-container)" />
          <div style={{ flex: 1, marginLeft: 12, fontSize: 14, lineHeight: '20px', color: 'var(--ix-on-secondary-container)' }}>
            Every template, image and score stays on this device. Nothing is sent to Identixia.
          </div>
        </div>
      </Card>
    </DetailScreen>
  );
}
