/**
 * Arma el programa: node armar.ts win | mac | linux [--carpeta]
 * Deja el instalador en salida/. Con --carpeta solo arma la carpeta del programa, sin instalador, para probar rápido.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync, chmodSync, lstatSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';
import { build as unir } from 'esbuild';
import { build as empacar, Platform, Arch, type Configuration } from 'electron-builder';

type Sis = 'win' | 'mac' | 'linux';
const sis = process.argv[2] as Sis, soloCarpeta = process.argv.includes('--carpeta'), aqui = dirname(fileURLToPath(import.meta.url)), raiz = join(aqui, '../..'), web = join(raiz, 'apps/web'), salida = join(aqui, 'salida'), rec = join(salida, `recursos-${sis}`);
if (!['win', 'mac', 'linux'].includes(sis)) { console.error('Uso: node armar.ts win | mac | linux [--carpeta]'); process.exit(1); }
const paso = (s: string) => console.log(`\n› ${s}`), exigir = createRequire(import.meta.url), VOZ = 'sherpa-onnx-nemo-fast-conformer-ctc-es-1424-int8';

/** Piezas de otros que viajan dentro del programa. Se comprueba que sean exactamente las que probamos. */
const FFMPEG = 'https://github.com/eugeneware/ffmpeg-static/releases/download/b6.1.1', NPM = (p: string) => `https://registry.npmjs.org/sherpa-onnx-${p}/-/sherpa-onnx-${p}-2.0.4.tgz`;
const PIEZAS = {
  'ffmpeg-win.gz': [`${FFMPEG}/ffmpeg-win32-x64.gz`, '8883a3dffbd0a16cf4ef95206ea05283f78908dbfb118f73c83f4951dcc06d77'], 'ffmpeg-mac.gz': [`${FFMPEG}/ffmpeg-darwin-arm64.gz`, '8923876afa8db5585022d7860ec7e589af192f441c56793971276d450ed3bbfa'], 'ffmpeg-linux.gz': [`${FFMPEG}/ffmpeg-linux-x64.gz`, 'bfe8a8fc511530457b528c48d77b5737527b504a3797a9bc4866aeca69c2dffa'], 'ffmpeg-LICENSE.txt': [`${FFMPEG}/win32-x64.LICENSE`, '8ceb4b9ee5adedde47b31e975c1d90c73ad27b6b165a1dcd80c7c545eb65b903'],
  'sherpa-win.tgz': [NPM('win-x64'), 'c06fd841b2b3c62b2c4f31b47a5262c4924d30872c2f4b6ba415f8cc40e44cee'], 'sherpa-mac.tgz': [NPM('darwin-arm64'), 'a282cf279c5e437dc66646508952131da7f98c791bdd7c73f7031dcc406c1be0'], 'sherpa-linux.tgz': [NPM('linux-x64'), '12ea991d3532b9f0780071e52d706ff744b3badacd54600652ea667e9a98c7ab'],
  'voz.tar.bz2': [`https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/${VOZ}.tar.bz2`, '75053ea480a95eb9df7831cf085e016dbde34fb99d017a85faec964bef395b6f']
} as const;
function pieza(n: keyof typeof PIEZAS) {
  const [url, sha] = PIEZAS[n], f = join(aqui, '.descargas', n); mkdirSync(dirname(f), { recursive: true });
  if (!existsSync(f)) { console.log(`  bajando ${n}`); execFileSync('curl', ['-fL', '--retry', '3', '-sS', '-o', `${f}.parte`, url], { stdio: 'inherit' }); cpSync(`${f}.parte`, f); rmSync(`${f}.parte`); }
  const h = createHash('sha256').update(readFileSync(f)).digest('hex'); if (h !== sha) { rmSync(f); throw new Error(`${n} no es la pieza esperada (${h})`); } return f;
}

paso('Páginas'); // Next arma una copia que lleva solo lo que usa
execFileSync(process.execPath, [exigir.resolve('next/dist/bin/next', { paths: [web] }), 'build'], { cwd: web, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, PARA: 'escritorio', NODE_ENV: 'production', NEXT_TELEMETRY_DISABLED: '1' } });
rmSync(rec, { recursive: true, force: true }); mkdirSync(rec, { recursive: true });
const origen = join(web, '.next-escritorio/standalone'), destino = join(rec, 'web'), dw = join(destino, 'apps/web');
cpSync(join(origen, 'apps/web/.next-escritorio'), join(dw, '.next-escritorio'), { recursive: true, filter: f => !f.includes(`.next-escritorio${'/'}node_modules`) && !f.endsWith('.map') });
cpSync(join(web, '.next-escritorio/static'), join(dw, '.next-escritorio/static'), { recursive: true }); cpSync(join(web, 'public'), join(dw, 'public'), { recursive: true });
writeFileSync(join(dw, 'config.json'), JSON.stringify((JSON.parse(readFileSync(join(web, '.next-escritorio/required-server-files.json'), 'utf8')) as { config: unknown }).config));

paso('Dependencias'); // pnpm usa accesos directos entre carpetas, que en Windows piden permisos: aquí quedan carpetas normales
const FUERA = /^(sharp|@img\/.+|detect-libc|semver)$/, puestos = new Map<string, string>();
const paquetes = (nm: string): string[] => readdirSync(nm).filter(x => !x.startsWith('.')).flatMap(x => (x.startsWith('@') ? readdirSync(join(nm, x)).map(y => `${x}/${y}`) : [x]));
for (const v of readdirSync(join(origen, 'node_modules/.pnpm'))) {
  const nm = join(origen, 'node_modules/.pnpm', v, 'node_modules'); if (v === 'node_modules' || !existsSync(nm)) continue;
  for (const p of paquetes(nm)) {
    const de = join(nm, p); if (lstatSync(de).isSymbolicLink() || FUERA.test(p)) continue;
    if (puestos.has(p)) throw new Error(`Dos versiones de ${p}: ${puestos.get(p)} y ${v}`);
    puestos.set(p, v); cpSync(de, join(destino, 'node_modules', p), { recursive: true, filter: f => !/\.(map|d\.ts)$/.test(f) });
  }
}
const alias = join(origen, 'apps/web/.next-escritorio/node_modules'); // nombres con huella que pone el empaquetador
for (const p of paquetes(alias)) { const real = realpathSync(join(alias, p)); cpSync(real, join(dw, '.next-escritorio/node_modules', p), { recursive: true, filter: f => !/\.(map|d\.ts)$/.test(f) }); }

paso('Motor');
const comun = { bundle: true, platform: 'node', format: 'cjs', target: 'node24', legalComments: 'none', logLevel: 'warning', absWorkingDir: aqui } as const;
await unir({ ...comun, entryPoints: ['src/motor.ts', 'src/proceso-video.ts'], outdir: join(rec, 'motor'), outExtension: { '.js': '.cjs' }, external: ['@electric-sql/pglite', 'sherpa-onnx-node', 'pg-native'], define: { 'import.meta.url': '__aqui' }, banner: { js: "const __aqui=require('node:url').pathToFileURL(__filename).href;" } });
const mod = (p: string) => join(rec, 'motor/node_modules', p), del = (p: string) => join(aqui, 'node_modules', p);
cpSync(realpathSync(del('@electric-sql/pglite')), mod('@electric-sql/pglite'), { recursive: true, filter: f => !/(\.map|\.d\.c?ts|\.tar\.gz|\/node_modules)$/.test(f.replaceAll('\\', '/')) && !/\/dist\/(contrib|live|node-postgres)/.test(f.replaceAll('\\', '/')) });
cpSync(realpathSync(del('sherpa-onnx-node')), mod('sherpa-onnx-node'), { recursive: true });
const nativo = { win: 'win-x64', mac: 'darwin-arm64', linux: 'linux-x64' }[sis]; mkdirSync(mod(`sherpa-onnx-${nativo}`), { recursive: true });
execFileSync('tar', ['-xzf', pieza(`sherpa-${sis}.tgz`), '-C', mod(`sherpa-onnx-${nativo}`), '--strip-components=1']);
cpSync(join(raiz, 'packages/db/migraciones'), join(rec, 'migraciones'), { recursive: true }); cpSync(join(aqui, 'recursos/fuentes'), join(rec, 'fuentes'), { recursive: true });

paso('Video y voz');
const ff = join(rec, 'medios', sis === 'win' ? 'ffmpeg.exe' : 'ffmpeg'); mkdirSync(dirname(ff)); writeFileSync(ff, gunzipSync(readFileSync(pieza(`ffmpeg-${sis}.gz`)))); chmodSync(ff, 0o755);
mkdirSync(join(rec, 'voz')); execFileSync('tar', ['-xjf', pieza('voz.tar.bz2'), '-C', join(rec, 'voz'), '--strip-components=2', '--exclude=*test_wavs*']);
cpSync(join(aqui, 'recursos/licencias.txt'), join(rec, 'licencias.txt')); cpSync(pieza('ffmpeg-LICENSE.txt'), join(rec, 'medios/LICENCIA-FFMPEG.txt'));

paso('Ventana');
const dist = join(aqui, 'dist'); rmSync(dist, { recursive: true, force: true });
await unir({ ...comun, entryPoints: ['src/principal.ts', 'src/puente.ts'], outdir: dist, outExtension: { '.js': '.cjs' }, external: ['electron'], minify: true }); cpSync(join(aqui, 'src/abriendo.html'), join(dist, 'abriendo.html'));
const contar = (d: string): [number, number] => readdirSync(d, { withFileTypes: true, recursive: true }).filter(f => f.isFile()).reduce<[number, number]>(([n, b], f) => [n + 1, b + statSync(join(f.parentPath, f.name)).size], [0, 0]), [n, b] = contar(rec); console.log(`  ${n} archivos, ${Math.round(b / 1e6)} MB sin comprimir`);

paso('Programa');
const config: Configuration = {
  appId: 'com.agencysocialos.escritorio', productName: 'Agency Social OS', copyright: 'Agency Social OS', directories: { output: join('salida', sis), buildResources: 'icono' },
  extraMetadata: { name: 'agency-social-os' }, files: ['dist/principal.cjs', 'dist/puente.cjs', 'dist/abriendo.html', 'package.json'], asar: true, npmRebuild: false, compression: 'maximum', electronLanguages: ['es', 'es-419', 'es_419', 'en-US', 'en'], ...(process.env.ELECTRON_DIST && { electronDist: process.env.ELECTRON_DIST }),
  // electron-builder se salta las carpetas node_modules de los recursos: se copian aquí, tal cual quedaron armadas.
  afterPack: async c => { const r = sis === 'mac' ? join(c.appOutDir, 'Agency Social OS.app/Contents/Resources') : join(c.appOutDir, 'resources'); for (const x of readdirSync(rec)) cpSync(join(rec, x), join(r, x), { recursive: true }); },
  win: { target: 'nsis', icon: 'icono/icono.ico', legalTrademarks: '', artifactName: 'Instalar Agency Social OS.${ext}' },
  // Un doble clic: se instala para quien lo abre, sin pedir permisos de administrador, y al terminar se abre solo. Al desinstalar, los datos se quedan.
  nsis: { include: 'icono/instalador.nsh', oneClick: true, perMachine: false, createDesktopShortcut: 'always', createStartMenuShortcut: true, runAfterFinish: true, deleteAppDataOnUninstall: false, differentialPackage: false, installerIcon: 'icono/icono.ico', uninstallerIcon: 'icono/icono.ico', installerLanguages: ['es_ES'], language: '3082', uninstallDisplayName: 'Agency Social OS' },
  mac: { target: 'zip', icon: 'icono/icono.icns', category: 'public.app-category.business', identity: null, artifactName: 'Agency Social OS para Mac.${ext}' }, linux: { target: 'dir', icon: 'icono/icono.png', executableName: 'agency-social-os' }, publish: null
};
const arch = sis === 'mac' ? Arch.arm64 : Arch.x64, plat = { win: Platform.WINDOWS, mac: Platform.MAC, linux: Platform.LINUX }[sis];
const hechos = await empacar({ projectDir: aqui, targets: plat.createTarget(soloCarpeta || sis === 'linux' ? 'dir' : null, arch), config });
for (const f of hechos.filter(existsSync)) if (statSync(f).isFile()) console.log(`\n✓ ${relative(process.cwd(), f)}  ${(statSync(f).size / 1e6).toFixed(1)} MB  ${basename(f)}`);
