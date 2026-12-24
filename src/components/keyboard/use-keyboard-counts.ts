const NO_COUNTS: Record<string, number> = {};
const ignorePress = () => {};

/** The shared press counter of the original template needs its private server, so it stays off here. */
export function useKeyboardCounts(): {
  counts: Record<string, number>;
  total: number;
  available: boolean;
  recordPress: (skill: string) => void;
} {
  return { counts: NO_COUNTS, total: 0, available: false, recordPress: ignorePress };
}
