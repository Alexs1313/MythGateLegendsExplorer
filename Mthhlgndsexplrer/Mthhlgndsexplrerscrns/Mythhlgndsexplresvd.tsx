import {mthhlgndsexplrArticles} from '../Mthhlgndsexplrdata/mthhlgndsexplrArticles';

import {useMthhlgndsexplrStore} from '../Mthhlgndsexplrestor/mthhlgndsexplcntxt';

import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import React, {useMemo, useState} from 'react';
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

const mthhlgndsexplrBg = require('../../assets/i/mythhlgndsbg.png');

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
    <Text style={styles.mthhlgndsexplrPrimaryBtnText}>{title}</Text>
  </TouchableOpacity>
);

const Mythhlgndsexplresvd = () => {
  const navigation = useNavigation();
  const {mthhlgndsexplrSavedArticleIds, toggleMthhlgndsexplrSavedArticle} =
    useMthhlgndsexplrStore();

  const [mthhlgndsexplrOpenArticleId, setMthhlgndsexplrOpenArticleId] =
    useState<string | null>(null);

  const mthhlgndsexplrSavedArticles = useMemo(() => {
    const set = new Set(mthhlgndsexplrSavedArticleIds);
    return mthhlgndsexplrArticles.filter(a => set.has(a.id));
  }, [mthhlgndsexplrSavedArticleIds]);

  const mthhlgndsexplrOpenArticle = useMemo(() => {
    if (!mthhlgndsexplrOpenArticleId) {
      return null;
    }
    return (
      mthhlgndsexplrArticles.find(a => a.id === mthhlgndsexplrOpenArticleId) ??
      null
    );
  }, [mthhlgndsexplrOpenArticleId]);

  const mthhlgndsexplrShareArticle = async (title: string, body: string) => {
    await Share.share({message: `${title}\n\n${body}`});
  };

  const mthhlgndsexplrToArticles = () => {
    navigation.navigate('Mythhlgndsexplrarticls' as never);
  };

  const mthhlgndsexplrIsSaved = (id: string) =>
    mthhlgndsexplrSavedArticleIds.includes(id);

  return (
    <ImageBackground
      source={
        mthhlgndsexplrSavedArticles.length !== 0
          ? mthhlgndsexplrBg
          : require('../../assets/i/mythhlgndsemptsvd.png')
      }
      resizeMode="cover"
      style={styles.mthhlgndsexplrScreen}>
      <ScrollView
        bounces={false}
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
                    numberOfLines={1}
                    style={styles.mthhlgndsexplrArticleTitlePillText}>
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
                        mthhlgndsexplrIsSaved(mthhlgndsexplrOpenArticle.id)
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
                      mthhlgndsexplrShareArticle(
                        mthhlgndsexplrOpenArticle.title,
                        mthhlgndsexplrOpenArticle.body,
                      )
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
            </View>
          ) : mthhlgndsexplrSavedArticles.length === 0 ? (
            <View style={styles.mthhlgndsexplrEmptyWrap}>
              <LinearGradient
                colors={['#30101D', '#5D234C']}
                style={{width: '100%'}}>
                <View style={{padding: 24, paddingTop: 60}}>
                  <MthhlgndsexplrTopPill title="Saved" />
                  <Text style={styles.mthhlgndsexplrEmptyTitle}>
                    Nothing Saved Yet
                  </Text>
                  <Text style={styles.mthhlgndsexplrEmptyDesc}>
                    Explore articles and save the ones{'\n'}you like. Your
                    favorites will appear{'\n'}here for quick access.
                  </Text>
                </View>
              </LinearGradient>

              <View
                style={{
                  flex: 1,
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                }}>
                <MthhlgndsexplrPrimaryButton
                  title="Explore Articles"
                  onPress={mthhlgndsexplrToArticles}
                />
              </View>
            </View>
          ) : (
            <View style={styles.mthhlgndsexplrListWrap}>
              <MthhlgndsexplrTopPill title="Saved" />
              <View style={styles.mthhlgndsexplrListContent}>
                {mthhlgndsexplrSavedArticles.map(item => (
                  <LinearGradient
                    key={item.id}
                    colors={['rgb(45, 2, 19)', 'rgb(130, 25, 99)']}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    style={styles.mthhlgndsexplrListCard}>
                    <Image
                      source={item.image}
                      style={styles.mthhlgndsexplrListCardImage}
                    />
                    <View style={styles.mthhlgndsexplrListCardInner}>
                      <Text style={styles.mthhlgndsexplrListCardTitle}>
                        {item.title}
                      </Text>
                      <View style={styles.mthhlgndsexplrListCardActions}>
                        <Pressable
                          onPress={() =>
                            toggleMthhlgndsexplrSavedArticle(item.id)
                          }
                          hitSlop={10}>
                          <Image
                            source={
                              mthhlgndsexplrIsSaved(item.id)
                                ? require('../../assets/i/mythhlgndsasaved.png')
                                : require('../../assets/i/mythhlgndssave.png')
                            }
                          />
                        </Pressable>
                        <TouchableOpacity
                          activeOpacity={0.85}
                          style={styles.mthhlgndsexplrListReadBtn}
                          onPress={() =>
                            setMthhlgndsexplrOpenArticleId(item.id)
                          }>
                          <Text style={styles.mthhlgndsexplrListReadBtnText}>
                            Read
                          </Text>
                        </TouchableOpacity>
                        <Pressable
                          onPress={() =>
                            mthhlgndsexplrShareArticle(item.title, item.body)
                          }
                          hitSlop={10}>
                          <Image
                            source={require('../../assets/i/mythhlgndsshra.png')}
                          />
                        </Pressable>
                      </View>
                    </View>
                  </LinearGradient>
                ))}
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Mythhlgndsexplresvd;

const styles = StyleSheet.create({
  mthhlgndsexplrEmptyDesc: {
    marginTop: 12,
    fontSize: 15,
    fontFamily: 'Montserrat-Regular',
    color: 'rgba(255,255,255,0.86)',
    textAlign: 'center',
    lineHeight: 20,
  },
  mthhlgndsexplrEmptyHero: {
    width: '100%',
    height: 360,
    resizeMode: 'contain',
    marginTop: 18,
  },

  mthhlgndsexplrScreen: {
    flex: 1,
    backgroundColor: '#0B0B0F',
  },
  mthhlgndsexplrScrollGrow: {
    flexGrow: 1,
  },
  mthhlgndsexplrSafe: {
    flex: 1,

    paddingBottom: 120,
  },

  mthhlgndsexplrTopPill: {
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#6A5ACD',
    paddingVertical: 3,
    backgroundColor: '#FFFFFF1A',
    paddingHorizontal: 11,
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
    width: '99%',
    alignSelf: 'center',
  },
  mthhlgndsexplrTopPillText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
  },

  mthhlgndsexplrPrimaryBtn: {
    backgroundColor: '#6A5ACD',
    minWidth: 196,
    paddingHorizontal: 8,
    height: 34,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF73',
    alignSelf: 'center',
    marginTop: 18,
  },
  mthhlgndsexplrPrimaryBtnText: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    color: '#fff',
  },

  mthhlgndsexplrEmptyWrap: {
    flex: 1,
    alignItems: 'center',
  },
  mthhlgndsexplrEmptyTitle: {
    marginTop: 22,
    fontSize: 22,
    fontFamily: 'Montserrat-Bold',
    color: '#fff',
    textAlign: 'center',
  },

  mthhlgndsexplrListWrap: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 14,
  },
  mthhlgndsexplrListContent: {
    marginTop: 16,
    gap: 16,
    paddingBottom: 30,
  },
  mthhlgndsexplrListCard: {
    borderRadius: 16,
    flexDirection: 'row',
  },
  mthhlgndsexplrListCardImage: {
    width: 136,
    height: 136,
    borderRadius: 16,
    resizeMode: 'cover',
    margin: 7,
  },
  mthhlgndsexplrListCardInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  mthhlgndsexplrListCardTitle: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
    textAlign: 'center',
    width: Platform.OS === 'ios' ? '80%' : '80%',
  },
  mthhlgndsexplrListCardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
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
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
  },

  mthhlgndsexplrArticleWrap: {
    flex: 1,
    paddingBottom: 120,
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
  mthhlgndsexplrBackBtnAbs: {
    position: 'absolute',
    left: 4,
    top: 4,
  },
  mthhlgndsexplrArticleSideActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    zIndex: 10,
    alignItems: 'center',
  },
  mthhlgndsexplrArticleContent: {
    paddingTop: 60,
    paddingHorizontal: 24,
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
});
