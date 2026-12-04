import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { getDemoLicense, resolveBootstrapLicense } from '../data/demoLicense';
import { IdentixiaFaceSdk, platformReady } from '../data/sdk';
import {
  AppSettings,
  Capabilities,
  defaultSettings,
  EngineStatus,
  License,
  parseCapabilities,
  parseEngineStatus,
  parseLicense,
  parseStatus,
  parseVersion,
  Person,
  VersionInfo,
  asRecord,
} from '../data/types';

const SETTINGS_KEY = 'facesdk.settings.v1';
const PEOPLE_KEY = 'facesdk.people.v1';

export type AppContextValue = {
  status: EngineStatus;
  lastError: string;
  license: License | null;
  capabilities: Capabilities | null;
  version: VersionInfo | null;
  machineCode: string;
  settings: AppSettings;
  people: Person[];
  refreshEngine: () => Promise<void>;
  applyLicense: (key: string) => Promise<void>;
  setMatchThreshold: (v: number) => void;
  setLivenessThreshold: (v: number) => void;
  addPerson: (p: Person) => void;
  removePerson: (id: string) => void;
  renamePerson: (id: string, name: string) => void;
  personById: (id: string) => Person | undefined;
};

const SdkContext = createContext<AppContextValue | null>(null);

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function saveJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export function SdkProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<EngineStatus>('notInitialized');
  const [lastError, setLastError] = useState('');
  const [license, setLicense] = useState<License | null>(null);
  const [capabilities, setCapabilities] = useState<Capabilities | null>(null);
  const [version, setVersion] = useState<VersionInfo | null>(null);
  const [machineCode, setMachineCode] = useState('');
  const [settings, setSettings] = useState<AppSettings>(() => loadJson(SETTINGS_KEY, defaultSettings));
  const [people, setPeople] = useState<Person[]>(() => loadJson(PEOPLE_KEY, [] as Person[]));

  const refreshEngine = useCallback(async () => {
    try {
      const s = parseStatus(asRecord(await IdentixiaFaceSdk.getStatus()));
      setStatus(parseEngineStatus(s.status));
      setLastError(s.lastError);
    } catch (e) {
      setStatus('error');
      setLastError(String(e));
    }
    try { setLicense(parseLicense(asRecord(await IdentixiaFaceSdk.getLicense()))); } catch { /* */ }
    try { setCapabilities(parseCapabilities(asRecord(await IdentixiaFaceSdk.getCapabilities()))); } catch { /* */ }
    try { setVersion(parseVersion(asRecord(await IdentixiaFaceSdk.getVersionInfo()))); } catch { /* */ }
    try { setMachineCode(await IdentixiaFaceSdk.getMachineCode()); } catch { /* */ }
  }, []);

  const startEngine = useCallback(async (key: string) => {
    setStatus('initializing');
    try { await IdentixiaFaceSdk.initialize(key); } catch { /* status refresh reports */ }
    await refreshEngine();
    try {
      const s = parseStatus(asRecord(await IdentixiaFaceSdk.getStatus()));
      const lic = parseLicense(asRecord(await IdentixiaFaceSdk.getLicense()));
      return parseEngineStatus(s.status) === 'ready' && !!lic.licensed;
    } catch {
      return false;
    }
  }, [refreshEngine]);

  useEffect(() => {
    let alive = true;
    (async () => {
      await platformReady();
      if (!alive) return;
      const demo = getDemoLicense();
      const preferred = resolveBootstrapLicense(settings.licenseKey);
      const merged = { ...settings, licenseKey: preferred };
      setSettings(merged);
      saveJson(SETTINGS_KEY, merged);
      let ok = await startEngine(preferred);
      if (!alive) return;
      if (!ok && preferred !== demo) {
        const recovered = { ...merged, licenseKey: demo };
        setSettings(recovered);
        saveJson(SETTINGS_KEY, recovered);
        try { await IdentixiaFaceSdk.close(); } catch { /* */ }
        await startEngine(demo);
      }
    })();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persistSettings = useCallback((next: AppSettings) => {
    setSettings(next);
    saveJson(SETTINGS_KEY, next);
  }, []);
  const persistPeople = useCallback((next: Person[]) => {
    setPeople(next);
    saveJson(PEOPLE_KEY, next);
  }, []);

  const applyLicense = useCallback(async (key: string) => {
    persistSettings({ ...settings, licenseKey: key });
    try { await IdentixiaFaceSdk.close(); } catch { /* */ }
    await startEngine(key);
  }, [persistSettings, settings, startEngine]);

  const value = useMemo<AppContextValue>(() => ({
    status, lastError, license, capabilities, version, machineCode, settings, people,
    refreshEngine,
    applyLicense,
    setMatchThreshold: (v) => persistSettings({ ...settings, matchThreshold: v }),
    setLivenessThreshold: (v) => persistSettings({ ...settings, livenessThreshold: v }),
    addPerson: (p) => persistPeople([p, ...people]),
    removePerson: (id) => persistPeople(people.filter((x) => x.id !== id)),
    renamePerson: (id, name) => persistPeople(people.map((x) => (x.id === id ? { ...x, name } : x))),
    personById: (id) => people.find((x) => x.id === id),
  }), [status, lastError, license, capabilities, version, machineCode, settings, people, refreshEngine, applyLicense, persistSettings, persistPeople]);

  return <SdkContext.Provider value={value}>{children}</SdkContext.Provider>;
}

export function useApp(): AppContextValue {
  const v = useContext(SdkContext);
  if (!v) throw new Error('SdkProvider missing');
  return v;
}

/** Back-compat alias. */
export const useSdk = useApp;
