"""Prepare CC0 alternate cues for downloads; never write to the live gallery."""
import argparse
from array import array
import base64
from hashlib import sha256
import io
import json
from pathlib import Path
import sys
import wave
import zipfile

COMMIT = "8c3d81b9159d058c444f89d12d518276b0b09345"
PREFIX = "kenney-ui-audio-" + COMMIT + "/addons/kenney_ui_audio/"
SOURCE = "https://kenney.nl/assets/ui-audio"
MIRROR = "https://github.com/Calinou/kenney-ui-audio/tree/" + COMMIT
MAP = {
    "open":("switch2",1.08), "flip":("rollover1",1.25), "lock":("switch12",.90),
    "peek":("rollover2",.97), "hide":("rollover4",.80), "stamp":("switch7",.91),
    "pull":("rollover6",.73), "mute":("click4",.83), "back":("switch23",.87),
    "forth":("switch21",1.03), "ring":("rollover5",.72), "tick":("click5",1.16),
    "shred":("switch33",.69), "wind":("switch20",.76), "carbon":("switch22",.91),
    "saveVoice":("switch5",1.03), "lift":("mouseclick1",.88), "slot":("click2",1.09),
    "drop":("switch4",.88), "swipe":("rollover3",1.13), "shutter":("switch16",1.12),
    "star":("click3",1.15), "dim":("switch18",.75), "wake":("switch19",1.13),
}
p = argparse.ArgumentParser(description=__doc__)
p.add_argument("archive", type=Path)
p.add_argument("out", type=Path)
p.add_argument("--archive-sha256", required=True)
a = p.parse_args()
root = Path(__file__).resolve().parents[1]
out = a.out.resolve()
if out.is_relative_to(root):
    p.error("Staging must be outside the checkout")
archive = a.archive.read_bytes()
if sha256(archive).hexdigest() != a.archive_sha256:
    p.error("Audio source archive hash mismatch")
out.mkdir(parents=True)
manifest = {}

def pcm(data):
    x = array("h", (round(max(-.98,min(.98,v))*32767) for v in data))
    if sys.byteorder != "little":
        x.byteswap()
    return x.tobytes()

with zipfile.ZipFile(io.BytesIO(archive)) as z:
    credit = z.read(PREFIX+"LICENSE.txt")
    if b"Kenney Vleugels" not in credit or b"Creative Commons Zero" not in credit:
        raise ValueError("Original audio attribution missing")
    def render(file, speed, rate, gain):
        raw = z.read(PREFIX+file+".wav")
        with wave.open(io.BytesIO(raw), "rb") as w:
            n, hz = w.getnchannels(), w.getframerate()
            if w.getsampwidth() != 2 or n not in (1,2):
                raise ValueError(file)
            v = array("h",w.readframes(w.getnframes()))
            if sys.byteorder != "little":
                v.byteswap()
        mono = [sum(v[i:i+n])/n/32768 for i in range(0,len(v),n)]
        stride = hz*speed/rate
        size = min(int((len(mono)-1)/stride),int(.60*rate))
        if size < 32:
            raise ValueError("Invalid cue length")
        x = []
        for j in range(size):
            pos = j*stride
            i = int(pos)
            x.append(mono[i]+(mono[i+1]-mono[i])*(pos-i))
        peak = max(map(abs,x))
        if peak <= .001:
            raise ValueError("Silent cue")
        ramp = max(1,int(rate*.004))
        tail = max(1,int(rate*.018))
        return [v*gain/peak*min(1.0,i/ramp,(size-1-i)/tail) for i,v in enumerate(x)],sha256(raw).hexdigest()
    cues = {}
    hashes = {}
    for key,(file,speed) in MAP.items():
        x,digest=render(file,speed,32000,.56)
        data=pcm(x)
        cues[key]=base64.b64encode(data).decode("ascii")
        hashes[key]=sha256(data).hexdigest()
        manifest[key]={"file":file+".wav","source_sha256":digest,"seconds":len(x)/32000}
    # Four-bar 90 BPM rhythm assembled exclusively from the licensed source WAVs.
    rate=48000
    step=rate//3
    stereo=[0.0]*(step*32*2)
    rhythm=[("switch7",.52,.44),("switch16",1.1,.23),("click4",1.3,.12)]
    beats=[]
    for (file,speed,level),steps,pan in zip(rhythm,[(0,6,8,14,16,22,24,29),(2,6,10,14,18,22,26,30),range(1,32,2)],[-.12,.16,.24]):
        x,digest=render(file,speed,rate,level)
        beats.append({"file":file+".wav","source_sha256":digest})
        for start in steps:
            for j,v in enumerate(x):
                k=2*((start*step+j)%(len(stereo)//2))
                stereo[k]+=v*(1-pan)/2
                stereo[k+1]+=v*(1+pan)/2
    beat=out/"beat.wav"
    with wave.open(str(beat),"wb") as w:
        w.setparams((2,2,rate,0,"NONE",""))
        w.writeframes(pcm(stereo))
    hashes["beat.wav"]=sha256(beat.read_bytes()).hexdigest()
    (out/"KENNEY-CC0.txt").write_bytes(credit)
    manifest["beat"]={"bpm":90,"sources":beats}
    expected=set(json.loads((root/"tools/audio.json").read_text()))
    if set(cues)!=expected:
        raise ValueError("Candidate cue map does not match the required controls")
    (out/"cues.json").write_text(json.dumps(cues,sort_keys=True)+"\n")
    (out/"sha256.json").write_text(json.dumps(hashes,sort_keys=True)+"\n")
    (out/"AUDIO-PROVENANCE.json").write_text(json.dumps({"author":"Kenney Vleugels","license":"CC0-1.0","source":SOURCE,"mirror":MIRROR,"archive_sha256":a.archive_sha256,"map":manifest},indent=2)+"\n")
print(f"Verified {len(cues)} CC0 cues and one four-bar loop")
