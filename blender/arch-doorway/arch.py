"""QYLAT arch doorway. python arch.py OUTDIR WIDTH HEIGHT SAMPLES FRAMES(e.g. 1,60 or 1-120) [BLEND]"""
import bpy, math, sys
out, W, H, spp, fr = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; C=bpy.context.collection
def nodes(name,rough):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links
    b=next(x for x in n if x.type=='BSDF_PRINCIPLED'); b.inputs['Roughness'].default_value=rough
    return m,n,l,b,n.new('ShaderNodeTexCoord')
def noise(n,l,tc,scale,detail,stretch=(1,1,1),rough=.55):
    mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=stretch
    t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale; t.inputs['Detail'].default_value=detail; t.inputs['Roughness'].default_value=rough
    l.new(tc.outputs['Object'],mp.inputs[0]); l.new(mp.outputs[0],t.inputs['Vector']); return t
def limewash():
    """Hand-trowelled limewash: cloudy colour, long shallow trowel marks, fine grain."""
    m,n,l,b,tc=nodes('Limewash',.92)
    ramp=n.new('ShaderNodeValToRGB'); e=ramp.color_ramp.elements
    e[0].position=.3; e[0].color=lin('#E6D3BE'); e[1].position=.68; e[1].color=lin('#F8EEDF')
    l.new(noise(n,l,tc,1.3,9,(1,1.5,1),.68).outputs[0],ramp.inputs[0]); l.new(ramp.outputs[0],b.inputs['Base Color'])
    prev=None
    for t,st,d in ((noise(n,l,tc,2.2,3,(1,2.4,1)),.5,.05),(noise(n,l,tc,11,6,(1,2,1),.6),.3,.012),(noise(n,l,tc,90,4),.22,.003)):
        bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=st; bp.inputs['Distance'].default_value=d
        l.new(t.outputs[0],bp.inputs['Height'])
        if prev: l.new(prev.outputs[0],bp.inputs['Normal'])
        prev=bp
    l.new(prev.outputs[0],b.inputs['Normal']); return m
def stone():
    """Honed limestone slabs with thin joints and a slight sheen."""
    m,n,l,b,tc=nodes('Limestone',.42)
    br=n.new('ShaderNodeTexBrick'); br.offset=.5
    for k,v in (('Scale',1),('Brick Width',.95),('Row Height',.62),('Mortar Size',.006),('Mortar Smooth',.3)): br.inputs[k].default_value=v
    br.inputs['Color1'].default_value=lin('#DCC8AF'); br.inputs['Color2'].default_value=lin('#CFB99F'); br.inputs['Mortar'].default_value=lin('#A39282')
    l.new(tc.outputs['Object'],br.inputs['Vector'])
    ns=noise(n,l,tc,5,10,(1,1,1),.7); mx=n.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='SOFT_LIGHT'; mx.inputs[0].default_value=.7
    l.new(br.outputs[0],mx.inputs[6]); l.new(ns.outputs[0],mx.inputs[7]); l.new(mx.outputs[2],b.inputs['Base Color'])
    bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.25; bp.inputs['Distance'].default_value=.01; bp.invert=True
    l.new(br.outputs[1],bp.inputs['Height']); l.new(bp.outputs[0],b.inputs['Normal']); return m
wallm=limewash(); floorm=stone()
R,SP=.8,1.7
def arch(r,base=0): return [(-r,base),(-r,SP)]+[(-r*math.cos(math.pi*i/128),SP+r*math.sin(math.pi*i/128)) for i in range(1,64)]+[(r,SP),(r,base)]
def hand(pts):
    n=len(pts)-1
    return [(x+.0035*math.sin(i/n*11)+.0015*math.sin(i/n*29+1),z+.003*math.sin(i/n*17+2)) for i,(x,z) in enumerate(pts)]
def edge(r):
    side=[(-r,-.5+ (SP+.5)*k/24) for k in range(24)]; top=[(-r*math.cos(math.pi*i/128),SP+r*math.sin(math.pi*i/128)) for i in range(129)]
    return hand(side+top+[(r,z) for _,z in reversed(side)])
def slab(name,loops,y0,y1,mat,bev=.035):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'
    cu.extrude=(y1-y0)/2-bev; cu.bevel_depth=bev; cu.bevel_resolution=4; cu.offset=-bev
    for pts in loops:
        sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1)
        for p,(x,z) in zip(sp.points,pts): p.co=(x,z,0,1)
        sp.use_cyclic_u=True
    o=bpy.data.objects.new(name,cu); o.rotation_euler=(math.pi/2,0,0); o.location=(0,(y0+y1)/2,0)
    cu.materials.append(mat); C.objects.link(o); return o
slab('Wall',[[(-7,-1),(7,-1),(7,8),(-7,8)],edge(R)],0,.24,wallm,.012)
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,-5.88,-.25)); f=bpy.context.object; f.name='Floor'; f.scale=(14,12.24,.5); bpy.ops.object.transform_apply(scale=True); f.data.materials.append(floorm)
# light: low peach sun from the left, lavender fill from the sky
def aim(o,p):
    from mathutils import Vector
    o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
sd=bpy.data.lights.new('Peach sun','SUN'); sd.energy=6.2; sd.color=lin('#FFDFC0')[:3]; sd.angle=math.radians(.7)
sun=bpy.data.objects.new('Peach sun',sd); C.objects.link(sun)
for frame,loc in ((1,(-6,-4.2,5.2)),(120,(-4.4,-4.6,5.4))):
    sun.location=loc; aim(sun,(0,0,1)); sun.keyframe_insert('rotation_euler',frame=frame)
w=bpy.data.worlds.new('Lavender'); S.world=w; w.use_nodes=True
bg=next(x for x in w.node_tree.nodes if x.type=='BACKGROUND'); bg.inputs[0].default_value=lin('#DDD4E2'); bg.inputs[1].default_value=.5
# palm shadow: fronds held off camera, between the sun and the wall
from mathutils import Vector
leaf=bpy.data.materials.new('Frond')
import random; random.seed(4)
def frond(origin,ang,length):
    v=[];fa=[]
    for i in range(26):
        t=i/25; x=length*t; z=-.55*length*t*t
        for s in (-1,1):
            L=.75*math.sin(math.pi*min(1,t*.9+.12))*random.uniform(.85,1.1); k=len(v)
            v+=[(x,0,z),(x+.1,0,z),(x+.42*L,0,z+s*L-.12*L)]; fa.append((k,k+1,k+2))
    me=bpy.data.meshes.new('Frond'); me.from_pydata(v,[],fa); me.materials.append(leaf)
    o=bpy.data.objects.new('Frond',me); o.location=origin; o.rotation_euler=(0,ang,0); C.objects.link(o)
    o.visible_camera=False; o.visible_diffuse=False
    for frame,a in ((1,-.03),(60,.035),(120,-.02)):
        o.rotation_euler=(0,ang+a,0); o.keyframe_insert('rotation_euler',frame=frame)
for ang,L in ((-.75,2.3),(-.15,2.6),(.45,2.5),(1.05,2.2)): frond((-4.9,-2.6,5.0),ang,L)
# camera: slow start, then a faster glide, straight through the opening
cd=bpy.data.cameras.new('Cam'); cd.sensor_fit='VERTICAL'; cd.angle=math.radians(55); cd.clip_start=.01
cam=bpy.data.objects.new('Cam',cd); C.objects.link(cam); S.camera=cam
N=102
for i in range(1,121):
    t=min(1,(i-1)/(N-1)); e=.18*t+.82*t**2.3
    cam.location=(.10*(1-e),-5.1+3.85*e,1.27); cam.rotation_euler=(math.pi/2,0,.02*(1-e)); 
    cam.keyframe_insert('location',frame=i); cam.keyframe_insert('rotation_euler',frame=i)
S.frame_start,S.frame_end=1,120; S.render.fps=30
S.render.engine='CYCLES'; S.cycles.device='CPU'; S.cycles.samples=spp; S.cycles.use_denoising=True; S.cycles.max_bounces=4
S.render.film_transparent=True; S.render.use_motion_blur=False; S.render.use_persistent_data=True
S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=.55
S.render.resolution_x,S.render.resolution_y,S.render.resolution_percentage=W,H,100
S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'
if len(sys.argv)>6: bpy.ops.wm.save_as_mainfile(filepath=sys.argv[6])
rng=range(int(fr.split('-')[0]),int(fr.split('-')[1])+1) if '-' in fr else [int(x) for x in fr.split(',')]
for i in rng:
    S.frame_set(i); S.render.filepath=f'{out}/{i:04d}.png'; bpy.ops.render.render(write_still=True)
