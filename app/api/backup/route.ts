import { NextResponse } from 'next/server';
import { backupStatus, restoreBackup } from '@/lib/db';
import { fail } from '@/lib/api';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function GET() {
  try {
    return NextResponse.json(await backupStatus());
  } catch (e) {
    return fail(e);
  }
}

export async function POST() {
  try {
    const db = await restoreBackup();
    if (!db) return NextResponse.json({ error: 'No hay copia de seguridad disponible' }, { status: 404 });
    return NextResponse.json({
      ok: true,
      counts: { clients: db.clients.length, invoices: db.invoices.length, promises: db.promises.length, actions: db.actions.length },
    });
  } catch (e) {
    return fail(e);
  }
}
