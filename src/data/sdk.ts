/* Binder adapter — the ONE file that differs between the Capacitor and
   Cordova apps. Cordova imports the Cordova plugin package and waits for the
   `deviceready` event before the native layer is callable. */
import Raw from 'identixia-facesdk-cordova';

import type { FaceSdkApi } from './sdkApi';

export const IdentixiaFaceSdk = Raw as unknown as FaceSdkApi;
export default IdentixiaFaceSdk;

/** Resolves on Cordova's `deviceready` (or immediately in a plain browser). */
export const platformReady = (): Promise<void> =>
  new Promise((resolve) => {
    const w = window as unknown as { cordova?: unknown };
    if (w.cordova) {
      document.addEventListener('deviceready', () => resolve(), { once: true });
    } else {
      resolve();
    }
  });
