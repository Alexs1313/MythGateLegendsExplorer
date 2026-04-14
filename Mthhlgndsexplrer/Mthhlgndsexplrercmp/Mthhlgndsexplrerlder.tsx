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
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background: transparent;
          }

          .loader-pulse {
            width: 64px;
            height: 64px;
            border-radius: 50%;
            background: #8f44fd;
            animation: load-pulse 0.85s infinite linear;
          }

          @keyframes load-pulse {
            0% {
              transform: scale(0.15);
              opacity: 0;
            }

            50% {
              opacity: 1;
            }

            100% {
              transform: scale(1);
              opacity: 0;
            }
          }
        </style>
      </head>
      <body>
        <div class="loader-pulse"></div>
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
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 20,
  },
  mythhlgndsexplrerWebview: {
    backgroundColor: 'transparent',
    width: 260,
    height: 150,
  },
});
