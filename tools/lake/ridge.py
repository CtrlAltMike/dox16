# Terrain past the Fremont cut. The far ridgeline subtends less than one degree.
from mapdata import *
from sources import get
def height(x,y):
 f=get(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/12/{x}/{y}.png',f'far-{x}-{y}.png')
 return np.asarray(Image.open(f)).astype('f')@np.float32([256,1,1/256])-32768
a=np.block([[height(i,j) for i in [654,655,656]] for j in [1428,1429]])
px=pixel*4
at=(o*np.array([1,-1])+math.pi*6378137)*k/px-np.array([654,1428])*256-.5
x,y=np.meshgrid(np.arange(-11720,-2184,32),np.arange(1000,7940,32))
z=map_coordinates(a,np.array([at[1]-y/px,at[0]+x/px]),order=1,mode='nearest')-5.25
grid=np.stack([x,y,z],-1)
quad=np.stack([p for p in (grid[:-1,:-1],grid[:-1,1:],grid[1:,1:],grid[1:,:-1])],axis=2).reshape(-1,4,3)
quad=quad[(quad[:,:,2].max(axis=1)>1)&(quad[:,0,1]/-quad[:,0,0]>.42)&(quad[:,0,1]/-quad[:,0,0]<.96)]
print(len(quad),quad[:,:,2].max())
quad.astype('f').tofile('ridge.bin')
