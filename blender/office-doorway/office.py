"""QYLAT office to arch. python office.py OUTDIR WIDTH HEIGHT SAMPLES FRAMES(e.g. 1,60 or 1-120) [BLEND]"""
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

import random; random.seed(7)
from mathutils import Vector
def flat(name,col,rough=.8,emit=None,strength=0,metal=0):
    m,n,l,b,tc=nodes(name,rough); b.inputs['Base Color'].default_value=lin(col); b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=lin(emit); b.inputs['Emission Strength'].default_value=strength
    return m
def speckle(name,c1,c2,scale,rough=.95,bump=.3):
    m,n,l,b,tc=nodes(name,rough); r=n.new('ShaderNodeValToRGB'); e=r.color_ramp.elements
    e[0].position=.35; e[0].color=lin(c1); e[1].position=.65; e[1].color=lin(c2); t=noise(n,l,tc,scale,6)
    l.new(t.outputs[0],r.inputs[0]); l.new(r.outputs[0],b.inputs['Base Color'])
    bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.004
    l.new(t.outputs[0],bp.inputs['Height']); l.new(bp.outputs[0],b.inputs['Normal']); return m
carpet=speckle('Carpet','#434B57','#5B6470',120); paint=speckle('Office paint','#7F8A98','#8A95A2',3,.8,.05)
tile=speckle('Ceiling tile','#98A2AE','#AAB3BD',60,.95,.4); fabric=speckle('Partition fabric','#4E5A6B','#5E6A7B',150)
desk=flat('Desk laminate','#8A8784',.45); black=flat('Black plastic','#1B1C1E',.45); steel=flat('Grey steel','#74777B',.35,metal=.7)
paper=flat('Paper','#D9D9D6'); mug=flat('Mug','#C9C4BB',.3)
off=flat('Screen off','#0B0D10',.18); on=flat('Screen on','#10151C',.3,'#7F9BB8',.55); lamp=flat('Ceiling panel','#E8EEF2',.6,'#BCD3EA',3.2)
def box(name,c,d,mat,bev=.008,rot=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c,rotation=(0,0,rot)); o=bpy.context.object; o.name=name; o.scale=d
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(mat)
    if bev: m=o.modifiers.new('b','BEVEL'); m.width=bev; m.segments=3
    return o
HW,HT,Y0=2.45,2.95,-11
# room: office wall with the limewash doorway set into it
slab('Office wall',[[(-4,-.3),(4,-.3),(4,4),(-4,4)],edge(R)],0,.22,paint,.01)
slab('Doorway lining',[edge(R+.001)+list(reversed(edge(R-.035)))],-.012,.26,wallm,.008)
box('Floor',(0,Y0/2+.12,-.25),(8,-Y0+.24,.5),carpet,0)
box('Ceiling',(0,Y0/2+.1,HT+.1),(8,-Y0+.3,.2),tile,0)
for sx in (-1,1): box('Side wall',(sx*(HW+.1),Y0/2+.1,HT/2),(.2,-Y0+.3,HT+.4),paint,0); box('Skirting',(sx*(HW-.01),Y0/2,.05),(.03,-Y0,.1),black,0)
box('Back wall',(0,Y0-.1,1.5),(8,.2,4),paint,0)
for i in range(18): box('Grid',(0,-.6*i-.3,HT),(5,.022,.012),steel,0)
for x in (-1.8,-1.2,-.6,0,.6,1.2,1.8): box('Grid',(x,Y0/2,HT),(.022,-Y0,.012),steel,0)
for y in (-2.7,-5.7,-8.7):
    for sx in (-1,1): box('Panel',(sx*.9,y,HT-.004),(.56,1.16,.02),lamp,0)
def chair(x,y,rot):
    p=bpy.data.objects.new('Chair',None); C.objects.link(p); parts=[]
    parts.append(box('Seat',(0,0,.47),(.48,.46,.08),black,.035)); parts.append(box('Back',(0,-.24,.83),(.44,.06,.52),black,.028))
    parts.append(box('Spine',(0,-.25,.55),(.06,.03,.2),black)); parts.append(box('Post',(0,0,.28),(.05,.05,.32),steel))
    for k in range(5):
        a=k*2*math.pi/5+.3; parts.append(box('Leg',(.15*math.cos(a),.15*math.sin(a),.09),(.3,.04,.03),black,.006,a))
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.032,location=(.29*math.cos(a),.29*math.sin(a),.032)); w=bpy.context.object; w.data.materials.append(black); parts.append(w)
    for sx in (-1,1): parts.append(box('Arm',(sx*.27,-.02,.68),(.05,.28,.03),black,.012)); parts.append(box('Armpost',(sx*.27,-.05,.57),(.03,.04,.2),black))
    for o in parts: o.parent=p
    p.location=(x,y,0); p.rotation_euler=(0,0,rot)
def station(sx,y,lit):
    cx=sx*(HW-.68); box('Desk',(cx,y,.73),(1.32,.72,.03),desk)
    box('Partition',(cx,y+.4,.68),(1.36,.045,1.24),fabric,.012); box('Desk side',(sx*(HW-1.33),y,.36),(.03,.66,.72),desk)
    for k,dx in enumerate((-.29,.27)):
        r=(-dx)*.45; m=on if (lit and k==0) else off
        box('Monitor',(cx+dx,y+.18,1.05),(.52,.03,.32),black,.008,r); box('Screen',(cx+dx-math.sin(-r)*.017,y+.18-.017,1.055),(.49,.003,.285),m,0,r)
        box('Stand',(cx+dx,y+.21,.84),(.05,.03,.2),black); box('Foot',(cx+dx,y+.19,.752),(.2,.15,.012),black)
    box('Keyboard',(cx,y-.14,.757),(.42,.13,.018),black,.005); box('Mouse',(cx+.3,y-.14,.76),(.06,.1,.028),black,.012)
    for k in range(5): box('Papers',(cx-.48+random.uniform(-.01,.01),y-.08,.748+k*.004),(.21,.297,.003),paper,0,random.uniform(-.12,.12))
    bpy.ops.mesh.primitive_cylinder_add(radius=.04,depth=.095,location=(cx+.46,y-.06,.795)); bpy.context.object.data.materials.append(mug)
for y,l1,l2 in ((-1.75,0,1),(-3.65,1,0),(-5.55,0,1),(-7.4,1,0)):
    station(-1,y,l1); station(1,y,l2)
    if y>-7: chair(-1.62,y-.62,random.uniform(-.15,.15)); chair(1.72,y-.6 if y!=-5.55 else y-.8,random.uniform(-.2,.2))
chair(.62,-5.05,-2.2)   # the one just left behind
# daylight only comes through the doorway
def aim(o,p): o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
sd=bpy.data.lights.new('Sun','SUN'); sd.energy=26; sd.color=lin('#FFCE9C')[:3]; sd.angle=math.radians(.6)
sun=bpy.data.objects.new('Sun',sd); C.objects.link(sun); sun.location=(1.1,6,3.15); aim(sun,(0,0,0))
ad=bpy.data.lights.new('Sky glow','AREA'); ad.shape='RECTANGLE'; ad.size=1.6; ad.size_y=2.4; ad.energy=95; ad.color=lin('#FFE4CC')[:3]
al=bpy.data.objects.new('Sky glow',ad); C.objects.link(al); al.location=(0,.55,1.3); aim(al,(0,-5,1.0)); al.visible_camera=False
w=bpy.data.worlds.new('Sky'); S.world=w; w.use_nodes=True
bg=next(x for x in w.node_tree.nodes if x.type=='BACKGROUND'); bg.inputs[0].default_value=lin('#E9DDE6'); bg.inputs[1].default_value=1.0
cd=bpy.data.cameras.new('Cam'); cd.sensor_fit='VERTICAL'; cd.angle=math.radians(55); cd.clip_start=.01
cam=bpy.data.objects.new('Cam',cd); C.objects.link(cam); S.camera=cam; cam.location=(-.12,-8.0,1.45); cam.rotation_euler=(math.pi/2-.02,0,-.015)
S.render.engine='CYCLES'; S.cycles.device='CPU'; S.cycles.samples=spp; S.cycles.use_denoising=True; S.cycles.max_bounces=5; S.cycles.sample_clamp_indirect=4
S.render.film_transparent=True; S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=.3
S.render.resolution_x,S.render.resolution_y,S.render.resolution_percentage=W,H,100
S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'
if len(sys.argv)>6: bpy.ops.wm.save_as_mainfile(filepath=sys.argv[6])
S.render.filepath=f'{out}/office.png'; bpy.ops.render.render(write_still=True)
