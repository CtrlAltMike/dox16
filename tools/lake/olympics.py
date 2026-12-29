"""Skyline behind the Fremont Cut, including the Olympic Peninsula.
Run in output/lake/geo alongside ridge.py. Output is metres of projected
height at 1 km for each of four distance bands, nearest one first.
"""
from concurrent.futures import ThreadPoolExecutor
from math import pi
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates
from sources import get

level=10
size=2**level
earth=6371000.
lat,lon=np.radians([47.63913,-122.33070])
angle=np.arange(9200*8,10200*8)*(2*pi/(16384*8))
# Project great-circle samples into the same Mercator tiles as the near terrain.
dist=np.arange(6500.,112000.,80.)[:,None]
step=dist/earth
phi=np.arcsin(np.sin(lat)*np.cos(step)-np.cos(lat)*np.sin(step)*np.sin(angle))
lam=lon+np.arctan2(np.cos(angle)*np.sin(step)*np.cos(lat),np.cos(step)-np.sin(lat)*np.sin(phi))
x=size*(.5+lam/(2*pi))
y=size*(.5-np.arcsinh(np.tan(phi))/(2*pi))
west,north=int(x.min()),int(y.min())
cols=range(west,int(x.max())+1)
rows=range(north,int(y.max())+1)
def read(ij):
    i,j=ij
    tile=get(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{level}/{i}/{j}.png',f'olympics-{i}-{j}.png')
    return np.asarray(Image.open(tile)).astype('f')@np.float32([256,1,1/256])-32768
with ThreadPoolExecutor(4) as pool:
    tiles=iter(pool.map(read,[(i,j) for j in rows for i in cols]))
    terrain=np.block([[next(tiles) for i in cols] for j in rows])
elevation=map_coordinates(terrain,[(y-north)*256-.5,(x-west)*256-.5],order=1,mode='nearest')
# Standard terrestrial refraction. The lower ridges stay visible in front.
slope=(elevation-5.25-.87*dist**2/(2*earth))*1000/dist
ranges=[6500,17000,39000,67000,112000]
profile=np.stack([slope[(dist[:,0]>=lo)&(dist[:,0]<hi)].max(axis=0) for lo,hi in zip(ranges,ranges[1:])],axis=1)
print('Fremont Cut sightline, mrad',profile[4000],flush=True)
profile.astype('f').tofile('olympics.bin')
