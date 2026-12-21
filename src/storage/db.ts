import { openDB, type IDBPDatabase } from 'idb';
import type { CardState } from '../core/scheduler';
import type { CustomLine, ReviewLog } from '../core/sync';

interface Schema {
  cards: { key: string; value: CardState };
  logs: { key: number; value: ReviewLog };
  kv: { key: string; value: unknown };
}

let dbp: Promise<IDBPDatabase<any>> | null = null;

export function db(): Promise<IDBPDatabase<any>> {
  dbp ??= openDB('chess-trainer', 1, {
    upgrade(d) {
      d.createObjectStore('cards', { keyPath: 'id' });
      d.createObjectStore('logs', { autoIncrement: true });
      d.createObjectStore('kv');
    },
  });
  return dbp;
}

export async function allCards(): Promise<CardState[]> { return (await db()).getAll('cards'); }
export async function putCard(c: CardState): Promise<void> { await (await db()).put('cards', c); }
export async function putCards(cs: CardState[]): Promise<void> {
  const tx = (await db()).transaction('cards', 'readwrite');
  for (const c of cs) tx.store.put(c);
  await tx.done;
}
export async function allLogs(): Promise<ReviewLog[]> { return (await db()).getAll('logs'); }
export async function addLog(l: ReviewLog): Promise<void> { await (await db()).add('logs', l); }
export async function replaceLogs(ls: ReviewLog[]): Promise<void> {
  const tx = (await db()).transaction('logs', 'readwrite');
  await tx.store.clear();
  for (const l of ls) tx.store.add(l);
  await tx.done;
}
export async function getKv<T>(k: string, fallback: T): Promise<T> {
  const v = await (await db()).get('kv', k);
  return (v as T) ?? fallback;
}
export async function setKv(k: string, v: unknown): Promise<void> { await (await db()).put('kv', v, k); }
export async function resetAll(): Promise<void> {
  const d = await db();
  await Promise.all([d.clear('cards'), d.clear('logs'), d.clear('kv')]);
}
export type { Schema, CustomLine };

/** Bitte an den Browser, die Daten dauerhaft zu behalten (wichtig auf dem iPhone). */
export async function persist(): Promise<boolean> {
  try { return (await navigator.storage?.persist?.()) ?? false; } catch { return false; }
}
