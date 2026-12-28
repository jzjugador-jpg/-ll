import { redirect } from 'next/navigation';
import { enEscritorio } from '@aso/shared';
import { registroAbierto } from '@/servicios/acceso';
import { sesion } from '@/lib/sesion';
export default async function Inicio() { redirect((await sesion()) ? '/hoy' : enEscritorio() ? '/entrar' : (await registroAbierto()) && process.env.REGISTRO !== 'abierto' ? '/registro' : '/entrar'); }
