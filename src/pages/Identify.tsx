import { useState } from 'react';

import { Candidate, identify } from '../data/faceOps';
import { pickFromCamera, pickFromGallery, Picked } from '../data/photo';
import { useApp } from '../sdk/SdkContext';
import { Button, Card, ImagePreview, SectionHeader, VerdictBanner } from '../ui/components';
import { ScrollScreen } from '../ui/Screens';

export default function Identify() {
  const app = useApp();
  const [probe, setProbe] = useState<Picked | null>(null);
  const [candidates, setCandidates] = useState<Candidate[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const threshold = app.settings.matchThreshold;
  const hasRoster = app.people.length > 0;

  const run = async (source: 'camera' | 'gallery') => {
    const picked = source === 'camera' ? await pickFromCamera() : await pickFromGallery();
    if (!picked) return;
    setProbe(picked); setCandidates(null); setError(null); setBusy(true);
    try {
      setCandidates(await identify(picked.base64, app.people, threshold));
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy(false);
    }
  };

  const best = candidates && candidates.length > 0 ? candidates[0] : null;
  const pass = best != null && best.similarity >= threshold;

  return (
    <ScrollScreen
      eyebrow="1:N search"
      title="Identify"
      subtitle={hasRoster ? `Search a probe face against all ${app.people.length} enrolled templates.` : 'Enrol some faces first — Identify searches against the on-device roster.'}>
      <ImagePreview dataUrl={probe?.dataUrl} label="No probe yet" />
      <div style={{ display: 'flex', gap: 12 }}>
        <div style={{ flex: 1 }}><Button title="Camera" glyph="camera" variant="outlined" onClick={() => run('camera')} disabled={!hasRoster || busy} /></div>
        <div style={{ flex: 1 }}><Button title="Identify" glyph="identify" onClick={() => run('gallery')} disabled={!hasRoster || busy} loading={busy} /></div>
      </div>

      {error ? <VerdictBanner verdict="fail" title="Identify failed" detail={error} /> : null}
      {candidates && candidates.length === 0 ? <VerdictBanner verdict="fail" title="No match" detail="No enrolled face scored above the match threshold." /> : null}

      {best ? (
        <>
          <VerdictBanner verdict={pass ? 'pass' : 'fail'} title={pass ? `Match: ${best.tag}` : 'Below threshold'} detail={`Best similarity ${best.similarity.toFixed(3)} · threshold ${threshold.toFixed(2)}`} />
          <Card>
            <SectionHeader title="Candidates" eyebrow="Ranked" />
            <div style={{ height: 10 }} />
            {candidates!.map((cand, i) => (
              <CandidateRow key={`${cand.subjectId}-${i}`} rank={i + 1} cand={cand} pass={cand.similarity >= threshold} />
            ))}
          </Card>
        </>
      ) : null}
    </ScrollScreen>
  );
}

function CandidateRow({ rank, cand, pass }: { rank: number; cand: Candidate; pass: boolean }) {
  const pct = Math.max(0, Math.min(1, cand.similarity)) * 100;
  return (
    <div style={{ padding: '8px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span style={{ width: 20, color: 'var(--ix-on-surface-variant)', fontWeight: 600 }}>{rank}</span>
        <span style={{ flex: 1, fontSize: 16, fontWeight: 600, color: 'var(--ix-on-surface)' }}>{cand.tag || 'Unknown'}</span>
        <span style={{ fontSize: 16, fontWeight: 600, color: pass ? 'var(--ix-secondary)' : 'var(--ix-on-surface-variant)' }}>{cand.similarity.toFixed(3)}</span>
      </div>
      <div style={{ marginTop: 6, height: 6, borderRadius: 3, background: 'var(--ix-surface-highest)' }}>
        <div style={{ width: `${pct}%`, height: 6, borderRadius: 3, background: pass ? 'var(--ix-secondary)' : 'var(--ix-outline)' }} />
      </div>
    </div>
  );
}
