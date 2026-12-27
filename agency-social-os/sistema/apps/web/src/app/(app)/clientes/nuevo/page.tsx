import { redirect } from 'next/navigation';
import { puede } from '@aso/shared';
import { FichaCliente } from '@/componentes/ficha-cliente';
import { requerir } from '@/lib/sesion';
import { guardarCliente } from '../../../acciones';
export const metadata = { title: 'Crear cliente' };
const COLORES = ['#7a3b1d', '#0b5c74', '#b3123f', '#5b3fa8', '#1d6b3a', '#c2570c'];
export default async function Pagina() { const { ctx } = await requerir(); if (!puede(ctx.rol, 'clientes')) redirect('/clientes'); return <><div className="cab"><div><h1>Crear cliente</h1><p>Solo hacen falta el nombre y un tema. El resto lo completas cuando quieras.</p></div></div><FichaCliente nuevo accion={guardarCliente.bind(null, null)} v={{ nombre: '', rubro: '', color: COLORES[Math.floor(Date.now() / 1000) % COLORES.length]!, web: '', logo: null, contactoNombre: '', contactoEmail: '', contactoTel: '', razonSocial: '', rif: '', direccionFiscal: '', plan: 'Esencial', mensual: '', diaCobro: 1, retIva: 0, islr: '', redes: ['Instagram'], tono: '', persona: '', oferta: '', competidores: '', pilares: [], prohibidas: [], etiquetas: [] }} /></>; }
