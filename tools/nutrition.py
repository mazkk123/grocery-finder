"""Builds nutrition.js from the UK Composition of Foods Integrated Dataset 2021 (Open Government Licence).
Usage: python3 -I tools/nutrition.py cofid.xlsx"""
import sys,os
import openpyxl
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
w=openpyxl.load_workbook(sys.argv[1],read_only=True)
def tab(n):
    r=list(w[n].iter_rows(values_only=True));return[str(c or '').strip() for c in r[0]],{str(x[0]).strip():x for x in r[3:] if x[0]}
P,I,V=tab('1.3 Proximates'),tab('1.4 Inorganics'),tab('1.5 Vitamins')
C=[(P,'Energy (kcal) (kcal)'),(P,'Fat (g)'),(P,'Satd FA /100g fd (g)'),(P,'Carbohydrate (g)'),(P,'Total sugars (g)'),(P,'AOAC fibre (g)'),(P,'Protein (g)'),(I,'Sodium (mg)'),
   (I,'Calcium (mg)'),(I,'Iron (mg)'),(I,'Potassium (mg)'),(I,'Magnesium (mg)'),(V,'Vitamin C (mg)'),(V,'Vitamin D (µg)'),(V,'Vitamin B12 (µg)'),(V,'Folate (µg)')]
def num(t,k,c):
    # Tr is a trace, counted as 0. N means it is there but not measured, so it stays blank.
    x=t[1].get(k);s=str(x[t[0].index(c)] if x else '').strip().strip('()[]')
    if s=='Tr':return 0
    try:return float(s)
    except ValueError:return None
out=[]
for l in open(D+'/tools/nutrition-map.txt',encoding='utf8'):
    if l[0]=='#' or not l.strip():continue
    i,code,g,lab=l.strip().split('|');assert code in P[1],(i,code)
    v=[num(t,code,c) for t,c in C]
    if v[7] is not None:v[7]=round(v[7]*2.5/1000,3)
    out.append('|'.join([i,g,lab,str(P[1][code][1]).strip(),','.join('' if x is None else f'{x:g}' for x in v)]))
open(D+'/nutrition.js','w',encoding='utf8').write('// Made by tools/nutrition.py. For each grocery: serving in grams, what that is, the food it is based on, then amounts in 100 g:\n// kcal, fat, saturates, carbohydrate, sugars, fibre, protein, salt (g); calcium, iron, potassium, magnesium, vitamin C (mg); vitamin D, B12, folate (µg). Blank means not measured.\nconst NUTR=`'+'\n'.join(out)+'`;\n')
print(len(out),'groceries')
