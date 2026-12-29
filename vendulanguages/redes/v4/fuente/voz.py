"""Voces de los tres videos. python3 voz.py CARPETA_KOKORO CARPETA_SALIDA"""
import sys,re,subprocess,numpy as np,soundfile as sf,onnxruntime as rt
sys.path.insert(0,'/home/user/-ll/vendulanguages/herramientas'); sys.dont_write_bytecode=True
from kana import fonemas
from kokoro_onnx import Kokoro
m,out=sys.argv[1]+'/',sys.argv[2]+'/'; so=rt.SessionOptions(); so.intra_op_num_threads=4
K=Kokoro.from_session(rt.InferenceSession(m+'kokoro-v1.0.onnx',so,providers=['CPUExecutionProvider']),m+'voices-v1.0.bin')
ES,FR='es-419','fr-fr'
L={ # clave: texto o fonemas, voz, velocidad, tono, idioma
'a1':('*ɛstˈoɪ mˈuːi ɛmbˌɛɹəzˈɑːdoʊ.','am_fenrir',.95,1,'en-us'),'a2':('¿De cuántos meses?','if_sara',1.0,.95,ES),'a3':("No, no, no! Embarrassed!",'am_fenrir',1.1,1,'en-us'),'a4':('¡Felicidades! ¡Es, una arepa!','if_sara',.95,.95,ES),'a5':('*tiˈɛneɪ mˈiːs ˈoʊhoʊs.','am_fenrir',.92,1,'en-us'),'a6':('¡Mamá!','ef_dora',.8,1.22,ES),
'b1':("J'ai un chat dans la gorge.",'ff_siwis+pm_santa:.65',.95,.94,FR),'b2':('Come on. Spill the beans!','af_heart',.95,1,'en-us'),'b3':('ねこ の て も かりたい！','jf_tebukuro',.95,.9,'ja'),'b4':('くび を ながく して、 まって います。','jf_tebukuro',.95,.9,'ja'),
'b0':('¿Qué le pasa a este señor?','em_alex',1.2,1,ES),'b5':('¡Está ronco!','em_alex',1.15,1,ES),'b6':('¡Cuenta el secreto!','em_alex',1.15,1,ES),'b7':('¡Tiene demasiado trabajo!','em_alex',1.2,1,ES),'b8':('Esta no te la digo. Escríbela tú.','em_alex',1.15,1,ES),
'c1':('Anoche, alguien se comió la luna.','em_alex',.95,.93,ES),'c2':('Y esta mañana, en una panadería de París, apareció esto.','em_alex',1.03,.93,ES),'c3':('Hay tres testigos.','em_alex',.98,.93,ES),'c4':('Y estás tú. Que no hablas francés.','em_alex',.98,.93,ES),'c5':('Para salir de aquí, vas a tener que hablar.','em_alex',1.03,.93,ES),'c6':('Pero cuidado: lo que dices se cumple.','em_alex',1.03,.93,ES),'c7':('Cuatro idiomas. Un misterio en cada uno.','em_alex',1.03,.93,ES),'c8':('Ne me mange pas.','ff_siwis+af_nicole:.6',.8,1.02,FR)}
def tim(v):
    q=re.match(r'(\w+)\+(\w+):([\d.]+)',v); return v if not q else K.get_voice_style(q[1])*float(q[3])+K.get_voice_style(q[2])*(1-float(q[3]))
for k in (sys.argv[3].split(',') if len(sys.argv)>3 else L):
    t,v,s,to,l=L[k]; f=fonemas(t) if l=='ja' else t[1:] if t[0]=='*' else None; a,sr=K.create(f or t,voice=tim(v),speed=s/to,lang=l,is_phonemes=bool(f)); a=np.interp(np.arange(0,len(a)-1,to),np.arange(len(a)),a)
    z=np.where(np.abs(a)>.012)[0]; a=a[max(0,z[0]-300):z[-1]+900]; a=a/np.abs(a).max()*.9; sf.write(f'{out}{k}.wav',a,sr); print(k,round(len(a)/sr,2),flush=True)
