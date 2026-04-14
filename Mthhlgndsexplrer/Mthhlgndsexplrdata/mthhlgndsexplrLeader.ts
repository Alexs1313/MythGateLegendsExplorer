import AsyncStorage from '@react-native-async-storage/async-storage';

export type MthhlgndsexplrLeaderQuizMode = 'endless' | 'timed';

export type MthhlgndsexplrLeaderQuizEntry = {
  date: string;
  time: string;
  score: number;
  elapsedSeconds?: number;
};

export type MthhlgndsexplrLeaderGameEntry = {
  date: string;
  time: string;
  score: number;
};

const MTHHLGNDS_EXPLR_LEADER_QUIZ_ENDLESS_KEY =
  'mthhlgndsexplr.leader.quiz.endless.v1';
const MTHHLGNDS_EXPLR_LEADER_QUIZ_TIMED_KEY =
  'mthhlgndsexplr.leader.quiz.timed.v1';
const MTHHLGNDS_EXPLR_LEADER_GAME_KEY = 'mthhlgndsexplr.leader.game.v1';

function mthhlgndsexplrNowStamp() {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return {
    date: `${dd}.${mm}.${yyyy}`,
    time: `${hh}.${min}`,
  };
}

function mthhlgndsexplrSafeParse<T>(raw: string | null): T | null {
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function mthhlgndsexplrKeepMax<T>(arr: T[], max: number) {
  return arr.slice(0, Math.max(0, max));
}

export async function loadMthhlgndsexplrLeaderQuiz(
  mode: MthhlgndsexplrLeaderQuizMode,
): Promise<MthhlgndsexplrLeaderQuizEntry[]> {
  const key =
    mode === 'timed'
      ? MTHHLGNDS_EXPLR_LEADER_QUIZ_TIMED_KEY
      : MTHHLGNDS_EXPLR_LEADER_QUIZ_ENDLESS_KEY;
  const raw = await AsyncStorage.getItem(key);
  const parsed = mthhlgndsexplrSafeParse<MthhlgndsexplrLeaderQuizEntry[]>(raw);
  return Array.isArray(parsed) ? parsed : [];
}

export async function saveMthhlgndsexplrLeaderQuizEntry(params: {
  mode: MthhlgndsexplrLeaderQuizMode;
  score: number;
  elapsedSeconds?: number;
  keepMax?: number;
}) {
  const keepMax = params.keepMax ?? 50;
  const key =
    params.mode === 'timed'
      ? MTHHLGNDS_EXPLR_LEADER_QUIZ_TIMED_KEY
      : MTHHLGNDS_EXPLR_LEADER_QUIZ_ENDLESS_KEY;
  const current = await loadMthhlgndsexplrLeaderQuiz(params.mode);
  const stamp = mthhlgndsexplrNowStamp();
  const next: MthhlgndsexplrLeaderQuizEntry[] = mthhlgndsexplrKeepMax(
    [
      {
        ...stamp,
        score: params.score,
        elapsedSeconds:
          params.mode === 'timed' ? params.elapsedSeconds ?? 0 : undefined,
      },
      ...current,
    ],
    keepMax,
  );
  await AsyncStorage.setItem(key, JSON.stringify(next));
}

export async function loadMthhlgndsexplrLeaderGame(): Promise<
  MthhlgndsexplrLeaderGameEntry[]
> {
  const raw = await AsyncStorage.getItem(MTHHLGNDS_EXPLR_LEADER_GAME_KEY);
  const parsed = mthhlgndsexplrSafeParse<MthhlgndsexplrLeaderGameEntry[]>(raw);
  return Array.isArray(parsed) ? parsed : [];
}

export async function saveMthhlgndsexplrLeaderGameEntry(params: {
  score: number;
  keepMax?: number;
}) {
  const keepMax = params.keepMax ?? 50;
  const current = await loadMthhlgndsexplrLeaderGame();
  const stamp = mthhlgndsexplrNowStamp();
  const next: MthhlgndsexplrLeaderGameEntry[] = mthhlgndsexplrKeepMax(
    [{...stamp, score: params.score}, ...current],
    keepMax,
  );
  await AsyncStorage.setItem(
    MTHHLGNDS_EXPLR_LEADER_GAME_KEY,
    JSON.stringify(next),
  );
}
