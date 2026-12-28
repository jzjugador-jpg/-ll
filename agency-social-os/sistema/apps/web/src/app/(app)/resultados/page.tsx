import { redirect } from 'next/navigation';
/** Los resultados viven en el espacio de cada cliente; esto mantiene los enlaces viejos. */
export default async function Pagina({ searchParams }: { searchParams: Promise<{ cliente?: string }> }) { const c = (await searchParams).cliente; redirect(/^[0-9a-f-]{36}$/.test(c ?? '') ? `/clientes/${c}/resultados` : '/clientes'); }
