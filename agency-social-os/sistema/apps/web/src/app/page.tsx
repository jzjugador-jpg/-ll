import { redirect } from 'next/navigation';
import { registroAbierto } from '@/servicios/acceso';
import { sesion } from '@/lib/sesion';
export default async function Inicio() { redirect((await sesion()) ? '/hoy' : (await registroAbierto()) && process.env.REGISTRO !== 'abierto' ? '/registro' : '/entrar'); }
