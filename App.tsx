import {NavigationContainer} from '@react-navigation/native';
import {Mthhlgndsexplcntxt} from './Mthhlgndsexplrer/Mthhlgndsexplrestor/mthhlgndsexplcntxt';
import Mthhlgndsexplrenav from './Mthhlgndsexplrer/Mthhlgndsexplrerroute/Mthhlgndsexplrenav';

const App = () => {
  return (
    <NavigationContainer>
      <Mthhlgndsexplcntxt>
        <Mthhlgndsexplrenav />
      </Mthhlgndsexplcntxt>
    </NavigationContainer>
  );
};

export default App;
