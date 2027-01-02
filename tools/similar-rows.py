# Picks UK products with label figures out of Open Food Facts (ODbL):
# huggingface.co/datasets/openfoodfacts/product-database, food.parquet, in this folder. Writes uk.json.
import pyarrow.parquet as pq,pyarrow.compute as pc,json,sys
from concurrent.futures import ProcessPoolExecutor
K={'energy-kcal':'kcal','fat':'fat','saturated-fat':'sat','carbohydrates':'carb','sugars':'sugar','fiber':'fibre','proteins':'prot','salt':'salt'}
def go(a):
    f=pq.ParquetFile('food.parquet');out=[];C=['code','product_name','brands','categories_tags','countries_tags','stores_tags','nutriments','quantity','unique_scans_n','last_modified_t','stores']
    for g in range(a,f.num_row_groups,4):
        t=f.read_row_group(g,columns=['countries_tags']).column(0).to_pylist()
        ix=[i for i,x in enumerate(t) if x and 'en:united-kingdom' in x]
        if not ix:continue
        for r in f.read_row_group(g,columns=C).take(ix).to_pylist():
            n={K[x['name']]:x['100g'] for x in r['nutriments'] or [] if x['name'] in K and x['100g'] is not None}
            if 'prot' not in n or 'kcal' not in n or not(r['stores_tags'] or r['brands']):continue
            nm={x['lang']:x['text'] for x in r['product_name'] or []};out.append([r['code'],nm.get('en') or nm.get('main'),r['brands'],r['categories_tags'],r['stores_tags'],r['stores'],{k:round(v,2) for k,v in n.items()},r['quantity'],r['unique_scans_n'] or 0,r['last_modified_t']])
    return out
if __name__=='__main__':
    with ProcessPoolExecutor(4) as p:o=sum(p.map(go,range(4)),[])
    json.dump(o,open('uk.json','w'));print(len(o))
