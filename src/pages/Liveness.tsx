import { useState } from 'react';

import { IdentixiaFaceSdk } from '../data/sdk';
import { pickFromCamera, pickFromGallery, Picked } from '../data/photo';
import { asRecord, optNum } from '../data/types';
import { useApp } from '../sdk/SdkContext';
import { Button, Card, ImagePreview, KVRow, VerdictBanner } from '../ui/components';
import { DetailScreen } from '../ui/Screens';

export default function Liveness() {
  const app = useApp();
  const [img, setImg] = useState<Picked | null>(null);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const threshold = app.settings.livenessThreshold;

  /** Run the SDK's own liveness screen: same camera UX as the native samples. */
  const runNativeFlow = async () => {
    setImg(null);
    setResult(null);
    setError(null);
    setBusy(true);
    try {
      const outcome = await IdentixiaFaceSdk.startLivenessFlow({
        livenessThreshold: app.settings.livenessThreshold,
      });
      if (outcome.status === 'cancelled') return;
      if (outcome.status === 'failure') {
        setError(`${outcome.error} · ${outcome.message}`);
        return;
      }
      setResult(outcome.value);
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy(false);
    }
  };

  const run = async (source: 'camera' | 'gallery') => {
    const picked = source === 'camera' ? await pickFromCamera() : await pickFromGallery();
    if (!picked) return;
    setImg(picked); setResult(null); setError(null); setBusy(true);
    try { setResult(asRecord(await IdentixiaFaceSdk.checkLiveness(picked.base64))); } catch (e) { setError(String(e)); } finally { setBusy(false); }
  };

  const score = result ? optNum(result.score ?? result.livenessScore ?? result.liveness) : undefined;
  const quality = result ? optNum(result.quality ?? result.qualityScore) : undefined;
  const live = score != null && score >= threshold;

  return (
    <DetailScreen title="Passive liveness" subtitle="Score a real face against a printed photo or a screen replay, with image quality.">
      <ImagePreview dataUrl={img?.dataUrl} label="No photo yet" />
      <div style={{ display: 'flex', gap: 12 }}>
        <div style={{ flex: 1 }}><Button title="Camera" glyph="camera" variant="outlined" onClick={runNativeFlow} disabled={busy} /></div>
        <div style={{ flex: 1 }}><Button title="Check" glyph="liveness" onClick={() => run('gallery')} disabled={busy} loading={busy} /></div>
      </div>

      {error ? <VerdictBanner verdict="fail" title="Liveness failed" detail={error} /> : null}

      {result ? (
        <>
          <VerdictBanner
            verdict={score == null ? 'unknown' : live ? 'pass' : 'fail'}
            title={score == null ? 'No score returned' : live ? 'Live face' : 'Spoof / not live'}
            detail={score == null ? undefined : `Score ${score.toFixed(3)} · threshold ${threshold.toFixed(2)}`}
          />
          {score != null || quality != null ? (
            <Card>
              {score != null ? <KVRow label="Liveness score" value={score.toFixed(4)} /> : null}
              {quality != null ? <KVRow label="Image quality" value={quality.toFixed(3)} /> : null}
              <KVRow label="Live threshold" value={threshold.toFixed(2)} />
            </Card>
          ) : null}
        </>
      ) : null}
    </DetailScreen>
  );
}
