"""Build Pip's original English dialogue with the bundled CMU Flite SLT voice.
Requires FFmpeg with the flite filter. No recorded system voices or network calls.
"""
import json
from pathlib import Path
import subprocess as sp
import tempfile

out = Path(__file__).resolve().parent.parent / 'docs' / 'field'
lines = [
    "Our weather towers have gone quiet. Fly over and check all three.",
    "The readings are all on one line. Can you pull out the temperature?",
    "The vault is frozen shut. Match each field to its type to unlock it.",
    "Where do we need the cooling crew? Check the heat alerts in Discover.",
    "A sandstorm took out the relay. Connect both lines, then test them.",
    "All nine readings are in! Let's take a closer look.",
    "It worked! Now we can compare the temperatures.",
    "Nine readings indexed. Let's find the hot spots!",
    "That's the spot. The cooling crew is on the way.",
    "We're back online! The desert team is safe.",
    "Watch out! The storm is closing in.",
    "Mission complete. One last check before we fly.",
    "We're losing power! Get those five stations back online, fast!",
    "The lights are back on! Every station is calling in."
]
with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp)/'voice.txt'
    for i, line in enumerate(lines):
        path.write_text(line)
        # Light high-pass and compression keep Pip intelligible over the game's soundtrack.
        effect = ('highpass=f=115,lowpass=f=6500,acompressor=threshold=0.12:ratio=2.4:attack=7:release=95,'
                  'volume=1.65,alimiter=limit=0.88:level=false,aresample=24000')
        sp.run(['ffmpeg','-nostdin','-loglevel','error','-y','-f','lavfi','-i',
                f'flite=voice=slt:textfile={path}','-af',effect,'-map_metadata','-1',
                '-c:a','libmp3lame','-b:a','80k',str(out/f'v{i}.mp3')], check=True)
(out/'voice.js').write_text('const fieldVoice='+json.dumps(lines,indent=2)+';\n')
