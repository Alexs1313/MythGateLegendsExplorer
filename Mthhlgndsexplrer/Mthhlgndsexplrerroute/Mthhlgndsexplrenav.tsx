import {createStackNavigator} from '@react-navigation/stack';
import Mthhlgndsexplrertabbs from '../../Mthhlgndsexplrertabbs';
import Mythhlgndsexplreronb from '../Mthhlgndsexplrerscrns/Mythhlgndsexplreronb';

import Mthhlgndsexplrerlder from '../Mthhlgndsexplrercmp/Mthhlgndsexplrerlder';

const Stack = createStackNavigator();

const Mthhlgndsexplrenav = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen
        name="Mthhlgndsexplrerlder"
        component={Mthhlgndsexplrerlder}
      />
      <Stack.Screen
        name="Mythhlgndsexplreronb"
        component={Mythhlgndsexplreronb}
      />
      <Stack.Screen
        name="Mthhlgndsexplrertabbs"
        component={Mthhlgndsexplrertabbs}
      />
    </Stack.Navigator>
  );
};

export default Mthhlgndsexplrenav;
