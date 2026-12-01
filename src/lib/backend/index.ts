import { createLocalBackend } from './local';
import { createSupabaseBackend } from './supabase';
import type { Backend } from './types';

export * from './types';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

/** Live global community when Supabase is configured; on-device demo otherwise. */
export const backend: Backend = url && key ? createSupabaseBackend(url, key) : createLocalBackend();
