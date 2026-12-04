import { useHistory } from 'react-router';

import { useApp } from '../sdk/SdkContext';
import { engineLabel } from '../data/types';
import { Card, Eyebrow, Icon, SectionHeader, Stepper, verdictColors } from '../ui/components';
import { ScrollScreen } from '../ui/Screens';

export default function Settings() {
  const app = useApp();
  const history = useHistory();
  const ready = app.status === 'ready';
  const v = verdictColors(ready ? 'pass' : 'fail');

  return (
    <ScrollScreen eyebrow="This device" title="Settings" subtitle="Thresholds apply to Identify, Compare and liveness across the app.">
      <Card color={ready ? 'var(--ix-surface-lowest)' : 'var(--ix-error-container)'}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ width: 10, height: 10, borderRadius: 5, background: v.dot, marginRight: 12 }} />
          <div style={{ flex: 1 }}>
            <Eyebrow>Engine</Eyebrow>
            <div style={{ marginTop: 4, fontSize: 16, fontWeight: 600, color: 'var(--ix-on-surface)' }}>{engineLabel(app.status)}</div>
          </div>
          <span onClick={() => app.refreshEngine()} style={{ color: 'var(--ix-primary)', fontWeight: 600, cursor: 'pointer' }}>Refresh</span>
        </div>
      </Card>

      <Card>
        <SectionHeader title="Thresholds" eyebrow="Tuning" />
        <div style={{ height: 12 }} />
        <Stepper label="Match threshold" value={app.settings.matchThreshold} min={0.5} max={0.99} onChange={app.setMatchThreshold} />
        <div style={{ height: 18 }} />
        <Stepper label="Liveness threshold" value={app.settings.livenessThreshold} min={0.1} max={0.95} onChange={app.setLivenessThreshold} />
      </Card>

      <Card padding={0}>
        <NavTile glyph="license" title="License" subtitle={app.license?.label || 'Manage key & capabilities'} onClick={() => history.push('/license')} />
        <div style={{ height: 1, background: 'var(--ix-outline-variant)' }} />
        <NavTile glyph="about" title="About" subtitle={app.version?.sdkVersion ? `SDK ${app.version.sdkVersion}` : 'SDK details'} onClick={() => history.push('/about')} />
      </Card>
    </ScrollScreen>
  );
}

function NavTile({ glyph, title, subtitle, onClick }: { glyph: string; title: string; subtitle: string; onClick: () => void }) {
  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', padding: '16px', cursor: 'pointer' }}>
      <Icon name={glyph} size={20} color="var(--ix-on-surface-variant)" />
      <div style={{ flex: 1, marginLeft: 12 }}>
        <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--ix-on-surface)' }}>{title}</div>
        <div style={{ marginTop: 2, fontSize: 13, color: 'var(--ix-on-surface-variant)' }}>{subtitle}</div>
      </div>
      <Icon name="chevron" size={20} color="var(--ix-on-surface-variant)" />
    </div>
  );
}
