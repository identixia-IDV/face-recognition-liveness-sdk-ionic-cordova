import { IonApp, IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs, setupIonicReact } from '@ionic/react';
import { IonReactHashRouter } from '@ionic/react-router';
import { flaskOutline, homeOutline, peopleOutline, scanOutline, settingsOutline } from 'ionicons/icons';
import { Redirect, Route } from 'react-router-dom';

import { SdkProvider } from './sdk/SdkContext';
import About from './pages/About';
import Analyze from './pages/Analyze';
import Compare from './pages/Compare';
import Enroll from './pages/Enroll';
import Identify from './pages/Identify';
import Lab from './pages/Lab';
import License from './pages/License';
import Liveness from './pages/Liveness';
import Overview from './pages/Overview';
import People from './pages/People';
import Person from './pages/Person';
import Settings from './pages/Settings';
import ActiveLiveness from './pages/ActiveLiveness';
import Tracker from './pages/Tracker';
import IpCamera from './pages/IpCamera';
import Frame from './pages/Frame';

setupIonicReact({ mode: 'ios' });

export default function App() {
  return (
    <IonApp>
      <SdkProvider>
        <IonReactHashRouter>
          <IonTabs>
            <IonRouterOutlet>
              <Route exact path="/overview" component={Overview} />
              <Route exact path="/people" component={People} />
              <Route exact path="/identify" component={Identify} />
              <Route exact path="/lab" component={Lab} />
              <Route exact path="/settings" component={Settings} />
              <Route exact path="/enroll" component={Enroll} />
              <Route exact path="/person/:id" component={Person} />
              <Route exact path="/compare" component={Compare} />
              <Route exact path="/analyze" component={Analyze} />
              <Route exact path="/liveness" component={Liveness} />
              <Route exact path="/active" component={ActiveLiveness} />
              <Route exact path="/tracker" component={Tracker} />
              <Route exact path="/ipcamera" component={IpCamera} />
              <Route exact path="/frame" component={Frame} />
              <Route exact path="/license" component={License} />
              <Route exact path="/about" component={About} />
              <Route exact path="/"><Redirect to="/overview" /></Route>
            </IonRouterOutlet>
            <IonTabBar slot="bottom">
              <IonTabButton tab="overview" href="/overview"><IonIcon aria-hidden icon={homeOutline} /><IonLabel>Overview</IonLabel></IonTabButton>
              <IonTabButton tab="people" href="/people"><IonIcon aria-hidden icon={peopleOutline} /><IonLabel>People</IonLabel></IonTabButton>
              <IonTabButton tab="identify" href="/identify"><IonIcon aria-hidden icon={scanOutline} /><IonLabel>Identify</IonLabel></IonTabButton>
              <IonTabButton tab="lab" href="/lab"><IonIcon aria-hidden icon={flaskOutline} /><IonLabel>SDK lab</IonLabel></IonTabButton>
              <IonTabButton tab="settings" href="/settings"><IonIcon aria-hidden icon={settingsOutline} /><IonLabel>Settings</IonLabel></IonTabButton>
            </IonTabBar>
          </IonTabs>
        </IonReactHashRouter>
      </SdkProvider>
    </IonApp>
  );
}
