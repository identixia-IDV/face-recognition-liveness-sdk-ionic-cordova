import { useHistory } from 'react-router';

import { ActionRow, Eyebrow } from '../ui/components';
import { ScrollScreen } from '../ui/Screens';

export default function Lab() {
  const history = useHistory();
  const go = (path: string) => () => history.push(path);

  return (
    <ScrollScreen eyebrow="Every entry point" title="SDK lab" subtitle="Each public call in the Identixia Face SDK, wired to a screen you can run.">
      <Eyebrow>Recognition</Eyebrow>
      <ActionRow glyph="compare" title="Compare (1:1)" body="Two faces, one similarity score." onClick={go('/compare')} />
      <ActionRow glyph="analyze" title="Analyze attributes" body="Pose, age, gender, quality, liveness, landmarks." onClick={go('/analyze')} />

      <Eyebrow>Liveness</Eyebrow>
      <ActionRow glyph="liveness" title="Passive liveness" body="Single-frame spoof check with quality." onClick={go('/liveness')} />
      <ActionRow glyph="active" title="Active liveness" body="Challenge-response: blink, smile, turn." onClick={go('/active')} />

      <Eyebrow>Live camera</Eyebrow>
      <ActionRow glyph="tracker" title="Tracker" body="Multi-face tracking, naming and 1:N match on the stream." onClick={go('/tracker')} />
      <ActionRow glyph="ipcamera" title="IP camera" body="Run detection on JPEG snapshots from a network camera." onClick={go('/ipcamera')} />
      <ActionRow glyph="frame" title="Frame operations" body="Detect, extract and template directly from a frame." onClick={go('/frame')} />

      <Eyebrow>SDK</Eyebrow>
      <ActionRow glyph="license" title="License" body="Capabilities, machine code and key." onClick={go('/license')} />
      <ActionRow glyph="about" title="About" body="SDK version, model and template format." onClick={go('/about')} />
    </ScrollScreen>
  );
}
