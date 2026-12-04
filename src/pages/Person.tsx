import { IonButton, IonIcon, useIonAlert } from '@ionic/react';
import { createOutline } from 'ionicons/icons';
import { useHistory, useParams } from 'react-router';

import { useApp } from '../sdk/SdkContext';
import { Button, Card, ImagePreview, KVRow, SectionHeader } from '../ui/components';
import { DetailScreen } from '../ui/Screens';

export default function Person() {
  const app = useApp();
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const [presentAlert] = useIonAlert();
  const person = app.personById(id);

  if (!person) {
    return (
      <DetailScreen title="Person" defaultHref="/people">
        <div style={{ color: 'var(--ix-on-surface-variant)' }}>This person is no longer in the roster.</div>
      </DetailScreen>
    );
  }

  const rename = () =>
    presentAlert({
      header: 'Rename',
      inputs: [{ name: 'name', value: person.name, placeholder: 'Name' }],
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        { text: 'Save', handler: (data) => { const n = String(data.name ?? '').trim(); if (n) app.renamePerson(id, n); } },
      ],
    });

  const remove = () =>
    presentAlert({
      header: `Remove ${person.name}?`,
      message: 'This deletes the enrolled template from this device.',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        { text: 'Remove', role: 'destructive', handler: () => { app.removePerson(id); history.goBack(); } },
      ],
    });

  const created = new Date(person.createdAt).toISOString().slice(0, 10);

  return (
    <DetailScreen
      title={person.name || 'Person'}
      defaultHref="/people"
      right={<IonButton onClick={rename}><IonIcon slot="icon-only" icon={createOutline} /></IonButton>}>
      <ImagePreview base64={person.image} label="No photo stored" height={260} />
      <Card>
        <SectionHeader title="Enrollment" eyebrow="Template" />
        <div style={{ height: 8 }} />
        <KVRow label="Name" value={person.name} />
        <KVRow label="Template size" value={`${person.template.length} B (base64)`} />
        <KVRow label="Enrolled" value={created} />
      </Card>
      <Button title="Remove from roster" glyph="delete" variant="outlined" danger onClick={remove} />
    </DetailScreen>
  );
}
