import { contextBridge, ipcRenderer } from 'electron';
const pedir = (que: string) => (...a: string[]) => ipcRenderer.invoke('aso', que, ...a);
/** Lo único que las páginas pueden pedirle a la computadora. Los tipos están en apps/web/src/lib/aso.d.ts. */
contextBridge.exposeInMainWorld('aso', { confirmar: pedir('confirmar'), pdf: pedir('pdf'), guardarCopia: pedir('guardarCopia'), abrirCopia: pedir('abrirCopia'), carpeta: pedir('carpeta'), guardarIA: pedir('guardarIA'), reintentar: pedir('reintentar') });
