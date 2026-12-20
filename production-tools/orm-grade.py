"""python production-tools/orm-grade.py source.jpg references/ output/
Requires numpy, Pillow, scikit-image. References 01.jpg ... 20.jpg in ORM order.
Input files must be rights-cleared sRGB photos. No source pixels are published.
"""
import numpy as np
from PIL import Image,ImageOps
from skimage.color import rgb2lab,lab2rgb
from pathlib import Path
import sys,hashlib,json

def read(path):
    img=ImageOps.exif_transpose(Image.open(path)).convert('RGB')
    img.thumbnail((640,640))
    return np.asarray(img,dtype=float).reshape(-1,3)/255

def weights(L):
    w=np.exp(-.5*((L[:,None]-[17,50,83])/19)**2)
    return w/w.sum(axis=1,keepdims=True)

def root(m,p=.5):
    d,v=np.linalg.eigh(m)
    return (v*np.maximum(d,.001)**p)@v.T

def stats(x,w):
    w=w/w.sum()
    mu=w@x
    y=x-mu
    return mu,(y.T*w)@y+np.eye(2)*.25

def bake(src,ref):
    b,g,r=np.mgrid[0:1:33j,0:1:33j,0:1:33j].reshape(3,-1)
    rgb=np.stack([r,g,b],axis=1)
    grid=rgb2lab(rgb)
    out=grid.copy()
    q=np.linspace(0,1,257)
    l,idx=np.unique(np.quantile(src[:,0],q),return_index=True)
    target=np.interp(grid[:,0],l,np.quantile(ref[:,0],q)[idx])
    strength=.4 if ref[:,0].mean()>62 else .65
    out[:,0]+=strength*(target-out[:,0])
    sw,rw,gw=[weights(t[:,0]) for t in (src,ref,grid)]
    chroma=np.zeros_like(grid[:,1:])
    for j in range(3):
        m,A=stats(src[:,1:],sw[:,j])
        n,B=stats(ref[:,1:],rw[:,j])
        h=root(A)
        inv=root(A,-.5)
        transform=inv@root(h@B@h)@inv
        chroma+=gw[:,j,None]*((grid[:,1:]-m)@transform+n)
    cb=128+255*(-.168736*r-.331264*g+.5*b)
    cr=128+255*(.5*r-.418688*g-.081312*b)
    skin=np.clip(2-((cb-102)/23)**2-((cr-153)/22)**2,0,1)[:,None]
    out[:,1:]=chroma*(1-.45*skin)+grid[:,1:]*(.45*skin)
    table=lab2rgb(out)
    assert table.shape==(35937,3) and np.isfinite(table).all()
    return table

if __name__=='__main__':
    source,refs,dest=map(Path,sys.argv[1:])
    paths=[refs/f'{i:02}.jpg' for i in range(1,21)]
    for p in [source,*paths]:
        if not p.is_file(): raise FileNotFoundError(p)
    dest.mkdir(parents=True,exist_ok=True)
    plate=ImageOps.fit(ImageOps.exif_transpose(Image.open(source)).convert('RGB'),(1080,1920))
    plate.save(dest/'plate.jpg',quality=95)
    src=rgb2lab(np.asarray(plate.resize((360,640)),dtype=float).reshape(-1,3)/255)
    from PIL import ImageFilter
    y,x=np.ogrid[-1:1:1920j,-1:1:1080j]
    vignette=1-.055*(x*x+y*y)
    grain=np.random.default_rng(42).normal(0,1.15,(1920,1080))
    manifest={}
    for path in paths:
        lut=bake(src,rgb2lab(read(path)))
        graded=plate.filter(ImageFilter.Color3DLUT(33,lut.ravel().tolist()))
        pixels=np.asarray(graded)*vignette[:,:,None]+grain[:,:,None]
        Image.fromarray(np.clip(pixels,0,255).astype('uint8')).save(dest/(path.stem+'.jpg'),quality=94)
        np.savetxt(dest/(path.stem+'.cube'),lut,fmt='%.7f',header='LUT_3D_SIZE 33',comments='')
        manifest[path.name]=hashlib.sha256(path.read_bytes()).hexdigest()
    manifest['source']=hashlib.sha256(source.read_bytes()).hexdigest()
    (dest/'sources.json').write_text(json.dumps(manifest,indent=2))
