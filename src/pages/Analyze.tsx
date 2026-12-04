import { useState } from 'react';

import { IdentixiaFaceSdk } from '../data/sdk';
import { pickFromCamera, pickFromGallery, Picked } from '../data/photo';
import { asRecord, FaceObservation, parseFace } from '../data/types';
import { Button, Card, ImagePreview, KVRow, SectionHeader, VerdictBanner } from '../ui/components';
import { DetailScreen } from '../ui/Screens';

export default function Analyze() {
  const [img, setImg] = useState<Picked | null>(null);
  const [face, setFace] = useState<FaceObservation | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (source: 'camera' | 'gallery') => {
    const picked = source === 'camera' ? await pickFromCamera() : await pickFromGallery();
    if (!picked) return;
    setImg(picked); setFace(null); setError(null); setBusy(true);
    try {
      const detected = asRecord(await IdentixiaFaceSdk.detectLargest(picked.base64, { wantPose: true, wantDemographics: true, wantExpression: true, wantQuality: true, wantLandmarks: true, wantLiveness: true }));
      if (Object.keys(detected).length === 0) setError('No face found.');
      else setFace(parseFace(detected));
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy(false);
    }
  };

  const i = (v: number) => Math.round(v).toString();
  const f = face;

  return (
    <DetailScreen title="Analyze attributes" subtitle="Pose, age, gender, quality, liveness and landmarks from a single detection call.">
      <ImagePreview dataUrl={img?.dataUrl} label="No photo yet" />
      <div style={{ display: 'flex', gap: 12 }}>
        <div style={{ flex: 1 }}><Button title="Camera" glyph="camera" variant="outlined" onClick={() => run('camera')} disabled={busy} /></div>
        <div style={{ flex: 1 }}><Button title="Analyze" glyph="analyze" onClick={() => run('gallery')} disabled={busy} loading={busy} /></div>
      </div>

      {error ? <VerdictBanner verdict="fail" title="No result" detail={error} /> : null}

      {f ? (
        <>
          <Card>
            <SectionHeader title="Attributes" eyebrow="Largest face" />
            <div style={{ height: 8 }} />
            <KVRow label="Detection confidence" value={f.detectionConfidence.toFixed(2)} />
            {f.age >= 0 ? <KVRow label="Age (est.)" value={`${f.age}`} /> : null}
            {f.genderLabel ? <KVRow label="Gender" value={f.genderLabel} /> : null}
            {f.qualityScore != null ? <KVRow label="Quality" value={f.qualityScore.toFixed(2)} /> : null}
            {f.livenessScore != null ? <KVRow label="Liveness" value={f.livenessScore.toFixed(2)} /> : null}
          </Card>
          <Card>
            <SectionHeader title="Geometry" eyebrow="Pose & bounds" />
            <div style={{ height: 8 }} />
            {f.yaw != null ? <KVRow label="Yaw" value={`${f.yaw.toFixed(1)}°`} /> : null}
            {f.pitch != null ? <KVRow label="Pitch" value={`${f.pitch.toFixed(1)}°`} /> : null}
            {f.roll != null ? <KVRow label="Roll" value={`${f.roll.toFixed(1)}°`} /> : null}
            <KVRow label="Landmarks" value={`${f.landmarks.length} points`} />
            <KVRow label="Bounds" value={`${i(f.bounds.left)},${i(f.bounds.top)} · ${i(f.bounds.right)},${i(f.bounds.bottom)}`} />
          </Card>
        </>
      ) : null}
    </DetailScreen>
  );
}
