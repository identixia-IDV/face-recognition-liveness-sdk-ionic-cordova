import React, { createContext, useContext, useEffect, useState } from 'react';
import IdentixiaFaceSdk from 'identixia-facesdk-cordova';

type Ctx = {
  status: Record<string, unknown> | null;
  license: Record<string, unknown> | null;
  caps: Record<string, unknown> | null;
  version: Record<string, unknown> | null;
  machineCode: string;
  refresh: () => Promise<void>;
};

const SdkContext = createContext<Ctx | null>(null);

export function SdkProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<Record<string, unknown> | null>(null);
  const [license, setLicense] = useState<Record<string, unknown> | null>(null);
  const [caps, setCaps] = useState<Record<string, unknown> | null>(null);
  const [version, setVersion] = useState<Record<string, unknown> | null>(null);
  const [machineCode, setMachineCode] = useState('');

  const refresh = async () => {
    setStatus(await IdentixiaFaceSdk.getStatus());
    setLicense(await IdentixiaFaceSdk.getLicense());
    setCaps(await IdentixiaFaceSdk.getCapabilities());
    setVersion(await IdentixiaFaceSdk.getVersionInfo());
    setMachineCode(await IdentixiaFaceSdk.getMachineCode());
  };

  useEffect(() => {
    const onReady = () => {
      (async () => {
        const key = localStorage.getItem('face_sdk_license') || '';
        await IdentixiaFaceSdk.initialize(key);
        await refresh();
      })();
    };
    document.addEventListener('deviceready', onReady, false);
    return () => document.removeEventListener('deviceready', onReady);
  }, []);

  return (
    <SdkContext.Provider value={{ status, license, caps, version, machineCode, refresh }}>
      {children}
    </SdkContext.Provider>
  );
}

export function useSdk() {
  const v = useContext(SdkContext);
  if (!v) throw new Error('SdkProvider missing');
  return v;
}