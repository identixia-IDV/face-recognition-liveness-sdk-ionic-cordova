import { IonApp, IonRouterOutlet, setupIonicReact, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/react';
import { IonReactHashRouter } from '@ionic/react-router';
import { Route, Redirect } from 'react-router-dom';
import { homeOutline, peopleOutline, scanOutline, flaskOutline, settingsOutline } from 'ionicons/icons';
import Overview from './pages/Overview';
import People from './pages/People';
import Identify from './pages/Identify';
import Lab from './pages/Lab';
import Settings from './pages/Settings';
import { SdkProvider } from './sdk/SdkContext';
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
              <Route exact path="/"><Redirect to="/overview" /></Route>
            </IonRouterOutlet>
            <IonTabBar slot="bottom">
              <IonTabButton tab="overview" href="/overview"><IonIcon icon={homeOutline}/><IonLabel>Overview</IonLabel></IonTabButton>
              <IonTabButton tab="people" href="/people"><IonIcon icon={peopleOutline}/><IonLabel>People</IonLabel></IonTabButton>
              <IonTabButton tab="identify" href="/identify"><IonIcon icon={scanOutline}/><IonLabel>Identify</IonLabel></IonTabButton>
              <IonTabButton tab="lab" href="/lab"><IonIcon icon={flaskOutline}/><IonLabel>Lab</IonLabel></IonTabButton>
              <IonTabButton tab="settings" href="/settings"><IonIcon icon={settingsOutline}/><IonLabel>Settings</IonLabel></IonTabButton>
            </IonTabBar>
          </IonTabs>
        </IonReactHashRouter>
      </SdkProvider>
    </IonApp>
  );
}
