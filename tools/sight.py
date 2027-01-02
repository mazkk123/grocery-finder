"""Builds lib/sight.json, which tells the photo reader what each grocery in items.js looks like.

pip install onnxruntime "tokenizers<1" numpy
python3 -I tools/sight.py text_model.onnx tokenizer.json

Both files come from huggingface.co/onnx-community/siglip2-base-patch16-224-ONNX (the
unquantised text model: the small one is less accurate). Run it again when groceries change.
"""
import base64, json, pathlib, subprocess, sys
import numpy as np, onnxruntime as ort
from tokenizers import Tokenizer
D = pathlib.Path(__file__).resolve().parent.parent
JS = "const fs=require('fs'),vm=require('vm'),c=vm.createContext({module:{exports:{}},Date,Math});vm.runInContext(['items','data','nutrition','logic'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\\n')+';globalThis.X=module.exports',c);console.log(JSON.stringify(c.X.ITEMS.map(i=>[i.id,i.n])))"
items = json.loads(subprocess.check_output(['node', '-e', JS], cwd=D))
# Things that are in a kitchen photo but are not groceries.
NOT = ['an empty fridge shelf', 'a wall', 'a kitchen table', 'a person', 'a hand', 'a plastic food container', 'a white surface', 'a kitchen worktop', 'a plate', 'a blurry photo', 'a glass shelf', 'a bowl of leftovers', 'a carrier bag', 'a fridge door', 'a cupboard', 'a floor', 'a cooker']
# Often guessed wrongly for a bag, a bottle of milk or a tub, so they need to be a clearer match.
LESS = ['baby-formula', 'baby-food', 'cling-film', 'kitchen-foil', 'bin-bags', 'goat-meat', 'goats-milk', 'lactose-free-milk', 'cat-food', 'dog-food', 'bleach', 'washup', 'washing-powder', 'dishwasher-tablets', 'dairy-free-yoghurt', 'light-bulbs', 'vitamins', 'cat-litter', 'surface-cleaner', 'coffee-beans']
# Hard to tell apart in a photo of a full fridge, so their chances are added up.
SAME = [['milk', 'whole-milk', 'skimmed-milk', 'lactose-free-milk', 'goats-milk'], ['yoghurt', 'greek-yoghurt', 'natural-yoghurt', 'cottage-cheese', 'soured-cream', 'cream-cheese', 'creme-fraiche', 'dairy-free-yoghurt'], ['still-water', 'sparkling-water'], ['oranges', 'easy-peelers'], ['bread', 'wholemeal-bread', 'bread-rolls'], ['grated-cheese', 'cheddar', 'mozzarella'], ['juice', 'apple-juice', 'smoothie'], ['salad-leaves', 'rocket', 'lettuce', 'kale', 'spinach'], ['butter', 'spreadable-butter', 'margarine'], ['gherkins', 'olives', 'pickled-onions'], ['tomatoes', 'cherry-tomatoes'], ['coffee', 'ground-coffee', 'coffee-beans'], ['potatoes', 'baby-potatoes']]
tk = Tokenizer.from_file(sys.argv[2]); tk.enable_padding(length=64, pad_id=0); tk.enable_truncation(64)
net = ort.InferenceSession(sys.argv[1])
unit = lambda a: a / np.linalg.norm(a, axis=1, keepdims=True)
def text(l):
    out = []
    for a in range(0, len(l), 64):
        ids = np.array([e.ids for e in tk.encode_batch([s.lower() for s in l[a:a + 64]])], dtype=np.int64)
        out.append(net.run(['pooler_output'], {'input_ids': ids})[0])
    return unit(np.concatenate(out))
names = [n.replace('’', "'") for _, n in items]
e = unit(sum(text([t.format(n) for n in names]) for t in ('a photo of {}.', '{}', 'a pack of {}.')))
e = np.concatenate([e, text([f'a photo of {n}.' for n in NOT])])
scale = float(np.abs(e).max() / 127)
q = np.round(e / scale).astype(np.int8)
(D / 'lib/sight.json').write_text(json.dumps({'ids': [i for i, _ in items], 'not': len(NOT), 'less': LESS, 'same': SAME, 'scale': scale, 'b64': base64.b64encode(q.tobytes()).decode()}))
print(len(items), 'groceries')
