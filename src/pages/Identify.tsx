import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/react';

export default function Identify() {
  return (
    <IonPage>
      <IonHeader><IonToolbar><IonTitle>Identify</IonTitle></IonToolbar></IonHeader>
      <IonContent>
        <div className="card">
          <h2>1:N search</h2>
          <p>Capture a probe photo and rank gallery candidates.</p>
          <IonButton expand="block" disabled>
            Open camera (wire @capacitor/camera)
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
}