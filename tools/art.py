import bpy as b,math,random,os
from mathutils import Vector
random.seed(13)
root=os.path.abspath('public/assets/models/')
def clear():
 b.ops.object.select_all(action='SELECT');b.ops.object.delete()
 global mats
 mats={}
def node(n,p,parent=None):
 o=b.data.objects.new(n,None);b.context.collection.objects.link(o);o.location=p;o.parent=parent
 return o
def box(p,d,c,parent=None,r=0,bev=.035):
 b.ops.mesh.primitive_cube_add(size=1)
 o=b.context.object;o.dimensions=d;b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 o.location=p;o.parent=parent;o.rotation_euler.y=r
 if bev:
  m=o.modifiers.new('edges','BEVEL');m.width=min(min(d)*.3,bev);m.segments=2
 if c not in mats:
  m=b.data.materials.new(c);m.use_nodes=True;s=m.node_tree.nodes['Principled BSDF']
  col=[(v/255)**2.2 for v in bytes.fromhex(c[:6])]+[1]
  s.inputs['Base Color'].default_value=col
  if len(c)>6:s.inputs['Emission Color'].default_value=col;s.inputs['Emission Strength'].default_value=2
  mats[c]=m
 o.data.materials.append(mats[c]);return o
def export(n,anim=False):
 b.ops.export_scene.gltf(filepath=root+'/'+n+'.glb',export_apply=True,export_animations=anim,export_animation_mode='NLA_TRACKS',export_force_sampling=False)
dark='192434';steel='516174';lit='64ecff!'
# Local Z is up. Forward is negative Y.
from math import sin,cos,pi
def shell(parent,p,levels,c,N=12):
 verts=[];faces=[]
 for z,x,y in levels:
  for j in range(N):
   a=2*pi*(j+.5)/N;verts.append((x*sin(a),-y*cos(a),z))
 for j in range(len(levels)-1):
  for a in range(N):
   k=j*N+a;l=j*N+(a+1)%N;faces.append((k,l,l+N,k+N))
 faces.extend([tuple(reversed(range(N))),tuple(range(len(verts)-N,len(verts)))])
 me=b.data.meshes.new('plate');me.from_pydata(verts,[],faces);me.update()
 ob=b.data.objects.new('plate',me);b.context.collection.objects.link(ob);ob.parent=parent;ob.location=p
 if c not in mats:
  dummy=box((0,0,0),(.01,.01,.01),c);b.data.objects.remove(dummy,do_unlink=True)
 me.materials.append(mats[c]);return ob
def rod(parent,a,bp,r,c):
 u=Vector(a);v=Vector(bp);o=box((u+v)/2,(r,r,(v-u).length),c,parent,0,r*.24);o.rotation_euler=(v-u).to_track_quat('Z','Y').to_euler();return o
def hoop(parent,p,r,t,c):
 b.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=32,minor_segments=6)
 o=b.context.object;o.parent=parent;o.location=p;o.rotation_euler.x=pi/2;o.data.materials.append(mats[c])
def animate(i,rig):
 for k,n in enumerate('Idle Run Attack Block Skill_Q Skill_E Ult_Cast Hit Death'.split()):
  for j,o in enumerate(rig):
   for frame in range(0,25,2):
    u=frame/24;wave=sin(u*2*pi);stride=wave if k==1 else 0
    action=sin(pi*u)**2
    lift=min(1,u*2.3);lift=lift*lift*(3-2*lift)
    snap=max(0,min(1,(u-.68)*4));snap=snap*snap*(3-2*snap)
    power=lift-.8*snap
    die=lift if k==8 else 0
    guard=lift if k==3 else 0
    ult=power if k==6 else 0
    attack=action if k==2 else 0
    skill=action if k in (4,5) else 0
    hit=action if k==7 else 0
    a=-1 if j<9 else 1
    roll=0;pitch=0;turn=0
    if j==0:
     o.location.z=.923+(abs(stride)*.045 if k==1 else .009*wave if not k else 0)-.066*ult-.04*skill-.68*die
     o.keyframe_insert('location',frame=frame+1);pitch=-1.51*die;turn=.08*stride
    elif j==1:
     pitch=.055+.16*abs(stride)-.22*hit+.16*guard+.09*skill+(.21 if i in [1,3] else -.09)*ult
     turn=-.19*stride+(.54*wave if k==2 and i<2 else -.14*attack)+[.58,.06,.42,-.38,.28,-.18][i]*ult-.23*skill
    elif j==2:
     pitch=-.045-.11*abs(stride)+.1*hit+.27*(1-snap)*ult-.14*snap*(k==6)
     turn=-.38*ult if i in [0,2,4] else .25*ult
    else:
     part=(j-3)%6
     if part==0:
      pitch=-.07-.59*a*stride+.79*guard+.66*skill+.6*attack-.32*hit
      pitch+=ult*([.92,1.14,.85,.51,1.12,1.21][i] if a>0 else [.37,1.14,.7,.52,.64,.85][i])
      roll=-a*(.09+.29*guard+.5*skill+ult*[.46,.85,.12,.82,.57,.39][i])
      turn=-a*(.1+.46*guard+.25*ult)
     if part==1:
      pitch=.46+.28*abs(stride)+.94*guard+.58*attack+.68*skill+.31*hit+ult*[.79,.57,.38,.46,.42,.66][i]
      if i==2:pitch+=.48*(1-ult)*(1-guard)
      turn=-a*(.08+.46*guard)
     if part==2:
      pitch=-.28-.87*guard-.67*attack-.62*skill-ult*[1.27,1.24,.82,.77,1.15,1.46][i]
      roll=-a*(.16+.12*stride+.29*ult+.45*attack)
     if part==3:
      pitch=.13+.67*a*stride+.19*guard+(.23+.2*a)*ult+.19*skill
      roll=-a*(.045+.11*guard+.15*ult)
     if part==4:pitch=-.19-.78*max(0,-a*cos(u*pi*2))*(k==1)-.31*guard-.46*ult-.28*skill
     if part==5:pitch=.06-.34*a*stride+.16*guard+.21*ult+.09*skill
    if j>=3:
     pitch=-pitch
     if part==2:
      pitch+=ult*[1.08,.95,.39,.84,.95,1.16][i]+.68*guard+.45*skill+.59*attack
      if i==2:pitch+=.71*(1-ult)
     if part==0:turn+=a*ult*[.04,.76,-.13,.53,.17,.48][i]
     if part==2 and i==2:turn-=.39*ult*a
     if part==1 and a<0 and i not in [1,2]:pitch-=.46*ult
    if k==6 and i==1 and j>=3 and part<3:
     target=[(-.68,-a*.72,a*.39),(-.89,0,0),(1.49,a*.77,0)][part]
     pitch,roll,turn=[v*(1-ult)+u0*ult for v,u0 in zip((pitch,roll,turn),target)]
    o.rotation_euler=(pitch,roll,turn);o.keyframe_insert('rotation_euler',frame=frame+1)
   ad=o.animation_data;tr=ad.nla_tracks.new();tr.name=n;tr.strips.new(n,1,ad.action);ad.action=None
for i,c in enumerate(['ff3958','ffc459','52d8ff','ff7932','ad77ff','47fac5']):
 if "tank-only" in __import__("sys").argv and i!=1:continue
 clear();w=[1,1.27,1,.118e1,.94,.91][i];glow=c+'!'
 metal=['49546b','927751','557389','8c5441','625280','43776f'][i]
 edge='a7b9c9';black='0b1220'
 hip=node('Root',(0,0,.923));body=node('Vest',(0,0,0),hip);head=node('Helmet',(0,0,.645),body)
 node('Camera_Ult_Anchor',(-.55,-1.29,.06),head)
 rig=[hip,body,head]
 shell(body,(0,0,0),[(-.1,.206,.135),(.11,.174,.124),(.43,.29*w,.182),(.53,.264*w,.148),(.59,.14,.11)],dark)
 shell(body,(0,0,0),[(.232,.218*w,.155),(.426,.306*w,.211),(.515,.285*w,.179),(.567,.154,.144)],metal)
 for j in range(3):
  box((0,-.14-j*.011,.082+j*.061),(.275+.028*j,.065,.065),steel,body)
 shell(body,(0,0,0),[(.54,.216,.164),(.6,.204,.165),(.648,.155,.13)],black)
 shell(head,(0,0,0),[(-.048,.104,.112),(.047,.147,.16),(.171,.159,.17),(.249,.121,.127),(.277,.065,.066)],metal,16)
 shell(head,(0,-.016,0),[(.047,.141,.155),(.117,.162,.174),(.175,.159,.166)],black,16)
 shell(head,(0,-.073,0),[(-.056,.062,.094),(.01,.112,.12),(.074,.12,.095)],dark)
 for j in range(3):box((0,-.194,.012+j*.016),(.087-j*.01,.015,.007),steel,head)
 box((0,-.205,.394),(.095,.036,.095),glow,body,.785)
 box((0,.197,.355),(.281,.116,.343),black,body)
 for j in range(3):box((0,.261,.39-j*.047),(.159-j*.026,.02,.018),glow,body)
 for a in [-1,1]:
  rod(head,(0,-.195,.103),(a*.124,-.14,.132+i*.004),.021,glow)
  rod(head,(0,-.192,.146),(a*.152,-.113,.181),.034,metal)
  rod(head,(a*.05,-.18,-.01),(a*.138,-.107,.076),.038,steel)
  box((a*.155,0,.085),(.047,.116,.135),black,head)
  box((a*.181,0,.091),(.017,.069,.073),c,head)
  if i in [0,4,5]:
   rod(head,(a*.125,.011,.143),(a*[.192,0,0,0,.232,.179][i],.114,.35 if i==4 else .285),.044,metal)
   rod(head,(a*.135,-.01,.156),(a*.195,.07,.28),.014,glow)
  if i in [1,3]:box((a*.101,.01,.224),(.105,.257,.118),steel,head,a*.48)
  if i==2 and a==1:rod(head,(.158,.05,.132),(.172,.102,.372),.016,edge)
  rod(body,(a*.042,-.211,.39),(a*.223*w,-.147,.497),.061,dark)
  rod(body,(a*.056,-.242,.398),(a*.206*w,-.181,.483),.018,glow)
  rod(body,(a*.066,-.184,.28),(a*.251*w,-.13,.389),.046,steel)
  box((a*.175,0,.024),(.134,.285,.161),dark,body)
  box((a*.175,-.149,.047),(.115,.035,.082),metal,body)
  arm=node('Shoulder'+str(a),(a*.326*w,0,.501),body)
  fore=node('Elbow'+str(a),(0,0,-.298),arm)
  hand=node('Grip'+str(a),(0,0,-.288),fore)
  leg=node('Thigh'+str(a),(a*.13,0,-.015),hip)
  calf=node('Shin'+str(a),(0,0,-.405),leg)
  boot=node('Foot'+str(a),(0,0,-.377),calf)
  rig.extend([arm,fore,hand,leg,calf,boot])
  shell(arm,(0,0,0),[(-.344,.072,.072),(-.13,.104,.098),(.055,.089,.086)],black)
  shell(arm,(0,0,0),[(-.136,.119*w,.144),(.018,.14*w,.156),(.106,.085,.111)],metal)
  shell(arm,(0,0,0),[(-.109,.129*w,.154),(-.073,.135*w,.159)],c)
  box((0,-.145,-.017),(.08,.025,.049),glow,arm)
  shell(fore,(0,0,0),[(-.298,.059,.061),(-.117,.097,.102),(-.034,.086,.086),(.043,.067,.064)],steel)
  box((0,-.077,-.138),(.114,.054,.186),metal,fore)
  box((0,-.11,-.139),(.024,.015,.123),glow,fore)
  box((0,0,-.035),(.138,.155,.155),black,hand)
  for j in range(4):box((a*.045,-.052,-.088+.032*j),(.073,.079,.028),steel,hand)
  shell(leg,(0,0,0),[(-.434,.085,.091),(-.191,.114,.123),(.038,.101,.108)],dark)
  box((a*.092,0,-.203),(.072,.191,.21),steel,leg)
  shell(calf,(0,0,0),[(-.393,.075,.079),(-.156,.102,.116),(.021,.088,.094)],black)
  box((0,-.102,-.024),(.166,.093,.16),metal,calf,0,.042)
  box((0,-.097,-.208),(.137,.058,.218),steel,calf)
  box((0,-.069,-.039),(.191,.328,.164),dark,boot,0,.052)
  box((0,-.073,-.112),(.202,.339,.044),black,boot)
  if a<0 and i!=1:continue
  if i==2:
   box((0,-.263,0),(.129,.74,.128),steel,hand)
   for sign in [-1,1]:
    rod(hand,(0,-.445,0),(sign*.361,-.284,0),.068,metal)
    rod(hand,(sign*.361,-.284,0),(0,-.056,0),.012,glow)
   box((0,-.299,.081),(.027,.62,.029),glow,hand)
  else:
   rod(hand,(0,0,-.254),(0,0,.463),.057,black)
   if i==0:
    box((0,0,.089),(.405,.08,.069),metal,hand)
    shell(hand,(0,0,0),[(.099,.079,.033),(.979,.051,.023),(1.179,.004,.004)],edge,6)
    rod(hand,(0,-.037,.118),(0,-.023,1.093),.028,glow)
   elif i==1:
    box((0,0,.364),(.405,.302,.256),metal,hand,0,.061)
    for side in [-1,1]:box((side*.132,0,.364),(.039,.319,.281),glow,hand)
   else:
    hoop(hand,(0,0,.44),.253,.036,metal)
    hoop(hand,(0,0,.44),.197,.012,glow)
    shell(hand,(0,0,.44),[(-.15,.018,.018),(0,.096,.096),(.15,.018,.018)],glow,6)
    for j in range([0,0,0,6,3,8][i]):
     t=2*pi*j/[1,1,1,6,3,8][i];box((.26*sin(t),0,.44+.26*cos(t)),(.069,.073,.131),edge,hand,t)
 animate(i,rig)
 export('agents/'+str(i),True)
if 'agents-only' in __import__('sys').argv: __import__('sys').exit(0)
clear()
box((0,0,-.16),(38,38,.301),'36465a')
for a in [-1,1]:
 for j in range(-16,17,4):
  box((j,0,0),(.028,36,.014),steel,None,0,0);box((0,j,0),(36,.028,.014),steel,None,0,0)
  for x,y in [(j,19*a),(19*a,j)]:
   h=random.randrange(6,23);box((x,y,h/2),(3.94,3.94,h),random.choice(['29374d','35435d','202d41']))
   for z in range(3,h,2):
    box((x,y,z),(3.99,3.99,.132),random.choice([lit,steel,'ff9955!']),None,0,0)
 for x,y,w,d in [(0,17.92*a,36,.17),(17.92*a,0,.17,36)]:box((x,y,1.22),(w,d,.084),lit)
 for x in [-6,6]:
  box((x,a*6,1.15),(4,2,2.3),dark)
  for t in [-1,1]:
   box((x,a*6+t,1.88),(3.87,.04,.078),'ffad42!')
   for j in range(8):box((x-1.75+j*.5,a*6+t,.92),(.407,.086,1.42),steel)
 for x,y,w,d in [(a*12,0,2,6),(0,a*10,4,1)]:
  box((x,y,1),(w,d,2),'48566a');box((x,y,1.79),(w+.04,d+.04,.061),lit)
 for j in range(12):box((a*2.41,-11+j*2,.013),(.085,.94,.013),'ffb455',None,0,0)
export('maps/urban_arena')
