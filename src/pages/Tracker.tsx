import { useIonAlert } from '@ionic/react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { IdentixiaFaceSdk } from '../data/sdk';
import { asRecord, num, str } from '../data/types';
import { useApp } from '../sdk/SdkContext';
import { Card, Icon, OverlayTag, Tag } from '../ui/components';
import { Frame, LiveCamera, OverlayCtx } from '../ui/LiveCamera';
import { DetailScreen } from '../ui/Screens';

type Track = { id: number; rect: { left: number; top: number; right: number; bottom: number }; name: string };

function parseTrack(m: Record<string, unknown>): Track {
  const idRaw = m.trackId ?? m.id ?? m.track ?? 0;
  const id = typeof idRaw === 'number' ? Math.round(idRaw) : 0;
  const b = asRecord(m.bounds ?? m.rect ?? m.box);
  const rect = 'right' in b
    ? { left: num(b.left), top: num(b.top), right: num(b.right), bottom: num(b.bottom) }
    : { left: num(b.x), top: num(b.y), right: num(b.x) + num(b.width), bottom: num(b.y) + num(b.height) };
  return { id, rect, name: str(m.name) };
}

export default function Tracker() {
  const app = useApp();
  const trackerId = useRef('');
  const [tracks, setTracks] = useState<Track[]>([]);
  const [busy, setBusy] = useState(false);
  const [banner, setBanner] = useState('');
  const [presentAlert] = useIonAlert();

  useEffect(() => {
    let alive = true;
    IdentixiaFaceSdk.trackerCreate().then((id) => { if (alive) trackerId.current = id; }).catch(() => undefined);
    return () => { alive = false; if (trackerId.current) IdentixiaFaceSdk.trackerClose(trackerId.current); };
  }, []);

  const onFrame = useCallback(async (frame: Frame) => {
    if (!trackerId.current) return;
    try {
      const raw = await IdentixiaFaceSdk.trackerFeed(trackerId.current, frame.base64);
      const list = Array.isArray(raw) ? raw : [];
      setTracks(list.map((e) => parseTrack(asRecord(e))));
    } catch { /* */ }
  }, []);

  const rename = (t: Track) =>
    presentAlert({
      header: `Name track #${t.id}`,
      inputs: [{ name: 'name', value: t.name }],
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Save',
          handler: async (d) => {
            const n = String(d.name ?? '').trim();
            if (!n) return;
            try {
              await IdentixiaFaceSdk.trackerSetName(trackerId.current, t.id, n);
              setTracks((ts) => ts.map((x) => (x.id === t.id ? { ...x, name: n } : x)));
            } catch (e) {
              setBanner(String(e));
            }
          },
        },
      ],
    });

  const match = async (t: Track) => {
    if (app.people.length === 0) { setBanner('No one enrolled to match against.'); return; }
    setBusy(true);
    try {
      const tpl = await IdentixiaFaceSdk.trackerTemplateFor(trackerId.current, t.id);
      if (!tpl) { setBanner('No template for this track yet.'); return; }
      let bestName = ''; let best = 0;
      for (const p of app.people) {
        const sim = await IdentixiaFaceSdk.compare(tpl, p.template);
        if (sim > best) { best = sim; bestName = p.name; }
      }
      if (best >= app.settings.matchThreshold && bestName) {
        await IdentixiaFaceSdk.trackerSetName(trackerId.current, t.id, bestName);
        setTracks((ts) => ts.map((x) => (x.id === t.id ? { ...x, name: bestName } : x)));
        setBanner(`Matched: ${bestName} (${best.toFixed(2)})`);
      } else {
        setBanner(`No match (best ${best.toFixed(2)})`);
      }
    } catch (e) { setBanner(String(e)); } finally { setBusy(false); }
  };

  const purge = async (t: Track) => {
    try {
      await IdentixiaFaceSdk.trackerPurge(trackerId.current, t.id);
      setTracks((ts) => ts.filter((x) => x.id !== t.id));
    } catch (e) {
      setBanner(String(e));
    }
  };

  const overlay = (ctx: OverlayCtx) => (
    <>
      {tracks.map((t) => {
        const tl = ctx.project(t.rect.left, t.rect.top);
        const br = ctx.project(t.rect.right, t.rect.bottom);
        return (
          <div key={t.id} style={{ position: 'absolute', left: tl.x, top: tl.y, width: br.x - tl.x, height: br.y - tl.y, border: '2.5px solid var(--ix-secondary)', borderRadius: 8 }}>
            <OverlayTag label={t.name || `#${t.id}`} />
          </div>
        );
      })}
    </>
  );

  return (
    <DetailScreen title="Tracker" defaultHref="/lab" subtitle="Follow every face across frames. Name a track or match it to the roster.">
      <LiveCamera onFrame={onFrame} renderOverlay={overlay} />

      <Tag text={`${tracks.length} ${tracks.length === 1 ? 'face' : 'faces'} tracked`} glyph="tracker" />
      {banner ? <Card color="var(--ix-surface-low)"><span style={{ color: 'var(--ix-on-surface)' }}>{banner}</span></Card> : null}

      {tracks.length === 0 ? (
        <Card><span style={{ color: 'var(--ix-on-surface-variant)' }}>Point the camera at one or more faces.</span></Card>
      ) : (
        tracks.map((t) => (
          <Card key={t.id} padding={12}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ width: 32, height: 32, borderRadius: 16, background: 'var(--ix-primary-container)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ix-on-primary-container)', fontWeight: 700, fontSize: 13 }}>{t.id}</div>
              <span style={{ flex: 1, marginLeft: 12, fontSize: 16, fontWeight: 600, color: 'var(--ix-on-surface)' }}>{t.name || 'Unnamed track'}</span>
              <IconBtn glyph="match" disabled={busy} onClick={() => match(t)} />
              <IconBtn glyph="edit" onClick={() => rename(t)} />
              <IconBtn glyph="delete" onClick={() => purge(t)} />
            </div>
          </Card>
        ))
      )}
    </DetailScreen>
  );
}

function IconBtn({ glyph, onClick, disabled }: { glyph: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button onClick={disabled ? undefined : onClick} disabled={disabled} style={{ background: 'transparent', border: 'none', padding: 8, cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.4 : 1 }}>
      <Icon name={glyph} size={19} color="var(--ix-on-surface-variant)" />
    </button>
  );
}
