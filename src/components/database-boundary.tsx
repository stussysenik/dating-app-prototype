import { useEffect, useState } from 'react';
import type { PropsWithChildren, ReactNode } from 'react';
import { View } from 'react-native';
import migrations from '../../drizzle/migrations';
import { execSql, queryOne } from '@/db/client';
import { seedIfEmpty } from '@/db/seed';
import { syncFromTurso } from '@/db/sync';
import { Txt } from './ui';
import { useTheme } from '@/design/theme';
import { LAYOUT } from '@/design/tokens';

async function applyMigrations(): Promise<void> {
  await execSql('CREATE TABLE IF NOT EXISTS __migrations (id TEXT PRIMARY KEY NOT NULL)');

  for (const entry of migrations.journal.entries) {
    const id = `m${String(entry.idx).padStart(4, '0')}`;
    const applied = await queryOne<{ id: string }>(
      'select id from __migrations where id = ?',
      id,
    );
    if (applied) continue;

    const sql = migrations.migrations[id];
    if (!sql) throw new Error(`migration ${id} is missing`);

    await execSql('BEGIN');
    try {
      for (const statement of sql.split('--> statement-breakpoint')) {
        if (statement.trim()) await execSql(statement);
      }
      await execSql(`INSERT INTO __migrations (id) VALUES ('${id}')`);
      await execSql('COMMIT');
    } catch (cause) {
      await execSql('ROLLBACK');
      throw cause;
    }
  }
}

function Skeleton() {
  return (
    <View style={{ gap: 1 }}>
      {[0, 1, 2, 3, 4].map((row) => (
        <View key={row} style={{ height: LAYOUT.rowHeight, justifyContent: 'center' }}>
          <View style={{ height: 8, width: `${72 - row * 9}%`, backgroundColor: '#e9e9e9' }} />
        </View>
      ))}
    </View>
  );
}

export function DatabaseBoundary({ children }: PropsWithChildren) {
  const [ready, setReady] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    let active = true;

    void (async () => {
      try {
        await applyMigrations();
        try {
          await syncFromTurso();
        } catch (cause) {
          console.warn('turso sync skipped:', cause instanceof Error ? cause.message : cause);
        }
        await seedIfEmpty();
        if (active) setReady(true);
      } catch (cause) {
        if (active) setFailure(cause instanceof Error ? cause.message : String(cause));
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const shell = (body: ReactNode) => (
    <View style={{ flex: 1, backgroundColor: theme.canvas, paddingHorizontal: LAYOUT.gutter, paddingTop: 64 }}>
      {body}
    </View>
  );

  if (failure) {
    return shell(
      <View>
        <Txt variant="statement">cannot open the library</Txt>
        <Txt variant="body" tone="textMuted" style={{ marginTop: 12 }}>
          {failure}
        </Txt>
      </View>,
    );
  }

  if (!ready) return shell(<Skeleton />);

  return <>{children}</>;
}
