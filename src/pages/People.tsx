import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel } from '@ionic/react';

export default function People() {
  return (
    <IonPage>
      <IonHeader><IonToolbar><IonTitle>People</IonTitle></IonToolbar></IonHeader>
      <IonContent>
        <div className="card">
          <h2>On-device gallery</h2>
          <p>Enrol faces with <code>extractTemplate</code> and search with <code>identify</code>.</p>
        </div>
        <IonList>
          <IonItem><IonLabel>No people yet — add enrolment flows here.</IonLabel></IonItem>
        </IonList>
      </IonContent>
    </IonPage>
  );
}