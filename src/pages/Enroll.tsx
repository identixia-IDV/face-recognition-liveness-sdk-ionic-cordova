import { useState } from 'react';
import { useHistory } from 'react-router';

import { IdentixiaFaceSdk } from '../data/sdk';
import { Candidate, identify } from '../data/faceOps';
import { pickFromCamera, pickFromGallery, Picked } from '../data/photo';
import { asRecord, FaceObservation, parseFace } from '../data/types';
import { useApp } from '../sdk/SdkContext';
import { Button, Card, ImagePreview, KVRow, SectionHeader, VerdictBanner } from '../ui/components';
import { DetailScreen } from '../ui/Screens';

export default function Enroll() {
  const app = useApp();
  const history = useHistory();
  const [img, setImg] = useState<Picked | null>(null);
  const [face, setFace] = useState<FaceObservation | null>(null);
  const [template, setTemplate] = useState('');
  const [dup, setDup] = useState<Candidate | null>(null);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Capture with the SDK's own capture screen: the shutter stays disabled until the
   * engine sees exactly one face, so an empty or two-person frame cannot be sent.
   */
  const captureNative = async () => {
    const outcome = await IdentixiaFaceSdk.startCaptureFlow();
    if (outcome.status === 'cancelled') return;
    if (outcome.status === 'failure') {
      setError(`${outcome.error} · ${outcome.message}`);
      return;
    }
    if (!outcome.imageBase64) return;
    await runPipeline({
      base64: outcome.imageBase64,
      dataUrl: `data:image/jpeg;base64,${outcome.imageBase64}`,
    });
  };

  const capture = async (source: 'camera' | 'gallery') => {
    const picked = source === 'camera' ? await pickFromCamera() : await pickFromGallery();
    if (!picked) return;
    await runPipeline(picked);
  };

  /** Detect, extract a template and check for duplicates. Shared by both capture paths. */
  const runPipeline = async (picked: Picked) => {
    setImg(picked); setFace(null); setTemplate(''); setDup(null); setError(null); setBusy(true);
    try {
      const detected = asRecord(await IdentixiaFaceSdk.detectLargest(picked.base64, { wantQuality: true, wantPose: true }));
      if (Object.keys(detected).length === 0) {
        setError('No face found. Try a clearer, front-facing photo.');
        return;
      }
      const f = parseFace(detected);
      const tpl = await IdentixiaFaceSdk.extractTemplate(picked.base64);
      const candidates = await identify(picked.base64, app.people, app.settings.matchThreshold, 1);
      setFace(f); setTemplate(tpl); setDup(candidates[0] ?? null);
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy(false);
    }
  };

  const save = () => {
    app.addPerson({ id: String(Date.now()), name: name.trim(), template, image: img?.base64, createdAt: Date.now() });
    history.goBack();
  };

  const canSave = template.length > 0 && name.trim().length > 0 && !busy;

  return (
    <DetailScreen
      title="Enroll a face"
      subtitle="Detect a face, extract a template and check for duplicates before saving."
      bottomBar={<Button title="Save to roster" onClick={save} disabled={!canSave} />}>
      <ImagePreview dataUrl={img?.dataUrl} label="No photo yet" />
      <div style={{ display: 'flex', gap: 12 }}>
        <div style={{ flex: 1 }}><Button title="Camera" glyph="camera" variant="outlined" onClick={captureNative} disabled={busy} /></div>
        <div style={{ flex: 1 }}><Button title="Gallery" glyph="gallery" variant="outlined" onClick={() => capture('gallery')} disabled={busy} /></div>
      </div>

      {error ? <VerdictBanner verdict="fail" title="Could not enroll" detail={error} /> : null}

      {face ? (
        <>
          <Card>
            <SectionHeader title="Detected face" eyebrow="Quality" />
            <div style={{ height: 8 }} />
            <KVRow label="Detection confidence" value={face.detectionConfidence.toFixed(2)} />
            {face.qualityScore != null ? <KVRow label="Image quality" value={face.qualityScore.toFixed(2)} /> : null}
            {face.yaw != null ? <KVRow label="Pose (yaw / pitch)" value={`${face.yaw.toFixed(0)}° / ${face.pitch?.toFixed(0) ?? '–'}°`} /> : null}
            <KVRow label="Template" value={`${template.length} B (base64)`} />
          </Card>
          {dup ? <VerdictBanner verdict="unknown" title="Possible duplicate" detail={`Looks like ${dup.tag} · ${dup.similarity.toFixed(2)}. You can still save.`} /> : null}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name (e.g. Jordan Reyes)"
            style={{ border: '1px solid var(--ix-outline-variant)', borderRadius: 'var(--ix-radius-md)', background: 'var(--ix-surface-lowest)', color: 'var(--ix-on-surface)', padding: '14px', fontSize: 15 }}
          />
        </>
      ) : null}
    </DetailScreen>
  );
}
