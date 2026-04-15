// Setup

import {BlurView} from '@react-native-community/blur';
import Orientation from 'react-native-orientation-locker';

import {useFocusEffect} from '@react-navigation/native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';
import React, {useCallback, useMemo, useState} from 'react';
import {
  Image,
  ImageBackground,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useMthhlgndsexplrStore} from '../Mthhlgndsexplrestor/mthhlgndsexplcntxt';

const mthhlgndsexplrBg = require('../../assets/i/mythhlgndselay.png');

const MTHHLGNDS_EXPLR_LEADER_QUIZ_ENDLESS_KEY =
  'mthhlgndsexplr.leader.quiz.endless.v1';
const MTHHLGNDS_EXPLR_LEADER_QUIZ_TIMED_KEY =
  'mthhlgndsexplr.leader.quiz.timed.v1';
const MTHHLGNDS_EXPLR_LEADER_GAME_KEY = 'mthhlgndsexplr.leader.game.v1';

const MthhlgndsexplrTopPill = ({title}: {title: string}) => (
  <View style={styles.mthhlgndsexplrTopPill}>
    <Text style={styles.mthhlgndsexplrTopPillText}>{title}</Text>
  </View>
);

const MthhlgndsexplrPrimaryButton = ({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) => (
  <TouchableOpacity
    activeOpacity={0.85}
    onPress={onPress}
    style={styles.mthhlgndsexplrPrimaryBtn}>
    <View style={styles.mthhlgndsexplrPrimaryBtnInner}>
      <Text style={styles.mthhlgndsexplrPrimaryBtnText}>{title}</Text>
      <Image source={require('../../assets/i/mythhlgndsshra.png')} />
    </View>
  </TouchableOpacity>
);

const MthhlgndsexplrConfirmModal = ({
  visible,
  title,
  text,
  onCancel,
  onConfirm,
}: {
  visible: boolean;
  title: string;
  text: string;
  onCancel: () => void;
  onConfirm: () => void;
}) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    statusBarTranslucent={Platform.OS === 'android'}>
    <View style={styles.mthhlgndsexplrModalBackdrop}>
      {Platform.OS === 'ios' && (
        <BlurView
          blurAmount={10}
          style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0}}
        />
      )}

      <LinearGradient
        colors={['rgb(45, 2, 19)', 'rgb(130, 25, 99)']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={styles.mthhlgndsexplrModalCard}>
        <View style={styles.mthhlgndsexplrModalPad}>
          <Text style={styles.mthhlgndsexplrModalTitle}>{title}</Text>
          <Text style={styles.mthhlgndsexplrModalText}>{text}</Text>
        </View>
      </LinearGradient>
      <View style={styles.mthhlgndsexplrModalActions}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onCancel}
          style={styles.mthhlgndsexplrModalBtn}>
          <Text style={styles.mthhlgndsexplrModalBtnText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onConfirm}
          style={[
            styles.mthhlgndsexplrModalBtn,
            styles.mthhlgndsexplrModalBtnGhost,
          ]}>
          <Text style={styles.mthhlgndsexplrModalBtnText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
);

const Mythhlgndsexplresttgs = () => {
  const {
    mthhlgndsexplrBackgroundMusic,
    setMthhlgndsexplrBackgroundMusic,
    mthhlgndsexplrVibration,
    setMthhlgndsexplrVibration,
    clearMthhlgndsexplrSavedArticles,
  } = useMthhlgndsexplrStore();

  const [mthhlgndsexplrResetModal, setMthhlgndsexplrResetModal] =
    useState(false);
  const [mthhlgndsexplrClearSavedModal, setMthhlgndsexplrClearSavedModal] =
    useState(false);

  useFocusEffect(
    useCallback(() => {
      if (
        (Platform.OS === 'android' && mthhlgndsexplrClearSavedModal) ||
        mthhlgndsexplrResetModal
      ) {
        Orientation.lockToPortrait();
      }

      return () => {
        Orientation.unlockAllOrientations();
      };
    }, [mthhlgndsexplrClearSavedModal, mthhlgndsexplrResetModal]),
  );

  const mthhlgndsexplrToggleBackgroundMusic = async (
    selectedValue: boolean,
  ) => {
    try {
      await AsyncStorage.setItem(
        'toggleMthhlgndsexplrBackgroundMusic',
        JSON.stringify(selectedValue),
      );
      setMthhlgndsexplrBackgroundMusic(selectedValue);
    } catch (error) {
      console.log('Error background music', error);
    }
  };

  const mthhlgndsexplrToggleVibration = async (selectedValue: boolean) => {
    try {
      await AsyncStorage.setItem(
        'toggleMthhlgndsexplrVibration',
        JSON.stringify(selectedValue),
      );
      setMthhlgndsexplrVibration(selectedValue);
    } catch (error) {
      console.log('Error vibration', error);
    }
  };

  const mthhlgndsexplrShareApp = async () => {
    Linking.openURL(
      'https://apps.apple.com/us/app/legends-gate-myth-e%D1%85plorer/id6762196934',
    );
  };

  const mthhlgndsexplrResetProgress = async () => {
    try {
      await AsyncStorage.multiRemove([
        MTHHLGNDS_EXPLR_LEADER_QUIZ_ENDLESS_KEY,
        MTHHLGNDS_EXPLR_LEADER_QUIZ_TIMED_KEY,
        MTHHLGNDS_EXPLR_LEADER_GAME_KEY,
      ]);
    } catch {
      console.log('error');
    }
  };

  const mthhlgndsexplrClearSaved = async () => {
    clearMthhlgndsexplrSavedArticles();
  };

  const mthhlgndsexplrResetTitle = useMemo(() => 'Reset Progress?', []);
  const mthhlgndsexplrResetText = useMemo(
    () =>
      'This will delete all your quiz and\ngame scores. This action cannot\nbe undone.',
    [],
  );
  const mthhlgndsexplrClearSavedTitle = useMemo(() => 'Clear Saved?', []);
  const mthhlgndsexplrClearSavedText = useMemo(
    () =>
      'This will remove all saved\narticles from your favorites. This\naction cannot be undone.',
    [],
  );

  return (
    <ImageBackground
      source={mthhlgndsexplrBg}
      resizeMode="cover"
      style={styles.mthhlgndsexplrScreen}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        showsVerticalScrollIndicator={false}>
        <View style={styles.mthhlgndsexplrSafe}>
          <MthhlgndsexplrTopPill title="App Setup" />
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
            }}>
            <View style={styles.mthhlgndsexplrCard}>
              {Platform.OS === 'ios' && (
                <View style={styles.mthhlgndsexplrRow}>
                  <Text style={styles.mthhlgndsexplrRowLabel}>Music</Text>
                  <TouchableOpacity
                    onPress={() =>
                      mthhlgndsexplrToggleBackgroundMusic(
                        !mthhlgndsexplrBackgroundMusic,
                      )
                    }>
                    <Image
                      source={
                        mthhlgndsexplrBackgroundMusic
                          ? require('../../assets/i/mythhlgndtogon.png')
                          : require('../../assets/i/mythhlgndtogoff.png')
                      }
                    />
                  </TouchableOpacity>
                </View>
              )}
              <View style={styles.mthhlgndsexplrRow}>
                <Text style={styles.mthhlgndsexplrRowLabel}>Vibration</Text>
                <TouchableOpacity
                  onPress={() =>
                    mthhlgndsexplrToggleVibration(!mthhlgndsexplrVibration)
                  }>
                  <Image
                    source={
                      mthhlgndsexplrVibration
                        ? require('../../assets/i/mythhlgndtogon.png')
                        : require('../../assets/i/mythhlgndtogoff.png')
                    }
                  />
                </TouchableOpacity>
              </View>

              <Pressable
                onPress={() => setMthhlgndsexplrResetModal(true)}
                style={styles.mthhlgndsexplrRowBtn}>
                <Text style={styles.mthhlgndsexplrRowLabel}>
                  Reset Progress
                </Text>
                <Image source={require('../../assets/i/mythhlgndtres.png')} />
              </Pressable>
              <Pressable
                onPress={() => setMthhlgndsexplrClearSavedModal(true)}
                style={styles.mthhlgndsexplrRowBtn}>
                <Text style={styles.mthhlgndsexplrRowLabel}>Clear Saved</Text>
                <Image source={require('../../assets/i/mythhlgndtclear.png')} />
              </Pressable>

              {Platform.OS === 'ios' && (
                <MthhlgndsexplrPrimaryButton
                  title="Share App"
                  onPress={mthhlgndsexplrShareApp}
                />
              )}
            </View>
          </View>

          <MthhlgndsexplrConfirmModal
            visible={mthhlgndsexplrResetModal}
            title={mthhlgndsexplrResetTitle}
            text={mthhlgndsexplrResetText}
            onCancel={() => setMthhlgndsexplrResetModal(false)}
            onConfirm={async () => {
              setMthhlgndsexplrResetModal(false);
              await mthhlgndsexplrResetProgress();
            }}
          />

          <MthhlgndsexplrConfirmModal
            visible={mthhlgndsexplrClearSavedModal}
            title={mthhlgndsexplrClearSavedTitle}
            text={mthhlgndsexplrClearSavedText}
            onCancel={() => setMthhlgndsexplrClearSavedModal(false)}
            onConfirm={async () => {
              setMthhlgndsexplrClearSavedModal(false);
              await mthhlgndsexplrClearSaved();
            }}
          />
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Mythhlgndsexplresttgs;

const styles = StyleSheet.create({
  mthhlgndsexplrRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  mthhlgndsexplrRowBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },

  mthhlgndsexplrScreen: {
    flex: 1,
    backgroundColor: '#0B0B0F',
  },
  mthhlgndsexplrSafe: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 14,
    paddingBottom: 120,
    alignItems: 'center',
  },

  mthhlgndsexplrTopPill: {
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#6A5ACD',
    paddingVertical: 3,
    backgroundColor: '#FFFFFF1A',
    paddingHorizontal: 14,
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
    width: '96%',
  },

  mthhlgndsexplrTopPillText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
  },

  mthhlgndsexplrCard: {
    width: '100%',
    marginTop: 22,
    borderRadius: 18,
    backgroundColor: 'rgba(31, 24, 63, 1)',
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },

  mthhlgndsexplrRowLabel: {
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
  },
  mthhlgndsexplrRowIcon: {
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
    fontSize: 20,
    opacity: 0.95,
  },

  mthhlgndsexplrPrimaryBtn: {
    marginTop: 28,
    backgroundColor: '#6A5ACD',
    width: 190,
    height: 32,
    alignSelf: 'center',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF73',
  },
  mthhlgndsexplrPrimaryBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  mthhlgndsexplrPrimaryBtnText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
  },

  mthhlgndsexplrModalBackdrop: {
    flex: 1,
    backgroundColor:
      Platform.OS === 'ios' ? 'rgba(0, 0, 0, 0.17)' : 'rgba(0, 0, 0, 0.64)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  mthhlgndsexplrModalCard: {
    width: '100%',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#4B3FA3',
  },
  mthhlgndsexplrModalPad: {
    padding: 18,
  },
  mthhlgndsexplrModalTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  mthhlgndsexplrModalText: {
    color: 'rgb(255, 255, 255)',
    fontSize: 16,
    fontFamily: 'Montserrat-SemiBold',
    textAlign: 'center',
    lineHeight: 20,
  },
  mthhlgndsexplrModalActions: {
    flexDirection: 'row',
    gap: 30,
    marginTop: 16,
    width: '88%',
  },
  mthhlgndsexplrModalBtn: {
    flex: 1,
    height: 34,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6A5ACD',
    borderWidth: 1,
    borderColor: '#6A5ACD',
  },
  mthhlgndsexplrModalBtnGhost: {
    backgroundColor: 'transparent',
  },
  mthhlgndsexplrModalBtnText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
  },
});
