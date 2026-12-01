import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * AsyncStorage with an in-memory fallback, so the app keeps working where
 * persistent storage is blocked (private browsing, sandboxed web previews).
 */
const memory = new Map<string, string>();

export const storage = {
  async getItem(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(key);
    } catch {
      return memory.get(key) ?? null;
    }
  },
  async setItem(key: string, value: string): Promise<void> {
    memory.set(key, value);
    try {
      await AsyncStorage.setItem(key, value);
    } catch {
      // kept in memory for this session
    }
  },
};
