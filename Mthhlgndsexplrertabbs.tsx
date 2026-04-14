import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import React, {useRef} from 'react';
import {
  Animated,
  Image,
  Pressable,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import Mythhlgndsexplrarticls from './Mthhlgndsexplrer/Mthhlgndsexplrerscrns/Mythhlgndsexplrarticls';
import Mythhlgndsexplrqquz from './Mthhlgndsexplrer/Mthhlgndsexplrerscrns/Mythhlgndsexplrqquz';
import Mythhlgndsexplregmm from './Mthhlgndsexplrer/Mthhlgndsexplrerscrns/Mythhlgndsexplregmm';
import Mythhlgndsexplresvd from './Mthhlgndsexplrer/Mthhlgndsexplrerscrns/Mythhlgndsexplresvd';
import Mythhlgndsexplrleadr from './Mthhlgndsexplrer/Mthhlgndsexplrerscrns/Mythhlgndsexplrleadr';
import Mythhlgndsexplresttgs from './Mthhlgndsexplrer/Mthhlgndsexplrerscrns/Mythhlgndsexplresttgs';

const av = new Animated.Value(0);
av.addListener(() => {
  return;
});

const Tab = createBottomTabNavigator();

const MthhlgndsexplrTabsAnimatedButton = (props: Record<string, unknown>) => {
  const {children, style, onPress, onLongPress, ...rest} = props;
  const mthhlgndsexplrTabsScale = useRef(new Animated.Value(1)).current;

  const mthhlgndsexplrTabsHandlePressIn = () => {
    Animated.spring(mthhlgndsexplrTabsScale, {
      toValue: 0.88,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const mthhlgndsexplrTabsHandlePressOut = () => {
    Animated.spring(mthhlgndsexplrTabsScale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 8,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress as () => void}
      onLongPress={onLongPress as (() => void) | undefined}
      onPressIn={mthhlgndsexplrTabsHandlePressIn}
      onPressOut={mthhlgndsexplrTabsHandlePressOut}
      style={[style as ViewStyle, styles.mthhlgndsexplrTabsButton]}
      {...rest}>
      <Animated.View
        style={[
          styles.mthhlgndsexplrTabsButtonInner,
          {transform: [{scale: mthhlgndsexplrTabsScale}]},
        ]}>
        {children as React.ReactNode}
      </Animated.View>
    </Pressable>
  );
};

const MthhlgndsexplrTabsIcon = ({
  focused,
  source,
}: {
  focused: boolean;
  source: ImageSourcePropType;
}) => {
  return (
    <View style={styles.mthhlgndsexplrTabsIconWrap}>
      <Image source={source} tintColor={focused ? undefined : '#fff'} />
      {focused ? (
        <Image
          source={require('./assets/i/mythhlgndsesel.png')}
          style={[
            styles.mthhlgndsexplrTabsIconSel,
            styles.mthhlgndsexplrTabsIconSelFocused,
          ]}
        />
      ) : (
        <Image
          source={require('./assets/i/mythhlgndsexsel.png')}
          style={styles.mthhlgndsexplrTabsIconSel}
        />
      )}
    </View>
  );
};

const mthhlgndsexplrTabsBarBackground = () => (
  <LinearGradient
    pointerEvents="none"
    colors={['#30101D', '#5D234C']}
    style={StyleSheet.absoluteFill}
  />
);

const mthhlgndsexplrTabsIconPlaces = ({focused}: {focused: boolean}) => (
  <MthhlgndsexplrTabsIcon
    focused={focused}
    source={require('./assets/i/mythhlgndsexpltb1.png')}
  />
);

const mthhlgndsexplrTabsIconSaved = ({focused}: {focused: boolean}) => (
  <MthhlgndsexplrTabsIcon
    focused={focused}
    source={require('./assets/i/mythhlgndsexpltb2.png')}
  />
);

const mthhlgndsexplrTabsIconMap = ({focused}: {focused: boolean}) => (
  <MthhlgndsexplrTabsIcon
    focused={focused}
    source={require('./assets/i/mythhlgndsexpltb3.png')}
  />
);

const mthhlgndsexplrTabsIconBlog = ({focused}: {focused: boolean}) => (
  <MthhlgndsexplrTabsIcon
    focused={focused}
    source={require('./assets/i/mythhlgndsexpltb4.png')}
  />
);

const mthhlgndsexplrTabsIconFacts = ({focused}: {focused: boolean}) => (
  <MthhlgndsexplrTabsIcon
    focused={focused}
    source={require('./assets/i/mythhlgndsexpltb5.png')}
  />
);

const mthhlgndsexplrTabsIconQuiz = ({focused}: {focused: boolean}) => (
  <MthhlgndsexplrTabsIcon
    focused={focused}
    source={require('./assets/i/mythhlgndsexpltb6.png')}
  />
);

const mthhlgndsexplrTabsButton = (props: Record<string, unknown>) => (
  <MthhlgndsexplrTabsAnimatedButton {...props} />
);

const Mthhlgndsexplrertabbs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: [styles.mthhlgndsexplrTabsBar],
        tabBarActiveTintColor: '#FFFFFF',
        tabBarButton: mthhlgndsexplrTabsButton,
        tabBarBackground: mthhlgndsexplrTabsBarBackground,
      }}>
      <Tab.Screen
        name="Mythhlgndsexplrarticls"
        component={Mythhlgndsexplrarticls}
        options={{
          tabBarIcon: mthhlgndsexplrTabsIconPlaces,
        }}
      />
      <Tab.Screen
        name="Mythhlgndsexplrqquz"
        component={Mythhlgndsexplrqquz}
        options={{
          tabBarIcon: mthhlgndsexplrTabsIconSaved,
        }}
      />
      <Tab.Screen
        name="Mythhlgndsexplregmm"
        component={Mythhlgndsexplregmm}
        options={{
          tabBarIcon: mthhlgndsexplrTabsIconMap,
        }}
      />
      <Tab.Screen
        name="Mythhlgndsexplresvd"
        component={Mythhlgndsexplresvd}
        options={{
          tabBarIcon: mthhlgndsexplrTabsIconBlog,
        }}
      />
      <Tab.Screen
        name="Mythhlgndsexplrleadr"
        component={Mythhlgndsexplrleadr}
        options={{
          tabBarIcon: mthhlgndsexplrTabsIconFacts,
        }}
      />
      <Tab.Screen
        name="Mythhlgndsexplresttgs"
        component={Mythhlgndsexplresttgs}
        options={{
          tabBarIcon: mthhlgndsexplrTabsIconQuiz,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  mthhlgndsexplrTabsButton: {
    flex: 1,
  },
  mthhlgndsexplrTabsButtonInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  mthhlgndsexplrTabsIconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  mthhlgndsexplrTabsIconSel: {
    position: 'absolute',
    bottom: -5.5,
  },
  mthhlgndsexplrTabsIconSelFocused: {
    zIndex: -1,
  },

  mthhlgndsexplrTabsIconCircle: {
    width: 55,
    height: 55,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  mthhlgndsexplrTabsIconCircleFocused: {
    borderWidth: 1,
    borderColor: '#fff',
  },
  mthhlgndsexplrTabsLabel: {
    fontSize: 8,
    fontWeight: '400',
    marginTop: 2,
  },
  mthhlgndsexplrTabsBar: {
    elevation: 0,
    paddingTop: 6,
    justifyContent: 'center',
    position: 'absolute',
    paddingHorizontal: 18,
    borderColor: '#303030',
    borderTopWidth: 1,
    borderTopColor: '#303030',
    backgroundColor: 'transparent',
    height: 90,
    paddingBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
  },
});

export default Mthhlgndsexplrertabbs;
