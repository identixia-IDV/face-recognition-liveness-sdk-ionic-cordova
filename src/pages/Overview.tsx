import { IonSpinner } from '@ionic/react';
import { useHistory } from 'react-router';

import { useApp } from '../sdk/SdkContext';
import { engineLabel } from '../data/types';
import { ActionRow, Button, Card, Eyebrow, MetricTile, SectionHeader, StatusPill, Tag, verdictColors } from '../ui/components';
import { ScrollScreen } from '../ui/Screens';
import logo from '../assets/identixia_logo.png';

export default function Overview() {
  const app = useApp();
  const history = useHistory();
  const go = (path: string) => () => history.push(path);

  const ready = app.status === 'ready';
  const starting = app.status === 'initializing';
  const v = verdictColors(ready ? 'pass' : starting ? 'unknown' : 'fail');
  const lic = app.license;
  const n = app.people.length;

  const requireReady = (path: string) => () => {
    if (ready) history.push(path);
    else history.push('/license');
  };

  return (
    <ScrollScreen
      eyebrow="Identixia · on-device"
      title="Face recognition and liveness"
      subtitle="Every template, image and score in this app stays on the phone. Nothing is sent to Identixia."
      leading={<img src={logo} alt="Identixia" style={{ height: 26 }} />}>
      <Card color={ready || starting ? 'var(--ix-surface-lowest)' : 'var(--ix-error-container)'}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ width: 10, height: 10, borderRadius: 5, background: v.dot, marginRight: 10 }} />
          <div style={{ flex: 1 }}>
            <Eyebrow>Engine</Eyebrow>
            <div style={{ marginTop: 4, fontSize: 16, fontWeight: 600, color: 'var(--ix-on-surface)' }}>{engineLabel(app.status)}</div>
          </div>
          {starting ? <IonSpinner name="crescent" /> : null}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
          <StatusPill text={lic?.recognition ? 'Recognition' : 'No recognition'} verdict={lic?.recognition ? 'pass' : 'fail'} />
          <StatusPill text={lic?.liveness ? 'Liveness' : 'No liveness'} verdict={lic?.liveness ? 'pass' : 'fail'} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 12 }}>
          <div style={{ flex: 1 }}><Tag text={lic?.label || 'Unlicensed'} /></div>
          <span onClick={go('/license')} style={{ color: 'var(--ix-primary)', fontWeight: 600, cursor: 'pointer' }}>{ready ? 'License' : 'Fix license'}</span>
        </div>
        {!ready && !starting && app.lastError ? <div style={{ marginTop: 6, fontSize: 12.5, color: 'var(--ix-on-error-container)' }}>{app.lastError}</div> : null}
      </Card>

      <SectionHeader title="Start here" eyebrow="Actions" />
      <ActionRow glyph="enroll" title="Enroll a face" body="Detect, extract a template and check for duplicates before saving." onClick={requireReady('/enroll')} />
      <ActionRow glyph="identify" title="Identify (1:N)" body="Search every enrolled face, from the camera or from a photo." onClick={requireReady('/identify')} />
      <ActionRow glyph="liveness" title="Passive liveness" body="Score a real face against a photo or a screen — with image quality." onClick={requireReady('/liveness')} />
      <ActionRow glyph="active" title="Active liveness" body="Blink, smile, turn — challenge and response, with passive scoring underneath." onClick={requireReady('/active')} />
      <ActionRow glyph="analyze" title="Analyze attributes" body="Pose, age, gender, expression, quality and landmarks in one call." onClick={requireReady('/analyze')} />
      <ActionRow glyph="compare" title="Compare two faces (1:1)" body="Two templates, one similarity score against your threshold." onClick={requireReady('/compare')} />

      <Card>
        <SectionHeader title="This device" eyebrow="Current settings" trailing={<span onClick={go('/settings')} style={{ color: 'var(--ix-primary)', fontWeight: 600, cursor: 'pointer' }}>Change</span>} />
        <div style={{ display: 'flex', marginTop: 16 }}>
          <div style={{ flex: 1 }}><MetricTile label="Enrolled" value={`${n}`} caption={n === 1 ? 'person' : 'people'} /></div>
          <div style={{ flex: 1 }}><MetricTile label="Match at" value={app.settings.matchThreshold.toFixed(2)} caption="similarity" /></div>
          <div style={{ flex: 1 }}><MetricTile label="Live at" value={app.settings.livenessThreshold.toFixed(2)} caption="threshold" /></div>
        </div>
      </Card>

      <Card>
        <SectionHeader title="SDK lab" eyebrow="Every entry point" subtitle="Tracker, frame operations, IP camera and the raw license calls." />
        <div style={{ height: 14 }} />
        <Button title="Open the lab" glyph="lab" onClick={requireReady('/lab')} style={{ width: 'auto', alignSelf: 'flex-start', paddingLeft: 22, paddingRight: 22 }} />
      </Card>
    </ScrollScreen>
  );
}
