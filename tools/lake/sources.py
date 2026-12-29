from concurrent.futures import ThreadPoolExecutor
import json,requests,sys
from pathlib import Path
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry
src='https://services.arcgis.com/ZOyb2t4B0UYuYNYH/arcgis/rest/services/'
def get(url,file,**options):
    dst=Path(file)
    if not dst.exists():
        with requests.Session() as s:
            s.mount('https://',HTTPAdapter(max_retries=Retry(total=3,backoff_factor=1,status_forcelist=(429,500,502,503,504))))
            r=s.get(url,params=options,timeout=65)
            r.raise_for_status()
            if file.endswith('json') and 'error' in r.json():raise RuntimeError(str(r.json())[:300])
            dst.write_bytes(r.content)
    return dst
def height(tile):
    x,y=tile
    return get(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/14/{x}/{y}.png',f'{x}-{y}.png')
def city(name):
    svc={'bldg':'Building_Outline_2015','trees':'Tree_Canopy_2016','shore':'Shoreline','docks':'Docks_Piers_and_Floats'}[name]
    url=src+svc+'/FeatureServer/0'
    inf=json.loads(get(url,name+'-schema.json',f='json').read_bytes())
    print(name,inf['geometryType'],[i['name'] for i in inf['fields']][:12],flush=True)
    opts=dict(where='1=1',geometry='-122.361,47.601,-122.306,47.668' if name=='bldg' else '-122.357,47.616,-122.311,47.66',geometryType='esriGeometryEnvelope',inSR=4326,spatialRel='esriSpatialRelIntersects')
    count=requests.get(url+'/query',params=dict(opts,f='json',returnCountOnly='true'),timeout=30).json()['count']
    print(name,count,flush=True)
    fields={'bldg':'OBJECTID,BP99_TYPE,BP99_APEX','trees':'OBJECTID,TC_CLASS','shore':'*','docks':'*'}[name]
    n=0
    while n<count:
        f=get(url+'/query',f'{name}-{n}.json',**opts,outFields=fields,outSR=3857,orderByFields='OBJECTID',resultOffset=n,resultRecordCount=min(2000,inf['maxRecordCount']),maxAllowableOffset=2.2 if name=='trees' else .75,geometryPrecision=1,f='json')
        features=json.loads(f.read_bytes())['features']
        if not features:break
        n+=len(features)
        print(name,n,len(f.read_bytes()),features[0]['attributes'] if n==len(features) else '',flush=True)
    assert n==count
if __name__=='__main__':
    with ThreadPoolExecutor(4) as pool:
        jobs=[pool.submit(city,k) for k in sys.argv[1:]]
        t=list(pool.map(height,[(i,j) for i in range(2622,2627) for j in range(5717,5723)]))
        print(len(t),'tiles',flush=True)
        for j in jobs:j.result()
