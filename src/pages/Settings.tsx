import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonInput, IonButton } from '@ionic/react';
import { useSdk } from '../sdk/SdkContext';
import { useState } from 'react';
import IdentixiaFaceSdk from 'identixia-facesdk-cordova';

export default function Settings() {
  const sdk = useSdk();
  const [key, setKey] = useState(localStorage.getItem('face_sdk_license') || '');

  return (
    <IonPage>
      <IonHeader><IonToolbar><IonTitle>Settings</IonTitle></IonToolbar></IonHeader>
      <IonContent>
        <div className="card">
          <h2>License</h2>
          <p>Machine code: <code>{sdk.machineCode || '—'}</code></p>
          <IonItem>
            <IonInput label="License key" value={key} onIonInput={(e) => setKey(e.detail.value ?? '')} />
          </IonItem>
          <IonButton
            expand="block"
            onClick={async () => {
              localStorage.setItem('face_sdk_license', key);
              await IdentixiaFaceSdk.initialize(key);
              await sdk.refresh();
            }}
          >
            Apply licence
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
}