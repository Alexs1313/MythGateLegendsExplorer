// loader

import WebView from 'react-native-webview';
import {ImageBackground, ScrollView, StyleSheet, View} from 'react-native';
import React, {useEffect} from 'react';

import {useNavigation} from '@react-navigation/native';

const mythhlgndsexplrerLoaderHTML = `
 <!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  body {
    margin: 0;
    padding: 0;
    background: transparent;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
  }

  .spinner {
    background-image: linear-gradient(rgb(186, 66, 255) 35%, rgb(0, 225, 255));
    width: 100px;
    height: 100px;
    animation: spinning 1.7s linear infinite;
    border-radius: 50%;
    filter: blur(1px);
    box-shadow: 0px -5px 20px 0px rgb(186, 66, 255),
                0px 5px 20px 0px rgb(0, 225, 255);
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .spinner-inner {
    background-color: rgb(36, 36, 36);
    width: 100px;
    height: 100px;
    border-radius: 50%;
    filter: blur(10px);
  }

  @keyframes spinning {
    to {
      transform: rotate(360deg);
    }
  }
</style>
</head>
<body>
  <div class="spinner">
    <div class="spinner-inner"></div>
  </div>
</body>
</html>
`;

const Mthhlgndsexplrerlder = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const mythhlgndsexplrerTimer = setTimeout(() => {
      navigation.navigate('Mythhlgndsexplreronb' as never);
    }, 6000);

    return () => clearTimeout(mythhlgndsexplrerTimer);
  }, [navigation]);

  return (
    <ImageBackground
      source={require('../../assets/i/mythhlgndselay.png')}
      style={styles.mythhlgndsexplrerImageBg}
      resizeMode="cover">
      <ScrollView
        contentContainerStyle={styles.mythhlgndsexplrerScrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.mythhlgndsexplrerWebviewDock}>
          <WebView
            originWhitelist={['*']}
            source={{html: mythhlgndsexplrerLoaderHTML}}
            style={styles.mythhlgndsexplrerWebview}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Mthhlgndsexplrerlder;

const styles = StyleSheet.create({
  mythhlgndsexplrerImageBg: {
    flex: 1,
  },
  mythhlgndsexplrerScrollContent: {
    flexGrow: 1,
  },
  mythhlgndsexplrerWebviewDock: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  mythhlgndsexplrerWebview: {
    backgroundColor: 'transparent',
    width: 260,
    height: 150,
  },
});
