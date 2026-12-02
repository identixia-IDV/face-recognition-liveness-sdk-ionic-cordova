import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/react';
import { useSdk } from '../sdk/SdkContext';

export default function Overview() {
  const sdk = useSdk();
  return (
    <IonPage>
      <IonHeader><IonToolbar><IonTitle>Overview</IonTitle></IonToolbar></IonHeader>
      <IonContent>
        <div className="card">
          <h2>Overview</h2>
          <p>Face SDK 1.3.0 demo — Identixia</p>
          {sdk.status && (
            <p>Status: {String(sdk.status.describe ?? sdk.status.status ?? '—')}</p>
          )}
          {sdk.version && (
            <p>SDK: {String(sdk.version.sdkVersion ?? '1.3.0')}</p>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
}
