# Packs photos/i-*.jpg into one picture per category (img/p-*.jpg) and lists them in photos.js. Run after adding a photo: python3 tools/sheets.py
import os,re,json,unicodedata
from PIL import Image,ImageOps
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
W,H,COLS=240,180,6
plain=lambda s:re.sub('[\u0300-\u036f’\']','',unicodedata.normalize('NFD',s.lower()))
cat='';have={}
for l in open('items.js',encoding='utf8').read().split('`')[1].split('\n'):
    if l.startswith('=='): cat=l[3:];continue
    if not l or l[0]=='#': continue
    f=l.split('|');i=f[6] if len(f)>6 else re.sub('[^a-z0-9]+','-',plain(f[0]))
    if os.path.exists(f'photos/i-{i}.jpg'): have.setdefault(cat,[]).append(i)
for c,ids in have.items():
    s=Image.new('RGB',(W*COLS,H*-(-len(ids)//COLS)),'white')
    for n,i in enumerate(ids): s.paste(ImageOps.fit(Image.open(f'photos/i-{i}.jpg').convert('RGB'),(W,H)),(n%COLS*W,n//COLS*H))
    s.save(f'img/p-{c}.jpg',quality=70,optimize=True,progressive=True)
open('photos.js','w').write('// Written by tools/sheets.py: the photos in each img/p-*.jpg sheet, six to a row.\nconst PHOTOS='+json.dumps({c:' '.join(v) for c,v in have.items()},indent=0)+';\n')
print(sum(map(len,have.values())),'photos')
