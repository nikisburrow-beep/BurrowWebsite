import numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy import ndimage as nd
from skimage import measure
rng=np.random.default_rng(7)
R=60
W,H,D=int(15.6*R),int(5.1*R),int(2.7*R)
im=Image.new('L',(W,H),0);d=ImageDraw.Draw(im)
f=ImageFont.truetype('n.ttf',int(4.35*R))
adv=[d.textlength(c,font=f)*.985 for c in 'burrow'];x=(W-sum(adv))/2
base=H-int(.95*R)
for c,a in zip('burrow',adv): d.text((x,base),c,font=f,fill=255,anchor='ls');x+=a
g=np.array(im)>127
sd=(nd.distance_transform_edt(g)-nd.distance_transform_edt(~g))/R      # + inside
def noise(shape,scale,seed):
    r=np.random.default_rng(seed);s=[max(2,int(np.ceil(n/scale))+3) for n in shape]
    return nd.zoom(r.standard_normal(s).astype('f4'),[n/(k-1) for n,k in zip(shape,s)],order=2)[:shape[0],:shape[1],:shape[2]]
z=(np.arange(D)-D/2)/R;y=(H-np.arange(H))/R;xx=(np.arange(W)-W/2)/R
hz=.56
# letters: rounded extrusion
r=.36
q=np.maximum(r-sd,0)[...,None];zz=np.maximum(np.abs(z)-(hz-r),0)[None,None]
L=(r-np.sqrt(q**2+zz**2)).astype('f4')
# ground slab: rounded, wider than the word
bx=np.maximum(np.abs(xx)-6.95,0)[None,:,None];by=np.maximum(np.abs(y-.62)-.22,0)[:,None,None];bz=np.maximum(np.abs(z)-.62,0)[None,None]
S=(.38-np.sqrt(bx**2+by**2+bz**2)).astype('f4')
k=.34;h=np.clip(.5+.5*(L-S)/k,0,1);F=S+(L-S)*h+k*h*(1-h)
F+=.075*noise(F.shape,.62*R,1)+.034*noise(F.shape,.2*R,2)+.012*noise(F.shape,.07*R,3)
# burrow mouths in the ground
for cx,rx,ry in((-3.05,.34,.36),(3.62,.42,.42)):
    e=np.sqrt(((xx[None,:,None]-cx)/rx)**2+((y[:,None,None]-.62)/ry)**2)*min(rx,ry)-min(rx,ry)
    hole=np.maximum(e,(.0-z[None,None]))    # opens to the front
    F=np.minimum(F,hole.astype('f4'))
F=nd.gaussian_filter(F,1.0)
occ=(F>0).astype('f4');ao=nd.gaussian_filter(occ,.26*R/2)*.55+nd.gaussian_filter(occ,.11*R)*.45
F=np.pad(F,2,constant_values=-1)
v,t,n,_=measure.marching_cubes(F,0,step_size=2)
v-=2;vi=v.T
A=nd.map_coordinates(ao,vi,order=1,mode='nearest')
gr=[nd.map_coordinates(nd.gaussian_filter(F,3,order=o)[2:-2,2:-2,2:-2],vi,order=1,mode='nearest') for o in([1,0,0],[0,1,0],[0,0,1])]
N=-np.stack([gr[1],-gr[0],gr[2]],1);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
P=np.stack([v[:,1]/R-W/R/2,(H-v[:,0])/R,v[:,2]/R-D/R/2],1)
m=nd.map_coordinates(noise(occ.shape,.55*R,9),vi,order=1,mode='nearest')
fine=nd.map_coordinates(noise(occ.shape,.09*R,10),vi,order=1,mode='nearest')
P.astype('f4').tofile('p.bin');N.astype('f4').tofile('n.bin');A.astype('f4').tofile('a.bin');np.stack([m,fine],1).astype('f4').tofile('m.bin');t[:,::-1].astype('u4').copy().tofile('t.bin')
print(P.min(0),P.max(0),len(P),len(t),A.min(),A.max())
