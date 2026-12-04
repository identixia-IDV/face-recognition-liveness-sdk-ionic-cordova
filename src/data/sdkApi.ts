/* The Identixia Face SDK surface, identical across Flutter / RN / Ionic.
   Declared here so the shared UI is fully typed regardless of how complete
   the installed binder package's own type declarations are. */
/** How a ready-made native UI flow ended. */
export type FaceFlowStatus = 'success' | 'cancelled' | 'failure';
export type FaceFlowLens = 'front' | 'back';

/**
 * The result of a flow presented by the SDK's own native UI. `value` carries the same
 * shapes the engine calls already return, so checkLiveness and startLivenessFlow can
 * share one parser. Cancellation is an outcome, not a failure.
 */
export interface FaceFlowResult {
  status: FaceFlowStatus;
  value: Record<string, unknown>;
  error: string;
  message: string;
  imageBase64?: string;
  face?: Record<string, unknown>;
  live?: boolean;
  score?: number;
  matched?: boolean;
  similarity?: number;
  passed?: boolean;
}

export interface FaceSdkApi {
  initialize(licenseKey?: string, threadCount?: number): Promise<unknown>;
  close(): Promise<unknown>;
  getStatus(): Promise<Record<string, unknown>>;
  getLicense(): Promise<Record<string, unknown>>;
  getCapabilities(): Promise<Record<string, unknown>>;
  getVersionInfo(): Promise<Record<string, unknown>>;
  getMachineCode(): Promise<string>;
  detect(imageBase64: string, options?: Record<string, unknown>): Promise<unknown>;
  detectLargest(imageBase64: string, options?: Record<string, unknown>): Promise<unknown>;
  extractTemplate(imageBase64: string, faceIndex?: number, options?: Record<string, unknown>): Promise<string>;
  compare(probeTemplate: string, referenceTemplate: string): Promise<number>;
  verify(probeImageBase64: string, referenceTemplate: string, matchThreshold?: number): Promise<unknown>;
  checkLiveness(imageBase64: string): Promise<unknown>;
  idvCheck(probeImageBase64: string, referenceTemplate: string, requireLiveness?: boolean, matchThreshold?: number): Promise<unknown>;
  identify(probeImageBase64: string, gallery: unknown[], matchThreshold?: number, maxCandidates?: number): Promise<unknown>;
  activeLivenessStart(policy?: Record<string, unknown>): Promise<string>;
  activeLivenessSubmitFrame(sessionId: string, imageBase64: string): Promise<unknown>;
  activeLivenessCancel(sessionId: string): Promise<unknown>;
  activeLivenessGetState(sessionId: string): Promise<unknown>;
  activeLivenessGetResult(sessionId: string): Promise<unknown>;
  trackerCreate(): Promise<string>;
  trackerFeed(trackerId: string, imageBase64: string): Promise<unknown>;
  trackerSetName(trackerId: string, trackId: number, name: string): Promise<unknown>;
  trackerName(trackerId: string, trackId: number): Promise<string>;
  trackerLock(trackerId: string, trackId: number): Promise<unknown>;
  trackerUnlock(trackerId: string, trackId: number): Promise<unknown>;
  trackerPurge(trackerId: string, trackId: number): Promise<unknown>;
  trackerTemplateFor(trackerId: string, trackId: number): Promise<string>;
  trackerMatch(trackerId: string, template: string, threshold?: number, maxCount?: number): Promise<unknown>;
  trackerClose(trackerId: string): Promise<unknown>;

  // Ready-made native UI flows: the SDK's own Compose / SwiftUI screens, so the
  // app shows exactly what the native samples show.
  startCaptureFlow(options?: { lens?: FaceFlowLens; guidance?: string }): Promise<FaceFlowResult>;
  startLivenessFlow(options?: { lens?: FaceFlowLens; livenessThreshold?: number }): Promise<FaceFlowResult>;
  startActiveLivenessFlow(options?: {
    lens?: FaceFlowLens;
    livenessThreshold?: number;
    challengeCount?: number;
    randomize?: boolean;
    autoRestart?: boolean;
  }): Promise<FaceFlowResult>;
  startVerificationFlow(options: {
    referenceTemplate: string;
    lens?: FaceFlowLens;
    requireLiveness?: boolean;
    matchThreshold?: number;
    livenessThreshold?: number;
  }): Promise<FaceFlowResult>;
}
