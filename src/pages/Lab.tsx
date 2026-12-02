import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/react';
import { useSdk } from '../sdk/SdkContext';

export default function Lab() {
  const sdk = useSdk();
  return (
    <IonPage>
      <IonHeader><IonToolbar><IonTitle>Lab</IonTitle></IonToolbar></IonHeader>
      <IonContent>
        <div className="card">
          <h2>Engine lab</h2>
          <p>Try <code>detect</code>, <code>checkLiveness</code>, <code>compare</code>, and tracker APIs.</p>
          {sdk.caps && (
            <ul>
              <li>Recognition: {String(sdk.caps.recognition)}</li>
              <li>Passive liveness: {String(sdk.caps.passiveLiveness)}</li>
              <li>Active liveness: {String(sdk.caps.activeLiveness)}</li>
              <li>Tracking: {String(sdk.caps.tracking)}</li>
            </ul>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
}