// Articles

import AsyncStorage from '@react-native-async-storage/async-storage';
import Sound from 'react-native-sound';

import LinearGradient from 'react-native-linear-gradient';

import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  Image,
  ImageBackground,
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
import {
  mthhlgndsexplrArticles,
  type MthhlgndsexplrArticle,
  type MthhlgndsexplrArticleCategory,
} from '../Mthhlgndsexplrdata/mthhlgndsexplrArticles';
import {useFocusEffect, useNavigation} from '@react-navigation/native';

const mthhlgndsexplrBg = require('../../assets/i/mythhlgndselay.png');

const MthhlgndsexplrPillButton = ({
  title,
  onPress,
  disabled,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({pressed}) => [
        styles.mthhlgndsexplrPill,
        disabled ? styles.mthhlgndsexplrPillDisabled : null,
        pressed && !disabled ? styles.mthhlgndsexplrPillPressed : null,
      ]}>
      <Text style={styles.mthhlgndsexplrPillText}>{title}</Text>
    </Pressable>
  );
};

const Mythhlgndsexplrarticls = () => {
  const navigation = useNavigation();
  const {mthhlgndsexplrSavedArticleIds, toggleMthhlgndsexplrSavedArticle} =
    useMthhlgndsexplrStore();

  const [mthhlgndsexplrCategory, setMthhlgndsexplrCategory] =
    useState<MthhlgndsexplrArticleCategory>('Greek');
  const [mthhlgndsexplrOpenArticleId, setMthhlgndsexplrOpenArticleId] =
    useState<string | null>(null);
  const [
    mthhlgndsexplrBackgroundMusicIdx,
    setMthhlgndsexplrBackgroundMusicIdx,
  ] = useState(0);
  const [sound, setSound] = useState<Sound | null>(null);
  const mthhlgndsexplrBackgroundMusicTracksCycle = [
    'u_x2iocib7lr-enthnic-heaven-403535.mp3',
    'u_x2iocib7lr-enthnic-heaven-403535.mp3',
  ];
  const {
    mthhlgndsexplrBackgroundMusic,
    setMthhlgndsexplrBackgroundMusic,

    setMthhlgndsexplrVibration,
  } = useMthhlgndsexplrStore() as any;

  useFocusEffect(
    useCallback(() => {
      return () => {
        setMthhlgndsexplrCategory('Greek');
      };
    }, []),
  );

  useFocusEffect(
    useCallback(() => {
      (async () => {
        try {
          const bg = await AsyncStorage.getItem(
            'toggleMthhlgndsexplrBackgroundMusic',
          );
          const vib = await AsyncStorage.getItem(
            'toggleMthhlgndsexplrVibration',
          );
          setMthhlgndsexplrBackgroundMusic(bg ? JSON.parse(bg) : false);
          setMthhlgndsexplrVibration(vib ? JSON.parse(vib) : false);
        } catch {
          console.log('error');
        }
      })();
    }, [setMthhlgndsexplrBackgroundMusic, setMthhlgndsexplrVibration]),
  );

  const playMthhlgndsexplrBackgroundMusic = (index: number) => {
    if (sound) {
      sound.stop(() => {
        sound.release();
      });
    }

    const mthhlgndsexplrBackgroundMusicTrackPath =
      mthhlgndsexplrBackgroundMusicTracksCycle[index];

    const newMthhlgndsexplrBackgroundMusicSound = new Sound(
      mthhlgndsexplrBackgroundMusicTrackPath,
      Sound.MAIN_BUNDLE,
      error => {
        if (error) {
          console.log('Error =>', error);
          return;
        }

        newMthhlgndsexplrBackgroundMusicSound.play(success => {
          if (success) {
            setMthhlgndsexplrBackgroundMusicIdx(
              prevIndex =>
                (prevIndex + 1) %
                mthhlgndsexplrBackgroundMusicTracksCycle.length,
            );
          } else {
            console.log('Error =>');
          }
        });
        setSound(newMthhlgndsexplrBackgroundMusicSound);
      },
    );
  };

  useEffect(() => {
    playMthhlgndsexplrBackgroundMusic(mthhlgndsexplrBackgroundMusicIdx);
  }, [mthhlgndsexplrBackgroundMusicIdx]);

  useEffect(() => {
    const setVolumeMthhlgndsexplrBackgroundMusic = async () => {
      try {
        const brainmathstoriexplrBackgroundMusicValue =
          await AsyncStorage.getItem('toggleMthhlgndsexplrBackgroundMusic');

        const isMthhlgndsexplrBackgroundMusicOn = JSON.parse(
          brainmathstoriexplrBackgroundMusicValue ?? 'false',
        );
        setMthhlgndsexplrBackgroundMusic(isMthhlgndsexplrBackgroundMusicOn);
        if (sound) {
          sound.setVolume(isMthhlgndsexplrBackgroundMusicOn ? 1 : 0);
        }
      } catch (error) {
        console.error('Error =>', error);
      }
    };

    setVolumeMthhlgndsexplrBackgroundMusic();
  }, [setMthhlgndsexplrBackgroundMusic, sound]);

  useEffect(() => {
    if (sound) {
      sound.setVolume(mthhlgndsexplrBackgroundMusic ? 1 : 0);
    }
  }, [mthhlgndsexplrBackgroundMusic, sound]);

  const mthhlgndsexplrOpenArticle = useMemo(() => {
    if (!mthhlgndsexplrOpenArticleId) {
      return null;
    }
    return (
      mthhlgndsexplrArticles.find(
        mthhlgndsexplrA => mthhlgndsexplrA.id === mthhlgndsexplrOpenArticleId,
      ) ?? null
    );
  }, [mthhlgndsexplrOpenArticleId]);

  const mthhlgndsexplrFiltered = useMemo(() => {
    return mthhlgndsexplrArticles.filter(
      mthhlgndsexplrA => mthhlgndsexplrA.category === mthhlgndsexplrCategory,
    );
  }, [mthhlgndsexplrCategory]);

  const mthhlgndsexplrShareArticle = async (
    mthhlgndsexplrArticle: MthhlgndsexplrArticle,
  ) => {
    await Share.share({
      message: `${mthhlgndsexplrArticle.title}\n\n${mthhlgndsexplrArticle.body}`,
    });
  };

  const mthhlgndsexplrIsArticleSaved = (mthhlgndsexplrId: string) =>
    mthhlgndsexplrSavedArticleIds.includes(mthhlgndsexplrId);

  return (
    <ImageBackground
      source={
        mthhlgndsexplrOpenArticle
          ? require('../../assets/i/mythhlgndsbg.png')
          : mthhlgndsexplrBg
      }
      resizeMode="cover"
      style={styles.mthhlgndsexplrScreen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.mthhlgndsexplrScrollGrow}>
        <View style={styles.mthhlgndsexplrSafe}>
          {mthhlgndsexplrOpenArticle ? (
            <View style={styles.mthhlgndsexplrArticleWrap}>
              <View style={styles.mthhlgndsexplrArticleTopRow}>
                <View style={styles.mthhlgndsexplrArticleTitlePill}>
                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => setMthhlgndsexplrOpenArticleId(null)}
                    style={styles.mthhlgndsexplrBackBtnAbs}>
                    <Image
                      source={require('../../assets/i/mythhlgndsback.png')}
                    />
                  </TouchableOpacity>
                  <Text
                    style={[
                      styles.mthhlgndsexplrArticleTitlePillText,
                      {width: '80%', textAlign: 'center'},
                    ]}>
                    {mthhlgndsexplrOpenArticle.title}
                  </Text>
                </View>
              </View>

              <View style={styles.mthhlgndsexplrArticleContent}>
                <View style={styles.mthhlgndsexplrArticleSideActions}>
                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() =>
                      toggleMthhlgndsexplrSavedArticle(
                        mthhlgndsexplrOpenArticle.id,
                      )
                    }>
                    <Image
                      source={
                        mthhlgndsexplrIsArticleSaved(
                          mthhlgndsexplrOpenArticle.id,
                        )
                          ? require('../../assets/i/mythhlgndsasaved.png')
                          : require('../../assets/i/mythhlgndssave.png')
                      }
                    />
                  </TouchableOpacity>
                  <Image
                    source={mthhlgndsexplrOpenArticle.image}
                    style={styles.mthhlgndsexplrArticleHero}
                  />
                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() =>
                      mthhlgndsexplrShareArticle(mthhlgndsexplrOpenArticle)
                    }>
                    <Image
                      source={require('../../assets/i/mythhlgndsshra.png')}
                    />
                  </TouchableOpacity>
                </View>

                <Text style={styles.mthhlgndsexplrArticleBody}>
                  {mthhlgndsexplrOpenArticle.body}
                </Text>
              </View>

              <View style={styles.mthhlgndsexplrArticleBottom}>
                <MthhlgndsexplrPillButton
                  title="Test Yourself"
                  onPress={() =>
                    navigation.navigate('Mythhlgndsexplrqquz' as never)
                  }
                />
              </View>
            </View>
          ) : (
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.mthhlgndsexplrListContent}>
              <View style={styles.mthhlgndsexplrSegmentWrap}>
                <Pressable
                  onPress={() => setMthhlgndsexplrCategory('Greek')}
                  style={[
                    styles.mthhlgndsexplrSegmentBtn,
                    mthhlgndsexplrCategory === 'Greek'
                      ? styles.mthhlgndsexplrSegmentBtnActive
                      : null,
                  ]}>
                  <Text
                    style={[
                      styles.mthhlgndsexplrSegmentText,
                      mthhlgndsexplrCategory === 'Greek'
                        ? styles.mthhlgndsexplrSegmentTextActive
                        : null,
                    ]}>
                    Greek
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setMthhlgndsexplrCategory('Scandinavian')}
                  style={[
                    styles.mthhlgndsexplrSegmentBtn,
                    mthhlgndsexplrCategory === 'Scandinavian'
                      ? styles.mthhlgndsexplrSegmentBtnActive
                      : null,
                  ]}>
                  <Text
                    style={[
                      styles.mthhlgndsexplrSegmentText,
                      mthhlgndsexplrCategory === 'Scandinavian'
                        ? styles.mthhlgndsexplrSegmentTextActive
                        : null,
                    ]}>
                    Scandinavian
                  </Text>
                </Pressable>
              </View>

              {mthhlgndsexplrFiltered.map(mthhlgndsexplrItem => {
                const mthhlgndsexplrRowSaved = mthhlgndsexplrIsArticleSaved(
                  mthhlgndsexplrItem.id,
                );
                return (
                  <LinearGradient
                    key={mthhlgndsexplrItem.id}
                    colors={['rgb(45, 2, 19)', 'rgb(130, 25, 99)']}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    style={styles.mthhlgndsexplrListCard}>
                    {mthhlgndsexplrItem.image ? (
                      <Image
                        source={mthhlgndsexplrItem.image}
                        style={styles.mthhlgndsexplrListCardImage}
                      />
                    ) : (
                      <View
                        style={[
                          styles.mthhlgndsexplrListCardImage,
                          styles.mthhlgndsexplrListCardImagePh,
                        ]}
                      />
                    )}
                    <View style={styles.mthhlgndsexplrListCardInner}>
                      <View style={styles.mthhlgndsexplrListCardTextCol}>
                        <Text style={styles.mthhlgndsexplrListCardTitle}>
                          {mthhlgndsexplrItem.title}
                        </Text>
                        <View style={styles.mthhlgndsexplrListCardActions}>
                          <Pressable
                            onPress={() =>
                              toggleMthhlgndsexplrSavedArticle(
                                mthhlgndsexplrItem.id,
                              )
                            }
                            hitSlop={10}>
                            <Image
                              source={
                                mthhlgndsexplrRowSaved
                                  ? require('../../assets/i/mythhlgndsasaved.png')
                                  : require('../../assets/i/mythhlgndssave.png')
                              }
                            />
                          </Pressable>
                          <TouchableOpacity
                            activeOpacity={0.85}
                            style={styles.mthhlgndsexplrListReadBtn}
                            onPress={() =>
                              setMthhlgndsexplrOpenArticleId(
                                mthhlgndsexplrItem.id,
                              )
                            }>
                            <Text style={styles.mthhlgndsexplrListReadBtnText}>
                              Read
                            </Text>
                          </TouchableOpacity>
                          <Pressable
                            onPress={() =>
                              mthhlgndsexplrShareArticle(mthhlgndsexplrItem)
                            }
                            hitSlop={10}>
                            <Image
                              source={require('../../assets/i/mythhlgndsshra.png')}
                            />
                          </Pressable>
                        </View>
                      </View>
                    </View>
                  </LinearGradient>
                );
              })}
            </ScrollView>
          )}
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Mythhlgndsexplrarticls;

const styles = StyleSheet.create({
  mthhlgndsexplrListCardImagePh: {
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  mthhlgndsexplrListCardInner: {
    padding: 7,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },

  mthhlgndsexplrScreen: {
    flex: 1,
  },
  mthhlgndsexplrSafe: {
    flex: 1,
    paddingHorizontal: 14,
  },
  mthhlgndsexplrScrollGrow: {
    flexGrow: 1,
  },
  mthhlgndsexplrBackBtnAbs: {
    position: 'absolute',
    left: 4,
    top: 4,
  },

  mthhlgndsexplrSegmentWrap: {
    flexDirection: 'row',
    borderWidth: 1.5,
    borderColor: '#6A5ACD',
    borderRadius: 12,
    padding: 3,
    alignSelf: 'center',
    marginTop: 6,
    marginBottom: 6,
    width: '100%',
  },
  mthhlgndsexplrSegmentBtn: {
    flex: 1,
    paddingVertical: 5,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mthhlgndsexplrSegmentBtnActive: {
    backgroundColor: '#6E0E4E',
  },
  mthhlgndsexplrSegmentText: {
    color: 'rgba(255, 255, 255, 0.61)',
    fontSize: 17,
    fontWeight: '700',
  },
  mthhlgndsexplrSegmentTextActive: {
    color: '#fff',
  },

  mthhlgndsexplrListContent: {
    paddingTop: 60,
    paddingBottom: 120,
    gap: 16,
  },

  mthhlgndsexplrListCard: {
    borderRadius: 16,
    flexDirection: 'row',
  },
  mthhlgndsexplrListCardImage: {
    width: 136,
    height: 136,
    borderRadius: 16,
    margin: 10,
    resizeMode: 'cover',
  },

  mthhlgndsexplrListCardTextCol: {
    gap: 18,
    alignItems: 'center',
  },
  mthhlgndsexplrListCardTitle: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
    textAlign: 'center',
    width: Platform.OS === 'ios' ? '80%' : '40%',
  },
  mthhlgndsexplrListCardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  mthhlgndsexplrListReadBtn: {
    width: 110,
    height: 30,
    backgroundColor: '#6A5ACD',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mthhlgndsexplrListReadBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },

  mthhlgndsexplrPill: {
    backgroundColor: '#6A5ACD',
    borderRadius: 14,
    width: 195,
    height: 33,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF73',
  },
  mthhlgndsexplrPillDisabled: {
    opacity: 0.6,
  },
  mthhlgndsexplrPillPressed: {
    opacity: 0.9,
    transform: [{scale: 0.99}],
  },
  mthhlgndsexplrPillText: {
    color: '#fff',
    fontSize: 17,
    fontFamily: 'Montserrat-Bold',
  },

  mthhlgndsexplrIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  mthhlgndsexplrIconBtnPressed: {
    opacity: 0.85,
    transform: [{scale: 0.98}],
  },
  mthhlgndsexplrIconText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
  },

  mthhlgndsexplrArticleWrap: {
    flex: 1,
    paddingBottom: 120,
    paddingTop: 60,
  },
  mthhlgndsexplrArticleTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
    marginBottom: 20,
    width: '94%',
    alignSelf: 'center',
  },
  mthhlgndsexplrArticleTitlePill: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#6A5ACD',
    paddingVertical: 2,
    paddingHorizontal: 12,
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mthhlgndsexplrArticleTitlePillText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
  },
  mthhlgndsexplrArticleSideActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    zIndex: 10,
    alignItems: 'center',
  },
  mthhlgndsexplrArticleContent: {
    paddingTop: 8,
    paddingBottom: 24,
  },
  mthhlgndsexplrArticleHero: {
    width: 215,
    height: 215,
    borderRadius: 10,
    alignSelf: 'center',
    marginBottom: 18,
    resizeMode: 'cover',
  },
  mthhlgndsexplrArticleBody: {
    color: 'rgb(255, 255, 255)',
    fontSize: 12,
    lineHeight: 17,
    paddingHorizontal: 6,
    fontFamily: 'Montserrat-Semibold',
  },
  mthhlgndsexplrArticleBottom: {
    paddingBottom: 12,
    alignItems: 'center',
  },
});
