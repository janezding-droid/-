import * as T from "three";
/** 戰鬥色彩語意：全案唯一來源，畫面與介面共用 */
export const hue = { danger: "#ff1f3d", parry: "#ffc02e", control: "#a95bff", ally: "#2ff0c0", loot: "#ffca4a", white: "#ffffff" };
const noise = /* glsl */ `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
float line(float d,float w){return smoothstep(w,0.,abs(d));}
vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c)*p;}`;
export const MODE = { parry: 0, danger: 1, net: 2, fire: 3, spikes: 4, sanctum: 5, stasis: 6, flag: 7, void: 8, quake: 9, exit: 10, aim: 11, swords: 12, lane: 13, bell: 14, sun: 15, bagua: 16, water: 17, thorn: 18, howl: 19, fan: 20, star: 21, ink: 22, petal: 23, jade: 24, web: 25, knell: 26, crown: 27, spear: 28 } as const;
const fieldShader = {
  vertexShader: "varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader: /* glsl */ `precision highp float;varying vec2 p;uniform vec3 color;uniform float t,k,a,size;uniform int mode;${noise}
void main(){float r=length(p),an=atan(p.y,p.x),d=0.,px=.045/max(size*.25,.5);vec3 c=color;if(r>1.&&mode!=13)discard;
if(mode==0){d=line(r-.96,px)*1.4+line(r-k*.96,px*2.)*1.2+.1*smoothstep(.3,1.,r)+.3*step(.5,fract(an*3.8197+t))*smoothstep(.86,.9,r)*step(r,.95);}
else if(mode==1){float s=step(.5,fract((an*9.549)+t*1.4));d=line(r-.965,px*1.4)*1.8+s*smoothstep(.8,.82,r)*step(r,.94)*1.1+(.16+.2*k)*smoothstep(1.,.1,abs(r-k*.8))+line(r-k*.8,px*2.)*1.5+.1;}
else if(mode==2){vec2 q=rot(p,t*.25);float w=10.;float e=min(abs(fract(q.x*w*.5+q.y*w*.29)-.5),min(abs(fract(q.y*w*.58)-.5),abs(fract(q.x*w*.5-q.y*w*.29)-.5)));d=smoothstep(.1,.02,e)*(.4+.6*sin(r*14.+t*7.))*1.1+line(r-.96,px*1.5)*1.6+line(fract(r*3.+t*1.2)-.5,.08)*.6+.1;}
else if(mode==3){float n=fbm(p*size*1.3+vec2(t*.5,-t*.8)),m=fbm(p*size*2.6-vec2(t*.9,t*.3)+n*2.);float e=smoothstep(1.,.55,r+n*.35);d=e*(smoothstep(.42,.72,m)*1.8+.35);c=mix(vec3(1.,.16,.02),vec3(1.,.82,.3),smoothstep(.5,.8,m));}
else if(mode==4){float s=an*4.4563+fbm(p*5.)*3.;float e=abs(fract(s)-.5);float cr=smoothstep(.13*(1.-r)+.02,.0,e)*smoothstep(1.,.2,r);float g=line(fract(r*2.5-t)-.5,.05);d=cr*2.+g*.4+line(r-.97,px*1.6)*1.7+.1*vn(p*30.);}
else if(mode==5){vec2 q=rot(p,t*.3);float sq=max(abs(q.x),abs(q.y));vec2 u=rot(p,.785-t*.3);float s2=max(abs(u.x),abs(u.y));d=line(sq-.66,px)*1.3+line(s2-.66,px)*1.3+line(r-.96,px*1.5)*1.6+line(r-.42,px)*1.1;float g=step(.55,h21(floor(vec2(an*7.64+t*.4,3.))))*smoothstep(.71,.73,r)*step(r,.86)*step(.25,fract(an*7.64+t*.4));d+=g*.9+.07;}
else if(mode==6){float tk=step(.86,fract(an*9.549/ .5))*smoothstep(.83,.85,r)*step(r,.93);float b=step(.9,fract(an*1.9099))*smoothstep(.7,.72,r)*step(r,.93);float ha=abs(mod(an+t*1.7+3.1416,6.2832)-3.1416);float hb=abs(mod(an-t*.42+3.1416,6.2832)-3.1416);d=line(r-.97,px*1.5)*1.6+tk+b*1.2+step(ha*r,.022)*step(r,.8)*1.6+step(hb*r,.03)*step(r,.5)*1.6+.12*step(mod(an+t*1.7,6.2832),1.2)*(1.-mod(an+t*1.7,6.2832)/1.2)*2.+.05;}
else if(mode==7){float s=floor(an*1.2732+.5)/1.2732;vec2 q=rot(p,s);float v=fract(q.x*4.-abs(q.y)*3.-t*1.5);d=smoothstep(.5,.62,v)*smoothstep(.95,.8,v)*smoothstep(1.,.6,r)*step(abs(q.y),.24)*1.3+line(r-.96,px*1.5)*1.5+.05;}
else if(mode==8){float s=an+log(r+.03)*3.6+t*4.;float n=fbm(vec2(s*1.6,r*5.-t*2.));d=smoothstep(.45,.8,n)*1.5*smoothstep(1.,.75,r)+line(r-.97,px*1.6)*1.6;c=mix(c,vec3(1.),smoothstep(.7,.95,n)*.4);float hole=smoothstep(.34,.3,r);gl_FragColor=vec4(c*d*a*(1.-hole),max(hole*.96,.4*smoothstep(1.,.4,r))*min(1.,a));return;}
else if(mode==9){float n=fbm(p*3.);float e=abs(fract(an*1.75+n*1.4)-.5);float f=abs(fract(r*3.+n*2.)-.5);d=(smoothstep(.09,.0,e)*1.6+smoothstep(.05,.0,f)*.9)*smoothstep(1.,.2,r)+line(r-k,.07)*2.;c=mix(vec3(1.,.55,.12),c,.4);}
else if(mode==10){d=line(r-.965,px*1.6)*1.8+line(fract(r*2.5+t*.55)-.5,.045)*.55*r+step(.5,fract(an*3.8197-t*.3))*smoothstep(.85,.87,r)*step(r,.93)*.9+.07;}
else if(mode==11){d=line(r-.965,px*1.4)*1.7+step(.72,fract(an*1.9099+t*.35))*smoothstep(.8,.82,r)*step(r,.9)*1.2+line(p.x,.012)*step(r,.13)*1.5+line(p.y,.012)*step(r,.13)*1.5+line(r-fract(t*.7)*.95,px*1.4)*.5+.07;}
else if(mode==12){float s=abs(fract(an*.9549+t*.25)-.5);d=line(r-.95,px*1.4)*1.5+line(r-.78+.12*cos(an*6.+t*1.5),px*1.2)*1.2+smoothstep(.03,.0,s)*step(.4,r)*.9+line(r-.34,px)*1.;}
else if(mode==13){float y=p.y*.5+.5;float v=fract(y*size*.5+abs(p.x)*.6-t*2.2);d=(smoothstep(.5,.6,v)*smoothstep(1.,.9,v)*.8+line(abs(p.x)-.95,.06)*1.6+.1)*(1.-smoothstep(.75,1.,abs(p.y)))+line(y-k,.012)*1.4;}
else if(mode==15){float q=fract(an*1.9099+t*.12);float ray=smoothstep(.0,.16,(1.-abs(q-.5)*2.)-(r-.5)*2.1)*step(.5,r)*step(r,.93);float q2=fract(an*1.9099+.5+t*.12);float ray2=smoothstep(.0,.2,(1.-abs(q2-.5)*2.)-(r-.5)*3.2)*step(.5,r);d=line(r-.965,px*1.5)*1.5+ray*.9+ray2*.6+line(r-.46,px*1.5)*1.6+smoothstep(.42,.0,r)*(.35+.5*k)+line(r-fract(t*.8)*.45,px)*.6;c=mix(c,vec3(1.,.97,.8),smoothstep(.5,.0,r)*.6);}
else if(mode==16){vec2 q=rot(p,t*.18);float qa=atan(q.y,q.x),s=floor(qa*1.27324+.5);vec2 u=rot(q,s/1.27324);float o=u.x/cos(0.);float bar=0.;for(int j=0;j<3;j++){float y=.56+float(j)*.1;float on=step(.5,h21(vec2(mod(s+8.,8.)+3.,float(j)*7.)));bar+=line(o-y,.03)*step(abs(u.y),.19)*(1.-on*step(abs(u.y),.035));}float inr=length(rot(p,-t*.5));vec2 w=rot(p,-t*.5)/.42;float yy=step(0.,w.x);float e1=length(w-vec2(0.,.5)),e2=length(w+vec2(0.,.5));yy=e1<.5?1.:e2<.5?0.:yy;yy=e1<.14?0.:e2<.14?1.:yy;d=bar*1.5+line(o-.9,px*1.4)*1.7+line(r-.44,px*1.4)*1.4+(inr<.42?yy*.5:0.)+.06;}
else if(mode==17){float n=fbm(p*4.+vec2(0.,t*1.4));float g=line(fract(r*3.-t*1.1+n*.7)-.5,.09);d=g*1.1*smoothstep(1.,.5,r)+smoothstep(.6,.8,n)*.7*smoothstep(1.,.6,r)+line(r-.96,px*1.6)*1.4+.08;c=mix(c,vec3(.85,.95,1.),smoothstep(.62,.85,n)*.6);}
else if(mode==18){float n=fbm(p*3.2);float v=abs(sin((p.x*5.+n*5.)*1.6))*abs(sin((p.y*5.-n*5.)*1.6));float th=step(.93,h21(floor(p*17.)))*smoothstep(1.,.8,r);d=smoothstep(.14,.0,v)*1.2*smoothstep(1.,.8,r)+th*1.1+line(r-.96+.03*sin(an*18.),px*1.6)*1.5+.07;}
else if(mode==19){float s=fract(an*2.2282+.5);float cl=line(abs(s-.5)-.12*(1.-r),.03)+line(s-.5,.03);d=line(r-k,.05)*2.2+line(r-k*.82,.035)*1.3+line(r-k*.66,.03)*.8+cl*smoothstep(k,k-.4,r)*step(.3,r)*.8;}
else if(mode==20){float q=acos(clamp(-p.y/max(r,.001),-1.,1.));if(q>k)discard;float w=fract(r*4.-t*2.6);d=smoothstep(.55,.95,w)*smoothstep(1.,.97,w)*1.1*(.35+r)+line(r-.965,px*1.5)*1.7+line((q-k)*r,px*1.6)*1.7+.1*vn(p*24.)+.06;}
else if(mode==21){float b=0.;for(int j=0;j<2;j++){vec2 u=abs(rot(p,float(j)*.7854));float w=j==0?1.:.62;b+=smoothstep(.05,.0,pow(u.x/w,.55)*pow(u.y/w,.55)-.012)*step(max(u.x,u.y),.8*w)*(j==0?1.:.7);}d=b*(.6+.6*k)+line(r-.96,px*1.5)*1.6+line(r-1.+k*.98,px*2.2)*1.6+.05;}
else if(mode==22){float n=fbm(p*2.6+vec2(sin(t*.3),t*.16)),e=r+n*.42-.12;float m=smoothstep(1.,.86,e);float v=line(fbm(p*5.-t*.25)-.5,.05);d=v*1.1*m+line(e-.93,.03)*1.8+line(r-.97,px)*.5;gl_FragColor=vec4(c*d*a,(m*.86)*min(1.,a));return;}
else if(mode==23){float q=an+t*.16;float f=abs(cos(q*4.));float pe=line(r-.55-.36*f,px*2.6);float f2=abs(cos(q*4.+.785));float p2=line(r-.36-.22*f2,px*2.2);d=pe*1.5+p2*1.1+line(r-.965,px*1.5)*1.5+smoothstep(.1,.0,r)*.8+.35*smoothstep(.62,.8,fbm(p*4.+t*.3))+.06;}
else if(mode==24){vec2 h=p*max(2.,size*1.1);vec2 g=vec2(1.,1.732);vec2 A=mod(h,g)-g*.5,B=mod(h-g*.5,g)-g*.5;vec2 e=dot(A,A)<dot(B,B)?A:B;e=abs(e);float x=max(dot(e,normalize(g)),e.x);d=smoothstep(.43,.5,x)*.8+step(.8,h21(floor((h-e)*3.)))*.0+line(r-.96,px*1.6)*1.7+line(r-fract(t*.45),px*2.)*.6+.08;}
else if(mode==25){float s=abs(fract(an*1.9099)-.5);float sc=r+.05*abs(cos(an*6.));float cc=abs(fract(sc*4.-t*.25)-.5);d=smoothstep(.035/max(r,.2),.0,s)*1.2+smoothstep(.06,.0,cc)*1.*step(.12,r)+line(r-.965,px*1.6)*1.7+.05;if(k>-2.&&abs(mod(an-k+3.1416,6.2832)-3.1416)<.52)d=line(r-.965,px)*.0+.12*(1.-r);}
else if(mode==26){float tk=step(.9,fract(an*9.549))*smoothstep(1.-.09,1.-.08,r);float w=fract(r*2.-t*.5);float on=step(mod(an+1.5708+6.2832,6.2832)/6.2832,1.-k);d=(line(r-.985,px*2.)*2.2+tk*1.4)*(.35+on)+line(w-.5,.02)*.5*r+line(r-1.+k,px*3.)*1.4;}
else if(mode==27){float s=abs(fract(an*3.8197)-.5);float rim=.9+.08*step(.25,s);d=line(r-rim,px*1.8)*1.9+step(rim,r)*step(r,.985)*.35+line(r-.62,px*1.4)*.9+smoothstep(.1,.0,abs(cos(an*4.))*r)*step(.62,r)*step(r,.9)*.9+.07;}
else if(mode==28){float s=abs(fract(an*1.2732)-.5);d=line(r-.95,px*1.6)*1.5+step(s,.09*(1.-r)+.012)*step(.3,r)*1.2+line(r-fract(t*.9),px*2.)*.5+.05;}
else {d=line(fract(r*4.-t*3.)-.5,.07)*(1.-r)*1.8+line(r-.97,px*1.5)*1.5;}
gl_FragColor=vec4(c*d*a,.0+min(.32,d*.2)*min(a,1.)*.6);}`,
};
const shellShader = {
  vertexShader: "varying vec3 n,v,o;void main(){o=position;vec4 m=modelViewMatrix*vec4(position,1.);v=-m.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*m;}",
  fragmentShader: /* glsl */ `precision highp float;varying vec3 n,v,o;uniform vec3 color;uniform float t,a;uniform int mode;${noise}
void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float an=atan(o.z,o.x);float d=0.;
if(mode==0){vec2 q=vec2(an*4.,o.y*7.);float e=min(abs(fract(q.x+floor(q.y)*.5)-.5),abs(fract(q.y)-.5));d=pow(f,2.4)*1.3+smoothstep(.06,.0,e)*.35*(.5+.5*sin(o.y*9.-t*4.))+line(fract(o.y*1.2-t*.35)-.5,.02)*.8;}
else if(mode==1){d=(1.-o.y)*(1.-o.y)*(.35+.4*fbm(vec2(an*5.,o.y*3.-t*1.1)))+line(fract(o.y*2.-t*.5)-.5,.015)*.35*(1.-o.y);}
else if(mode==2){float g=step(.93,fract(an*3.8197+t*.1))+step(.95,fract(o.y*8.+t*.2));d=pow(f,2.)*1.1+g*.28;}
else {d=pow(f,1.6)*(.8+.6*fbm(vec2(an*3.+t,o.y*4.-t*2.)));}
gl_FragColor=vec4(color*d*a,min(.25,d*.12)*a);}`,
};
const blend = { transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor } as const;
const shader = (s: { vertexShader: string; fragmentShader: string }) => new T.ShaderMaterial({ ...s, ...blend, uniforms: { color: { value: new T.Color() }, t: { value: 0 }, k: { value: 0 }, a: { value: 1 }, size: { value: 1 }, mode: { value: 0 } } });
const plane = new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), dome = new T.SphereGeometry(1, 40, 18, 0, Math.PI * 2, 0, Math.PI / 2), pipe = new T.CylinderGeometry(1, 1, 1, 48, 1, true).translate(0, 0.5, 0), ball = new T.IcosahedronGeometry(1, 4);
/** 羽障煙幕：不透明的翻湧雲團，內外皆遮蔽視線 */
export const smokeMaterial = () => new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { color: { value: new T.Color() }, t: { value: 0 }, k: { value: 1 } }, vertexShader: `varying vec3 n,v,o;uniform float t;${noise}void main(){o=position;float h=fbm(position.xy*2.2+position.z+t*.25);vec3 q=position*(1.+.1*(h-.5));vec4 m=modelViewMatrix*vec4(q,1.);v=-m.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*m;}`,
  fragmentShader: `varying vec3 n,v,o;uniform vec3 color;uniform float t,k;${noise}void main(){float a=fbm(vec2(atan(o.z,o.x)*2.2+t*.12,o.y*2.6-t*.1)),b=fbm(o.xz*4.+a*2.+t*.15);float f=abs(dot(normalize(n),normalize(v)));if(k<1.&&b>k*1.25)discard;vec3 c=mix(vec3(.2,.25,.2),vec3(.72,.76,.62),smoothstep(.25,.8,a*.6+b*.5));c=mix(c,color*.7,smoothstep(.62,.7,b)*.35);c*=.62+.38*f+.18*o.y;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
/** 準備階段閘門 */
export const gateMaterial = () => new T.ShaderMaterial({ ...blend, uniforms: { color: { value: new T.Color() }, t: { value: 0 }, size: { value: new T.Vector2(1, 1) } }, vertexShader: "varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader: `varying vec2 q;uniform vec3 color;uniform vec2 size;uniform float t;${noise}void main(){vec2 p=q*size;vec2 g=vec2(p.x+.5*step(.5,fract(p.y*.5))*1.,p.y);float e=min(abs(fract(g.x)-.5),abs(fract(p.y)-.5));float d=smoothstep(.46,.5,.5-e+.0)*.0+line(fract(p.y*1.2-t*.5)-.5,.03)*.5+line(fract(p.x+p.y)-.5,.03)*.35+line(fract(p.x-p.y)-.5,.03)*.35+.16+smoothstep(.12,.0,min(min(q.x,1.-q.x)*size.x,min(q.y,1.-q.y)*size.y))*1.4;gl_FragColor=vec4(color*d,.12);}` });
/** 單一批次粒子：軟光、曳線、煙塵。速度拉伸在頂點著色器處理。 */
export class Particles {
  /** 節能時只保留部分粒子 */
  keep = 1;
  mesh: T.InstancedMesh; n = 0; life: Float32Array; max: Float32Array; pos: Float32Array; vel: Float32Array; col: Float32Array; par: Float32Array; ext: Float32Array;
  constructor(public cap: number) {
    const g = new T.InstancedBufferGeometry(); g.index = new T.PlaneGeometry(1, 1).index; g.setAttribute("position", new T.PlaneGeometry(1, 1).getAttribute("position"));
    this.life = new Float32Array(cap); this.max = new Float32Array(cap); this.pos = new Float32Array(cap * 3); this.vel = new Float32Array(cap * 3); this.col = new Float32Array(cap * 4); this.par = new Float32Array(cap * 4); this.ext = new Float32Array(cap * 2);
    for (const [k, a, s] of [["iP", this.pos, 3], ["iV", this.vel, 3], ["iC", this.col, 4], ["iS", this.par, 4]] as const) g.setAttribute(k, new T.InstancedBufferAttribute(a, s).setUsage(T.DynamicDrawUsage));
    const m = new T.ShaderMaterial({ ...blend, uniforms: {},
      vertexShader: "attribute vec3 iP,iV;attribute vec4 iC,iS;varying vec2 q;varying vec4 c;varying float k;void main(){q=position.xy*2.;c=iC;k=iS.z;vec4 m=viewMatrix*vec4(iP,1.);vec3 v=(viewMatrix*vec4(iV,0.)).xyz;float l=length(v.xy);vec2 d=l>.01?v.xy/l:vec2(0.,1.);float s=iS.x;float e=s+min(l*iS.y,3.);float a=iS.w;vec2 o=iS.y>0.?d*position.y*e+vec2(-d.y,d.x)*position.x*s:mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*s;m.xy+=o;gl_Position=projectionMatrix*m;}",
      fragmentShader: "varying vec2 q;varying vec4 c;varying float k;void main(){float r=length(q);float d=max(0.,1.-r);d*=d;if(k>.5)gl_FragColor=vec4(c.rgb*d*c.a,d*c.a*.9);else gl_FragColor=vec4(c.rgb*(d*1.6+pow(d,5.)*2.5)*c.a,0.);}" });
    this.mesh = new T.InstancedMesh(g, m, 0); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5;
  }
  add(p: T.Vector3Like, v: T.Vector3Like, c: T.Color, size: number, life: number, stretch = 0, grav = 0, smoke = 0, drag = 0) {
    if (this.n >= this.cap || (this.keep < 1 && Math.random() > this.keep)) return;
    const i = this.n++; this.pos.set([p.x, p.y, p.z], i * 3); this.vel.set([v.x, v.y, v.z], i * 3); this.col.set([c.r, c.g, c.b, 1], i * 4); this.par.set([size, stretch, smoke, Math.random() * 6], i * 4); this.ext.set([grav, drag], i * 2); this.life[i] = this.max[i] = life;
  }
  update(dt: number) {
    for (let i = 0; i < this.n; i++) {
      if ((this.life[i] -= dt) <= 0) {
        const j = --this.n; if (i === j) break;
        for (const [a, s] of [[this.pos, 3], [this.vel, 3], [this.col, 4], [this.par, 4], [this.ext, 2], [this.life, 1], [this.max, 1]] as const) a.copyWithin(i * s, j * s, (j + 1) * s);
        i--; continue;
      }
      const d = Math.exp(-this.ext[i * 2 + 1] * dt); for (let a = 0; a < 3; a++) { this.vel[i * 3 + a] *= d; this.pos[i * 3 + a] += this.vel[i * 3 + a] * dt; }
      this.vel[i * 3 + 1] -= this.ext[i * 2] * dt; const u = this.life[i] / this.max[i]; this.col[i * 4 + 3] = this.par[i * 4 + 2] ? Math.min(1, (1 - u) * 6) * u * 0.55 : Math.min(1, u * 1.8); if (this.par[i * 4 + 2]) this.par[i * 4] += dt * 1.1;
    }
    this.mesh.count = this.n; for (const k of ["iP", "iV", "iC", "iS"]) { const a = this.mesh.geometry.getAttribute(k) as T.InstancedBufferAttribute; a.clearUpdateRanges(); a.addUpdateRange(0, this.n * a.itemSize); a.needsUpdate = true; }
  }
}
/** 刀光：由武器基部與尖端的歷史位置插值成弧形帶 */
export class Ribbon {
  mesh: T.Mesh; pts: { a: T.Vector3; b: T.Vector3; t: number }[] = []; color = new T.Color(); cap = 26; sub = 4;
  constructor(public life = 0.2) {
    const n = this.cap * this.sub * 2 + 4, g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(new Float32Array(n * 3), 3).setUsage(T.DynamicDrawUsage)); g.setAttribute("uv", new T.BufferAttribute(new Float32Array(n * 2), 2).setUsage(T.DynamicDrawUsage));
    const ix: number[] = []; for (let i = 0; i < n / 2 - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(ix);
    this.mesh = new T.Mesh(g, new T.ShaderMaterial({ ...blend, uniforms: { color: { value: this.color } }, vertexShader: "varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 q;uniform vec3 color;${noise}void main(){float u=q.x,v=q.y;float s=vn(vec2(v*22.,u*3.));float d=u*u*(.35+.9*smoothstep(.35,1.,v)*(.5+s*.7));float e=smoothstep(.9,.985,v)*u*2.6;gl_FragColor=vec4(color*d*1.7+(color*.45+.55)*e,d*.18);}` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 6;
  }
  update(dt: number, a?: T.Vector3, b?: T.Vector3) {
    for (const p of this.pts) p.t -= dt;
    this.pts = this.pts.filter((p) => p.t > 0);
    if (a && b) this.pts.push({ a, b, t: this.life });
    if (this.pts.length > this.cap) this.pts.shift();
    const P = this.pts, pos = this.mesh.geometry.getAttribute("position") as T.BufferAttribute, uv = this.mesh.geometry.getAttribute("uv") as T.BufferAttribute; let n = 0; const v = new T.Vector3();
    const cr = (k: "a" | "b", i: number, u: number) => { const [w, x, y, z] = [P[Math.max(0, i - 1)][k], P[i][k], P[i + 1][k], P[Math.min(P.length - 1, i + 2)][k]]; const f = (e: "x" | "y" | "z") => 0.5 * (2 * x[e] + (y[e] - w[e]) * u + (2 * w[e] - 5 * x[e] + 4 * y[e] - z[e]) * u * u + (3 * x[e] - w[e] - 3 * y[e] + z[e]) * u * u * u); return v.set(f("x"), f("y"), f("z")); };
    for (let i = 0; i < P.length - 1; i++) for (let s = 0; s < this.sub; s++) { const u = s / this.sub, l = (P[i].t + (P[i + 1].t - P[i].t) * u) / this.life; cr("a", i, u); pos.setXYZ(n, v.x, v.y, v.z); uv.setXY(n++, l, 0); cr("b", i, u); pos.setXYZ(n, v.x, v.y, v.z); uv.setXY(n++, l, 1); }
    if (P.length > 1) { const p = P[P.length - 1]; pos.setXYZ(n, p.a.x, p.a.y, p.a.z); uv.setXY(n++, 1, 0); pos.setXYZ(n, p.b.x, p.b.y, p.b.z); uv.setXY(n++, 1, 1); }
    this.mesh.geometry.setDrawRange(0, Math.max(0, (n / 2 - 1) * 6)); this.mesh.visible = n > 3; pos.needsUpdate = uv.needsUpdate = true;
  }
}
type Slot = { list: T.Object3D[]; used: number };
/** 逐幀取用的物件池：每種視覺各自一池，未取用者自動隱藏 */
export class Stage {
  slots = new Map<string, Slot>(); time = 0; gain = 1;
  constructor(public scene: T.Scene) {}
  begin(dt: number) { this.time += dt; for (const s of this.slots.values()) s.used = 0; }
  end() { for (const s of this.slots.values()) for (let i = s.used; i < s.list.length; i++) s.list[i].visible = false; }
  use<O extends T.Object3D>(key: string, make: () => O): O {
    let s = this.slots.get(key); if (!s) this.slots.set(key, (s = { list: [], used: 0 }));
    let o = s.list[s.used++] as O | undefined; if (!o) { o = make(); s.list.push(o); this.scene.add(o); }
    o.visible = true; return o;
  }
  private mesh(key: string, g: T.BufferGeometry, src: typeof fieldShader) { return this.use(key, () => { const m = new T.Mesh(g, shader(src)); m.renderOrder = 2; m.frustumCulled = false; return m; }); }
  field(mode: keyof typeof MODE, p: T.Vector3Like, r: number, color: string, a = 1, k = 0, yaw = 0, len = 0, slope = 0) {
    const m = this.mesh("field", plane, fieldShader), u = m.material.uniforms; m.position.set(p.x, p.y + 0.055, p.z); m.rotation.set(slope, -yaw, 0, "YXZ"); m.scale.set(r, 1, len || r);
    u.color.value.set(color); u.t.value = this.time; u.k.value = k; u.a.value = a; u.size.value = len || r; u.mode.value = MODE[mode]; return m;
  }
  shell(kind: "dome" | "pipe" | "ball", mode: number, p: T.Vector3Like, r: number, h: number, color: string, a = 1) {
    const m = this.mesh("shell" + kind, kind === "dome" ? dome : kind === "pipe" ? pipe : ball, shellShader), u = m.material.uniforms; m.position.set(p.x, p.y, p.z); m.scale.set(r, h, r); u.color.value.set(color); u.t.value = this.time; u.a.value = a; u.mode.value = mode; return m;
  }
  glow(kind: "ball" | "beam" | "ring", p: T.Vector3Like, sx: number, sy: number, sz: number, color: string, power = 2, a = 1) {
    const m = this.use("glow" + kind, () => { const g = kind === "ball" ? new T.IcosahedronGeometry(1, 2) : kind === "beam" ? new T.CylinderGeometry(1, 1, 1, 8, 1, true).rotateX(Math.PI / 2) : new T.TorusGeometry(1, 0.026, 8, 56); const o = new T.Mesh(g, new T.MeshBasicMaterial({ transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); o.renderOrder = 3; return o; });
    m.position.set(p.x, p.y, p.z); m.rotation.set(0, 0, 0); m.scale.set(sx, sy, sz); (m.material as T.MeshBasicMaterial).color.set(color).multiplyScalar(1 + (power - 1) * this.gain); (m.material as T.MeshBasicMaterial).opacity = a; return m;
  }
}
