/**
 * Turso over its HTTP API. No client credential ships by default: set both
 * EXPO_PUBLIC_ values only for a local dev build. Production reads the same
 * data through a server-side endpoint instead.
 */

const url = process.env.EXPO_PUBLIC_TURSO_URL;
const token = process.env.EXPO_PUBLIC_TURSO_TOKEN;

export const hasTurso = Boolean(url && token);

export type TursoRow = Record<string, string | number | null>;

export async function tursoQuery<T extends TursoRow>(
  sql: string,
  args: (string | number | null)[] = [],
): Promise<T[]> {
  if (!url || !token) throw new Error('turso is not configured');

  const response = await fetch(`${url}/api/v2/execute`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ sql, args }),
  });

  const payload = await response.json();
  if (!response.ok || payload.error) {
    throw new Error(payload.error?.message ?? `turso request failed: ${response.status}`);
  }

  const columns: string[] = payload.results?.columns ?? [];
  const rows: unknown[][] = payload.results?.rows ?? [];
  return rows.map((row) =>
    Object.fromEntries(columns.map((column, index) => [column, row[index]])),
  ) as T[];
}

export async function pullTursoFixtures() {
  const [remoteProfiles, remotePrompts] = await Promise.all([
    tursoQuery<{
      id: string; name: string; age: number; city: string;
      bio: string; initials: string; sort_order: number;
    }>('select id, name, age, city, bio, initials, sort_order from profiles'),
    tursoQuery<{
      id: string; profile_id: string; question: string; answer: string; sort_order: number;
    }>('select id, profile_id, question, answer, sort_order from prompts'),
  ]);

  return {
    profiles: remoteProfiles,
    prompts: remotePrompts,
  };
}
