"""Voces de la tercera tanda (v6). python3 voz.py CARPETA_KOKORO CARPETA_SALIDA"""
import sys,re,subprocess,numpy as np,soundfile as sf,onnxruntime as rt
sys.path.insert(0,'/home/user/-ll/vendulanguages/herramientas'); sys.dont_write_bytecode=True
from kana import fonemas
from kokoro_onnx import Kokoro
m,out=sys.argv[1]+'/',sys.argv[2]+'/'; so=rt.SessionOptions(); so.intra_op_num_threads=4
K=Kokoro.from_session(rt.InferenceSession(m+'kokoro-v1.0.onnx',so,providers=['CPUExecutionProvider']),m+'voices-v1.0.bin')
ES,FR='es-419','fr-fr'
L={ # clave: texto o fonemas (con *), voz, velocidad, tono, idioma
# 1 · Wilmer habla inglés con palabras de aquí
'a1':('*ˈeɪ! tɾˈoʊ ɪt, pˈiʤon!','em_alex',1.0,1,'en-us'),'a2':('*pˈut jorsˈelf, flˈaɪ!','em_alex',.98,1,'en-us'),'a3':('*tˈu dˈadi mˈonki, wˈit ɡɾˈin banˈana?','em_alex',1.02,1,'en-us'),'a4':('*bˈaɪ, fˈiʃ!','em_alex',.9,1,'en-us'),
'a5':('What?','am_fenrir',.8,1,'en-us'),'a6':('*ˈeɪtʃəleɪ pitʃˈoʊn, pˈænə!','am_fenrir',.88,1,'en-us'),'a7':("Free money! Just sign here.",'am_fenrir',1.12,1,'en-us'),
# 2 · el cerebro
'b1':("Hey! What's your name?",'am_fenrir',1.0,1,'en-us'),'b2':('¡Nos hablaron en inglés!','if_sara',1.05,.97,ES),'b3':('¡Eso lo vimos en bachillerato!','if_sara',1.08,.97,ES),'b4':('Aquí solo dice:','ef_dora',1.0,.9,ES),'b5':('The pencil is red.','af_bella',.9,.94,'en-us'),
'b6':('¡Manda cualquier cosa!','if_sara',1.12,.97,ES),'b7':('Happy birthday!','af_heart',.95,1,'en-us'),'b8':('Thank you.','am_fenrir',.78,.97,'en-us'),'b9':("I'm Ana! And you?",'af_heart',.98,1,'en-us'),'bi':('¿Cómo nos llamamos?','pm_alex',1.08,1.06,ES),'b0':('¡Goooool!','if_sara',.72,.97,ES),'bg':('¡Goooool!','em_alex',.72,1,ES),'bh':('¡Goooool!','pm_alex',.72,1.06,ES),
# 3 · el gallo
'c1':('¡Quiquiriquí!','em_alex',.95,1.12,ES),'c2':('Cocorico !','ff_siwis+em_alex:.65',.9,1.1,FR),'c3':('コケコッコー！','jf_tebukuro',.9,1.05,'ja'),'c4':('*kˈɑk ə dˈudəl dˈu!','am_michael',.9,1.08,'en-us'),'c5':('¿Perdón?','em_alex',.9,1.1,ES)}
def tim(v):
    q=re.match(r'(\w+)\+(\w+):([\d.]+)',v); return v if not q else K.get_voice_style(q[1])*float(q[3])+K.get_voice_style(q[2])*(1-float(q[3]))
for k in (sys.argv[3].split(',') if len(sys.argv)>3 else L):
    t,v,s,to,l=L[k]; f=fonemas(t) if l=='ja' else t[1:] if t[0]=='*' else None; a,sr=K.create(f or t,voice=tim(v),speed=s/to,lang=l,is_phonemes=bool(f)); a=np.interp(np.arange(0,len(a)-1,to),np.arange(len(a)),a)
    z=np.where(np.abs(a)>.012)[0]; a=a[max(0,z[0]-300):z[-1]+900]; a=a/np.abs(a).max()*.9; sf.write(f'{out}{k}.wav',a,sr); print(k,round(len(a)/sr,2),flush=True)
