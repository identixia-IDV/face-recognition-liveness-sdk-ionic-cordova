import { useHistory } from 'react-router';

import { useApp } from '../sdk/SdkContext';
import { Person } from '../data/types';
import { Button, Card, Icon } from '../ui/components';
import { ScrollScreen } from '../ui/Screens';

export default function People() {
  const app = useApp();
  const history = useHistory();
  const people = app.people;
  const enroll = () => history.push('/enroll');

  return (
    <ScrollScreen
      eyebrow="On-device roster"
      title="People"
      subtitle={`${people.length} ${people.length === 1 ? 'face' : 'faces'} enrolled. Templates stay on this phone.`}>
      {people.length === 0 ? (
        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px 0' }}>
            <Icon name="people" size={36} color="var(--ix-on-surface-variant)" />
            <div style={{ marginTop: 12, fontSize: 16, fontWeight: 600, color: 'var(--ix-on-surface)' }}>No one enrolled yet</div>
            <div style={{ marginTop: 6, textAlign: 'center', color: 'var(--ix-on-surface-variant)' }}>Enroll a face to build the gallery that Identify searches against.</div>
            <div style={{ height: 16 }} />
            <Button title="Enroll a face" glyph="enroll" onClick={enroll} style={{ width: 'auto', paddingLeft: 22, paddingRight: 22 }} />
          </div>
        </Card>
      ) : (
        people.map((p) => <PersonTile key={p.id} person={p} onClick={() => history.push(`/person/${p.id}`)} />)
      )}
    </ScrollScreen>
  );
}

function PersonTile({ person, onClick }: { person: Person; onClick: () => void }) {
  const initials = person.name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((s) => s[0]?.toUpperCase()).join('');
  return (
    <Card onClick={onClick} padding={12}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {person.image ? (
          <img src={`data:image/jpeg;base64,${person.image}`} alt="" style={{ width: 52, height: 52, borderRadius: 26, objectFit: 'cover' }} />
        ) : (
          <div style={{ width: 52, height: 52, borderRadius: 26, background: 'var(--ix-primary-container)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ix-on-primary-container)', fontWeight: 700 }}>{initials || '?'}</div>
        )}
        <div style={{ flex: 1, marginLeft: 14 }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--ix-on-surface)' }}>{person.name || 'Unnamed'}</div>
          <div style={{ marginTop: 2, fontSize: 12.5, color: 'var(--ix-on-surface-variant)' }}>{ago(person.createdAt)}</div>
        </div>
        <Icon name="chevron" size={20} color="var(--ix-on-surface-variant)" />
      </div>
    </Card>
  );
}

function ago(ts: number): string {
  const min = Math.floor((Date.now() - ts) / 60000);
  if (min < 1) return 'just now';
  if (min < 60) return `${min} min ago`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d} d ago`;
  return new Date(ts).toISOString().slice(0, 10);
}
