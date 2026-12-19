"""Render the existing oscillator/noise cue design without sample downloads."""
import argparse
import base64
from hashlib import sha256
import json
from pathlib import Path
import wave
import synthesize as synth

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("output", type=Path, help="New directory outside the repository")
args = parser.parse_args()
output = args.output.resolve()
repo = Path(__file__).resolve().parents[1]
if output.is_relative_to(repo):
    parser.error("Use a staging directory outside the repository; demos must stay unchanged.")
output.mkdir(parents=True, exist_ok=False)
cues = {}
hashes = {}

def pcm16(data):
    return synth.np.clip(synth.np.floor(data * 32768), -32768, 32767).astype("<i2").tobytes()

def cue(name, samples):
    data = pcm16(samples)
    cues[name] = base64.b64encode(data).decode("ascii")
    hashes[name] = sha256(data).hexdigest()

def wav(path, samples, rate):
    # The cue data is captured above. Retain only the separately generated loop.
    if path.name != "beat.wav":
        return
    with wave.open(str(output / path.name), "wb") as f:
        f.setnchannels(samples.shape[1])
        f.setsampwidth(2)
        f.setframerate(rate)
        f.writeframes(pcm16(samples))

synth.make(render=cue)
synth.rng = synth.np.random.default_rng(872)
synth.make(writer=wav)
assert len(cues) >= 20
(output / "cues.json").write_text(json.dumps(cues, sort_keys=True) + "\n", encoding="utf-8")
hashes["beat.wav"] = sha256((output / "beat.wav").read_bytes()).hexdigest()
(output / "sha256.json").write_text(json.dumps(hashes, indent=2, sort_keys=True) + "\n", encoding="utf-8")
print(f"{len(cues)} original synthesized cues and one stereo loop. No recorded inputs.")
