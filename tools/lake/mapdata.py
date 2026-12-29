import math,numpy as np,json
from pathlib import Path
from PIL import Image
from scipy.ndimage import map_coordinates
lat,lon=47.63913,-122.33070
def proj(lat,lon):
    return np.array([math.radians(lon),math.asinh(math.tan(math.radians(lat)))])*6378137
o=proj(lat,lon)
k=math.cos(math.radians(lat))
def coord(lat,lon):
    return (proj(lat,lon)-o)*k
def local(a):
    return (np.array(a)-o)*k
def getdata(name):
    for f in sorted(Path('.').glob(name+'-[0-9]*.json')):
        yield from json.load(open(f))['features']
terrain=np.block([[np.asarray(Image.open(f'{i}-{j}.png')).astype('f')@np.float32([256,1,1/256])-32768 for i in range(2622,2627)] for j in range(5717,5723)])
pixel=k*math.pi*2*6378137/(256*2**14)
offset=(o*np.array([1,-1])+math.pi*6378137)*k/pixel-np.array([2622,5717])*256-.5
def elevation(x,y):
    return map_coordinates(terrain,np.array([offset[1]-np.asarray(y)/pixel,offset[0]+np.asarray(x)/pixel]),order=1,mode='nearest')-5.25
def houses():
    for ft in getdata('bldg'):
        if ft['attributes']['BP99_TYPE'] not in ['BLD','U_C','OBS','MSC']:continue
        for ring in ft['geometry'].get('rings',[]):
            if len(ring)<4:continue
            a=local(ring[:-1]);x,y=a.mean(axis=0);h=(ft['attributes']['BP99_APEX'] or 0)*.3048-5.79
            yield a,x,y,h
def coast():
    for ft in getdata('shore'):
        if ft['attributes']['ELEV']==19:
            for line in ft['geometry']['paths']:yield local(line)
if __name__=='__main__':
 print('geo',o,pixel,offset)
 print('needle',coord(47.6204,-122.3491),'aurora',coord(47.64639,-122.34750),'gas',coord(47.646,-122.335))
 for a,x,y,h in houses():
    if abs(y)<22 and abs(x)<98 or h>180:print(round(x,1),round(y,1),round(h,1), 'size',np.ptp(a,axis=0).round(1))
 print('coast',[(len(a),a.min(0).round().astype(int).tolist(),a.max(0).round().astype(int).tolist()) for a in coast()])
