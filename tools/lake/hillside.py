"""Compile the Eastlake blocks between the foreground street and the sky band."""
import json
from mapdata import houses, elevation, np
from shapely.geometry import Polygon
plans=[]
for a,x,y,h in houses():
    # Fairview itself has individual homes and the family's original dock.
    if not (88 < x < 405 and abs(y) < 510):continue
    ring=Polygon(a)
    if ring.area < 23 or not ring.is_valid or np.ptp(a,axis=0).max()>140:continue
    if abs(y-10.5)<65 and a[:,0].min()<103:continue
    if a[:,0].min()<84:continue
    ground=elevation([x],[y])[0]
    if h<ground+2:continue
    # Register to the model's Fairview curb, 12 m shoreward of the GIS origin.
    # Coordinates in decimetres. Keep height relative to grade for the sloped mesh.
    p=np.array(ring.simplify(.45).exterior.coords[:-1])
    vertices=np.column_stack([10.5-p[:,1],-12-p[:,0]])
    plans.append([round((h-ground)*10),*np.rint(vertices.ravel()*10).astype(int).tolist()])
print(json.dumps(plans,separators=(',',':')))
