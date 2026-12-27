import { existsSync } from 'node:fs';
import { cerrarBd } from '@aso/db';
import { correosRegistrados, restablecerClave } from '../src/servicios/acceso.ts';
if (existsSync('../../.env')) process.loadEnvFile('../../.env');
const correo = process.argv[2]; if (!correo) { console.error('Uso: node scripts/clave.ts correo@ejemplo.com'); process.exit(1); }
const nueva = await restablecerClave(correo), otros = nueva ? [] : await correosRegistrados(); await cerrarBd();
console.log(nueva ? `Clave nueva: ${nueva}\nCámbiala en Ajustes al entrar.` : `No hay una cuenta con ese correo. Las que existen: ${otros.join(', ') || 'ninguna'}`);
