import { useCallback, useEffect, useRef, useState } from 'react';

import { Button } from './components';

export type Frame = { base64: string; width: number; height: number };
export type Size = { width: number; height: number };

export type OverlayCtx = {
  width: number; // container px
  height: number;
  /** Map a point in frame-pixel space to container-pixel space (object-fit: cover). */
  project: (x: number, y: number) => { x: number; y: number };
  scale: number;
};

/**
 * Live camera via getUserMedia + a hidden canvas, grabbing frames on an
 * interval as base64 JPEG (what the SDK consumes). Mirrors the Flutter / RN
 * LiveCamera: permission + error states, lens flip, back-pressure, and an
 * optional overlay that maps frame-space coordinates to the rendered video.
 */
export function LiveCamera({
  onFrame,
  active = true,
  intervalMs = 450,
  initialFacing = 'user',
  aspectRatio = 3 / 4,
  renderOverlay,
}: {
  onFrame: (f: Frame) => Promise<void> | void;
  active?: boolean;
  intervalMs?: number;
  initialFacing?: 'user' | 'environment';
  aspectRatio?: number;
  renderOverlay?: (ctx: OverlayCtx) => React.ReactNode;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processing = useRef(false);
  const [facing, setFacing] = useState<'user' | 'environment'>(initialFacing);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [box, setBox] = useState<Size>({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  const startStream = useCallback(async () => {
    stop();
    setReady(false);
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Camera API unavailable (needs a secure context).');
      }
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing }, audio: false });
      streamRef.current = stream;
      const video = videoRef.current;
      if (video) {
        video.srcObject = stream;
        await video.play().catch(() => undefined);
        setReady(true);
        setError(null);
      }
    } catch (e) {
      setError(String((e as Error)?.message ?? e));
    }
  }, [facing, stop]);

  useEffect(() => {
    startStream();
    return stop;
  }, [startStream, stop]);

  const tick = useCallback(async () => {
    if (!active || processing.current) return;
    const video = videoRef.current;
    if (!video || video.readyState < 2 || !video.videoWidth) return;
    processing.current = true;
    try {
      const canvas = canvasRef.current ?? (canvasRef.current = document.createElement('canvas'));
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      const base64 = dataUrl.slice(dataUrl.indexOf(',') + 1);
      await onFrame({ base64, width: canvas.width, height: canvas.height });
    } catch {
      /* transient */
    } finally {
      processing.current = false;
    }
  }, [active, onFrame]);

  useEffect(() => {
    const id = setInterval(tick, intervalMs);
    return () => clearInterval(id);
  }, [tick, intervalMs]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      setBox({ width: r.width, height: r.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const overlay = (() => {
    if (!renderOverlay) return null;
    const video = videoRef.current;
    const fw = video?.videoWidth ?? 0;
    const fh = video?.videoHeight ?? 0;
    if (!fw || !fh || !box.width) return null;
    const scale = Math.max(box.width / fw, box.height / fh); // object-fit: cover
    const offX = (box.width - fw * scale) / 2;
    const offY = (box.height - fh * scale) / 2;
    const project = (x: number, y: number) => ({ x: offX + x * scale, y: offY + y * scale });
    return renderOverlay({ width: box.width, height: box.height, project, scale });
  })();

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', aspectRatio: String(aspectRatio), borderRadius: 'var(--ix-radius-lg)', overflow: 'hidden', background: '#000' }}>
      <video ref={videoRef} playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover', display: ready ? 'block' : 'none' }} />
      {!ready && !error ? (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>Starting camera…</div>
      ) : null}
      {error ? (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20, gap: 12 }}>
          <div style={{ color: '#fff', textAlign: 'center' }}>{error}</div>
          <Button title="Retry" onClick={startStream} style={{ width: 'auto', paddingLeft: 22, paddingRight: 22 }} />
        </div>
      ) : null}
      {overlay ? <div style={{ position: 'absolute', inset: 0 }}>{overlay}</div> : null}
      <button
        onClick={() => setFacing((f) => (f === 'user' ? 'environment' : 'user'))}
        style={{ position: 'absolute', right: 12, bottom: 12, width: 42, height: 42, borderRadius: 21, border: 'none', background: 'rgba(255,255,255,0.85)', fontSize: 18, cursor: 'pointer' }}>
        🔄
      </button>
    </div>
  );
}
