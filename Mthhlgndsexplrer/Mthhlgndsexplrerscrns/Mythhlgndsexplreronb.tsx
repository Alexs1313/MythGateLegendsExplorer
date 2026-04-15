import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';

import {useState} from 'react';
import LinearGradient from 'react-native-linear-gradient';

const mthhlgndsexplreronbData = [
  {
    title: 'Enter the Gate',
    image: require('../../assets/i/mythhlgndson11.png'),
    description:
      'Step into a world where myths shape meaning and stories reveal more than they seem.',
  },
  {
    title: 'Explore Mythology',
    image: require('../../assets/i/mythhlgndson12.png'),
    description:
      'Discover Greek and Norse mythology through clear, engaging articles built for easy understanding.',
  },
  {
    title: 'Test Your Knowledge',
    image: require('../../assets/i/mythhlgndson13.png'),
    description:
      ' Take quizzes that help you truly understand ideas, not just remember names.',
  },
  {
    title: 'Stay Focused',
    image: require('../../assets/i/mythhlgndson14.png'),
    description:
      'Play a simple reaction game where rules change and attention makes the difference.',
  },
  {
    title: 'Track Your Progress',
    image: require('../../assets/i/mythhlgndson15.png'),
    description:
      'See your results, improve over time, and return whenever you feel ready to go further.',
  },
];

const Mythhlgndsexplreronb = () => {
  const navigation = useNavigation();
  const [mthhlgndsexplreronbIndex, setMthhlgndsexplreronbIndex] = useState(0);

  const handleMthhlgndsexplNext = () => {
    mthhlgndsexplreronbIndex === 4
      ? navigation.navigate('Mthhlgndsexplrertabbs' as never)
      : setMthhlgndsexplreronbIndex(mthhlgndsexplreronbIndex + 1);
  };

  return (
    <ImageBackground
      source={mthhlgndsexplreronbData[mthhlgndsexplreronbIndex].image}
      style={styles.mthhlgndsexplreronbContainer}>
      <ScrollView
        bounces={false}
        contentContainerStyle={{flexGrow: 1}}
        showsVerticalScrollIndicator={false}>
        <View style={styles.mthhlgndsexplreronbContent}>
          <LinearGradient
            colors={['rgb(45, 2, 19)', 'rgb(130, 25, 99)']}
            style={{
              width: '100%',
            }}>
            <View
              style={{
                padding: 14,
                paddingTop: 74,

                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View style={styles.mthhlgndsexplpagination}>
                {[1, 2, 3, 4, 5].map((_, idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.mthhlgndsexplpaginationItem,
                      mthhlgndsexplreronbIndex >= idx &&
                        styles.mthhlgndsexplpaginationItemActive,
                    ]}
                  />
                ))}
              </View>

              <Text style={styles.mthhlgndsexplreronbTitle}>
                {mthhlgndsexplreronbData[mthhlgndsexplreronbIndex].title}
              </Text>
              <Text style={styles.mthhlgndsexplreronbDescription}>
                {mthhlgndsexplreronbData[mthhlgndsexplreronbIndex].description}
              </Text>
            </View>
          </LinearGradient>

          <View
            style={{
              flex: 1,
              justifyContent: 'flex-end',
              marginTop: 30,
            }}>
            <TouchableOpacity
              onPress={handleMthhlgndsexplNext}
              style={styles.mthhlgndsexplreronbButton}
              activeOpacity={0.8}>
              <Text style={styles.mthhlgndsexplreronbButtonText}>
                {mthhlgndsexplreronbIndex === 4 ? 'Start' : 'Next'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  mthhlgndsexplreronbButton: {
    backgroundColor: '#6A5ACD',
    width: 196,
    height: 34,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#fff',
  },
  mthhlgndsexplreronbContainer: {
    flex: 1,
  },
  mthhlgndsexplreronbContent: {
    flex: 1,
    alignItems: 'center',
    paddingBottom: 64,
  },
  mthhlgndsexplreronbTitle: {
    fontSize: 24,
    fontFamily: 'Montserrat-Bold',
    color: '#fff',
    marginTop: 40,
  },
  mthhlgndsexplreronbDescription: {
    fontSize: 18,
    fontFamily: 'Montserrat-Regular',
    color: '#fff',
    marginTop: 12,
    textAlign: 'center',
    width: '85%',
  },
  mthhlgndsexplpagination: {
    flexDirection: 'row',
    gap: 10,
  },
  mthhlgndsexplpaginationItem: {
    width: 16,
    height: 4,
    borderRadius: 10,
    backgroundColor: '#9B79B64D',
  },
  mthhlgndsexplpaginationItemActive: {
    backgroundColor: '#A83AFF',
  },

  mthhlgndsexplreronbButtonText: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    color: '#fff',
  },
});

export default Mythhlgndsexplreronb;
