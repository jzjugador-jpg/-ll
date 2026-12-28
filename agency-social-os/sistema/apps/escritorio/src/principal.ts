/** Ventana del programa: arranca el motor, muestra las páginas y ofrece lo que solo puede hacer la computadora. */
import { randomBytes } from 'node:crypto';
import { createWriteStream, existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { app, BrowserWindow, dialog, ipcMain, Menu, Notification, safeStorage, shell, utilityProcess, type IpcMainInvokeEvent, type MenuItemConstructorOptions, type UtilityProcess } from 'electron';
import type { AlMotor, DelMotor } from './motor.ts';

const NOMBRE = 'Agency Social OS', PUERTO = 47831, mac = process.platform === 'darwin';
// En Windows, fuera de la carpeta que se sincroniza entre equipos: aquí hay videos que pesan.
app.setPath('userData', process.env.ASO_DATOS || join(process.platform === 'win32' && process.env.LOCALAPPDATA ? process.env.LOCALAPPDATA : app.getPath('appData'), NOMBRE));
app.setAppUserModelId('com.agencysocialos.escritorio');
const casa = app.getPath('userData'), en = (...x: string[]) => join(casa, ...x), recursos = process.env.ASO_RECURSOS || process.resourcesPath, llave = randomBytes(32).toString('hex');
let ventana: BrowserWindow | null = null, motor: UtilityProcess | null = null, origen = '', saliendo = false, avisando: Notification[] = [];

// ---------- Motor ----------
function registro() { const r = en('registro.txt'); try { if (existsSync(r) && statSync(r).size > 2e6) renameSync(r, en('registro-anterior.txt')); } catch { /* otro programa lo tiene abierto */ } return createWriteStream(r, { flags: 'a' }); }
function encender(primero?: AlMotor) {
  mkdirSync(casa, { recursive: true }); const m = (motor = utilityProcess.fork(join(recursos, 'motor', 'motor.cjs'), [], { stdio: 'pipe', serviceName: NOMBRE })), log = registro();
  log.write(`\n--- ${new Date().toISOString()} ${app.getVersion()} ${process.platform} ${process.getSystemVersion()}\n`);
  m.stdout?.on('data', d => log.write(d)); m.stderr?.on('data', d => log.write(d));
  m.on('message', (x: DelMotor) => {
    if ('listo' in x) { origen = `http://127.0.0.1:${x.listo}`; void ventana?.loadURL(`${origen}/`); }
    if ('fallo' in x) pantalla(x.fallo);
    if ('aviso' in x) avisar(x.aviso);
  });
  m.on('exit', c => { log.end(); if (motor === m) { motor = null; if (!saliendo) pantalla(`El programa se detuvo (${c}).`); } });
  if (primero) m.postMessage(primero);
  return m;
}
const empezar = (m = encender()) => m.postMessage({ hacer: 'empezar', inicio: { datos: en('datos'), recursos, llave, puerto: PUERTO, ia: leerIA() } } satisfies AlMotor);
/** Espera una respuesta concreta del motor, o que se cierre. */
function pedir<R>(m: UtilityProcess, que: AlMotor, leer: (x: DelMotor) => R | undefined, ms = 0): Promise<R | null> {
  return new Promise(ok => {
    const fin = (r: R | null) => { m.off('message', oir); m.off('exit', irse); clearTimeout(t); ok(r); }, oir = (x: DelMotor) => { const r = leer(x); if (r !== undefined) fin(r); }, irse = () => fin(null), t = ms ? setTimeout(irse, ms) : undefined;
    m.on('message', oir); m.once('exit', irse); m.postMessage(que);
  });
}
async function apagar() { const m = motor; if (!m) return; motor = null; const salio = new Promise<void>(ok => m.once('exit', () => ok())); await pedir(m, { hacer: 'cerrar' }, x => ('cerrado' in x ? true : undefined), 12_000); await Promise.race([salio, new Promise(ok => setTimeout(ok, 1500))]); m.kill(); }

// ---------- Ventana ----------
const pantalla = (fallo = '') => void ventana?.loadFile(join(__dirname, 'abriendo.html'), fallo ? { query: { fallo } } : {}).catch(() => {});
const afuera = (u: string) => { if (/^(https?|mailto):/i.test(u)) void shell.openExternal(u); };
function abrirVentana() {
  let medidas: { width: number; height: number; x?: number; y?: number; grande?: boolean } = { width: 1280, height: 840, grande: true };
  try { medidas = JSON.parse(readFileSync(en('ventana.json'), 'utf8')); } catch { /* primera vez */ }
  const { grande, ...caja } = medidas, oculta = process.env.ASO_OCULTA === 'si';
  const v = (ventana = new BrowserWindow({ ...caja, minWidth: 380, minHeight: 560, show: false, title: NOMBRE, backgroundColor: '#f5f5f7', autoHideMenuBar: true, webPreferences: { preload: join(__dirname, 'puente.cjs'), contextIsolation: true, sandbox: true, spellcheck: false, ...(oculta && { backgroundThrottling: false }) } }));
  const s = v.webContents.session;
  s.webRequest.onBeforeSendHeaders({ urls: ['http://127.0.0.1/*'] }, (d, ok) => ok({ requestHeaders: origen && d.url.startsWith(`${origen}/`) ? { ...d.requestHeaders, 'x-aso-llave': llave } : d.requestHeaders }));
  s.setPermissionRequestHandler((_w, p, ok) => ok(p === 'clipboard-sanitized-write' || p === 'fullscreen'));
  s.on('will-download', (_e, i) => { if (!i.getSavePath()) i.setSaveDialogOptions({ title: 'Guardar', defaultPath: join(app.getPath('downloads'), i.getFilename()) }); });
  v.webContents.setWindowOpenHandler(({ url }) => { if (origen && url.startsWith(`${origen}/`)) void v.loadURL(url); else afuera(url); return { action: 'deny' }; });
  v.webContents.on('will-navigate', (e, url) => { if (url.startsWith(`${origen}/`) && origen) return; e.preventDefault(); afuera(url); });
  v.webContents.on('context-menu', (_e, p) => { const xs: MenuItemConstructorOptions[] = p.isEditable ? [{ role: 'cut', label: 'Cortar' }, { role: 'copy', label: 'Copiar' }, { role: 'paste', label: 'Pegar' }, { role: 'selectAll', label: 'Seleccionar todo' }] : p.selectionText.trim() ? [{ role: 'copy', label: 'Copiar' }] : []; if (xs.length) Menu.buildFromTemplate(xs).popup({ window: v }); });
  v.webContents.on('page-title-updated', e => e.preventDefault());
  v.once('ready-to-show', () => { if (oculta) return; if (grande) v.maximize(); v.show(); });
  v.on('close', () => { try { writeFileSync(en('ventana.json'), JSON.stringify({ ...v.getNormalBounds(), grande: v.isMaximized() })); } catch { /* no es importante */ } });
  v.on('closed', () => { ventana = null; });
  pantalla(); return v;
}
const mostrar = () => { if (!ventana) { abrirVentana(); if (origen && motor) void ventana!.loadURL(`${origen}/`); } if (ventana!.isMinimized()) ventana!.restore(); ventana!.show(); ventana!.focus(); };
function avisar({ titulo, cuerpo, ruta }: { titulo: string; cuerpo: string; ruta: string }) {
  if (!Notification.isSupported()) return; const n = new Notification({ title: titulo, body: cuerpo }); avisando = [...avisando.slice(-9), n];
  n.on('click', () => { mostrar(); if (origen) void ventana!.loadURL(origen + ruta); }); n.show();
}

// ---------- Lo que la página puede pedir ----------
const pedidos: Record<string, (...a: string[]) => Promise<unknown> | unknown> = {
  confirmar: async texto => (await dialog.showMessageBox(ventana!, { type: 'question', message: texto!, buttons: ['Sí', 'No'], defaultId: 0, cancelId: 1, noLink: true, title: NOMBRE })).response === 0,
  pdf: (ruta, nombre) => guardarPdf(ruta!, nombre!),
  guardarCopia: async () => {
    const { filePath } = await dialog.showSaveDialog(ventana!, { title: 'Guardar una copia', defaultPath: join(app.getPath('documents'), `Copia de ${NOMBRE} ${new Date().toLocaleDateString('sv')}.agencia`), filters: [{ name: `Copia de ${NOMBRE}`, extensions: ['agencia'] }] });
    if (!filePath || !motor) return { };
    const r = await pedir(motor, { hacer: 'copia', archivo: filePath }, x => ('copia' in x ? x.copia : undefined)); if (r !== true) return { error: 'No se pudo guardar la copia ahí. Revisa que la memoria esté conectada y tenga espacio, y prueba otra vez.' };
    shell.showItemInFolder(filePath); return { ok: `Copia guardada: ${filePath}` };
  },
  abrirCopia: async () => {
    const { filePaths: [archivo] } = await dialog.showOpenDialog(ventana!, { title: 'Abrir una copia', defaultPath: app.getPath('documents'), properties: ['openFile'], filters: [{ name: `Copia de ${NOMBRE}`, extensions: ['agencia'] }] }); if (!archivo) return {};
    const { response } = await dialog.showMessageBox(ventana!, { type: 'warning', title: NOMBRE, message: '¿Poner los datos de esta copia en lugar de los que tienes ahora?', detail: 'Lo que tienes ahora no se borra: queda guardado aparte, en la carpeta de tus datos.', buttons: ['Sí, abrir la copia', 'Cancelar'], defaultId: 1, cancelId: 1, noLink: true }); if (response) return {};
    pantalla(); await apagar(); origen = ''; const m = encender(), r = await pedir(m, { hacer: 'restaurar', archivo, datos: en('datos') }, x => ('restaurada' in x ? x.restaurada : undefined));
    if (r !== true) await dialog.showMessageBox(ventana!, { type: 'error', title: NOMBRE, message: r || 'No se pudo abrir la copia.', detail: 'Tus datos siguen como estaban.', buttons: ['Entendido'] });
    empezar(motor ?? encender()); return {};
  },
  carpeta: () => shell.openPath(casa),
  guardarIA: k => { if (k && !safeStorage.isEncryptionAvailable()) return { error: 'Esta computadora no puede guardar la llave de forma segura.' }; if (k) writeFileSync(en('ia.bin'), safeStorage.encryptString(k.trim())); else rmSync(en('ia.bin'), { force: true }); motor?.postMessage({ hacer: 'ia', llave: (k ?? '').trim() } satisfies AlMotor); return { ok: k ? 'Llave guardada' : 'Llave quitada' }; },
  reintentar: async () => { pantalla(); await apagar(); empezar(); }
};
const leerIA = () => { try { return safeStorage.decryptString(readFileSync(en('ia.bin'))); } catch { return ''; } };
/** Solo se atiende a las páginas propias, y desde el marco principal. */
const esNuestra = (e: IpcMainInvokeEvent) => { const u = e.senderFrame?.url ?? ''; return e.senderFrame === ventana?.webContents.mainFrame && ((!!origen && u.startsWith(`${origen}/`)) || u.startsWith('file:')); };
ipcMain.handle('aso', (e, que: string, ...a: unknown[]) => { const f = Object.hasOwn(pedidos, que) ? pedidos[que] : undefined; if (!f || !esNuestra(e)) throw new Error('No permitido'); return f(...a.map(String)); });

async function guardarPdf(ruta: string, nombre: string) {
  const u = new URL(ruta, origen); if (u.origin !== origen) return { error: 'No permitido' };
  const v = new BrowserWindow({ show: false, width: 1000, height: 1300, webPreferences: { sandbox: true } });
  try {
    await v.loadURL(u.href); await v.webContents.executeJavaScript(`document.documentElement.style.colorScheme='light';Promise.race([Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode().catch(()=>{}))]),new Promise(r=>setTimeout(r,8000))]).then(()=>true)`);
    const pdf = await v.webContents.printToPDF({ pageSize: 'Letter', printBackground: true, margins: { top: .5, bottom: .5, left: .5, right: .5 } }), limpio = nombre.replace(/\s*[<>:"/\\|?*\u0000-\u001f]+\s*/g, ' - ').trim() || 'Documento';
    const { filePath } = await dialog.showSaveDialog(ventana!, { title: 'Guardar PDF', defaultPath: join(app.getPath('documents'), `${limpio}.pdf`), filters: [{ name: 'PDF', extensions: ['pdf'] }] }); if (!filePath) return {};
    await writeFile(filePath, pdf); shell.showItemInFolder(filePath); return { ok: 'PDF guardado' };
  } catch (e) { console.error(e); return { error: 'No se pudo guardar el PDF. Si lo tienes abierto, ciérralo y prueba otra vez.' }; } finally { v.destroy(); }
}

// ---------- Menú y vida del programa ----------
const ir = (ruta: string) => { mostrar(); if (origen) void ventana!.loadURL(origen + ruta); };
const menu = () => Menu.buildFromTemplate([
  ...(mac ? [{ label: NOMBRE, submenu: [{ role: 'about', label: `Acerca de ${NOMBRE}` }, { type: 'separator' }, { role: 'hide', label: 'Ocultar' }, { type: 'separator' }, { role: 'quit', label: 'Salir' }] } satisfies MenuItemConstructorOptions] : []),
  { label: 'Archivo', submenu: [{ label: 'Inicio', click: () => ir('/hoy') }, { label: 'Crear publicación', accelerator: 'CmdOrCtrl+N', click: () => ir('/nueva') }, { type: 'separator' }, { label: 'Guardar una copia…', click: () => void (pedidos.guardarCopia!() as Promise<{ error?: string }>).then(r => r.error && dialog.showErrorBox(NOMBRE, r.error)) }, { label: 'Abrir una copia…', click: () => void pedidos.abrirCopia!() }, { label: 'Ver la carpeta de mis datos', click: () => void pedidos.carpeta!() }, { type: 'separator' }, mac ? { role: 'close', label: 'Cerrar ventana' } : { role: 'quit', label: 'Salir' }] },
  { label: 'Edición', submenu: [{ role: 'undo', label: 'Deshacer' }, { role: 'redo', label: 'Rehacer' }, { type: 'separator' }, { role: 'cut', label: 'Cortar' }, { role: 'copy', label: 'Copiar' }, { role: 'paste', label: 'Pegar' }, { role: 'selectAll', label: 'Seleccionar todo' }] },
  { label: 'Ver', submenu: [{ label: 'Volver', accelerator: mac ? 'Cmd+[' : 'Alt+Left', click: () => ventana?.webContents.navigationHistory.goBack() }, { role: 'reload', label: 'Actualizar' }, { type: 'separator' }, { role: 'zoomIn', label: 'Acercar' }, { role: 'zoomOut', label: 'Alejar' }, { role: 'resetZoom', label: 'Tamaño normal' }, { role: 'togglefullscreen', label: 'Pantalla completa' }] }
]);
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', mostrar); app.on('activate', mostrar);
  app.on('window-all-closed', () => { if (!mac) app.quit(); });
  app.on('before-quit', e => { if (saliendo) return; e.preventDefault(); saliendo = true; ventana?.hide(); void apagar().finally(() => app.exit(0)); });
  void app.whenReady().then(() => { Menu.setApplicationMenu(menu()); abrirVentana(); empezar(); });
}
