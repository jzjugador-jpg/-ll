"""Zip con solo lo que ha cambiado desde un commit: python3 novedades.py <commit> salida.zip"""
import subprocess, sys, zipfile
from pathlib import Path
R = Path(__file__).resolve().parent.parent; desde, sal = sys.argv[1:3]
git = lambda *a: subprocess.run(['git', '-C', str(R), '-c', 'core.quotepath=off', *a], capture_output=True, text=True, check=True).stdout.split('\n')
FUERA = ('biblioteca/blender/', 'biblioteca/_fuente/', 'biblioteca/voces', 'biblioteca/novedades')
L = [f for f in git('diff', '--name-only', '--diff-filter=d', desde, 'HEAD', '--', 'biblioteca') if f and not f.startswith(FUERA)]
with zipfile.ZipFile(sal, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for f in L: z.write(R / f, f)
print(len(L), 'archivos,', round(Path(sal).stat().st_size / 1e6, 1), 'MB')
borrados = [f for f in git('diff', '--name-only', '--diff-filter=D', desde, 'HEAD', '--', 'biblioteca') if f]
if borrados: print('Ya no hacen falta:', *borrados, sep='\n  ')
