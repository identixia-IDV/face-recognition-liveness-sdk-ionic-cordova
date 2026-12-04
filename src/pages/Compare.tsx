import { useState } from 'react';

import { IdentixiaFaceSdk } from '../data/sdk';
import { pickFromGallery, Picked } from '../data/photo';
import { useApp } from '../sdk/SdkContext';
import { Button, Card, ImagePreview, KVRow, VerdictBanner } from '../ui/components';
import { DetailScreen } from '../ui/Screens';

export default function Compare() {
  const app = useApp();
  const [a, setA] = useState<Picked | null>(null);
  const [b, setB] = useState<Picked | null>(null);
  const [tplA, setTplA] = useState('');
  const [tplB, setTplB] = useState('');
  const [sim, setSim] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const threshold = app.settings.matchThreshold;

  const pick = async (isA: boolean) => {
    const picked = await pickFromGallery();
    if (!picked) return;
    if (isA) { setA(picked); setTplA(''); } else { setB(picked); setTplB(''); }
    setSim(null); setError(null); setBusy(true);
    try {
      const tpl = await IdentixiaFaceSdk.extractTemplate(picked.base64);
      if (isA) setTplA(tpl); else setTplB(tpl);
      if (!tpl) setError(`No face found in ${isA ? 'face A' : 'face B'}.`);
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy(false);
    }
  };

  const compare = async () => {
    setBusy(true);
    try { setSim(await IdentixiaFaceSdk.compare(tplA, tplB)); } catch (e) { setError(String(e)); } finally { setBusy(false); }
  };

  const ready = tplA.length > 0 && tplB.length > 0 && !busy;
  const pass = sim != null && sim >= threshold;

  return (
    <DetailScreen
      title="Compare (1:1)"
      subtitle="Extract a template from each face and score their similarity against your threshold."
      bottomBar={<Button title="Compare faces" onClick={compare} disabled={!ready} loading={busy} />}>
      <div style={{ display: 'flex', gap: 12 }}>
        <FacePicker label="Face A" picked={a} has={tplA.length > 0} onClick={() => pick(true)} />
        <FacePicker label="Face B" picked={b} has={tplB.length > 0} onClick={() => pick(false)} />
      </div>

      {error ? <VerdictBanner verdict="fail" title="Problem" detail={error} /> : null}

      {sim != null ? (
        <>
          <VerdictBanner verdict={pass ? 'pass' : 'fail'} title={pass ? 'Same person' : 'Different person'} detail={`Similarity ${sim.toFixed(3)} · threshold ${threshold.toFixed(2)}`} />
          <Card>
            <div style={{ height: 8, borderRadius: 4, background: 'var(--ix-surface-highest)' }}>
              <div style={{ width: `${Math.max(0, Math.min(1, sim)) * 100}%`, height: 8, borderRadius: 4, background: pass ? 'var(--ix-secondary)' : 'var(--ix-error)' }} />
            </div>
            <div style={{ height: 10 }} />
            <KVRow label="Similarity" value={sim.toFixed(4)} />
            <KVRow label="Match threshold" value={threshold.toFixed(2)} />
          </Card>
        </>
      ) : null}
    </DetailScreen>
  );
}

function FacePicker({ label, picked, has, onClick }: { label: string; picked: Picked | null; has: boolean; onClick: () => void }) {
  return (
    <div style={{ flex: 1 }}>
      <div onClick={onClick} style={{ cursor: 'pointer' }}>
        <ImagePreview dataUrl={picked?.dataUrl} label="Tap to pick" height={150} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', marginTop: 8 }}>
        <span style={{ color: has ? 'var(--ix-secondary)' : 'var(--ix-on-surface-variant)', marginRight: 6 }}>{has ? '●' : '○'}</span>
        <span style={{ fontWeight: 600, color: 'var(--ix-on-surface)' }}>{label}</span>
      </div>
    </div>
  );
}
