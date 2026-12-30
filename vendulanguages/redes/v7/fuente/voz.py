"""Voz del video. python3 voz.py CARPETA_KOKORO CARPETA_SALIDA"""
import sys,numpy as np,soundfile as sf,onnxruntime as rt
from kokoro_onnx import Kokoro
m,out=sys.argv[1]+'/',sys.argv[2]+'/'; so=rt.SessionOptions(); so.intra_op_num_threads=4
K=Kokoro.from_session(rt.InferenceSession(m+'kokoro-v1.0.onnx',so,providers=['CPUExecutionProvider']),m+'voices-v1.0.bin')
L={'n1':'¡Esta aplicación me convirtió en gallina!','n2':'Y yo solo dije esto:','n3':'Lo que dices, ¡se cumple!','n4':'¡Y nevó!','n5':'¡Y apareció un caballo!','n6':'¡Y me abrazó el doctor!','n7':'En francés, soy una llave.','n8':'En japonés, ¡un paraguas!','n9':'Eliges tu pasaporte, y a dónde te vas.','n10':'Mándaselo al que puso: ¡inglés avanzado! en su currículum.'}
for k,t in L.items():
    a,sr=K.create(t,voice='em_alex',speed=1.12,lang='es-419'); z=np.where(np.abs(a)>.012)[0]; a=a[max(0,z[0]-200):z[-1]+900]; sf.write(out+k+'.wav',a/np.abs(a).max()*.9,sr); print(k,round(len(a)/sr,2))
