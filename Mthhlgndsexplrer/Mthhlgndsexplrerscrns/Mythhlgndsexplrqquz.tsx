import {saveMthhlgndsexplrLeaderQuizEntry} from '../Mthhlgndsexplrdata/mthhlgndsexplrLeader';
import {useMthhlgndsexplrStore} from '../Mthhlgndsexplrestor/mthhlgndsexplcntxt';

import {useFocusEffect, useNavigation} from '@react-navigation/native';

import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

type MthhlgndsexplrQuizMode = 'endless' | 'timed';

type MthhlgndsexplrQuizQuestion = {
  id: string;
  section:
    | 'OriginsOfGreekMythology'
    | 'OlympianGodsOverview'
    | 'MythsAndDailyLifeInAncientGreece'
    | 'HeroesAndLegendaryStories'
    | 'SymbolsCreaturesAndMeaning'
    | 'GreekMythologyInModernCulture'
    | 'OriginsOfNorseMythology'
    | 'GodsOfAsgardOverview'
    | 'TheWorldTreeAndNineRealms'
    | 'RagnarokAndFate'
    | 'SymbolsAndMythicalCreatures'
    | 'NorseMythologyToday';
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  image?: number;
};

const mthhlgndsexplrBg = require('../../assets/i/mythhlgndsenqzbg.png');

const mthhlgndsexplrQuestions: MthhlgndsexplrQuizQuestion[] = [
  {
    id: 'gr-orig-1',
    section: 'OriginsOfGreekMythology',
    prompt: 'What was the main purpose of early Greek mythology?',
    options: [
      'To entertain people',
      'To explain natural events',
      'To control politics',
      'To create laws',
    ],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart1.png'),
  },
  {
    id: 'gr-orig-2',
    section: 'OriginsOfGreekMythology',
    prompt: 'How were early myths mostly shared?',
    options: ['Written books', 'Paintings', 'Oral storytelling', 'Music'],
    correctIndex: 2,
    image: require('../../assets/i/mythhlgndsart1.png'),
  },
  {
    id: 'gr-orig-3',
    section: 'OriginsOfGreekMythology',
    prompt: 'What did myths help people understand?',
    options: [
      'Only gods',
      'Daily weather only',
      'The world and human life',
      'Only history',
    ],
    correctIndex: 2,
    image: require('../../assets/i/mythhlgndsart1.png'),
  },
  {
    id: 'gr-orig-4',
    section: 'OriginsOfGreekMythology',
    prompt: 'Who helped record Greek myths later?',
    options: ['Farmers', 'Poets', 'Soldiers', 'Merchants'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart1.png'),
  },

  {
    id: 'gr-olymp-1',
    section: 'OlympianGodsOverview',
    prompt: 'Where did the Olympian gods live?',
    options: ['Underworld', 'Olympus', 'Sea', 'Forest'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart2.png'),
  },
  {
    id: 'gr-olymp-2',
    section: 'OlympianGodsOverview',
    prompt: 'What made the gods relatable?',
    options: [
      'They were invisible',
      'They acted like humans',
      'They never changed',
      'They avoided humans',
    ],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart2.png'),
  },
  {
    id: 'gr-olymp-3',
    section: 'OlympianGodsOverview',
    prompt: 'What did Zeus represent?',
    options: ['War', 'Sky and order', 'Fire', 'Time'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart2.png'),
  },
  {
    id: 'gr-olymp-4',
    section: 'OlympianGodsOverview',
    prompt: 'How were gods organized?',
    options: ['Randomly', 'By power hierarchy', 'By age only', 'No structure'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart2.png'),
  },

  {
    id: 'gr-life-1',
    section: 'MythsAndDailyLifeInAncientGreece',
    prompt: 'How did mythology affect daily life?',
    options: [
      'It had no effect',
      'It guided behavior',
      'Only used in war',
      'Only for kings',
    ],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart3.png'),
  },
  {
    id: 'gr-life-2',
    section: 'MythsAndDailyLifeInAncientGreece',
    prompt: 'What did people do to gain favor from gods?',
    options: ['Ignore them', 'Offer rituals', 'Fight them', 'Write stories'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart3.png'),
  },
  {
    id: 'gr-life-3',
    section: 'MythsAndDailyLifeInAncientGreece',
    prompt: 'What role did festivals play?',
    options: [
      'Only religious',
      'Social and cultural',
      'Military only',
      'Economic only',
    ],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart3.png'),
  },
  {
    id: 'gr-life-4',
    section: 'MythsAndDailyLifeInAncientGreece',
    prompt: 'What did myths teach children?',
    options: [
      'Math',
      'Survival skills only',
      'Values and lessons',
      'Trade skills',
    ],
    correctIndex: 2,
    image: require('../../assets/i/mythhlgndsart3.png'),
  },

  {
    id: 'gr-hero-1',
    section: 'HeroesAndLegendaryStories',
    prompt: 'What made Greek heroes unique?',
    options: [
      'They were perfect',
      'They had human flaws',
      'They avoided danger',
      'They had no challenges',
    ],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart4.png'),
  },
  {
    id: 'gr-hero-2',
    section: 'HeroesAndLegendaryStories',
    prompt: 'What did hero stories usually include?',
    options: [
      'Peaceful life',
      'Difficult quests',
      'Only celebrations',
      'Political events',
    ],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart4.png'),
  },
  {
    id: 'gr-hero-3',
    section: 'HeroesAndLegendaryStories',
    prompt: 'What did heroes often need besides strength?',
    options: ['Wealth', 'Wisdom', 'Speed', 'Luck only'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart4.png'),
  },
  {
    id: 'gr-hero-4',
    section: 'HeroesAndLegendaryStories',
    prompt: 'What do hero stories represent?',
    options: [
      'Only fantasy',
      'Human struggles',
      'History only',
      'Religion only',
    ],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart4.png'),
  },

  {
    id: 'gr-sym-1',
    section: 'SymbolsCreaturesAndMeaning',
    prompt: 'What did symbols represent in mythology?',
    options: [
      'Decorations',
      'Ideas and forces',
      'Only animals',
      'Random objects',
    ],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart5.png'),
  },
  {
    id: 'gr-sym-2',
    section: 'SymbolsCreaturesAndMeaning',
    prompt: 'What did creatures often symbolize?',
    options: ['Happiness', 'Fear or chaos', 'Only power', 'Wealth'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart5.png'),
  },
  {
    id: 'gr-sym-3',
    section: 'SymbolsCreaturesAndMeaning',
    prompt: 'What symbol is linked to Athena?',
    options: ['Sword', 'Fire', 'Owl', 'Shield only'],
    correctIndex: 2,
    image: require('../../assets/i/mythhlgndsart5.png'),
  },
  {
    id: 'gr-sym-4',
    section: 'SymbolsCreaturesAndMeaning',
    prompt: 'Why were symbols important?',
    options: [
      'For art only',
      'To explain deeper meaning',
      'To decorate temples',
      'To entertain',
    ],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart5.png'),
  },

  {
    id: 'gr-mod-1',
    section: 'GreekMythologyInModernCulture',
    prompt: 'Where is Greek mythology seen today?',
    options: ['Nowhere', 'Movies and books', 'Only museums', 'Only schools'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart6.png'),
  },
  {
    id: 'gr-mod-2',
    section: 'GreekMythologyInModernCulture',
    prompt: 'What themes remain relevant?',
    options: ['Weather only', 'Fate and identity', 'Agriculture', 'Trade'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart6.png'),
  },
  {
    id: 'gr-mod-3',
    section: 'GreekMythologyInModernCulture',
    prompt: 'What does mythology influence?',
    options: [
      'Only language',
      'Only art',
      'Multiple areas of culture',
      'Nothing modern',
    ],
    correctIndex: 2,
    image: require('../../assets/i/mythhlgndsart6.png'),
  },
  {
    id: 'gr-mod-4',
    section: 'GreekMythologyInModernCulture',
    prompt: 'Why is mythology still used?',
    options: [
      'It is simple',
      'It reflects human experience',
      'It is old',
      'It is required',
    ],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart6.png'),
  },

  {
    id: 'no-orig-1',
    section: 'OriginsOfNorseMythology',
    prompt: 'Where did Norse mythology develop?',
    options: ['Southern Europe', 'Asia', 'Northern Europe', 'Africa'],
    correctIndex: 2,
    image: require('../../assets/i/mythhlgndsart7.png'),
  },
  {
    id: 'no-orig-2',
    section: 'OriginsOfNorseMythology',
    prompt: 'What influenced Norse myths?',
    options: ['Cities', 'Harsh climate', 'Trade only', 'Technology'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart7.png'),
  },
  {
    id: 'no-orig-3',
    section: 'OriginsOfNorseMythology',
    prompt: 'How were myths shared?',
    options: ['Books only', 'Oral storytelling', 'Paintings', 'Music'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart7.png'),
  },
  {
    id: 'no-orig-4',
    section: 'OriginsOfNorseMythology',
    prompt: 'What tone did Norse myths have?',
    options: ['Light and calm', 'Harsh and realistic', 'Funny', 'Romantic'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart7.png'),
  },

  {
    id: 'no-asg-1',
    section: 'GodsOfAsgardOverview',
    prompt: 'Where did Norse gods live?',
    options: ['Midgard', 'Asgard', 'Underworld', 'Forest'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart8.png'),
  },
  {
    id: 'no-asg-2',
    section: 'GodsOfAsgardOverview',
    prompt: 'What makes Norse gods different?',
    options: [
      'They are perfect',
      'They are not immortal',
      'They are invisible',
      'They avoid humans',
    ],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart8.png'),
  },
  {
    id: 'no-asg-3',
    section: 'GodsOfAsgardOverview',
    prompt: 'What did Odin represent?',
    options: ['War only', 'Wisdom', 'Fire', 'Sea'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart8.png'),
  },
  {
    id: 'no-asg-4',
    section: 'GodsOfAsgardOverview',
    prompt: 'What is a key theme of Norse gods?',
    options: ['Peace', 'Fate', 'Wealth', 'Growth'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart8.png'),
  },

  {
    id: 'no-tree-1',
    section: 'TheWorldTreeAndNineRealms',
    prompt: 'What is Yggdrasil?',
    options: ['A mountain', 'A god', 'A world tree', 'A weapon'],
    correctIndex: 2,
    image: require('../../assets/i/mythhlgndsart9.png'),
  },
  {
    id: 'no-tree-2',
    section: 'TheWorldTreeAndNineRealms',
    prompt: 'What does it connect?',
    options: ['Only gods', 'All realms', 'Only humans', 'Only nature'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart9.png'),
  },
  {
    id: 'no-tree-3',
    section: 'TheWorldTreeAndNineRealms',
    prompt: 'How many realms exist?',
    options: ['Three', 'Five', 'Nine', 'Twelve'],
    correctIndex: 2,
    image: require('../../assets/i/mythhlgndsart9.png'),
  },
  {
    id: 'no-tree-4',
    section: 'TheWorldTreeAndNineRealms',
    prompt: 'What does the tree symbolize?',
    options: ['Power', 'Connection and balance', 'War', 'Chaos'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart9.png'),
  },

  {
    id: 'no-rag-1',
    section: 'RagnarokAndFate',
    prompt: 'What is Ragnarok?',
    options: ['A celebration', 'A war only', 'End of the world', 'A journey'],
    correctIndex: 2,
    image: require('../../assets/i/mythhlgndsart10.png'),
  },
  {
    id: 'no-rag-2',
    section: 'RagnarokAndFate',
    prompt: 'Can Ragnarok be avoided?',
    options: ['Yes', 'Sometimes', 'No', 'Only by gods'],
    correctIndex: 2,
    image: require('../../assets/i/mythhlgndsart10.png'),
  },
  {
    id: 'no-rag-3',
    section: 'RagnarokAndFate',
    prompt: 'What is important in this concept?',
    options: ['Wealth', 'How you face fate', 'Speed', 'Power'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart10.png'),
  },
  {
    id: 'no-rag-4',
    section: 'RagnarokAndFate',
    prompt: 'What does Ragnarok include?',
    options: ['Peace', 'Destruction and renewal', 'Growth only', 'Silence'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart10.png'),
  },

  {
    id: 'no-sym-1',
    section: 'SymbolsAndMythicalCreatures',
    prompt: 'What are runes?',
    options: ['Weapons', 'Symbols with meaning', 'Creatures', 'Tools'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart11.png'),
  },
  {
    id: 'no-sym-2',
    section: 'SymbolsAndMythicalCreatures',
    prompt: 'What do creatures often represent?',
    options: ['Happiness', 'Forces of nature', 'Only danger', 'Only gods'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart11.png'),
  },
  {
    id: 'no-sym-3',
    section: 'SymbolsAndMythicalCreatures',
    prompt: 'What animal appears often?',
    options: ['Lion', 'Horse', 'Wolf', 'Bird only'],
    correctIndex: 2,
    image: require('../../assets/i/mythhlgndsart11.png'),
  },
  {
    id: 'no-sym-4',
    section: 'SymbolsAndMythicalCreatures',
    prompt: 'Why are symbols used?',
    options: ['Decoration', 'To express ideas', 'Trade', 'War'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart11.png'),
  },

  {
    id: 'no-today-1',
    section: 'NorseMythologyToday',
    prompt: 'Where is Norse mythology used today?',
    options: ['Nowhere', 'Movies and games', 'Only books', 'Only history'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart12.png'),
  },
  {
    id: 'no-today-2',
    section: 'NorseMythologyToday',
    prompt: 'What style is often used?',
    options: ['Bright and colorful', 'Dark and atmospheric', 'Simple', 'Flat'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart12.png'),
  },
  {
    id: 'no-today-3',
    section: 'NorseMythologyToday',
    prompt: 'What themes are common?',
    options: ['Farming', 'Fate and struggle', 'Trade', 'Travel'],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart12.png'),
  },
  {
    id: 'no-today-4',
    section: 'NorseMythologyToday',
    prompt: 'Why is it still popular?',
    options: [
      'It is easy',
      'It feels powerful and relatable',
      'It is short',
      'It is new',
    ],
    correctIndex: 1,
    image: require('../../assets/i/mythhlgndsart12.png'),
  },
];

function mthhlgndsexplrFormatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function mthhlgndsexplrPickRandomIndex(maxExclusive: number) {
  return Math.floor(Math.random() * maxExclusive);
}

function mthhlgndsexplrPickUniqueIndices(total: number, count: number) {
  const wanted = Math.min(total, count);
  const used = new Set<number>();
  while (used.size < wanted) {
    used.add(mthhlgndsexplrPickRandomIndex(total));
  }
  return Array.from(used);
}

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

const Mythhlgndsexplrqquz = () => {
  const navigation = useNavigation();
  const {mthhlgndsexplrVibration} = useMthhlgndsexplrStore();

  const [mthhlgndsexplrMode, setMthhlgndsexplrMode] =
    useState<MthhlgndsexplrQuizMode>('endless');
  const [mthhlgndsexplrPhase, setMthhlgndsexplrPhase] = useState<
    'intro' | 'playing' | 'result'
  >('intro');

  const [mthhlgndsexplrQuestionOrder, setMthhlgndsexplrQuestionOrder] =
    useState<number[]>([]);
  const [mthhlgndsexplrCurrentPos, setMthhlgndsexplrCurrentPos] = useState(0);
  const [mthhlgndsexplrScore, setMthhlgndsexplrScore] = useState(0);
  const [mthhlgndsexplrSelectedIndex, setMthhlgndsexplrSelectedIndex] =
    useState<number | null>(null);
  const [mthhlgndsexplrReveal, setMthhlgndsexplrReveal] = useState(false);
  const [mthhlgndsexplrElapsed, setMthhlgndsexplrElapsed] = useState(0);

  const mthhlgndsexplrTimerRef = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );
  const mthhlgndsexplrNextStepTimeoutRef = useRef<ReturnType<
    typeof setTimeout
  > | null>(null);
  const mthhlgndsexplrStartAtRef = useRef<number>(0);

  const mthhlgndsexplrCurrentQuestion = useMemo(() => {
    const idx = mthhlgndsexplrQuestionOrder[mthhlgndsexplrCurrentPos];
    if (idx === undefined) {
      return null;
    }
    return mthhlgndsexplrQuestions[idx] ?? null;
  }, [mthhlgndsexplrQuestionOrder, mthhlgndsexplrCurrentPos]);

  const mthhlgndsexplrInitRun = (mode: MthhlgndsexplrQuizMode) => {
    setMthhlgndsexplrMode(mode);
    setMthhlgndsexplrScore(0);
    setMthhlgndsexplrSelectedIndex(null);
    setMthhlgndsexplrReveal(false);
    setMthhlgndsexplrCurrentPos(0);
    setMthhlgndsexplrElapsed(0);

    if (mode === 'timed') {
      setMthhlgndsexplrQuestionOrder(
        mthhlgndsexplrPickUniqueIndices(mthhlgndsexplrQuestions.length, 10),
      );
    } else {
      setMthhlgndsexplrQuestionOrder([
        mthhlgndsexplrPickRandomIndex(mthhlgndsexplrQuestions.length),
      ]);
    }

    setMthhlgndsexplrPhase('playing');
  };

  useFocusEffect(
    useCallback(() => {
      return () => {
        setMthhlgndsexplrPhase('intro');
        setMthhlgndsexplrMode('endless');
        setMthhlgndsexplrQuestionOrder([]);
        setMthhlgndsexplrCurrentPos(0);
        setMthhlgndsexplrScore(0);
        setMthhlgndsexplrSelectedIndex(null);
        setMthhlgndsexplrReveal(false);
        setMthhlgndsexplrElapsed(0);
      };
    }, []),
  );

  const mthhlgndsexplrStopTimer = () => {
    if (mthhlgndsexplrTimerRef.current) {
      clearInterval(mthhlgndsexplrTimerRef.current);
      mthhlgndsexplrTimerRef.current = null;
    }
  };

  const mthhlgndsexplrClearNextStepTimeout = () => {
    if (mthhlgndsexplrNextStepTimeoutRef.current) {
      clearTimeout(mthhlgndsexplrNextStepTimeoutRef.current);
      mthhlgndsexplrNextStepTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    mthhlgndsexplrStopTimer();

    if (mthhlgndsexplrPhase !== 'playing' || mthhlgndsexplrMode !== 'timed') {
      return;
    }

    mthhlgndsexplrStartAtRef.current = Date.now();
    mthhlgndsexplrTimerRef.current = setInterval(() => {
      const diff = Math.max(0, Date.now() - mthhlgndsexplrStartAtRef.current);
      setMthhlgndsexplrElapsed(Math.floor(diff / 1000));
    }, 250);

    return () => mthhlgndsexplrStopTimer();
  }, [mthhlgndsexplrPhase, mthhlgndsexplrMode]);

  useEffect(() => {
    return () => {
      if (mthhlgndsexplrTimerRef.current) {
        clearInterval(mthhlgndsexplrTimerRef.current);
      }
      if (mthhlgndsexplrNextStepTimeoutRef.current) {
        clearTimeout(mthhlgndsexplrNextStepTimeoutRef.current);
      }
    };
  }, []);

  const mthhlgndsexplrAdvance = () => {
    setMthhlgndsexplrSelectedIndex(null);
    setMthhlgndsexplrReveal(false);

    if (mthhlgndsexplrMode === 'timed') {
      const nextPos = mthhlgndsexplrCurrentPos + 1;
      if (nextPos >= mthhlgndsexplrQuestionOrder.length) {
        setMthhlgndsexplrPhase('result');
        return;
      }
      setMthhlgndsexplrCurrentPos(nextPos);
      return;
    }

    const used = new Set(mthhlgndsexplrQuestionOrder);
    if (used.size >= mthhlgndsexplrQuestions.length) {
      used.clear();
    }
    let next = mthhlgndsexplrPickRandomIndex(mthhlgndsexplrQuestions.length);
    let guard = 0;
    while (used.has(next) && guard < 2000) {
      next = mthhlgndsexplrPickRandomIndex(mthhlgndsexplrQuestions.length);
      guard += 1;
    }
    setMthhlgndsexplrQuestionOrder(prev => [...prev, next]);
    setMthhlgndsexplrCurrentPos(prev => prev + 1);
  };

  const mthhlgndsexplrOnPick = (picked: number) => {
    if (!mthhlgndsexplrCurrentQuestion) {
      return;
    }
    if (mthhlgndsexplrReveal || mthhlgndsexplrSelectedIndex !== null) {
      return;
    }

    mthhlgndsexplrClearNextStepTimeout();
    setMthhlgndsexplrSelectedIndex(picked);
    setMthhlgndsexplrReveal(true);

    const isCorrect = picked === mthhlgndsexplrCurrentQuestion.correctIndex;
    if (isCorrect) {
      setMthhlgndsexplrScore(s => s + 1);
      mthhlgndsexplrNextStepTimeoutRef.current = setTimeout(() => {
        mthhlgndsexplrAdvance();
      }, 650);
      return;
    }

    if (mthhlgndsexplrVibration) {
      try {
        Vibration.vibrate(150);
      } catch {
        console.log('error');
      }
    }
    mthhlgndsexplrNextStepTimeoutRef.current = setTimeout(() => {
      if (mthhlgndsexplrMode === 'timed') {
        mthhlgndsexplrAdvance();
        return;
      }
      setMthhlgndsexplrPhase('result');
    }, 650);
  };

  const mthhlgndsexplrToArticles = () => {
    navigation.navigate('Mythhlgndsexplrarticls' as never);
  };

  const mthhlgndsexplrRestart = () => {
    mthhlgndsexplrInitRun(mthhlgndsexplrMode);
  };

  const mthhlgndsexplrResultTitle = useMemo(() => {
    return mthhlgndsexplrMode === 'timed'
      ? 'Quiz Complete'
      : 'You have made a mistake';
  }, [mthhlgndsexplrMode]);

  const mthhlgndsexplrResultBody = useMemo(() => {
    if (mthhlgndsexplrMode === 'timed') {
      return `You got ${mthhlgndsexplrScore}/10 correct.\nYour time: ${mthhlgndsexplrFormatTime(
        mthhlgndsexplrElapsed,
      )}\n\nKeep going — every run makes\nyou sharper.`;
    }
    return `You got ${mthhlgndsexplrScore} correct answers.\nKeep going — every run makes\nyou sharper.`;
  }, [mthhlgndsexplrElapsed, mthhlgndsexplrMode, mthhlgndsexplrScore]);

  useEffect(() => {
    if (mthhlgndsexplrPhase === 'result') {
      mthhlgndsexplrStopTimer();
      mthhlgndsexplrClearNextStepTimeout();

      saveMthhlgndsexplrLeaderQuizEntry({
        mode: mthhlgndsexplrMode,
        score: mthhlgndsexplrScore,
        elapsedSeconds:
          mthhlgndsexplrMode === 'timed' ? mthhlgndsexplrElapsed : undefined,
      }).catch(() => {});
    }
  }, [
    mthhlgndsexplrElapsed,
    mthhlgndsexplrMode,
    mthhlgndsexplrPhase,
    mthhlgndsexplrScore,
  ]);

  return (
    <ImageBackground
      source={mthhlgndsexplrBg}
      resizeMode="cover"
      style={styles.mthhlgndsexplrScreen}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        showsVerticalScrollIndicator={false}>
        <View style={styles.mthhlgndsexplrSafe}>
          {mthhlgndsexplrPhase === 'result' ? (
            <View style={styles.mthhlgndsexplrResultPhaseWrap}>
              <View style={styles.mthhlgndsexplrHeaderGrad}>
                <View style={styles.mthhlgndsexplrHeaderInner}>
                  <MthhlgndsexplrTopPill
                    title={
                      mthhlgndsexplrMode === 'timed'
                        ? 'Timed Mode'
                        : 'Endless Mode'
                    }
                  />
                </View>
              </View>
              <View style={styles.mthhlgndsexplrResultCenter}>
                <LinearGradient
                  colors={['#30101D', '#5D234C']}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 0}}
                  style={styles.mthhlgndsexplrResultGradCard}>
                  <View style={styles.mthhlgndsexplrResultCardPhase}>
                    <Text style={styles.mthhlgndsexplrResultTitle}>
                      {mthhlgndsexplrResultTitle}
                    </Text>
                    <Text style={styles.mthhlgndsexplrResultBody}>
                      {mthhlgndsexplrResultBody}
                    </Text>
                  </View>
                </LinearGradient>
              </View>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={mthhlgndsexplrToArticles}
                style={styles.mthhlgndsexplrResultToArticles}>
                <Text style={styles.mthhlgndsexplrResultToArticlesText}>
                  To Articles
                </Text>
              </TouchableOpacity>
              <MthhlgndsexplrPrimaryButton
                title="Restart"
                onPress={mthhlgndsexplrRestart}
              />
            </View>
          ) : mthhlgndsexplrPhase === 'intro' ? (
            <View style={styles.mthhlgndsexplrIntroWrap}>
              <LinearGradient
                colors={['#30101D', '#5D234C']}
                style={styles.mthhlgndsexplrHeaderGrad}>
                <View style={styles.mthhlgndsexplrHeaderInner}>
                  <MthhlgndsexplrTopPill title="Quiz" />

                  <Text style={styles.mthhlgndsexplrIntroTitle}>
                    {mthhlgndsexplrMode === 'timed'
                      ? 'Beat the Time'
                      : 'Go Until You Miss'}
                  </Text>
                  <Text style={styles.mthhlgndsexplrIntroDesc}>
                    {mthhlgndsexplrMode === 'timed'
                      ? 'Answer 10 questions as fast as you can.\nYour final result depends on both score\nand time. Accuracy matters, but speed\ncan make the difference.'
                      : 'Keep answering questions until your first\nmistake. There is no timer, only your\nscore. Stay focused and see how far you\ncan go.'}
                  </Text>
                </View>
              </LinearGradient>

              <View style={styles.mthhlgndsexplrIntroHeroWrap}>
                <Image
                  source={
                    mthhlgndsexplrMode === 'timed'
                      ? require('../../assets/i/mythhlgndtmd.png')
                      : require('../../assets/i/mythhlgndsendls.png')
                  }
                />
              </View>

              <View style={styles.mthhlgndsexplrModeRow}>
                <Pressable
                  onPress={() => setMthhlgndsexplrMode('endless')}
                  style={[
                    styles.mthhlgndsexplrModeBtn,
                    mthhlgndsexplrMode === 'endless'
                      ? styles.mthhlgndsexplrModeBtnActive
                      : null,
                  ]}>
                  <Text
                    style={[
                      styles.mthhlgndsexplrModeBtnText,
                      mthhlgndsexplrMode === 'endless'
                        ? styles.mthhlgndsexplrModeBtnTextActive
                        : null,
                    ]}>
                    Endless Mode
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setMthhlgndsexplrMode('timed')}
                  style={[
                    styles.mthhlgndsexplrModeBtn,
                    mthhlgndsexplrMode === 'timed'
                      ? styles.mthhlgndsexplrModeBtnActive
                      : null,
                  ]}>
                  <Text
                    style={[
                      styles.mthhlgndsexplrModeBtnText,
                      mthhlgndsexplrMode === 'timed'
                        ? styles.mthhlgndsexplrModeBtnTextActive
                        : null,
                    ]}>
                    Timed Mode
                  </Text>
                </Pressable>
              </View>

              <MthhlgndsexplrPrimaryButton
                title="Start"
                onPress={() => mthhlgndsexplrInitRun(mthhlgndsexplrMode)}
              />
            </View>
          ) : (
            <View style={styles.mthhlgndsexplrPlayWrap}>
              <LinearGradient
                colors={['#30101D', '#5D234C']}
                style={styles.mthhlgndsexplrHeaderGrad}>
                <View style={styles.mthhlgndsexplrHeaderInner}>
                  <MthhlgndsexplrTopPill
                    title={
                      mthhlgndsexplrMode === 'timed'
                        ? 'Timed Mode'
                        : 'Endless Mode'
                    }
                  />
                  {mthhlgndsexplrMode === 'timed' ? (
                    <View style={styles.mthhlgndsexplrTimedMeta}>
                      <Text style={styles.mthhlgndsexplrTimedTime}>
                        {mthhlgndsexplrFormatTime(mthhlgndsexplrElapsed)}
                      </Text>
                      <View style={styles.mthhlgndsexplrTimedProg}>
                        {Array.from({length: 10}).map((_, idx) => (
                          <View
                            key={idx}
                            style={[
                              styles.mthhlgndsexplrTimedProgItem,
                              mthhlgndsexplrCurrentPos >= idx
                                ? styles.mthhlgndsexplrTimedProgItemActive
                                : null,
                            ]}
                          />
                        ))}
                      </View>
                    </View>
                  ) : (
                    <Text style={styles.mthhlgndsexplrScoreText}>
                      Score: {mthhlgndsexplrScore}
                    </Text>
                  )}
                  {mthhlgndsexplrCurrentQuestion ? (
                    <>
                      <View style={styles.mthhlgndsexplrQuestionHeroRow}>
                        <Image
                          source={
                            mthhlgndsexplrCurrentQuestion.image ??
                            require('../../assets/i/mythhlgndsart1.png')
                          }
                          style={styles.mthhlgndsexplrQuestionHero}
                        />
                      </View>

                      <Text style={styles.mthhlgndsexplrQuestionText}>
                        {mthhlgndsexplrCurrentQuestion.prompt}
                      </Text>
                    </>
                  ) : null}
                </View>
              </LinearGradient>

              {mthhlgndsexplrCurrentQuestion && (
                <View style={styles.mthhlgndsexplrAnswersWrap}>
                  {mthhlgndsexplrCurrentQuestion.options.map((opt, idx) => {
                    const isPicked = mthhlgndsexplrSelectedIndex === idx;
                    const isCorrect =
                      idx === mthhlgndsexplrCurrentQuestion.correctIndex;
                    const showCorrect = mthhlgndsexplrReveal && isCorrect;
                    const showWrong =
                      mthhlgndsexplrReveal && isPicked && !isCorrect;

                    const btnStyle = [
                      styles.mthhlgndsexplrAnswerBtn,
                      showCorrect
                        ? styles.mthhlgndsexplrAnswerBtnCorrect
                        : null,
                      showWrong ? styles.mthhlgndsexplrAnswerBtnWrong : null,
                    ];
                    const textStyle = [
                      styles.mthhlgndsexplrAnswerText,
                      showCorrect || showWrong
                        ? styles.mthhlgndsexplrAnswerTextOnColor
                        : null,
                    ];

                    return (
                      <LinearGradient
                        key={idx}
                        colors={
                          showCorrect
                            ? ['#137923', '#137923']
                            : showWrong
                            ? ['#961D07', '#961D07']
                            : ['#1F183F', '#1F183F']
                        }
                        start={{x: 0, y: 0}}
                        end={{x: 1, y: 0}}
                        style={styles.mthhlgndsexplrAnswerGrad}>
                        <Pressable
                          onPress={() => mthhlgndsexplrOnPick(idx)}
                          disabled={mthhlgndsexplrReveal}
                          style={btnStyle}>
                          <Text style={textStyle}>{opt}</Text>
                        </Pressable>
                      </LinearGradient>
                    );
                  })}
                </View>
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Mythhlgndsexplrqquz;

const styles = StyleSheet.create({
  mthhlgndsexplrTimedProg: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  mthhlgndsexplrTimedProgItem: {
    width: 16,
    height: 4,
    borderRadius: 10,
    backgroundColor: '#9B79B64D',
  },
  mthhlgndsexplrTimedProgItemActive: {
    backgroundColor: '#A83AFF',
  },

  mthhlgndsexplrScreen: {
    flex: 1,
    backgroundColor: '#0B0B0F',
  },
  mthhlgndsexplrSafe: {
    flex: 1,
    paddingBottom: 110,
    alignItems: 'center',
  },
  mthhlgndsexplrHeaderGrad: {
    width: '100%',
    alignSelf: 'center',
  },
  mthhlgndsexplrHeaderInner: {
    padding: 24,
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
    width: '99%',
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
    marginTop: 18,
  },
  mthhlgndsexplrPrimaryBtnText: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    color: '#fff',
  },

  mthhlgndsexplrIntroWrap: {
    flex: 1,
    alignItems: 'center',
    width: '100%',
  },
  mthhlgndsexplrIntroTitle: {
    fontSize: 20,
    fontFamily: 'Montserrat-Bold',
    color: '#fff',
    marginTop: 26,
    textAlign: 'center',
  },
  mthhlgndsexplrIntroDesc: {
    fontSize: 16,
    fontFamily: 'Montserrat-Regular',
    color: 'rgba(255,255,255,0.92)',
    marginTop: 12,
    textAlign: 'center',
    width: '92%',
    lineHeight: 20,
  },
  mthhlgndsexplrIntroHeroWrap: {
    justifyContent: 'center',
    width: '100%',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 14,
    flex: 1,
  },
  mthhlgndsexplrIntroHero: {
    width: 320,
    height: 320,
    resizeMode: 'contain',
    opacity: 0.95,
  },
  mthhlgndsexplrModeRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 6,
    marginBottom: 6,
  },
  mthhlgndsexplrModeBtn: {
    height: 34,
    minWidth: 142,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#171127',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 12,
  },
  mthhlgndsexplrModeBtnActive: {
    backgroundColor: '#6A5ACD',
    borderColor: '#FFFFFF73',
  },
  mthhlgndsexplrModeBtnText: {
    color: 'rgba(255,255,255,0.86)',
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 14,
  },
  mthhlgndsexplrModeBtnTextActive: {
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
  },

  mthhlgndsexplrPlayWrap: {
    flex: 1,
    alignItems: 'center',
    width: '100%',
    position: 'relative',
  },
  mthhlgndsexplrScoreText: {
    marginTop: 14,
    fontSize: 22,
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
  },

  mthhlgndsexplrTimedMeta: {
    width: '100%',
    alignItems: 'center',
    marginTop: 12,
  },
  mthhlgndsexplrTimedTime: {
    fontSize: 20,
    color: '#fff',
    fontFamily: 'Montserrat-Bold',
    marginBottom: 10,
  },

  mthhlgndsexplrQuestionHeroRow: {
    marginTop: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mthhlgndsexplrQuestionHero: {
    width: 180,
    height: 180,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  mthhlgndsexplrQuestionText: {
    marginTop: 16,
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Montserrat-SemiBold',
    textAlign: 'center',
    width: '92%',
    lineHeight: 22,
  },

  mthhlgndsexplrAnswersWrap: {
    width: '81%',
    marginTop: 42,
    gap: 12,
  },
  mthhlgndsexplrAnswerGrad: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  mthhlgndsexplrAnswerBtn: {
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3A2F6B',
  },
  mthhlgndsexplrAnswerBtnCorrect: {
    borderColor: '#3A2F6B',
  },
  mthhlgndsexplrAnswerBtnWrong: {
    borderColor: '#3A2F6B',
  },
  mthhlgndsexplrAnswerText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Montserrat-Bold',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  mthhlgndsexplrAnswerTextOnColor: {
    color: '#fff',
  },

  mthhlgndsexplrResultPhaseWrap: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
  },
  mthhlgndsexplrResultCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  mthhlgndsexplrResultGradCard: {
    width: '89%',
    borderRadius: 16,
    backgroundColor: '#5D2C7A',
    borderWidth: 1,
    borderColor: '#4B3FA3',
  },
  mthhlgndsexplrResultCardPhase: {
    padding: 24,
  },
  mthhlgndsexplrResultTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  mthhlgndsexplrResultBody: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 16,
    fontFamily: 'Montserrat-Regular',
    textAlign: 'center',
    lineHeight: 22,
  },
  mthhlgndsexplrResultToArticles: {
    marginTop: 16,
    width: 196,
    height: 34,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#171127',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  mthhlgndsexplrResultToArticlesText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
  },
});
