"""Compile a local metric scene from Seattle open data. x east, y north, z up from Lake Union."""
from mapdata import *
from shapely.ops import linemerge
from shapely.geometry import LineString,Polygon
import shapely as shp
rng=np.random.default_rng(223516)
ls=list(linemerge([LineString(a) for a in coast()]).geoms)
water=Polygon(list(ls[0].coords)+list(ls[1].coords)).buffer(0)
shp.prepare(water)
def ground(x,y):
    return np.where(shp.contains_xy(water,x,y),-.65,np.maximum(.83,elevation(x,y)))
def active(x,y):
    # Leave the modeled Fairview waterfront and Union Harbor in the foreground.
    return (np.hypot(x+16,y-14)>192)&((x<20)|(abs(y)>535)|(x>405))
def save(name,data):
    v=np.float32(data)
    print(name,v.shape,flush=True)
    assert np.all(np.isfinite(v))
    v.tofile(name+'.bin')
# Use finer terrain at the water's edge.
for i,(lo,hi,step) in enumerate([(0,1176,4),(1176,4200,12)]):
    x,y=np.meshgrid(np.arange(max(-2280,-hi),min(1810,hi),step),np.arange(max(-4200,-hi),min(3000,hi),step))
    grid=np.stack([x,y,ground(x,y)],-1)
    u,v=grid[:-1,:-1,0],grid[:-1,:-1,1]
    idx=(np.maximum(abs(u),abs(v))>=lo)&active(u,v)
    quad=np.stack([p[idx] for p in (grid[:-1,:-1],grid[:-1,1:],grid[1:,1:],grid[1:,:-1])],axis=1)
    save('land'+str(i),quad[quad[:,:,2].max(axis=1)>0])
# Actual building footprints. Heights are roof apex elevations in feet.
cnt=0
wall=[]
for a,x,y,h in houses():
    if not active(x,y) or np.hypot(x+1394,y+2073)<28:continue
    if np.ptp(a[:,0])>190 or np.ptp(a[:,1])>188:continue
    base=ground([x],[y])[0]
    if base<0:base=0
    if h<base+1.45:h=base+float(rng.uniform(4,8))
    gas=-343<x<-270 and 600<y<719
    colour=rng.random()
    if gas:colour=-1
    if base<1.1 and not gas and h>24 and y>-900:continue
    cnt+=1
    for (ax,ay),(bx,by) in zip(a,np.roll(a,-1,axis=0)):
        wall.append((ax,ay,bx,by,base,h,colour,cnt))
save('walls',wall)
print(cnt,'buildings')
# Scatter crowns inside the actual 2016 canopy polygons, using a distance-dependent sample rate.
polys=[]
for data in getdata('trees'):
    if data['attributes']['TC_CLASS']!='Tree Canopy':continue
    rings=data['geometry'].get('rings',[])
    for ring in rings:
        if len(ring)<4:continue
        a=local(ring)
        if a[0,0]<-2150 or a[0,1]<-2400 or a[0,1]>2320:continue
        if shp.is_ccw(shp.LinearRing(a)):continue
        p=Polygon(a)
        if p.area>3:polys.append(p)
print(len(polys),'crowngroups')
tree=shp.STRtree(polys)
x,y=np.meshgrid(np.arange(-2030,1410,4.8),np.arange(-2280,2220,4.8))
x=x.ravel()+rng.uniform(-2,2,x.size)
y=y.ravel()+rng.uniform(-2,2,y.size)
q=active(x,y)&~shp.contains_xy(water,x,y)
x=x[q];y=y[q]
idx=np.unique(tree.query(shp.points(x,y),predicate='within')[0])
x=x[idx];y=y[idx];z=ground(x,y)
c=rng.random(len(x))
r=rng.uniform(2.7,5.9,len(x))
h=r*rng.uniform(1.86,3.18,len(x))
h=np.where(c<.095,h*1.55,h)
save('trees',np.column_stack([x,y,z,h,r,c]))
# Join the berm to the lake. Keep the mouth of the ship canal open.
save('edge',np.vstack([np.column_stack([a[:-1],a[1:]]) for a in coast()]))
