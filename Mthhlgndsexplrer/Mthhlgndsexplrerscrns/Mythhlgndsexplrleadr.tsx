import {
  loadMthhlgndsexplrLeaderGame,
  loadMthhlgndsexplrLeaderQuiz,
  type MthhlgndsexplrLeaderGameEntry,
  type MthhlgndsexplrLeaderQuizEntry,
} from '../Mthhlgndsexplrdata/mthhlgndsexplrLeader';

import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';

type MthhlgndsexplrLeaderTab = 'quiz' | 'game';
type MthhlgndsexplrLeaderQuizSubtab = 'endless' | 'timed';

const mthhlgndsexplrBg = require('../../assets/i/mythhlgndsbg.png');
const mthhlgndsexplrHeroQuizEmptyEndless = require('../../assets/i/mythhlgndsempemptq.png');
const mthhlgndsexplrHeroQuizEmptyTimed = require('../../assets/i/mythhlgndsetmd.png');
const mthhlgndsexplrHeroGameEmpty = require('../../assets/i/mythhlgndsemptg.png');

function mthhlgndsexplrFmtTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

const Mythhlgndsexplrleadr = () => {
  const [mthhlgndsexplrTab, setMthhlgndsexplrTab] =
    useState<MthhlgndsexplrLeaderTab>('quiz');
  const [mthhlgndsexplrQuizTab, setMthhlgndsexplrQuizTab] =
    useState<MthhlgndsexplrLeaderQuizSubtab>('endless');

  const [mthhlgndsexplrQuizEndless, setMthhlgndsexplrQuizEndless] = useState<
    MthhlgndsexplrLeaderQuizEntry[]
  >([]);
  const [mthhlgndsexplrQuizTimed, setMthhlgndsexplrQuizTimed] = useState<
    MthhlgndsexplrLeaderQuizEntry[]
  >([]);
  const [mthhlgndsexplrGame, setMthhlgndsexplrGame] = useState<
    MthhlgndsexplrLeaderGameEntry[]
  >([]);

  const mthhlgndsexplrReload = useCallback(async () => {
    const [endless, timed, game] = await Promise.all([
      loadMthhlgndsexplrLeaderQuiz('endless'),
      loadMthhlgndsexplrLeaderQuiz('timed'),
      loadMthhlgndsexplrLeaderGame(),
    ]);
    setMthhlgndsexplrQuizEndless(endless);
    setMthhlgndsexplrQuizTimed(timed);
    setMthhlgndsexplrGame(game);
  }, []);

  useFocusEffect(
    useCallback(() => {
      mthhlgndsexplrReload();
    }, [mthhlgndsexplrReload]),
  );

  useEffect(() => {
    mthhlgndsexplrReload();
  }, [mthhlgndsexplrReload]);

  const mthhlgndsexplrQuizList = useMemo(() => {
    return mthhlgndsexplrQuizTab === 'timed'
      ? mthhlgndsexplrQuizTimed
      : mthhlgndsexplrQuizEndless;
  }, [
    mthhlgndsexplrQuizEndless,
    mthhlgndsexplrQuizTab,
    mthhlgndsexplrQuizTimed,
  ]);

  const mthhlgndsexplrEmpty = useMemo(() => {
    if (mthhlgndsexplrTab === 'game') {
      return mthhlgndsexplrGame.length === 0;
    }
    return mthhlgndsexplrQuizList.length === 0;
  }, [
    mthhlgndsexplrGame.length,
    mthhlgndsexplrQuizList.length,
    mthhlgndsexplrTab,
  ]);

  const mthhlgndsexplrEmptyTitle = useMemo(() => {
    if (mthhlgndsexplrTab === 'game') {
      return 'No Scores Yet';
    }
    if (mthhlgndsexplrQuizTab === 'timed') {
      return 'No Results Yet';
    }
    return 'Nothing Here Yet';
  }, [mthhlgndsexplrQuizTab, mthhlgndsexplrTab]);

  const mthhlgndsexplrEmptyDesc = useMemo(() => {
    if (mthhlgndsexplrTab === 'game') {
      return 'Start a game and test your focus to get your\nfirst result.';
    }
    if (mthhlgndsexplrQuizTab === 'timed') {
      return 'Complete a timed quiz to see your best score\nand fastest run here.';
    }
    return 'Try endless mode and push your score as far as\nyou can.';
  }, [mthhlgndsexplrQuizTab, mthhlgndsexplrTab]);

  const mthhlgndsexplrEmptyHero = useMemo(() => {
    if (mthhlgndsexplrTab === 'game') {
      return mthhlgndsexplrHeroGameEmpty;
    }
    return mthhlgndsexplrQuizTab === 'timed'
      ? mthhlgndsexplrHeroQuizEmptyTimed
      : mthhlgndsexplrHeroQuizEmptyEndless;
  }, [mthhlgndsexplrQuizTab, mthhlgndsexplrTab]);

  const mthhlgndsexplrRenderRows = () => {
    const rows =
      mthhlgndsexplrTab === 'game'
        ? mthhlgndsexplrGame.map(r => ({
            date: r.date,
            time: r.time,
            right: String(r.score),
          }))
        : mthhlgndsexplrQuizList.map(r => ({
            date: r.date,
            time: r.time,
            right:
              mthhlgndsexplrQuizTab === 'timed'
                ? `${r.score} (${mthhlgndsexplrFmtTime(r.elapsedSeconds ?? 0)})`
                : String(r.score),
          }));

    return (
      <View style={styles.mthhlgndsexplrRowsWrap}>
        {rows.map((r, idx) => (
          <View
            key={`${idx}-${r.date}-${r.time}`}
            style={styles.mthhlgndsexplrRow}>
            <Text style={styles.mthhlgndsexplrRowLeft}>
              {idx + 1}. {r.date}
            </Text>
            <Text style={styles.mthhlgndsexplrRowMid}>{r.time}</Text>
            <Text style={styles.mthhlgndsexplrRowRight}>{r.right}</Text>
          </View>
        ))}
      </View>
    );
  };

  return (
    <ImageBackground
      source={mthhlgndsexplrBg}
      blurRadius={14}
      resizeMode="cover"
      style={styles.mthhlgndsexplrScreen}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        showsVerticalScrollIndicator={false}>
        <View style={styles.mthhlgndsexplrSafe}>
          <View style={styles.mthhlgndsexplrTopTabs}>
            <Pressable
              onPress={() => setMthhlgndsexplrTab('quiz')}
              style={[
                styles.mthhlgndsexplrTopTabBtn,
                mthhlgndsexplrTab === 'quiz'
                  ? styles.mthhlgndsexplrTopTabBtnActive
                  : null,
              ]}>
              <Text
                style={[
                  styles.mthhlgndsexplrTopTabText,
                  mthhlgndsexplrTab === 'quiz'
                    ? styles.mthhlgndsexplrTopTabTextActive
                    : null,
                ]}>
                Quiz
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setMthhlgndsexplrTab('game')}
              style={[
                styles.mthhlgndsexplrTopTabBtn,
                mthhlgndsexplrTab === 'game'
                  ? styles.mthhlgndsexplrTopTabBtnActive
                  : null,
              ]}>
              <Text
                style={[
                  styles.mthhlgndsexplrTopTabText,
                  mthhlgndsexplrTab === 'game'
                    ? styles.mthhlgndsexplrTopTabTextActive
                    : null,
                ]}>
                Game
              </Text>
            </Pressable>
          </View>

          <View
            style={{
              padding: 14,
              flex: 1,
              backgroundColor: '#1F183F',
              borderRadius: 18,
              paddingBottom: 0,
            }}>
            {mthhlgndsexplrTab === 'quiz' ? (
              <View style={styles.mthhlgndsexplrSubTabs}>
                <Pressable
                  onPress={() => setMthhlgndsexplrQuizTab('endless')}
                  style={[
                    styles.mthhlgndsexplrSubTabBtn,
                    mthhlgndsexplrQuizTab === 'endless'
                      ? styles.mthhlgndsexplrSubTabBtnActive
                      : null,
                  ]}>
                  <Text
                    style={[
                      styles.mthhlgndsexplrSubTabText,
                      mthhlgndsexplrQuizTab === 'endless'
                        ? styles.mthhlgndsexplrSubTabTextActive
                        : null,
                    ]}>
                    Endless Mode
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setMthhlgndsexplrQuizTab('timed')}
                  style={[
                    styles.mthhlgndsexplrSubTabBtn,
                    mthhlgndsexplrQuizTab === 'timed'
                      ? styles.mthhlgndsexplrSubTabBtnActive
                      : null,
                  ]}>
                  <Text
                    style={[
                      styles.mthhlgndsexplrSubTabText,
                      mthhlgndsexplrQuizTab === 'timed'
                        ? styles.mthhlgndsexplrSubTabTextActive
                        : null,
                    ]}>
                    Timed Mode
                  </Text>
                </Pressable>
              </View>
            ) : null}

            {mthhlgndsexplrEmpty ? (
              <View style={styles.mthhlgndsexplrEmptyWrap}>
                {mthhlgndsexplrTab === 'quiz' ? (
                  <View style={styles.mthhlgndsexplrSubTabsSpacer} />
                ) : null}
                <Text style={styles.mthhlgndsexplrEmptyTitle}>
                  {mthhlgndsexplrEmptyTitle}
                </Text>
                <Text style={styles.mthhlgndsexplrEmptyDesc}>
                  {mthhlgndsexplrEmptyDesc}
                </Text>

                <View
                  style={{
                    flex: 1,
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                  }}>
                  <Image
                    source={mthhlgndsexplrEmptyHero}
                    style={styles.mthhlgndsexplrEmptyHero}
                  />
                </View>
              </View>
            ) : (
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.mthhlgndsexplrListContent}>
                {mthhlgndsexplrTab === 'quiz' ? (
                  <View style={styles.mthhlgndsexplrSubTabsSpacer} />
                ) : null}
                {mthhlgndsexplrRenderRows()}
              </ScrollView>
            )}
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Mythhlgndsexplrleadr;

const styles = StyleSheet.create({
  mthhlgndsexplrListContent: {
    paddingBottom: 30,
  },
  mthhlgndsexplrRowsWrap: {
    marginTop: 10,
    gap: 14,
  },
  mthhlgndsexplrRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
  },

  mthhlgndsexplrTopTabs: {
    flexDirection: 'row',
    borderWidth: 1.5,
    borderColor: '#6A5ACD',
    borderRadius: 12,
    padding: 3,
    alignSelf: 'center',
    marginTop: 6,
    marginBottom: 20,
    width: '96%',
  },
  mthhlgndsexplrTopTabBtn: {
    flex: 1,
    paddingVertical: 5,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mthhlgndsexplrTopTabBtnActive: {
    backgroundColor: '#6E0E4E',
  },
  mthhlgndsexplrTopTabText: {
    color: 'rgba(255,255,255,0.7)',
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
  },
  mthhlgndsexplrTopTabTextActive: {
    color: '#fff',
  },

  mthhlgndsexplrPanel: {
    flex: 1,
    borderRadius: 18,
    overflow: 'hidden',
  },

  mthhlgndsexplrSubTabs: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  mthhlgndsexplrSubTabsSpacer: {
    height: 2,
  },
  mthhlgndsexplrSubTabBtn: {
    flex: 1,
    height: 36,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.12)',
    borderWidth: 1,
    borderColor: '#3A2F6B',
  },
  mthhlgndsexplrSubTabBtnActive: {
    backgroundColor: '#6A5ACD',
    borderColor: '#3A2F6B',
  },
  mthhlgndsexplrSubTabText: {
    color: 'rgba(255,255,255,0.86)',
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 14,
  },
  mthhlgndsexplrSubTabTextActive: {
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
  },

  mthhlgndsexplrRowLeft: {
    flex: 1.3,
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
    fontSize: 14,
  },
  mthhlgndsexplrRowMid: {
    flex: 0.8,
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
    fontSize: 14,
    textAlign: 'center',
  },
  mthhlgndsexplrRowRight: {
    flex: 0.8,
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
    fontSize: 14,
    textAlign: 'right',
  },

  mthhlgndsexplrEmptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    flex: 1,
  },
  mthhlgndsexplrEmptyTitle: {
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
  },
  mthhlgndsexplrEmptyDesc: {
    color: 'rgb(255, 255, 255)',
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
  },
  mthhlgndsexplrEmptyHero: {
    resizeMode: 'contain',
    marginTop: 14,
  },
});
