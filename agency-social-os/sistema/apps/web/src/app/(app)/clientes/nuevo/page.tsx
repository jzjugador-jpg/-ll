import { redirect } from 'next/navigation';
import { enEscritorio, puede } from '@aso/shared';
import { FichaCliente } from '@/componentes/ficha-cliente';
import { requerir } from '@/lib/sesion';
import { guardarCliente } from '../../../acciones';
export const metadata = { title: 'Crear cliente' };
const COLORES = ['#c2410c', '#4338ca', '#0b5c94', '#0f766e', '#b3123f'];
export default async function Pagina() { const { ctx } = await requerir(); if (!puede(ctx.rol, 'clientes')) redirect('/clientes'); return <><div className="cab"><div><h1>Crear cliente</h1><p>Su nombre y un tema bastan para empezar.</p></div></div><FichaCliente nuevo local={enEscritorio()} accion={guardarCliente.bind(null, null)} v={{ nombre: '', rubro: '', color: COLORES[Math.floor(Date.now() / 1000) % COLORES.length]!, web: '', logo: null, contactoNombre: '', contactoEmail: '', contactoTel: '', razonSocial: '', rif: '', direccionFiscal: '', plan: 'Esencial', mensual: '', diaCobro: 1, retIva: 0, islr: '', redes: ['Instagram'], tono: '', persona: '', oferta: '', competidores: '', pilares: [], prohibidas: [], etiquetas: [] }} /></>; }
