import sys,numpy as np,soundfile as sf,json,onnxruntime as rt
from kokoro_onnx import Kokoro
m='/tmp/claude-0/s/402907063715/scratchpad/kok/'
so=rt.SessionOptions(); so.intra_op_num_threads=1
K=Kokoro.from_session(rt.InferenceSession(m+'kokoro-v1.0.onnx',so,providers=['CPUExecutionProvider']),m+'voices-v1.0.bin')
L={'w1':("I'm a chicken!",'am_fenrir',1.0,'en-us'),'w2':("I want a million pancakes!",'am_fenrir',1.12,'en-us'),'w3':("I want chicken, please.",'am_fenrir',1.0,'en-us'),'y1':("I'm the sun!",'af_heart',.95,'en-us'),
'g1':("I'm Gary. I'm your order.",'am_michael',1.0,'en-us'),'ch':("Chicken!",'am_fenrir',.9,'en-us'),'d1':("What?!",'af_bella',1.0,'en-us'),
'n1':("No pidió pollo. Es un pollo.",'em_alex',1.15,'es-419'),'n2':("Aquí, lo que dices en inglés, se cumple.",'em_alex',1.2,'es-419'),'n3':("Se fue la luz. ¿Qué dices?",'em_alex',1.15,'es-419'),'n4':("Por fin lo dice bien.",'em_alex',1.2,'es-419'),'n5':("¿Y tú, qué dirías?",'em_alex',1.1,'es-419')}
i,n=map(int,sys.argv[1].split('/'))
for k in list(L)[i::n]:
    t,v,s,l=L[k]; a,sr=K.create(t,voice=v,speed=s,lang=l); z=np.where(np.abs(a)>.012)[0]; a=a[max(0,z[0]-300):z[-1]+900]; a=a/np.abs(a).max()*.9; sf.write(f'v/{k}.wav',a,sr); print(k,round(len(a)/sr,2),flush=True)
