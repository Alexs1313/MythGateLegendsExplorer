import {saveMthhlgndsexplrLeaderGameEntry} from '../Mthhlgndsexplrdata/mthhlgndsexplrLeader';
import {useMthhlgndsexplrStore} from '../Mthhlgndsexplrestor/mthhlgndsexplcntxt';

import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  Animated,
  Dimensions,
  Image,
  ImageBackground,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import Orientation from 'react-native-orientation-locker';

type MthhlgndsexplrPantheon = 'Greek' | 'Norse';

type MthhlgndsexplrGodId =
  | 'Zeus'
  | 'Athena'
  | 'Aphrodite'
  | 'Ares'
  | 'Poseidon'
  | 'Hades'
  | 'Odin'
  | 'Thor'
  | 'Freya'
  | 'Loki'
  | 'Tyr'
  | 'Hel';

type MthhlgndsexplrGod = {
  id: MthhlgndsexplrGodId;
  pantheon: MthhlgndsexplrPantheon;
  gender: 'male' | 'female';
  image?: number; // user will add later

  domains: {
    war?: boolean;
    loveBeauty?: boolean;
    thunder?: boolean;
    sea?: boolean;
    underworld?: boolean;
    wisdom?: boolean;
    trickster?: boolean;
  };

  looks: {
    weapons?: boolean;
    peaceful?: boolean;
    dark?: boolean;
    ruler?: boolean;
    armored?: boolean;
    longHair?: boolean;
    headgear?: boolean;
    strongest?: boolean;
    calm?: boolean;
  };
};

type MthhlgndsexplrRule = {
  id:
    | 'greek-only'
    | 'norse-only'
    | 'war-only'
    | 'lovebeauty-only'
    | 'thunder-only'
    | 'sea-only'
    | 'underworld-only'
    | 'wise-only'
    | 'trickster-only'
    | 'female-only'
    | 'male-only'
    | 'weapons-only'
    | 'peaceful-only'
    | 'dark-only'
    | 'rulers-only'
    | 'armored-only'
    | 'longhair-only'
    | 'headgear-only'
    | 'strongest-only'
    | 'calm-only';
  title: string;
  predicate: (god: MthhlgndsexplrGod) => boolean;
};

const mthhlgndsexplrBg = require('../../assets/i/mythhlgndsbg.png');

const {width: mthhlgndsexplrScreenW, height: mthhlgndsexplrScreenH} =
  Dimensions.get('window');

const MTHHLGNDS_EXPLR_GMM_TAP_W = 96;
const MTHHLGNDS_EXPLR_GMM_TAP_H = 112;

const mthhlgndsexplrGods: MthhlgndsexplrGod[] = [
  {
    id: 'Zeus',
    pantheon: 'Greek',
    image: require('../../assets/i/mythhlgndzeuss.png'),
    gender: 'male',
    domains: {thunder: true},
    looks: {
      ruler: true,
      longHair: true,
      strongest: true,
      calm: false,
      weapons: false,
      armored: false,
      headgear: false,
      peaceful: false,
      dark: false,
    },
  },
  {
    id: 'Athena',
    pantheon: 'Greek',
    image: require('../../assets/i/mythhlgndathen.png'),
    gender: 'female',
    domains: {war: true, wisdom: true},
    looks: {
      weapons: true,
      armored: true,
      headgear: true,
      calm: true,
      peaceful: false,
      dark: false,
      ruler: false,
      longHair: false,
      strongest: false,
    },
  },
  {
    id: 'Aphrodite',
    pantheon: 'Greek',
    gender: 'female',
    image: require('../../assets/i/mythhlgndsaphro.png'),
    domains: {loveBeauty: true},
    looks: {
      peaceful: true,
      calm: true,
      dark: false,
      weapons: false,
      armored: false,
      headgear: false,
      ruler: false,
      longHair: false,
      strongest: false,
    },
  },
  {
    id: 'Ares',
    pantheon: 'Greek',
    image: require('../../assets/i/mythhlgndsares.png'),
    gender: 'male',
    domains: {war: true},
    looks: {
      weapons: true,
      armored: true,
      strongest: true,
      headgear: true,
      peaceful: false,
      calm: false,
      dark: false,
      ruler: false,
      longHair: false,
    },
  },
  {
    id: 'Poseidon',
    pantheon: 'Greek',
    image: require('../../assets/i/mythhlgndsposeidon.png'),
    gender: 'male',
    domains: {sea: true},
    looks: {
      weapons: true,
      longHair: true,
      strongest: false,
      calm: false,
      peaceful: false,
      dark: false,
      ruler: false,
      armored: false,
      headgear: false,
    },
  },
  {
    id: 'Hades',
    pantheon: 'Greek',
    image: require('../../assets/i/mythhlgndshades.png'),
    gender: 'male',
    domains: {underworld: true},
    looks: {
      dark: true,
      ruler: true,
      calm: false,
      peaceful: false,
      weapons: false,
      armored: false,
      headgear: false,
      longHair: false,
      strongest: false,
    },
  },
  {
    id: 'Odin',
    pantheon: 'Norse',
    image: require('../../assets/i/mythhlgndshodin.png'),
    gender: 'male',
    domains: {wisdom: true},
    looks: {
      ruler: true,
      longHair: true,
      headgear: true,
      calm: true,
      dark: false,
      peaceful: false,
      weapons: false,
      armored: false,
      strongest: false,
    },
  },
  {
    id: 'Thor',
    pantheon: 'Norse',
    image: require('../../assets/i/mythhlgndshthr.png'),
    gender: 'male',
    domains: {thunder: true},
    looks: {
      weapons: true,
      armored: true,
      longHair: true,
      strongest: true,
      calm: false,
      peaceful: false,
      dark: false,
      ruler: false,
      headgear: false,
    },
  },
  {
    id: 'Freya',
    pantheon: 'Norse',
    image: require('../../assets/i/mythhlgndsfreya.png'),
    gender: 'female',
    domains: {loveBeauty: true},
    looks: {
      peaceful: true,
      calm: true,
      longHair: true,
      dark: false,
      weapons: false,
      armored: false,
      headgear: false,
      ruler: false,
      strongest: false,
    },
  },
  {
    id: 'Loki',
    pantheon: 'Norse',
    image: require('../../assets/i/mythhlgndlok.png'),
    gender: 'male',
    domains: {trickster: true},
    looks: {
      headgear: true,
      longHair: true,
      calm: false,
      peaceful: false,
      dark: false,
      weapons: false,
      armored: false,
      ruler: false,
      strongest: false,
    },
  },
  {
    id: 'Tyr',
    pantheon: 'Norse',
    image: require('../../assets/i/mythhlgndstyr.png'),
    gender: 'male',
    domains: {war: true},
    looks: {
      weapons: true,
      armored: true,
      headgear: true,
      strongest: true,
      calm: false,
      peaceful: false,
      dark: false,
      ruler: false,
      longHair: false,
    },
  },
  {
    id: 'Hel',
    pantheon: 'Norse',
    image: require('../../assets/i/mythhlgndhel.png'),
    gender: 'female',
    domains: {underworld: true},
    looks: {
      dark: true,
      calm: false,
      peaceful: false,
      weapons: false,
      armored: false,
      headgear: false,
      ruler: false,
      longHair: false,
      strongest: false,
    },
  },
];

const mthhlgndsexplrRules: MthhlgndsexplrRule[] = [
  {
    id: 'greek-only',
    title: 'Tap only Greek gods',
    predicate: g => g.pantheon === 'Greek',
  },
  {
    id: 'norse-only',
    title: 'Tap only Norse gods',
    predicate: g => g.pantheon === 'Norse',
  },
  {
    id: 'war-only',
    title: 'Tap only gods of war',
    predicate: g => !!g.domains.war,
  },
  {
    id: 'lovebeauty-only',
    title: 'Tap only gods of love or beauty',
    predicate: g => !!g.domains.loveBeauty,
  },
  {
    id: 'thunder-only',
    title: 'Tap only thunder-related gods',
    predicate: g => !!g.domains.thunder,
  },
  {
    id: 'sea-only',
    title: 'Tap only sea-related gods',
    predicate: g => !!g.domains.sea,
  },
  {
    id: 'underworld-only',
    title: 'Tap only underworld-related gods',
    predicate: g => !!g.domains.underworld,
  },
  {
    id: 'wise-only',
    title: 'Tap only wise gods',
    predicate: g => !!g.domains.wisdom,
  },
  {
    id: 'trickster-only',
    title: 'Tap only trickster-type gods',
    predicate: g => !!g.domains.trickster,
  },
  {
    id: 'female-only',
    title: 'Tap only female gods',
    predicate: g => g.gender === 'female',
  },
  {
    id: 'male-only',
    title: 'Tap only male gods',
    predicate: g => g.gender === 'male',
  },
  {
    id: 'weapons-only',
    title: 'Tap only gods with weapons',
    predicate: g => !!g.looks.weapons,
  },
  {
    id: 'peaceful-only',
    title: 'Tap only peaceful-looking gods',
    predicate: g => !!g.looks.peaceful,
  },
  {
    id: 'dark-only',
    title: 'Tap only dark-themed gods',
    predicate: g => !!g.looks.dark,
  },
  {
    id: 'rulers-only',
    title: 'Tap only kings or rulers',
    predicate: g => !!g.looks.ruler,
  },
  {
    id: 'armored-only',
    title: 'Tap only armored gods',
    predicate: g => !!g.looks.armored,
  },
  {
    id: 'longhair-only',
    title: 'Tap only gods with long hair',
    predicate: g => !!g.looks.longHair,
  },
  {
    id: 'headgear-only',
    title: 'Tap only gods with headgear',
    predicate: g => !!g.looks.headgear,
  },
  {
    id: 'strongest-only',
    title: 'Tap only strongest-looking gods',
    predicate: g => !!g.looks.strongest,
  },
  {
    id: 'calm-only',
    title: 'Tap only calm-looking gods',
    predicate: g => !!g.looks.calm,
  },
];

function mthhlgndsexplrRnd(maxExclusive: number) {
  return Math.floor(Math.random() * maxExclusive);
}

function mthhlgndsexplrPickOne<T>(arr: T[]) {
  return arr[mthhlgndsexplrRnd(arr.length)];
}

function mthhlgndsexplrClamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function mthhlgndsexplrMakeKey() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

type MthhlgndsexplrFallingItem = {
  id: string;
  god: MthhlgndsexplrGod;
  isTarget: boolean;
  x: number;
  y: Animated.Value;
  startY: number;
  bottomY: number;
  durationMs: number;
};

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

const MthhlgndsexplrGodAvatar = ({god}: {god: MthhlgndsexplrGod}) => {
  return (
    <View pointerEvents="none" style={styles.mthhlgndsexplrGodPress}>
      <View style={styles.mthhlgndsexplrGodRing}>
        <View style={styles.mthhlgndsexplrGodInner}>
          {god.image && (
            <Image source={god.image} style={styles.mthhlgndsexplrGodImg} />
          )}
        </View>
      </View>
    </View>
  );
};

const Mythhlgndsexplregmm = () => {
  const {mthhlgndsexplrVibration} = useMthhlgndsexplrStore();
  const [mthhlgndsexplrPhase, setMthhlgndsexplrPhase] = useState<
    'intro' | 'playing' | 'paused' | 'over'
  >('intro');
  const [mthhlgndsexplrScore, setMthhlgndsexplrScore] = useState(0);
  const [mthhlgndsexplrRuleIdx, setMthhlgndsexplrRuleIdx] = useState(0);

  const [mthhlgndsexplrItems, setMthhlgndsexplrItems] = useState<
    MthhlgndsexplrFallingItem[]
  >([]);

  const mthhlgndsexplrItemsRef = useRef<MthhlgndsexplrFallingItem[]>([]);
  const mthhlgndsexplrSpawnTimerRef = useRef<ReturnType<
    typeof setInterval
  > | null>(null);
  const mthhlgndsexplrIsRunningRef = useRef(false);
  const mthhlgndsexplrIsPausedRef = useRef(false);
  const mthhlgndsexplrSpeedRef = useRef(1);
  const mthhlgndsexplrBubbleAnimatingRef = useRef<Record<string, true>>({});

  const mthhlgndsexplrRule = useMemo(() => {
    return mthhlgndsexplrRules[
      mthhlgndsexplrClamp(
        mthhlgndsexplrRuleIdx,
        0,
        mthhlgndsexplrRules.length - 1,
      )
    ];
  }, [mthhlgndsexplrRuleIdx]);

  const mthhlgndsexplrStopSpawning = () => {
    mthhlgndsexplrIsRunningRef.current = false;
    if (mthhlgndsexplrSpawnTimerRef.current) {
      clearInterval(mthhlgndsexplrSpawnTimerRef.current);
      mthhlgndsexplrSpawnTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      mthhlgndsexplrStopSpawning();
      setMthhlgndsexplrItems(prev => {
        prev.forEach(b => b.y.stopAnimation());
        return [];
      });
    };
  }, []);

  const mthhlgndsexplrPickRuleIdx = (prevIdx?: number) => {
    if (mthhlgndsexplrRules.length <= 1) {
      return 0;
    }
    let next = mthhlgndsexplrRnd(mthhlgndsexplrRules.length);
    let guard = 0;
    while (next === prevIdx && guard < 1000) {
      next = mthhlgndsexplrRnd(mthhlgndsexplrRules.length);
      guard += 1;
    }
    return next;
  };

  const mthhlgndsexplrStopAllAnimations = () => {
    mthhlgndsexplrBubbleAnimatingRef.current = {};
    setMthhlgndsexplrItems(prev => {
      prev.forEach(b => b.y.stopAnimation());
      return prev;
    });
  };

  const mthhlgndsexplrGameOver = () => {
    mthhlgndsexplrStopSpawning();
    mthhlgndsexplrStopAllAnimations();
    saveMthhlgndsexplrLeaderGameEntry({score: mthhlgndsexplrScore}).catch(
      () => {},
    );
    setMthhlgndsexplrPhase('over');
  };

  const mthhlgndsexplrSpawnBubble = () => {
    const rule = mthhlgndsexplrRules[mthhlgndsexplrRuleIdx];
    const good = mthhlgndsexplrGods.filter(rule.predicate);
    const bad = mthhlgndsexplrGods.filter(g => !rule.predicate(g));

    const padding = 18;
    const x = mthhlgndsexplrRnd(
      Math.max(
        1,
        Math.floor(mthhlgndsexplrScreenW - padding - MTHHLGNDS_EXPLR_GMM_TAP_W),
      ),
    );

    // Keep the game fair: target appears often enough.
    const shouldSpawnTarget = Math.random() < 0.55;
    const god = shouldSpawnTarget
      ? good.length
        ? mthhlgndsexplrPickOne(good)
        : mthhlgndsexplrPickOne(mthhlgndsexplrGods)
      : bad.length
      ? mthhlgndsexplrPickOne(bad)
      : mthhlgndsexplrPickOne(mthhlgndsexplrGods);

    const isTarget = rule.predicate(god);

    const id = mthhlgndsexplrMakeKey();
    const startY = -MTHHLGNDS_EXPLR_GMM_TAP_H - 10;
    const y = new Animated.Value(startY);

    const baseDuration = 4800; // slower
    const speed = mthhlgndsexplrSpeedRef.current;
    const duration = Math.max(1400, Math.floor(baseDuration / speed));

    const bottomY = mthhlgndsexplrScreenH - 260;
    const bubble: MthhlgndsexplrFallingItem = {
      id,
      god,
      isTarget,
      x,
      y,
      startY,
      bottomY,
      durationMs: duration,
    };

    setMthhlgndsexplrItems(prev => [...prev, bubble].slice(-14));

    Animated.timing(y, {
      toValue: bottomY,
      duration,
      useNativeDriver: true,
    }).start(({finished}) => {
      if (!finished) {
        return;
      }
      setMthhlgndsexplrItems(prev => prev.filter(b => b.id !== id));
      if (isTarget && mthhlgndsexplrIsRunningRef.current) {
        if (mthhlgndsexplrVibration) {
          try {
            Vibration.vibrate(150);
          } catch {
            // ignore
          }
        }
        mthhlgndsexplrGameOver();
      }
    });
  };

  const mthhlgndsexplrStart = () => {
    mthhlgndsexplrStopSpawning();
    const firstRule = mthhlgndsexplrPickRuleIdx();
    setMthhlgndsexplrScore(0);
    setMthhlgndsexplrRuleIdx(firstRule);
    setMthhlgndsexplrItems([]);
    setMthhlgndsexplrPhase('playing');
    mthhlgndsexplrIsPausedRef.current = false;
    mthhlgndsexplrSpeedRef.current = 0.7;
    mthhlgndsexplrIsRunningRef.current = true;

    const intervalMs = 1000;
    mthhlgndsexplrSpawnTimerRef.current = setInterval(() => {
      if (!mthhlgndsexplrIsRunningRef.current) {
        return;
      }
      mthhlgndsexplrSpawnBubble();
      mthhlgndsexplrSpeedRef.current = Math.min(
        3.0,
        mthhlgndsexplrSpeedRef.current + 0.015,
      );
    }, intervalMs);
  };

  useFocusEffect(
    useCallback(() => {
      Orientation.lockToPortrait();
      return () => {
        Orientation.unlockAllOrientations();
        setMthhlgndsexplrPhase('intro');
        setMthhlgndsexplrScore(0);
        setMthhlgndsexplrRuleIdx(0);
        setMthhlgndsexplrItems([]);
        mthhlgndsexplrIsPausedRef.current = false;
        mthhlgndsexplrSpeedRef.current = 1;
        mthhlgndsexplrIsRunningRef.current = false;
        mthhlgndsexplrSpawnTimerRef.current = null;
        mthhlgndsexplrBubbleAnimatingRef.current = {};
        mthhlgndsexplrItemsRef.current = [];
        mthhlgndsexplrItemsRef.current = [];
      };
    }, []),
  );

  useFocusEffect(
    useCallback(() => {
      Orientation.lockToPortrait();

      return () => {
        Orientation.unlockAllOrientations();
      };
    }, []),
  );

  const mthhlgndsexplrPause = () => {
    if (mthhlgndsexplrPhase !== 'playing') {
      return;
    }
    mthhlgndsexplrIsPausedRef.current = true;
    mthhlgndsexplrStopSpawning();
    mthhlgndsexplrBubbleAnimatingRef.current = {};

    setMthhlgndsexplrItems(prev => {
      prev.forEach(b => {
        b.y.stopAnimation(v => {
          const currentY = typeof v === 'number' ? v : b.startY;
          const total = b.bottomY - b.startY;
          const progressed = total <= 0 ? 0 : (currentY - b.startY) / total;
          const clamped = Math.max(0, Math.min(1, progressed));
          const remaining = Math.max(
            200,
            Math.floor(b.durationMs * (1 - clamped)),
          );

          b.y.setValue(currentY);
          setMthhlgndsexplrItems(cur =>
            cur.map(x =>
              x.id === b.id
                ? {...x, startY: currentY, durationMs: remaining}
                : x,
            ),
          );
        });
      });
      return prev;
    });
    setMthhlgndsexplrPhase('paused');
  };

  const mthhlgndsexplrContinue = () => {
    if (mthhlgndsexplrPhase !== 'paused') {
      return;
    }
    if (!mthhlgndsexplrIsPausedRef.current) {
      setMthhlgndsexplrPhase('playing');
      return;
    }
    mthhlgndsexplrIsPausedRef.current = false;
    mthhlgndsexplrIsRunningRef.current = true;

    const intervalMs = 1000;
    mthhlgndsexplrSpawnTimerRef.current = setInterval(() => {
      if (!mthhlgndsexplrIsRunningRef.current) {
        return;
      }
      mthhlgndsexplrSpawnBubble();
      mthhlgndsexplrSpeedRef.current = Math.min(
        3.0,
        mthhlgndsexplrSpeedRef.current + 0.015,
      );
    }, intervalMs);

    mthhlgndsexplrBubbleAnimatingRef.current = {};
    mthhlgndsexplrItemsRef.current.forEach(b => {
      if (mthhlgndsexplrBubbleAnimatingRef.current[b.id]) {
        return;
      }
      mthhlgndsexplrBubbleAnimatingRef.current[b.id] = true;

      b.y.stopAnimation(v => {
        const currentY = typeof v === 'number' ? v : b.startY;
        const total = b.bottomY - b.startY;
        const progressed = total <= 0 ? 0 : (currentY - b.startY) / total;
        const clamped = Math.max(0, Math.min(1, progressed));
        const remaining = Math.max(
          200,
          Math.floor(b.durationMs * (1 - clamped)),
        );

        b.y.setValue(currentY);
        setMthhlgndsexplrItems(cur =>
          cur.map(x =>
            x.id === b.id ? {...x, startY: currentY, durationMs: remaining} : x,
          ),
        );

        Animated.timing(b.y, {
          toValue: b.bottomY,
          duration: remaining,
          useNativeDriver: true,
        }).start(({finished}) => {
          delete mthhlgndsexplrBubbleAnimatingRef.current[b.id];
          if (!finished) {
            return;
          }
          setMthhlgndsexplrItems(cur => cur.filter(x => x.id !== b.id));
          if (b.isTarget && mthhlgndsexplrIsRunningRef.current) {
            mthhlgndsexplrGameOver();
          }
        });
      });
    });
    setMthhlgndsexplrPhase('playing');
  };

  const mthhlgndsexplrOnTapBubbleId = (id: string) => {
    if (mthhlgndsexplrPhase !== 'playing') {
      return;
    }
    if (!mthhlgndsexplrIsRunningRef.current) {
      return;
    }

    const bubble = mthhlgndsexplrItemsRef.current.find(b => b.id === id);
    if (!bubble) {
      return;
    }

    setMthhlgndsexplrItems(prev => prev.filter(b => b.id !== id));
    bubble.y.stopAnimation();

    if (!bubble.isTarget) {
      if (mthhlgndsexplrVibration) {
        try {
          Vibration.vibrate(150);
        } catch {
          console.log('error');
        }
      }
      mthhlgndsexplrGameOver();
      return;
    }

    setMthhlgndsexplrScore(prev => {
      const nextScore = prev + 1;
      const willChangeRule = nextScore % 5 === 0;
      const nextRuleIdx = willChangeRule
        ? mthhlgndsexplrPickRuleIdx(mthhlgndsexplrRuleIdx)
        : mthhlgndsexplrRuleIdx;

      if (willChangeRule) {
        setMthhlgndsexplrRuleIdx(nextRuleIdx);
      }
      return nextScore;
    });
  };

  useEffect(() => {
    mthhlgndsexplrItemsRef.current = mthhlgndsexplrItems;
  }, [mthhlgndsexplrItems]);

  const mthhlgndsexplrPlayArea = (
    <View style={styles.mthhlgndsexplrPlayArea}>
      <MthhlgndsexplrTopPill title="Game" />
      <Text style={styles.mthhlgndsexplrScore}>
        Score: {mthhlgndsexplrScore}
      </Text>

      <LinearGradient
        colors={['rgb(45, 2, 19)', 'rgb(130, 25, 99)']}
        style={styles.mthhlgndsexplrRuleCard}>
        <View style={styles.mthhlgndsexplrCardPad}>
          <Text style={styles.mthhlgndsexplrRuleText}>
            {mthhlgndsexplrRule.title}
          </Text>
        </View>
      </LinearGradient>

      <View style={styles.mthhlgndsexplrGodsStage}>
        {mthhlgndsexplrItems.map(b => (
          <Animated.View
            key={b.id}
            style={[
              styles.mthhlgndsexplrGodFloat,
              {left: b.x, transform: [{translateY: b.y}]},
            ]}>
            <Pressable
              onPress={() => mthhlgndsexplrOnTapBubbleId(b.id)}
              hitSlop={10}
              style={styles.mthhlgndsexplrGodTapArea}>
              <MthhlgndsexplrGodAvatar god={b.god} />
            </Pressable>
          </Animated.View>
        ))}
      </View>

      <MthhlgndsexplrPrimaryButton
        title="Pause"
        onPress={mthhlgndsexplrPause}
      />
    </View>
  );

  return (
    <ImageBackground
      source={
        mthhlgndsexplrPhase !== 'intro'
          ? mthhlgndsexplrBg
          : require('../../assets/i/mythhlgndsgambg.png')
      }
      style={styles.mthhlgndsexplrScreen}>
      <ScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        {mthhlgndsexplrPhase === 'intro' ? (
          <View style={styles.mthhlgndsexplrIntroWrap}>
            <LinearGradient
              colors={['#30101D', '#5D234C']}
              style={styles.mthhlgndsexplrHeaderGrad}>
              <View style={styles.mthhlgndsexplrHeaderInner}>
                <MthhlgndsexplrTopPill title="Game" />
                <Text style={styles.mthhlgndsexplrIntroTitle}>
                  Stay Focused
                </Text>
                <Text style={styles.mthhlgndsexplrIntroDesc}>
                  Watch the condition and react carefully.{'\n'}
                  Tap or skip based on the rule shown above.{'\n'}
                  Each correct move gives you a point. One{'\n'}
                  mistake ends the game — stay sharp.
                </Text>
              </View>
            </LinearGradient>

            <View style={styles.mthhlgndsexplrIntroHeroWrap} />

            <MthhlgndsexplrPrimaryButton
              title="Start"
              onPress={mthhlgndsexplrStart}
            />
          </View>
        ) : mthhlgndsexplrPhase === 'playing' ? (
          mthhlgndsexplrPlayArea
        ) : mthhlgndsexplrPhase === 'paused' ? (
          <View style={styles.mthhlgndsexplrPausedWrap}>
            <View pointerEvents="none" style={styles.mthhlgndsexplrPausedBg}>
              {mthhlgndsexplrPlayArea}
            </View>

            <View style={styles.mthhlgndsexplrPausedOverlay}>
              <View
                pointerEvents="none"
                style={styles.mthhlgndsexplrPausedBackdrop}
              />
              <MthhlgndsexplrPrimaryButton
                title="Continue"
                onPress={mthhlgndsexplrContinue}
              />
            </View>
          </View>
        ) : (
          <View style={styles.mthhlgndsexplrOverWrap}>
            <MthhlgndsexplrTopPill title="Game" />
            <View style={styles.mthhlgndsexplrOverCenter}>
              <LinearGradient
                colors={['rgb(45, 2, 19)', 'rgb(130, 25, 99)']}
                style={styles.mthhlgndsexplrOverCard}>
                <View style={styles.mthhlgndsexplrCardPad}>
                  <Text style={styles.mthhlgndsexplrOverTitle}>Game Over</Text>
                  <Text style={styles.mthhlgndsexplrOverBody}>
                    You scored {mthhlgndsexplrScore} points.{'\n'}
                    Stay focused and push{'\n'}
                    further next time.
                  </Text>
                </View>
              </LinearGradient>
            </View>
            <MthhlgndsexplrPrimaryButton
              title="Play Again"
              onPress={mthhlgndsexplrStart}
            />
          </View>
        )}
      </ScrollView>
    </ImageBackground>
  );
};

export default Mythhlgndsexplregmm;

const styles = StyleSheet.create({
  mthhlgndsexplrPrimaryBtnText: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    color: '#fff',
  },

  mthhlgndsexplrIntroWrap: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
  },
  mthhlgndsexplrIntroTitle: {
    fontSize: 20,
    fontFamily: 'Montserrat-Bold',
    color: '#fff',
    marginTop: 22,
    textAlign: 'center',
  },
  mthhlgndsexplrScreen: {
    flex: 1,
    paddingBottom: 90,
  },
  mthhlgndsexplrHeaderGrad: {
    width: '100%',
    alignSelf: 'center',
  },
  mthhlgndsexplrHeaderInner: {
    padding: 24,
    paddingHorizontal: 5,
    paddingTop: 60,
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
    width: '90%',
  },
  mthhlgndsexplrTopPillText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
  },
  mthhlgndsexplrPrimaryBtn: {
    backgroundColor: '#6A5ACD',
    width: 196,
    height: 34,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF73',
    alignSelf: 'center',
    position: 'absolute',
    bottom: 14,
  },

  mthhlgndsexplrIntroDesc: {
    fontSize: 16,
    fontFamily: 'Montserrat-Regular',
    color: 'rgb(255, 255, 255)',
    marginTop: 12,
    textAlign: 'center',
    width: '98%',
  },
  mthhlgndsexplrIntroHeroWrap: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 14,
  },
  mthhlgndsexplrIntroHero: {
    width: 380,
    height: 380,
    resizeMode: 'contain',
  },

  mthhlgndsexplrPlayArea: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    paddingTop: 60,
  },
  mthhlgndsexplrScore: {
    marginTop: 14,
    fontSize: 20,
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
  },
  mthhlgndsexplrRuleCard: {
    width: '90%',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#4B3FA3',
    marginTop: 14,
    minHeight: 71,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mthhlgndsexplrRuleText: {
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    textAlign: 'center',
  },
  mthhlgndsexplrCardPad: {
    padding: 12,
  },

  mthhlgndsexplrGodsStage: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  mthhlgndsexplrGodFloat: {
    position: 'absolute',
    top: 0,
  },
  mthhlgndsexplrGodTapArea: {
    width: MTHHLGNDS_EXPLR_GMM_TAP_W,
    height: MTHHLGNDS_EXPLR_GMM_TAP_H,
    alignItems: 'center',
  },
  mthhlgndsexplrGodPress: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  mthhlgndsexplrGodRing: {
    width: 78,
    height: 78,
    borderRadius: 78,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mthhlgndsexplrGodInner: {},
  mthhlgndsexplrGodImg: {
    width: 68,
    height: 79,
    resizeMode: 'contain',
  },
  mthhlgndsexplrGodInitial: {
    color: '#fff',
    fontSize: 26,
    fontFamily: 'Montserrat-Bold',
  },
  mthhlgndsexplrGodName: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 12,
    fontFamily: 'Montserrat-SemiBold',
  },

  mthhlgndsexplrPausedWrap: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mthhlgndsexplrPausedBg: {
    width: '100%',
    flex: 1,
    opacity: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mthhlgndsexplrPausedOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 50,
    zIndex: 10,
  },
  mthhlgndsexplrPausedBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor:
      Platform.OS === 'ios' ? 'rgba(0, 0, 0, 0.17)' : 'rgba(0, 0, 0, 0.64)',
  },
  mthhlgndsexplrPausedBlurCard: {
    width: '86%',
    borderRadius: 14,
    paddingVertical: 22,
    paddingHorizontal: 16,
    backgroundColor: '#5D2C7A',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    marginTop: 180,
  },
  mthhlgndsexplrPausedText: {
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    textAlign: 'center',
  },

  mthhlgndsexplrOverWrap: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    paddingTop: 60,
  },
  mthhlgndsexplrOverCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  mthhlgndsexplrOverCard: {
    width: '86%',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#4B3FA3',
    minHeight: 190,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mthhlgndsexplrOverTitle: {
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
  },
  mthhlgndsexplrOverBody: {
    color: 'rgba(255,255,255,0.92)',
    fontFamily: 'Montserrat-Regular',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
  },
});
