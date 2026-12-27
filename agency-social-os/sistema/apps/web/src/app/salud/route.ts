import { sql } from 'drizzle-orm';
import { enSistema } from '@aso/db';
export const dynamic = 'force-dynamic';
export async function GET() { try { await enSistema(tx => tx.execute(sql`select 1`)); return Response.json({ ok: true }); } catch { return Response.json({ ok: false }, { status: 503 }); } }
