"""Render original, short English radio calls with Flite and a VHF-style mix. Run from the repository root.

python3 sound/mix.py          renders every clip and rewrites docs/lines.js
python3 sound/mix.py --bank   renders only the question-bank clips"""
import subprocess as sp, tempfile, json, os, sys
import numpy as np
from scipy import signal
import pathlib
os.chdir(pathlib.Path(__file__).resolve().parent.parent/'docs')
r=np.random.default_rng(93)
sr=24000
def blank(sec): return np.zeros(round(sec*sr))
def filterband(x,a,b):
 return signal.sosfilt(signal.butter(3,[a,b],fs=sr,btype='band',output='sos'),x)
def sound(x):
 return np.tanh(x/(.0001+np.quantile(abs(x),.983)))
def rx(text,vo,pitch,rise):
 with tempfile.NamedTemporaryFile(mode='w') as f:
  f.write(text);f.flush()
  data=sp.check_output(['ffmpeg','-loglevel','error','-f','lavfi','-i',f'flite=voice={vo}:textfile={f.name}','-ar',str(sr),'-f','f32le','-'])
 x=np.frombuffer(data,dtype='<f4').astype(float)
 bounds=np.where(abs(x)>.003)[0]
 x=x[max(0,bounds[0]-340):bounds[-1]+840]
 # Expressive cadence. Start high on the distress call, push through each phrase, taper at the end.
 u=np.linspace(0,1,len(x));pitchcurve=pitch*(1+rise*np.interp(u,[0,.22,.48,.72,1],[.03,1,-.22,.44,-.58]))
 phase=np.cumsum(pitchcurve)
 x=np.interp(phase[phase<len(x)],np.arange(len(x)),x)
 x=filterband(x,225,4420)
 x=x+.25*filterband(x,1450,3650)
 return sound(x)
def noise(sec,vol=1):
 z=blank(sec);return vol*filterband(r.normal(size=len(z)),410,6170)
def ping(hz,t):
 n=int(t*sr);return .155*np.hanning(n)*np.sin(np.arange(n)*hz*2*np.pi/sr)
def silence(t):return blank(t)
def tx(line):
 pre=np.r_[noise(.026,.34),ping(1340,.046),ping(1680,.033),noise(.04,.1)]
 post=np.r_[blank(.03),noise(.055,.20),ping(960,.044),noise(.022,.18)]
 a=filterband(line,270,3750)
 l=len(a);u=np.arange(l)/sr
 # Limit dynamics and mix in receiver noise, squelch and short fading.
 a=np.tanh(a*1.62)*(.74+.04*np.sin(72*u)+.035*np.sin(39*u))
 a+=np.r_[np.zeros(360),a[:-360]]*.11
 a+=noise(l/sr,.038)
 a+=.009*np.sin(np.pi*2*152*u)
 return np.clip(np.r_[pre,a,post],-.97,.97)
actors={'Ferry 7':'rms','Mira':'slt','Rescue 2':'awb'}
lines={}
def write(k,actor,subs,*script):
 parts=[]
 for p in script:
  if type(p) in (float,int):parts.append(blank(p))
  else:parts.append(rx(p[0],actors[actor],*p[1:]))
 buf=tx(np.concatenate(parts))
 sp.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-codec:a','libmp3lame','-b:a','72k',f'radio/{k}.mp3'],input=buf.astype('<f4').tobytes(),check=True)
 lines[k]=[actor,subs,round(len(buf)/sr,2)]
def short(k,actor,words,p=1.04,b=.09):
 write(k,actor,words,(words,p,b))
def campaign():
 """Every clip shipped before the question bank, in its original order."""
 write('mayday','Ferry 7','Mayday! Mayday! This is Ferry Seven. We’re taking on water!',('Mayday!',1.03,.15),.12,('Mayday!',1.12,.22),.22,('This is ferry seven.',1.06,.06),.13,("We're taking on water!",1.10,.13))
 write('launch','Mira','Copy, Seven. Hang on!',('Copy, seven.',1.02,.09),.1,('Hang on!',1.07,.16))
 write('night','Ferry 7','Mayday! Our lights are out. Can you hear me?',('Mayday!',1.07,.2),.19,('Our lights are out!',1.08,.09),.12,('Can you hear me?',1.08,.13))
 write('last','Ferry 7','Mayday! The breakwater is gone! Get us out of here!',('Mayday!',1.08,.2),.13,('The breakwater is gone!',1.07,.11),.18,('Get us out of here!',1.14,.12))
 short('ready','Mira','Hold tight. We see you.',1.075)
 short('up','Rescue 2','Raft! Upper lane!',1.02,.15)
 short('mid','Rescue 2','Raft! Middle lane!',1.04)
 short('low','Rescue 2','Raft! Lower lane!',1.06)
 short('reef','Mira','Reef ahead! Turn!',1.12,.14)
 short('rocks','Rescue 2','Rocks! Watch out!',1.04,.16)
 short('cell','Mira','Grab the power cell!')
 short('winch','Rescue 2','Line secure!')
 short('aboard','Mira','Got them! Keep moving!')
 short('safe','Rescue 2','Crew aboard!')
 short('miss','Ferry 7','Wait! Come back!',1.14,.16)
 short('close','Mira','Wave closing! Hit the boost!',1.11,.12)
 short('hit','Rescue 2','We took a hit!',1.08)
 short('charge','Mira','Boost ready!')
 short('bridge','Rescue 2','Link restored!')
 short('wrong','Mira','We lost the link!')
 short('storm','Mira','Brace for impact!',1.08,.13)
 short('final','Mira','Almost there! Go!',1.1,.14)
 short('win','Ferry 7','You made it! Thank you!',1.02,.1)
 short('fail','Mira','We lost contact. Come in, Rescue Two.')
 short('return','Mira','Return to port. We need another pass.')
 for i,line in enumerate(['We need a log collector. Which one?','Where do we index the logs?','Which app shows the dashboard?','Which service handles agent check-ins?','We need a network relay. Which output?','Which field does the time filter use?','One replica missing. What color is the cluster?','Where should the replica go?','Speed up indexing. Pick the refresh change.']):
  short('q'+str(i),'Mira',line,1.015,.055)

 for i, words in enumerate([
  'Which field type for the station code?', 'Which type for a full text report?', 'How do we map the time?',
  'Split this message into fields!', 'How do we turn text into a number?', 'Normalize the zone labels!',
  'Find the hottest readings!', 'Count events by zone!', 'Show the biggest count first!',
  'We need an exact term.', 'Search an analyzed message!', 'Which field can we group on?',
  'Who delivers the policy?', 'Find a route through the relay.', 'Where do the events go?',
  'How many rows for the winner?', 'Filter before counting!', 'We lost a primary. What color?'
 ]): short('q'+str(i+9),'Mira',words,1.05,.07)
 for i,words in enumerate([
  'Mayday! The fjord is freezing over!', 'Mayday! Ash is falling on the boats!', 'Mayday! The flood is rising!',
  'Mayday! We lost the convoy in the fog!', 'Mayday! The reef is closing in!', 'Mayday! The last ferry is trapped!'
 ]): write('alert'+str(i+3),'Ferry 7',words,('Mayday!',1.09,.19),.12,(words[8:],1.1,.14))
 short('ring','Mira','Hit the gold ring!')
 short('crate','Rescue 2','Supply crate! Grab it!')
 short('wall','Mira','Wave front! Boost now!',1.12,.15)
 short('ace','Mira','The whole coast is back online. Welcome home, Captain!')
 # Replays rotate challenge calls and use one voice clip per new question.
 extra=json.loads(pathlib.Path("alternate.js").read_text().split('const followUps=',1)[1].split('const extraKo',1)[0])
 assert len(extra)==54
 for i,row in enumerate(extra,27):
  short('q'+str(i),'Mira',row[7],1.025,.07)
 for i,(actor,first,tail) in enumerate([
  ('Ferry 7','Mayday! Mayday!','Our rafts are drifting! Pick us up!'),
  ('Rescue 2','Rocks ahead!','Use your boost. Break through the reef!'),
  ('Ferry 7','Help!','Get a line across! Wait for the gold ring!'),
  ('Rescue 2','Strong current!','Follow the drifting rafts.'),
  ('Mira','Squall coming in!','Line up with the rocks, then boost!'),
  ('Rescue 2','Winch ready!','Wait for gold, then pull them in!')
 ]):
  write('watch'+str(i),actor,first+' '+tail,(first,1.09,.14),.12,(tail,1.05,.1))
def bank():
 """One clip per call in bank.js, plus calls whose spoken line changed."""
 src=pathlib.Path('bank.js').read_text()
 rows=json.loads(src.split('const bankCalls=',1)[1].split('// end of bankCalls',1)[0])
 extra=json.loads(pathlib.Path("alternate.js").read_text().split('const followUps=',1)[1].split('const extraKo',1)[0])
 # Calls rewritten after release keep their ids and get a fresh clip.
 short('q5','Mira','Which field does the time filter use?',1.015,.055)
 for i in (32,54,59):
  short('q'+str(i),'Mira',extra[i-27][7],1.025,.07)
 for i,row in enumerate(rows,27+len(extra)):
  short('q'+str(i),'Mira',row['spoken'],1.025,.07)
if '--bank' in sys.argv:
 # Render only the bank clips and keep every other recorded line as it is.
 lines.update(json.loads(pathlib.Path('lines.js').read_text().split('=',1)[1].strip('; \n')))
else:
 campaign()
bank()
with open('lines.js','w') as file:file.write('const radioLines='+json.dumps(lines,indent=1)+';\n')