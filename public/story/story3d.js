/* Algowin home story as real, lit 3D (three.js). Two scenes: the globe (first and last step) and the city (everything between).
   Story position p: -1 globe, 0 mapping, 1 pole loading, 1.2 fiber, 2 wireless, 3 BIM, 4 AI Solutions, 5 globe again. Everything is shaped here
   in code, except the coasts (globe-data.js), the trunk and leaf places of the tree (tree.js) and the photo street.jpg.
   Needs WebGL 2; without it the page uses the simpler point version, story.js. */
const storyEngine3D=()=>{
const phone=innerWidth<800;
const T3=THREE,D=Math.PI/180,mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const vec=(lo,la,r=1)=>new T3.Vector3(Math.cos(la*D)*Math.sin(lo*D),Math.sin(la*D),Math.cos(la*D)*Math.cos(lo*D)).multiplyScalar(r);

/* ===== looks: sea, land = colours of the two materials; m = how metallic the land is; ex = exposure; ink = 1 for the light theme, where light cannot be added (the globe stays dark metal there too) */
const LOOK={
  midnight:{mid:'#1b3160',sea:'#050d20',land:'#7396cc',m:.85,ex:1,bloom:.65,ink:0},
  sapphire:{mid:'#1448a8',sea:'#08307a',land:'#86b0ee',m:.7,ex:1.1,bloom:.6,ink:0},
  daylight:{mid:'#f8fbff',sea:'#08307a',land:'#9dbcec',m:.7,ex:1.1,bloom:0,ink:1}};
LOOK.mixed=LOOK.sapphire;

const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');const R=new T3.WebGLRenderer({canvas:cv,alpha:true,antialias:false,powerPreference:'high-performance'});
R.toneMapping=T3.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.type=T3.PCFSoftShadowMap;R.setClearColor(0,0);
const scene=new T3.Scene(),cam=new T3.PerspectiveCamera(28,1,.02,30),SUN=new T3.Vector3(-.62,.52,.42).normalize();
const sun=new T3.DirectionalLight('#fff4e2',3.2);scene.add(sun,sun.target);

/* ===== values shared by the globe, the states and the glow */
const U={uAc:{value:new T3.Color},uSea:{value:new T3.Color},uLand:{value:new T3.Color},uM:{value:.8},uInk:{value:0},uSun:{value:SUN},uMap:{value:null},
  uScan:{value:0},uT:{value:new T3.Vector3},uRho:{value:.2},uSpot:{value:1},uFocus:{value:0},uLift:{value:0},uFar:{value:0},uReg:{value:new T3.Vector3}};
const COMMON=`uniform vec3 uAc,uSea,uLand,uT,uSun;uniform float uM,uInk,uScan,uRho,uSpot,uFocus,uLift,uFar;uniform vec3 uReg;uniform sampler2D uMap;varying vec3 vP;
  // the scan passes from west to east; before it there are only dots, behind it the finished surface
  float scanAt(vec3 d){return (atan(d.x,d.z)/6.28318+.47)/.52;}
  vec3 spot(vec3 d){float a=acos(clamp(dot(d,uT),-1.,1.)),w=fwidth(a)*1.4;   // where the satellite beam meets the ground
    return uAc*uSpot*(smoothstep(uRho,uRho*.2,a)*.06*(1.-uFocus)+smoothstep(w,0.,abs(a-uRho))*1.+smoothstep(w,0.,abs(a-uRho*1.28))*.35);}`;
const patch=(m,vs,fs)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uInk:{value:0}});s.vertexShader=vs(s.vertexShader);s.fragmentShader=fs(s.fragmentShader.replace('#include <common>','#include <common>\n'+COMMON))}};

/* ===== the globe: polished sea, raised metal land. The coast is a distance map, so it stays sharp and gets a bevel */
{const img=new Image,t=new T3.Texture(img);t.generateMipmaps=false;t.minFilter=T3.LinearFilter;t.wrapS=T3.RepeatWrapping;img.onload=()=>{t.needsUpdate=true;U.uMap.value=t;ready=1;wake()};img.src=GD.land}
const globeM=new T3.MeshStandardMaterial;
patch(globeM,v=>v.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;'),f=>f
  .replace('#include <map_fragment>',`vec3 d=normalize(vP);float la=asin(d.y),lo=atan(d.x,d.z),cl=max(.05,cos(la));vec2 uv=vec2(lo/6.28318+.5,la/3.14159+.5),px=vec2(1./2048.,1./1024.);
    vec3 E=normalize(vec3(d.z,0.,-d.x)),Nn=cross(d,E);
    #define SD(u) ((texture2D(uMap,u).r-.5)*12.)
    float s=SD(uv),fw=clamp(length(vec2(dFdx(la),dFdy(la)))*326.,.02,6.),land=smoothstep(-fw,fw,s);
    vec2 g=vec2(SD(uv+vec2(px.x,0.))-SD(uv-vec2(px.x,0.)),SD(uv+vec2(0.,px.y))-SD(uv-vec2(0.,px.y)))*.5;
    float bev=smoothstep(2.6,.2,abs(s-.9)),bd=texture2D(uMap,uv).g*4.;
    float sc=scanAt(d),on=smoothstep(0.,.02,uScan-sc),edge=exp(-abs(uScan-sc)*46.)*step(sc,uScan+.03)*step(uScan,1.15);
    // scan dots in even rows
    float row=floor(la/.0157),rl=(row+.5)*.0157,n=floor(6.28318*cos(rl)/.0157),cx=(fract(lo/6.28318*n+.5*mod(row,2.))-.5)*6.28318/n*cos(rl),cy=la-rl,rd=length(vec2(cx,cy)),dw=length(vec2(dFdx(la),dFdy(la)));
    float dots=smoothstep(.0044+dw,.0044-dw*.5,rd)*step(.5,s)*smoothstep(.012,.004,dw)*smoothstep(.0007,.0019,dw);
    vec2 gr=abs(fract(vec2(lo,la)/.2618+.5)-.5)*.2618*vec2(cl,1.);float gw=dw*1.1,grat=max(smoothstep(gw,0.,gr.x)*step(la,1.4),smoothstep(gw,0.,gr.y));
    vec2 sh=vec2(dot(uSun,E),dot(uSun,Nn))*4.5;float shd=(1.-land)*smoothstep(-1.5,1.5,SD(uv+sh*px));
    vec3 solid=mix(uSea*(1.-shd*.55),uLand,land);solid*=1.-.55*land*step(lo,-.5)*smoothstep(.9,.25,bd)*(1.-uFocus*.4);solid=mix(solid,uLand,grat*(1.-land)*.10);solid*=1.-dots*land*.16;
    diffuseColor.rgb=mix(uSea*.8,solid,on);`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(mix(.46,.3,uInk),.44+dots*.12,land*on);')
  .replace('#include <metalnessmap_fragment>','float metalnessFactor=mix(mix(.4,0.,uInk),uM,land*on);')
  .replace('#include <normal_fragment_maps>','normal=normalize(normal-mat3(viewMatrix)*(E*g.x/cl+Nn*g.y)*bev*on*.85);')
  .replace('#include <emissivemap_fragment>',`float fr=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.),lit=smoothstep(-.35,.6,dot(d,uSun));
    totalEmissiveRadiance+=mix(uLand,vec3(1.),.35)*fr*(.05+.5*lit)*(1.-uInk)*.42+uAc*(edge*(land*1.5+.12)+dots*(1.-on)*.75)+spot(d)*on;
    if(uInk>.5)diffuseColor.rgb=mix(diffuseColor.rgb,uAc,min(1.,edge*land+dots*(1.-on)));`)
  .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directSpecular*=mix(.07,.7-.6*uFar,land);reflectedLight.indirectSpecular*=mix(mix(.45,1.,uInk),1.-.35*uFar,land);'));
scene.add(new T3.Mesh(new T3.SphereGeometry(1,192,128),globeM));

/* ===== the USA: every state its own bevelled metal slab, and the Bay Area one more on top of California (ga: how much a slab takes part in the close view). Europe, India and Australia are made the same way and rise when their line lands */
const EU=[10,50],IND=[78.5,22.5],AUS=[134,-25];   // [lon, lat] of the dots: one for each region, not an office address
const slabs=(()=>{const pos=[],nor=[],k=[],inf=[],v=new T3.Vector3,H=.012,B=.0021,ring=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push(new T3.Vector2(a[i],a[i+1]));return o};
  for(const s of[...GD.states,...GD.world]){const ga=s.f==='bay'?1:s.f==='6'?.3:0,us=s.r||0,st=us?Math.min(1,vec(...s.c).angleTo(vec(...[EU,IND,AUS][us-1]))*2):(s.c[0]+125)/58,o=ring(s.o),ins=s.i.map(ring);
    // level: 0 foot, 1 outer edge of the top, 2 top. At run time the height follows uLift; here a normal height gives the normals
    const P=(p,l)=>vec(p.x,p.y,.994+(l?H+.006:0)-(l===1?B:0)),tri=(ps,ls,n)=>{const w=ps.map((p,i)=>P(p,ls[i])),up=w[0].clone().normalize(),fn=v.clone().crossVectors(w[1].clone().sub(w[0]),w[2].clone().sub(w[0])).normalize();
      if(n==='up'&&fn.dot(up)<0){ps=[ps[0],ps[2],ps[1]];ls=[ls[0],ls[2],ls[1]];fn.negate()}
      ps.forEach((p,i)=>{const d=vec(p.x,p.y);pos.push(d.x,d.y,d.z);const m=ls.every(l=>l===2)?d:fn;nor.push(m.x,m.y,m.z);k.push(ls[i]);inf.push(st,ga,us)})};
    for(let i=0;i<o.length;i++){const a=o[i],b=o[(i+1)%o.length];tri([a,b,b],[0,0,1]);tri([a,b,a],[0,1,1])}
    const all=[o,...ins].flat(),n0=o.length;for(const t of T3.ShapeUtils.triangulateShape(o.slice(),ins.map(r=>r.slice())))tri(t.map(i=>all[i]),t.map(i=>i<n0?1:2),'up');
    const split=(a,b,c)=>{const e=[[a,b,c],[b,c,a],[c,a,b]].map(q=>[q[0].distanceTo(q[1]),q]).sort((x,y)=>y[0]-x[0])[0];   // cut long triangles, so the top follows the curve of the earth
      if(e[0]>1.9){const[x,y,z]=e[1],m=x.clone().add(y).multiplyScalar(.5);split(x,m,z);split(m,y,z)}else tri([a,b,c],[2,2,2],'up')};
    for(const r of ins)for(const t of T3.ShapeUtils.triangulateShape(r.slice(),[]))split(...t.map(i=>r[i]))}
  console.assert(pos.every(Number.isFinite)&&pos.length/9>5000,'states: bad geometry');
  const g=new T3.BufferGeometry;g.setAttribute('position',new T3.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T3.Float32BufferAttribute(nor,3));g.setAttribute('aK',new T3.Float32BufferAttribute(k,1));g.setAttribute('aI',new T3.Float32BufferAttribute(inf,3));return g})();
const stateM=new T3.MeshStandardMaterial({side:T3.DoubleSide});
patch(stateM,v=>v.replace('#include <common>',`#include <common>\nattribute float aK;attribute vec3 aI;varying vec3 vP,vI;varying float vK;uniform float uLift,uFocus,uScan;uniform vec3 uReg;`)
    .replace('#include <begin_vertex>',`vP=position;vI=aI;vK=aK;float wave=smoothstep(0.,.45,uLift*1.45-aI.x),sc=(atan(position.x,position.z)/6.28318+.47)/.52,up=smoothstep(0.,.10,uScan-sc);
      float h=aI.z<.5?up*(.0035+.0085*wave+uFocus*aI.y*.014):.0035+.0085*smoothstep(0.,.35,(aI.z<1.5?uReg.x:aI.z<2.5?uReg.y:uReg.z)*1.35-aI.x);vec3 transformed=position*(.994+(aK>.5?.006+h:0.)-(aK>.5&&aK<1.5?.0021*min(1.,h/.004):0.));`),
  f=>f.replace('#include <common>','#include <common>\nvarying vec3 vI;varying float vK;')
    .replace('#include <map_fragment>',`vec3 d=normalize(vP);float reg=(vI.z<1.5?uReg.x:vI.z<2.5?uReg.y:uReg.z)*1.35-vI.x;if(scanAt(d)>uScan||(vI.z>.5&&reg<=0.)||(vI.y>.9&&uFocus<=0.))discard;float ga=vI.y,hot=vI.z>.5?smoothstep(0.,.35,reg):mix(1.,ga,uFocus);
      diffuseColor.rgb=mix(uLand*mix(.62,.85,uInk),uAc*mix(.7-.22*uFocus,1.,uInk),hot*mix(.92,1.,uInk));if(vK<.98)diffuseColor.rgb*=.35+.65*vK;`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.42,.36,hot);').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directSpecular*=.16;reflectedLight.indirectSpecular/=1.+max(0.,max(reflectedLight.indirectSpecular.r,max(reflectedLight.indirectSpecular.g,reflectedLight.indirectSpecular.b))-.35)*.9;').replace('#include <metalnessmap_fragment>','float metalnessFactor=mix(mix(.95,.25,uInk),uM,1.-hot);')
    .replace('#include <emissivemap_fragment>',`float rim=smoothstep(1.,1.15,vK)*(1.-smoothstep(1.75,2.,vK));float sc=scanAt(d);
      totalEmissiveRadiance+=uAc*(rim*(.12+uFocus*ga*.35)*(1.-uInk*.7)+step(.5,vI.z)*hot*.13*(1.-uInk)+exp(-(uScan-sc)*46.)*1.4*step(uScan,1.15))+spot(d);`));
const states=new T3.Mesh(slabs,stateM);states.frustumCulled=false;scene.add(states);

/* ===== glow of the air around the globe. Brightest on the sunny side */
const premul={transparent:true,depthWrite:false,blending:T3.CustomBlending,blendSrc:T3.OneFactor,blendDst:T3.OneMinusSrcAlphaFactor,toneMapped:false};
const air=new T3.Mesh(new T3.SphereGeometry(1.32,96,64),new T3.ShaderMaterial({...premul,side:T3.BackSide,uniforms:U,vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 w;uniform vec3 uLand,uSun;uniform float uInk,uFocus;void main(){vec3 r=normalize(w-cameraPosition),p=cameraPosition-r*dot(cameraPosition,r);float b=length(p),h=max(0.,b-1.);
    float l=.10+.95*smoothstep(-.45,.85,dot(p/b,uSun)),e=(exp(-h*62.)*.72+exp(-h*13.)*.13*smoothstep(.31,.12,h))*l*(1.-uFocus*.55);vec3 c=mix(uLand,vec3(1.),.25+.35*exp(-h*30.))*.6;
    gl_FragColor=uInk>.5?vec4(vec3(.03,.13,.55)*e*.5,e*.5):vec4(c*e,0.);}`}));scene.add(air);
const stars=(()=>{let s=9;const r=()=>(s=s*16807%2147483647)/2147483647,p=[],a=[];for(let i=0;i<900;i++){const z=r()*2-1,t=r()*6.283,q=Math.sqrt(1-z*z);p.push(q*Math.cos(t)*14,z*14,q*Math.sin(t)*14);a.push(.12+r()**5*.9)}
  const g=new T3.BufferGeometry;g.setAttribute('position',new T3.Float32BufferAttribute(p,3));g.setAttribute('a',new T3.Float32BufferAttribute(a,1));
  const m=new T3.Points(g,new T3.ShaderMaterial({...premul,uniforms:{s:{value:1}},vertexShader:'attribute float a;varying float A;uniform float s;void main(){A=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=s*(1.1+a*1.6);}',fragmentShader:'varying float A;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(A*smoothstep(.5,.1,d)),0.);}'}));m.frustumCulled=false;scene.add(m);return m})();

/* ===== the satellite: foil body, solar wings, dish */
const tex=(w,h,fn,srgb)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);t.anisotropy=8;t.wrapS=t.wrapT=T3.RepeatWrapping;if(srgb)t.colorSpace=T3.SRGBColorSpace;return t};
const sat=(()=>{const g=new T3.Group;let s=5;const r=()=>(s=s*16807%2147483647)/2147483647;
  // crinkled foil: a normal map of random facets
  const foilN=tex(256,256,(x,w,h)=>{const P=Array.from({length:70},()=>[r()*w,r()*h,(r()-.5)*.62,(r()-.5)*.62]),im=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let b=1e9,q;for(const p of P){let a=Math.abs(p[0]-i),c=Math.abs(p[1]-j);a=Math.min(a,w-a);c=Math.min(c,h-c);const e=a*a+c*c;if(e<b){b=e;q=p}}const l=Math.hypot(q[2],q[3],1),o=(j*w+i)*4;im.data[o]=(q[2]/l*.5+.5)*255;im.data[o+1]=(q[3]/l*.5+.5)*255;im.data[o+2]=(1/l*.5+.5)*255;im.data[o+3]=255}x.putImageData(im,0,0)});
  const cells=tex(512,768,(x,w,h)=>{x.fillStyle='#0a0f1c';x.fillRect(0,0,w,h);const n=6,m=9,cw=w/n,ch=h/m;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const v=r()*10|0;x.fillStyle=`rgb(${10+v},${24+v*1.6|0},${66+v*4})`;const a=i*cw+3,b=j*ch+3,q=9;x.beginPath();x.moveTo(a+q,b);x.lineTo(a+cw-6-q,b);x.lineTo(a+cw-6,b+q);x.lineTo(a+cw-6,b+ch-6-q);x.lineTo(a+cw-6-q,b+ch-6);x.lineTo(a+q,b+ch-6);x.lineTo(a,b+ch-6-q);x.lineTo(a,b+q);x.fill();
      x.fillStyle='#8d9bb5';for(const e of[.3,.7])x.fillRect(a+(cw-6)*e,b,1.6,ch-6);x.fillStyle='#5a688433';for(let e=6;e<ch-6;e+=7)x.fillRect(a,b+e,cw-6,1)}},1);
  const M=(c,m,ro,o={})=>new T3.MeshStandardMaterial({color:c,metalness:m,roughness:ro,...o}),foil=M('#e8b456',1,.34,{normalMap:foilN,normalScale:new T3.Vector2(.55,.55)}),steel=M('#c9ccd2',1,.28),dark=M('#17181b',.6,.45),white=M('#e9ebee',.05,.42),wing=M('#c9d6ff',.25,.3,{map:cells,envMapIntensity:.7}),lens=M('#050608',.9,.06);
  const add=(geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T3.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;g.add(o);return o},cyl=(a,b,h,n=24)=>new T3.CylinderGeometry(a,b,h,n);
  const rbox=(w,h,d,q=.06)=>{const p=new T3.Shape,a=w/2-q,b=h/2-q;p.moveTo(-a,-h/2+q);p.lineTo(a,-b);p.lineTo(a,b);p.lineTo(-a,b);p.lineTo(-a,-b);const e=new T3.ExtrudeGeometry(p,{depth:d-2*q,bevelEnabled:true,bevelSize:q,bevelThickness:q,bevelSegments:2});e.translate(0,0,-d/2+q);return e};
  const strut=(a,b,q,m)=>{const A=new T3.Vector3(...a),B=new T3.Vector3(...b),o=add(cyl(q,q,A.distanceTo(B),10),m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T3.Vector3(0,1,0),B.sub(A).normalize())};
  // +z looks at the earth, x is the wing axis
  add(rbox(2,2,2.5,.05),foil);for(const z of[-1.26,1.26])add(rbox(2.12,2.12,.12,.03),steel,0,0,z);for(const x of[-1,1])for(const y of[-1,1])add(rbox(.12,.12,2.5,.02),steel,x,y,0);
  for(const y of[-1.05,1.05]){add(rbox(1.5,.05,1.9,.02),white,0,y,0);for(let i=-3;i<4;i++)add(new T3.BoxGeometry(1.5,.02,.015),dark,0,y*1.03,i*.26)}
  add(rbox(.5,.4,.3),dark,.55,.6,1.42);add(cyl(.16,.2,.35),steel,.55,.6,1.62,Math.PI/2);add(cyl(.13,.13,.05),lens,.55,.6,1.79,Math.PI/2);add(rbox(.42,.42,.24),white,-.6,.62,1.4);
  add(cyl(.42,.24,.5,32),dark,0,0,-1.55,-Math.PI/2);add(cyl(.2,.2,.2),steel,0,0,-1.36,Math.PI/2);for(const x of[-.75,.75])add(cyl(.1,.05,.22,16),steel,x,-.75,-1.42,-Math.PI/2);
  const prof=Array.from({length:22},(_,i)=>{const q=i/21*1.45;return new T3.Vector2(q,q*q*.3)});add(new T3.LatheGeometry(prof,64),M('#eceef1',.15,.34,{side:T3.DoubleSide}),0,-.1,1.75,Math.PI/2);add(new T3.TorusGeometry(1.45,.028,10,72),steel,0,-.1,2.38);add(cyl(.16,.3,.45),dark,0,-.1,1.55,Math.PI/2);
  for(let i=0;i<3;i++){const a=i*2.094+.5;strut([Math.cos(a)*1.3,Math.sin(a)*1.3-.1,2.26],[Math.cos(a)*.1,Math.sin(a)*.1-.1,3.05],.022,steel)}add(cyl(.14,.09,.28),steel,0,-.1,3.05,Math.PI/2);
  for(const q of[-1,1]){strut([q,0,0],[q*1.95,0,0],.07,steel);add(cyl(.15,.15,.3),dark,q*1.08,0,0,0,0,Math.PI/2);strut([q*1.95,0,0],[q*2.4,1.15,0],.035,steel);strut([q*1.95,0,0],[q*2.4,-1.15,0],.035,steel);
    for(let i=0;i<3;i++){const x=q*(3.45+i*2.2);add(rbox(2.08,3.1,.07,.02),steel,x,0,0);add(new T3.PlaneGeometry(1.98,3),wing,x,0,-.041,0,Math.PI);add(new T3.PlaneGeometry(1.98,3),dark,x,0,.041);if(i)for(const y of[-1,1])add(cyl(.05,.05,.26,12),dark,x-q*1.1,y,0)}}
  strut([.8,1,1],[1.25,2.1,1.5],.02,steel);add(new T3.SphereGeometry(.06,16,12),steel,1.25,2.1,1.5);
  scene.add(g);return g})();
/* the beam: a soft cone from the dish to the ground */
const beam=new T3.Mesh(new T3.CylinderGeometry(1,1,1,96,1,true),new T3.ShaderMaterial({...premul,side:T3.DoubleSide,uniforms:{...U,uA:{value:new T3.Vector3},uB:{value:new T3.Vector3},uK:{value:1}},
  vertexShader:`uniform vec3 uA,uB;uniform float uRho;varying float h;varying vec3 w,n;void main(){h=.5-position.y;vec3 ax=normalize(uB-uA),x=normalize(cross(ax,vec3(0.,1.,0.))),y=cross(x,ax);n=x*position.x+y*position.z;vec3 p=mix(uA,uB,h)+n*mix(.012,sin(uRho),h);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`uniform vec3 uAc;uniform float uInk,uK;varying float h;varying vec3 w,n;void main(){float f=abs(dot(normalize(n),normalize(cameraPosition-w))),a=pow(f,1.6)*mix(.42,.07,pow(clamp(h,0.,1.),.5))*uK;a*=1.+uInk*.9;gl_FragColor=vec4(uAc*a,a*uInk);}`}));beam.frustumCulled=false;scene.add(beam);

/* ===== studio lighting: soft boxes, turned into reflections */
const pm=new T3.PMREMGenerator(R);let env;
function light(l){const s=new T3.Scene,B=new T3.BoxGeometry,p=(x,y,z,w,h,d,c,k)=>{const m=new T3.Mesh(B,new T3.MeshBasicMaterial({color:new T3.Color(c).multiplyScalar(k),side:T3.DoubleSide}));m.position.set(x,y,z);m.scale.set(w,h,d);s.add(m);m.lookAt(0,0,0)};
  s.add(new T3.Mesh(new T3.SphereGeometry(40,32,16),new T3.MeshBasicMaterial({side:T3.BackSide,color:new T3.Color(l.sea).multiplyScalar(1.6)})));
  p(-13,12,9,12,7,.1,'#fff3df',11);p(-4,17,-3,16,3,.1,'#ffffff',6);p(15,3,-7,2.2,18,.1,l.land,7);p(17,2,6,1.2,13,.1,'#dfe9ff',5);p(2,-15,6,18,5,.1,l.land,.7);p(-16,-4,-8,3,10,.1,'#cfe0ff',2.4);
  env?.dispose();env=pm.fromScene(s,.025);scene.environment=env.texture;scene.environmentIntensity=.8}

/* ===== finishing: glow, film-like colour, background */
const tri=new T3.BufferGeometry;tri.setAttribute('position',new T3.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));const fsM=new T3.Mesh(tri),fsS=new T3.Scene,fsC=new T3.Camera;fsM.frustumCulled=false;fsS.add(fsM);
const pass=(m,to)=>{fsM.material=m;R.setRenderTarget(to);R.render(fsS,fsC)},VS='varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',sh=(f,un,o={})=>new T3.ShaderMaterial({uniforms:un,vertexShader:VS,fragmentShader:'varying vec2 u;uniform sampler2D t;uniform vec2 p;'+f,depthTest:false,depthWrite:false,...o});
const down=sh('uniform float k;void main(){vec3 c=texture2D(t,u).rgb*4.;c+=texture2D(t,u+p).rgb+texture2D(t,u-p).rgb+texture2D(t,u+vec2(p.x,-p.y)).rgb+texture2D(t,u+vec2(-p.x,p.y)).rgb;c=min(c/8.,vec3(12.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*mix(1.,smoothstep(.75,1.7,l),k),1.);}',{t:{value:null},p:{value:new T3.Vector2},k:{value:0}}),
  up=sh('void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){float a=float(i)*1.5708;vec2 d=vec2(cos(a),sin(a));c+=texture2D(t,u+d*p*2.).rgb+texture2D(t,u+(d+vec2(-d.y,d.x))*p).rgb*2.;}gl_FragColor=vec4(c/12.,1.);}',{t:{value:null},p:{value:new T3.Vector2}},{blending:T3.AdditiveBlending,transparent:true}),
  fin=sh(`uniform sampler2D b;uniform vec3 g0,g1;uniform vec2 c;uniform float k,asp,v;void main(){vec4 s=texture2D(t,u);vec3 h=s.rgb+texture2D(b,u).rgb*k,o=linearToOutputTexel(vec4(toneMapping(h),1.)).rgb;
    vec2 q=(u-c)*vec2(asp,1.);vec3 bg=mix(g1,g0,smoothstep(.1,1.05,length(q)));o+=bg*(1.-s.a);o*=1.-v*smoothstep(.55,1.35,length((u-.5)*vec2(1.5,1.2)));
    o+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/160.;gl_FragColor=vec4(o,1.);}`,{t:{value:null},b:{value:null},p:{value:new T3.Vector2},g0:{value:new T3.Vector3},g1:{value:new T3.Vector3},c:{value:new T3.Vector2},k:{value:0},asp:{value:1},v:{value:.2}});

/* ===================== THE CITY. Metres; the road runs along z ===================== */
T3.ShaderChunk.fog_fragment='#ifdef USE_FOG\nfloat fogFactor=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);gl_FragColor*=1.-fogFactor;\n#endif';   // far things fade into the page background
const TX=24,TZ=302,TH=58,BIM=[-42,372,26,30],FH=3.8,FL=13,city=new T3.Scene,camC=new T3.PerspectiveCamera(36,1,.5,1800),SUNC=new T3.Vector3(-.5,.6,-.52).normalize();
city.fog=new T3.FogExp2(0,.003);const sunC=new T3.DirectionalLight('#fff1dc',2.4);city.add(sunC,sunC.target);
let seed=7;const rnd=(a=1,b=0)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return b+(a-b)*seed/4294967296};
// materials by number: 0,1 walls 2 concrete 3 steel 4 dark metal 5 white 6 wood 7 glass 8 accent light 9 warm light 10 duct 11 rubber 12-23 fiber colours (TIA-598: blue, orange, green, brown, slate, white, red, black, yellow, violet, rose, aqua) 24 soil
const MA=[[.72,0],[.62,0],[.8,0],[.34,1],[.42,.7],[.4,.05],[.85,0],[.08,.75],[.4,0],[.4,0],[.3,.95],[.6,0],...Array(12).fill([.42,0]),[.95,0]],TIA=['#1f5fd0','#f07a1c','#1f9a4c','#7a4a26','#7f8a96','#eef0f2','#d42a2a','#1b1b1d','#f2c81e','#7a3fb0','#f0899f','#3fc8d8'];
const UC={uAc:U.uAc,uInk:U.uInk,uP:{value:0},uPal:{value:MA.map(()=>new T3.Color)},uMa:{value:MA.map(a=>new T3.Vector2(...a))},uWave:{value:-99},uTm:{value:0},uScn:{value:45},uAi:{value:-1},uUi:{value:null},uHi:{value:new T3.Color},uNz:{value:tex(256,256,(x,w,h)=>{const m=x.createImageData(w,h);let q=11;for(let i=0;i<w*h*4;i++){q=q*16807%2147483647;m.data[i]=i%4==3?255:q%256}x.putImageData(m,0,0)})}};

/* ===== shaping tools: every corner carries position, normal, wall position (u,v,seed), material and how it flies in: (start, dx,dy,dz) */
const NEW=()=>({p:[],n:[],f:[],k:[],a:[],i:[]}),IN=[-9,0,0,0];let g=NEW();
const vert=(p,n,f,k,kind,A)=>{g.p.push(...p);g.n.push(...n);g.f.push(...f);g.k.push(k,kind);g.a.push(...A)};
const face=(P,k,kind=0,A=IN,F)=>{const[a,b,c]=P,u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n)||1,N=n.map(v=>v/l);
  const o=g.p.length/3;P.forEach((q,j)=>vert(q,N,F?F[j]:[0,0,0],k,kind,A));for(let i=1;i<P.length-1;i++)g.i.push(o,o+i,o+i+1)};
const rect=(x,z,w,d,c)=>[[x,z+c],[x,z+d-c],[x+c,z+d],[x+w-c,z+d],[x+w,z+d-c],[x+w,z+c],[x+w-c,z],[x+c,z]];
// a box with cut corners and a cut top edge, so that edges catch the light
function block(x,z,w,d,y0,y1,{k=0,kind=0,c=.12,top=k,edge=0,A=IN,sd=0,under=0}={}){const o=rect(x,z,w,d,c),q=rect(x+c,z+c,w-2*c,d-2*c,c),e=y1-c;
  for(let i=0;i<8;i++){const j=(i+1)%8,a=o[i],b=o[j],s=q[i],t=q[j],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    face([[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],e,b[1]],[a[0],e,a[1]]],k,len>1?kind:0,A,[[0,0,sd],[len,0,sd],[len,e-y0,sd],[0,e-y0,sd]]);
    face([[a[0],e,a[1]],[b[0],e,b[1]],[t[0],y1,t[1]],[s[0],y1,s[1]]],k,edge,A)}
  face(q.map(v=>[v[0],y1,v[1]]),top,0,A);if(under)face(o.map(v=>[v[0],y0,v[1]]).reverse(),k,0,A)}
const V=(a,b,s=1)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s];
function rod(a,b,r0,r1=r0,n=8,k=3,A=IN,kind=0){const ax=new T3.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),x=new T3.Vector3(Math.abs(ax.y)>.9?1:0,Math.abs(ax.y)>.9?0:1,0).cross(ax).normalize(),y=new T3.Vector3().crossVectors(ax,x),
    N=i=>{const t=i/n*6.28318;return[x.x*Math.cos(t)+y.x*Math.sin(t),x.y*Math.cos(t)+y.y*Math.sin(t),x.z*Math.cos(t)+y.z*Math.sin(t)]};
  const len=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
  const o=g.p.length/3,c=[ax.x,ax.y,ax.z];for(let i=0;i<=n;i++){const m=N(i);vert(V(a,m,r0),m,[i/n,0,0],k,kind,A);vert(V(b,m,r1),m,[i/n,len,0],k,kind,A);if(i<n){const q=o+i*2;g.i.push(q,q+2,q+3,q,q+3,q+1)}}
  if(r1>.03){const e=g.p.length/3;for(let i=0;i<n;i++){vert(V(b,N(i),r1),c,[0,0,0],k,kind,A);if(i>1)g.i.push(e,e+i-1,e+i)}}}
function shape(geo,m,k,A=IN,kind=0){const q=geo.clone(),o=g.p.length/3;q.applyMatrix4(m);const p=q.attributes.position.array,n=q.attributes.normal.array;for(let i=0;i<p.length;i+=3)vert([p[i],p[i+1],p[i+2]],[n[i],n[i+1],n[i+2]],[0,0,0],k,kind,A);const x=q.index?q.index.array:p.map((_,i)=>i).slice(0,p.length/3);for(const i of x)g.i.push(o+i)}
const at=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new T3.Matrix4().compose(new T3.Vector3(x,y,z),new T3.Quaternion().setFromEuler(new T3.Euler(rx,ry,rz,'YXZ')),new T3.Vector3(s,s,s));

/* ===== the shared surface: windows with real depth, street light, materials by theme */
const GLSL=`uniform sampler2D uNz;uniform vec3 uAc,uPal[25];uniform vec2 uMa[25];uniform float uInk,uP,uWave,uTm,uScn,uAi;uniform sampler2D uUi;varying vec3 vW;
  // the five screens of the AI hall stand on an arc. i: which one, u: 0..1 from its lower left corner, b: blur. The one being shown is bright and fills in from the top
  float shown(float i){return smoothstep(0.,.12,uAi-i)*(1.-smoothstep(1.,1.15,uAi-i));}
  vec3 ui(float i,vec2 u,float b){vec3 c=texture2D(uUi,vec2((i+clamp(u.x,.004,.996))/5.,u.y),b).rgb;float a=shown(i),f=1.-(uAi-i)/.42,e=u.y-f;
    return c*mix(.5,mix(.5,1.2,smoothstep(-.01,.01,e)),a)+uAc*a*exp(-abs(e)*90.)*.9*step(0.,f);}
  float hs(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
  float ns(vec2 p){return texture2D(uNz,p/256.).r;}
  vec3 lamps(vec3 w,vec3 n){vec3 a=vec3(sign(w.x)*5.9-w.x,7.9-w.y,14.-mod(w.z,28.));float d=length(a);return vec3(1.,.72,.42)*max(0.,dot(n,a/d)*.85+.15)*smoothstep(.12,.75,a.y/d)*70./(d*d+9.)*(1.-uInk)*step(w.z,560.);}
  const vec4 HOLE=vec4(3.6,128.5,12.7,142.);float hole(vec3 w){float o=smoothstep(1.05,1.17,uP)*(1.-smoothstep(1.52,1.6,uP));vec2 c=(HOLE.xy+HOLE.zw)*.5,h=(HOLE.zw-HOLE.xy)*.5*o;vec2 d=abs(w.xz-c)-h;return o>0.?max(d.x,d.y):9.;}   // below 0 = inside
  // LiDAR step: a line of light leaves the car and passes down the street, again and again
  float scan(float z){float s=mod((uP-.3)*260.+uTm*30.,80.),d=uScn+3.+s-z;return(exp(-abs(d)*2.4/(1.+s*.06))*1.9+step(0.,d)*exp(-max(d,0.)*.16)*.2)*smoothstep(0.,5.,s)*(1.-smoothstep(62.,80.,s))*smoothstep(.27,.31,uP)*(1.-smoothstep(.66,.71,uP));}
  float found(float a,float b){return smoothstep(a,a+.015,uP)*(1.-smoothstep(b,b+.02,uP));}   // the things being shown are lit
  // BIM step: colours from low to high, the time window of each check, and the height at which the building is cut open to look at one floor
  vec3 heat(float t){t=clamp(t,0.,1.)*3.;return t<1.?mix(vec3(.02,.16,.8),vec3(.03,.5,.14),t):t<2.?mix(vec3(.03,.5,.14),vec3(.88,.6,.02),t-1.):mix(vec3(.88,.6,.02),vec3(.87,.06,.02),t-2.);}
  float win(float a,float b){return smoothstep(a,a+.03,uP)*(1.-smoothstep(b,b+.03,uP));}
  float cutY(){return 29.1+41.*(1.-smoothstep(3.235,3.27,uP)+smoothstep(3.34,3.44,uP));}
  float bx(vec2 f,vec2 lo,vec2 hi,vec2 w){vec2 a=smoothstep(lo-w,lo+w,f)*(1.-smoothstep(hi-w,hi+w,f));return a.x*a.y;}
  float cut(float d,float w){return 1.-smoothstep(-w,w,d);}`;
const FLY=`float sIn=clamp((uP-aA.x)/.16,0.,1.),eIn=1.-pow(1.-sIn,3.);transformed+=aA.yzw*(1.-eIn);if(sIn<=0.)transformed=vec3(0.,-60.,0.);`;
// AI hall: middle of the arc [x,z], its radius, angle between screens, size and height of a screen
const ARC=[7.5,350.2,13.6,.228],SCR=[2.98,5.38,23.2],scrAt=i=>{const a=(i-2)*ARC[3];return[ARC[0]+ARC[2]*Math.cos(a),ARC[1]+ARC[2]*Math.sin(a),a]};
const cityM=new T3.MeshStandardMaterial;
cityM.onBeforeCompile=s=>{Object.assign(s.uniforms,UC);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aF;attribute vec2 aK;attribute vec4 aA;uniform float uP;varying vec3 vW,vF,vN0;flat varying vec2 vK;flat varying float vA;').replace('#include <begin_vertex>','#include <begin_vertex>\n'+FLY+'if(aK.y>10.5&&aK.y<11.5)transformed.y-=.66*smoothstep(3.195,3.22,uP);vW=transformed;vF=aF;vN0=normal;vK=aK;vA=sIn;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+GLSL+'varying vec3 vF,vN0;flat varying vec2 vK;flat varying float vA;')
  .replace('#include <map_fragment>',`if(vW.y>-.01&&vW.y<.2&&hole(vW)<0.&&vK.x<2.5)discard;int mi=int(vK.x+.5);vec3 base=uPal[mi],emi=vec3(0.);float ro=uMa[mi].x,me=uMa[mi].y;vec3 N0=normalize(vN0);bool inB=uP>2.4&&vW.y>.16&&abs(vW.x+29.)<13.4&&abs(vW.z-387.)<15.4;if(inB&&vW.y>cutY())discard;if(vK.y>1.5&&vK.y<2.5&&uP>3.7&&vW.x>14.&&vW.x<15.3&&vW.y>22.3&&vW.y<29.5&&vW.z>338.2&&vW.z<362.8)discard;   // the open front of the AI hall
    if(inB&&mi==18&&(uP<3.1||uP>3.22))discard;float heatK=0.;vec3 heatC=vec3(0.);
    if(vK.y>.5&&vK.y<2.5){float gl=step(1.5,vK.y),sd=vF.z;vec2 cell=mix(vec2(2.5+fract(sd*7.3)*1.3,3.6),vec2(1.55,3.7),gl),q=vF.xy/cell,id=floor(q),f=fract(q)*cell,w=clamp(fwidth(vF.xy),.002,2.);
      float shop=step(id.y,.5)*(1.-gl);vec2 lo=mix(mix(vec2(.62,.9),vec2(.2,.45),shop),vec2(.05,.55),gl),hi=cell-mix(mix(vec2(.62,.6),vec2(.2,.75),shop),vec2(.05,.06),gl);
      vec3 T=normalize(cross(vec3(0.,1.,0.),N0)),Vd=normalize(vW-cameraPosition);vec2 sh=vec2(dot(Vd,T),Vd.y)/max(-dot(Vd,N0),.2);
      float open=bx(f,lo,hi,w*.6),glass=bx(f+sh*mix(.26,.07,gl),lo,hi,w*.6),far=smoothstep(.5,1.5,max(w.x,w.y)),cov=(hi.x-lo.x)*(hi.y-lo.y)/(cell.x*cell.y);
      vec2 fr=f+sh*mix(.26,.07,gl);float bar=(1.-gl)*smoothstep(.035+w.x,.035,abs(fr.x-cell.x*.5))+(1.-gl)*(1.-shop)*smoothstep(.03+w.y,.03,abs(fr.y-cell.y*.58));
      glass=mix(glass*open*(1.-min(1.,bar)*.9),cov,far);open=mix(open,cov,far);
      float h=hs(id+sd*91.),on=smoothstep(mix(.80,.86,gl),mix(.82,.88,gl),h+shop*.35)*(1.-uInk);vec2 in2=fract((vF.xy+sh*1.6)/cell);
      vec3 warm=mix(mix(vec3(1.,.62,.3),uAc,.55),vec3(.75,.88,1.),step(.93,h)*gl);
      base*=.86+.28*hs(vec2(sd*13.,3.))+.10*(ns(vF.xy*vec2(5.,11.))-.5);base*=1.-.16*(1.-gl)*step(f.y,.16);base*=1.-.6*(open-glass);
      base=mix(base,uPal[7]*(.75+.5*hs(id*1.7+sd)),glass);ro=mix(ro,.07+.1*hs(id+3.),glass);me=mix(me,uMa[7].y,glass);
      emi+=warm*glass*on*(.35+.9*smoothstep(.2,1.,in2.y)*mix(.55,1.,step(.12,in2.x)))*(.55+.45*hs(id+7.))*mix(1.,.8,shop);
      base*=mix(.5,1.,smoothstep(0.,5.,vW.y));
      if(inB){heatK=win(3.56,3.70);heatC=heat(.10+.62*max(0.,dot(N0,vec3(-.69,0.,-.72)))/.72+.26*vW.y/49.4+.14*(hs(id+sd)-.5));}}   // sunlight on the glass, one value per pane
    if(mi==6){float gr=ns(vec2(vF.x*46.,vF.y*1.6));base*=.62+.7*gr*gr+.18*ns(vF.xy*vec2(160.,9.));float q=smoothstep(.72,.95,uP)*(1.-smoothstep(1.06,1.14,uP))*step(abs(vW.z-120.),.6),t=1.-clamp(vW.y/12.6,0.,1.);   // bending load: least at the top, most at the ground
      vec3 hc=mix(vec3(.08,.75,.42),mix(vec3(.95,.80,.10),vec3(1.,.36,.05),smoothstep(.55,1.,t)),smoothstep(.1,.6,t));base=mix(base,hc*.55,q*.6);emi+=hc*q*mix(.42,.12,uInk);}
    if(mi==2)base*=.9+.18*ns(vW.xz*.9+vW.y);
    if(inB&&mi<3&&vK.y<.5){float up=1.-vW.y/49.4;vec2 c=abs(vW.xz-vec2(-29.,387.));bool slab=abs(N0.y)>.5;
      heatK=win(2.77,2.89);heatC=heat(slab?.18+.3*up+.2*(1.-smoothstep(0.,4.,abs(mod(vW.x+41.2,7.9)-3.95))):.14+.74*up*(c.x<8.&&c.y<9.?1.:.9));   // columns carry more the lower they stand, the inner ones most
      if(N0.y>.5&&abs(vW.y-26.94)<.1){float d=99.;for(int i=0;i<4;i++)d=min(d,distance(vW.xz,vec2(i<2?-35.5:-22.5,i%2<1?379.5:394.5)));float k=win(3.255,3.345);if(k>0.){heatK=k;heatC=heat(mix(.34,1.,smoothstep(2.,12.5,d)))*(1.-.35*smoothstep(.06+fwidth(d),.0,abs(fract(d/2.+.5)-.5)*2.));}}}
    if(inB)emi+=uAc*exp(-abs(vW.y-cutY())*7.)*1.4;
    if(vK.y>10.5&&vK.y<11.5){heatK=smoothstep(3.08,3.11,uP)*(1.-smoothstep(3.25,3.28,uP));heatC=mix(vec3(.95,.03,.02),vec3(.03,.6,.2),smoothstep(3.195,3.22,uP));}if(inB&&mi==18){heatK=1.;heatC=vec3(1.3,.04,.02);}
    if(mi==8)emi+=uAc*mix(1.5,.35,uInk)*(inB?1.-.85*win(3.02,3.23):1.);if(mi==9)emi+=vec3(1.,.74,.46)*mix(5.,.2,uInk)*(inB?1.-.9*win(3.02,3.23):1.);if(inB)emi+=mix(uPal[mi],vec3(.5,.55,.65),.35)*win(3.02,3.23)*(.16+.10*N0.z*-1.+.06*N0.x)*(1.-uInk);   // work light while the clash is shown
    if(vK.y>2.5&&vK.y<3.5)emi+=uAc*.34*(1.-uInk);
    if(vK.y>3.5&&vK.y<4.5){float y=-vW.y,u=vW.x+vW.z;vec2 sp=abs(N0.y)>.5?vW.xz:vec2(u,y);float e=ns(vec2(u*1.3,3.))*.16,g1=ns(sp*17.),g2=ns(sp*vec2(5.,7.));   // soil: road, gravel, fill, clay
      vec3 c=mix(vec3(.05,.05,.055),vec3(.17,.155,.14)*(.6+.7*smoothstep(.35,.7,g1)),step(.16,y));c=mix(c,vec3(.24,.16,.10)*(.7+.5*g2+.3*g1),smoothstep(.0,.05,y-.55-e));c=mix(c,vec3(.19,.10,.06)*(.7+.6*g2),smoothstep(.0,.06,y-1.75-e*1.6));base=c*mix(1.5,2.3,uInk);base*=mix(1.,.6,smoothstep(1.4,2.9,y));}
    if(vW.y<-.02)base*=mix(1.,.62,smoothstep(.2,2.4,-vW.y));
    if(vK.y>4.5&&vK.y<5.5)emi+=uPal[mi]*(1.2+.8*sin(uP*60.));if(vK.y>5.5&&vK.y<6.5)emi+=uPal[mi]*1.7;
    // AI hall. 12 polished floor, 13 screen, 14 light line, 15 light under a screen
    if(vK.y>11.5&&vK.y<12.5&&N0.y>.5){vec3 d=reflect(normalize(vW-cameraPosition),vec3(0.,1.,0.)),c=vec3(0.);float fr=.34+.5*pow(1.-d.y,4.);
      for(int i=0;i<5;i++){float a=(float(i)-2.)*${ARC[3]};vec2 n=vec2(cos(a),sin(a)),o=vec2(${ARC[0]},${ARC[1]})+n*${ARC[2]}-vW.xz;float t=dot(o,n)/dot(d.xz,n);vec2 h=vec2(dot(d.xz*t-o,vec2(-n.y,n.x))/${SCR[0]}+.5,(vW.y+d.y*t-${SCR[2]})/${SCR[1]});
        float q=.03+.05*h.y;if(t>0.)c+=ui(float(i),clamp(h,0.,1.),2.+h.y*3.5)*smoothstep(-q,q,h.x)*smoothstep(-q,q,1.-h.x)*smoothstep(-q,q,h.y)*smoothstep(-q,q,1.-h.y);}
      float t=(29.3-vW.y)/max(d.y,.02),x=vW.x+d.x*t;if(x<26.)c+=vec3(1.,.86,.66)*1.3*(smoothstep(.3,.05,abs(x-17.4))+smoothstep(.3,.05,abs(x-21.))+smoothstep(.3,.05,abs(x-24.6)));
      base*=.3;ro=.7;me=0.;emi+=c*fr*mix(1.,.7,uInk);}
    if(vK.y>12.5&&vK.y<13.5){vec3 s=ui(vF.z,vF.xy,-.6);base=s*.06;ro=.6;me=0.;emi+=s;}
    if(vK.y>13.5&&vK.y<14.5){base=vec3(1.);emi+=vec3(1.,.86,.66)*1.9;}
    if(vK.y>14.5&&vK.y<15.5){base=uAc*.4;emi+=uAc*mix(.12,2.2,shown(floor(vF.z+.5)));}
    emi+=uAc*(1.-vA)*(1.-vA)*mix(.5,.3,uInk);
    float det=(vK.y>6.5&&vK.y<7.5)||(vW.x>8.&&vW.x<11.&&abs(vW.z-40.)<1.2)?found(.385,.475):vK.y>7.5&&vK.y<8.5?found(.535,.65)*(mi==3?1.:.12):0.;base=mix(base,uAc,det*mix(.55,.85,uInk));emi+=uAc*det*(.10+.5*pow(max(0.,1.-abs(dot(N0,normalize(cameraPosition-vW)))),2.))*(1.-uInk);
    if(vK.y>9.5&&vK.y<10.5&&mi==18){   // survey car, painted by place: q = across, up, forward
      vec3 q=vec3(abs(vW.x+1.75),vW.y,vW.z),Nv=normalize((viewMatrix*vec4(N0,0.)).xyz),Vv=normalize(vViewPosition);float px=length(fwidth(vW))+.002,hub=length(vec2(abs(q.z-.03)-1.33,q.y-.32)),side=step(.5,abs(N0.x))*step(q.x,.915),back=step(q.z,-1.86),front=step(2.,q.z);
      if(q.x>.6&&q.y<.8&&hub<.385)discard;   // wheel arches
      // glass and its black seal: side windows with their pillars, windscreen, rear window
      float dS=max(max(.979-.023*q.z-q.y,q.y-1.35-.03*min(q.z+.3,0.)),max(q.z-.885+(q.y-.96)*1.82,(q.y-1.)*.8-1.6-q.z)),dW=max(max(.25-q.z,q.z-.93),q.x-.58-(q.z-.25)*.2),dR=max(max(1.075-q.y,q.y-1.365),q.x-.7+(q.y-1.075)*.45),kW=step(1.,q.y),kR=step(q.z,-1.5)*step(.3,-N0.z);
      float pil=max(cut(abs(q.z+.02)-.045,px),cut(abs(q.z+.95)-.02,px)),glass=max(max(side*cut(dS,px)*(1.-pil),kW*cut(dW,px)),kR*cut(dR,px)),seal=max(max(side*cut(dS-.028,px),kW*cut(dW-.028,px)),kR*cut(dR-.028,px));
      // rear: lamps round the corners, a dark strip with a thin light between them, brake light, plate, reflectors. Front: lamps and grille
      float lamp=cut(max(max(.87-q.y,q.y-1.),max(.36-q.x,q.z+1.86)),px),led=lamp*step(.4,q.x)*cut(abs(abs(q.y-.935)-.03)-.011,px),strip=back*cut(max(abs(q.y-.935)-.045,q.x-.36),px),thin=back*step(q.x,.4)*cut(abs(q.y-.935)-.008,px),stop=kR*cut(max(abs(q.y-1.402)-.009,q.x-.24),px);
      float rec=back*cut(max(abs(q.y-.72)-.085,q.x-.33),px),plate=back*cut(max(abs(q.y-.72)-.06,q.x-.26),px),refl=back*cut(max(abs(q.x-.6)-.1,abs(q.y-.475)-.016),px),head=cut(max(max(.64-q.y,q.y-.73),max(.36-q.x,2.-q.z)),px),grille=front*cut(max(abs(q.y-.57)-.06,q.x-.36),px);
      // black sill, lower bumpers and arch lips; door gaps, handles, hatch outline
      float clad=max(max(cut(q.y-.235,px),step(.6,q.x)*step(q.y,.8)*cut(hub-.405,px)),max(back*cut(max(q.y-.43,q.x-.72),px),front*cut(max(q.y-.46,q.x-.64),px)));
      float gap=side*step(.24,q.y)*step(q.y,.975-.023*q.z)*cut(min(min(abs(q.z-.86),abs(q.z+.02)),abs(q.z+.9))-.005,px)+side*cut(max(abs(q.y-.9)-.013,min(abs(q.z-.1),abs(q.z+.78))-.075),px)+back*(step(.6,q.y)*step(q.y,1.06)*cut(abs(q.x-.77)-.005,px)+step(q.x,.77)*cut(abs(q.y-.6)-.005,px));
      float coat=1.-max(clad,max(glass,plate));base=vec3(.3,.009,.014)*(1.-.8*min(1.,gap));ro=.24;me=.45;
      base=mix(base,vec3(.022,.023,.026),clad);ro=mix(ro,.62,clad);me*=1.-clad;base=mix(base,vec3(.3,.008,.008),refl);
      float dark=max(max(seal,rec),max(strip,grille));base=mix(base,vec3(.012),dark);ro=mix(ro,mix(.14,.45,seal),dark);me*=1.-dark;base=mix(base,uPal[7]*.3,glass);ro=mix(ro,.05,glass);me*=1.-glass;
      base=mix(base,vec3(.22,.004,.006),lamp);ro=mix(ro,.1,lamp);emi+=vec3(1.,.05,.03)*(lamp*.2+led*2.+thin*.8+stop*.7);
      float f=fract(q.x/.048),pw=px/.048,text=plate*cut(abs(q.y-.72)-.034,px)*step(.02,q.x)*step(q.x,.215)*smoothstep(.32-pw,.32+pw,f)*(1.-smoothstep(1.-pw,1.,f));base=mix(base,mix(vec3(.75,.76,.74),vec3(.03,.04,.08),text),plate);ro=mix(ro,.5,plate);me*=1.-plate;emi+=vec3(.9,.9,.85)*plate*.1;base=mix(base,vec3(.8),head);emi+=vec3(1.,.95,.85)*head*2.4;
      #ifdef USE_ENVMAP
      emi+=getIBLRadiance(Vv,Nv,.05)*(.04+.5*pow(1.-clamp(dot(Vv,Nv),0.,1.),5.))*coat;   // clear coat
      #endif
    }
    if(vK.y<9.5||vK.y>10.5){float q=scan(vW.z);emi+=uAc*q*(1.-uInk);base=mix(base,uAc,min(1.,q)*uInk);}
    base=mix(base,heatC*mix(.5,1.,uInk),heatK*.9);emi=mix(emi,heatC*mix(.5,.12,uInk),heatK*.85);ro=mix(ro,.7,heatK);me*=1.-heatK;
    diffuseColor.rgb=base;`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=ro;').replace('#include <metalnessmap_fragment>','float metalnessFactor=me;')
  .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=emi+base*(1.-me*.6)*lamps(vW,N0);')};

// one set of corners, cut into bands along the road so that what is out of view is skipped
const mesh=(cast=true)=>{const at={position:new T3.Float32BufferAttribute(g.p,3),normal:new T3.BufferAttribute(Int8Array.from(g.n,v=>Math.round(v*127)),3,true),aF:new T3.Float32BufferAttribute(g.f,3),aK:new T3.BufferAttribute(Uint8Array.from(g.k),2),aA:new T3.Float32BufferAttribute(g.a,4)},bands={},p=g.p,out=[];
  console.assert([g.p,g.n,g.f,g.k,g.a].every(a=>a.every(Number.isFinite))&&g.i.every(i=>i<p.length/3),'city: bad geometry');
  for(let i=0;i<g.i.length;i+=3){const b=Math.floor(p[g.i[i]*3+2]/80)+(p[g.i[i]*3]>0?100:0);(bands[b]=bands[b]||[]).push(g.i[i],g.i[i+1],g.i[i+2])}
  for(const ix of Object.values(bands)){const q=new T3.BufferGeometry,box=new T3.Box3,v=new T3.Vector3;for(const n in at)q.setAttribute(n,at[n]);q.setIndex(ix);for(const i of ix)box.expandByPoint(v.set(p[i*3],p[i*3+1],p[i*3+2]));q.boundingBox=box;q.boundingSphere=box.getBoundingSphere(new T3.Sphere);q.boundingSphere.radius+=8;
    const m=new T3.Mesh(q,cityM);m.castShadow=cast;m.receiveShadow=true;city.add(m);out.push(m)}g=NEW();return out};
/* ===== streets and buildings */
const TOPS=[],PAR=[];   // roof centres, plots
function building(x,z,w,d,h,near,lod){const sd=rnd(),glass=h>26||rnd()<.3,k=rnd()<.5?0:1,t0=-.26+Math.max(0,z)/600*.34,A=[t0,0,-h-9,0];TOPS.push([x+w/2,h,z+d/2]);
  const roof=(x,z,w,d,y,n)=>{for(const[a,b,c,e]of[[x,z,w,.35],[x,z+d-.35,w,.35],[x,z,.35,d],[x+w-.35,z,.35,d]])block(a,b,c,e,y-.1,y+.95,{k,c:.06,A,edge:3});
    for(let i=0;i<n;i++){const a=rnd(2.6,1.4),b=rnd(3,1.6),q=x+1.2+rnd(Math.max(.1,w-a-2.4)),r=z+1.2+rnd(Math.max(.1,d-b-2.4)),e=rnd(1.8,1);block(q,r,a,b,y+.25,y+e,{k:3,c:.05,A});rod([q+a/2,y+e,r+b/2],[q+a/2,y+e+.12,r+b/2],Math.min(a,b)*.36,Math.min(a,b)*.36,14,4,A);if(near&&i<2)rod([q,y+.5,r+.3],[x+.5,y+.5,r+.3],.12,.12,6,10,A)}};
  const main=(x,z,w,d,y0,y1,n)=>{if(lod){block(x,z,w,d,y0,y1,{k,kind:glass?2:1,sd,c:.2,top:2,edge:3,A});return}block(x,z,w,d,y0,y1,{k,kind:glass?2:1,sd,c:.14,top:2,A});roof(x,z,w,d,y1,n);if(!glass&&near){block(x-.18,z-.18,w+.36,d+.36,y1-.55,y1-.2,{k:2,c:.08,A,under:1});if(!y0)block(x-.14,z-.14,w+.28,d+.28,3.45,3.75,{k:2,c:.08,A,under:1})}};
  if(h>21){const q=h*rnd(.42,.25);main(x,z,w,d,0,q,near?2:1);main(x+w*.1,z+d*.12,w*.8,d*.72,q,h,3)}else main(x,z,w,d,0,h,near?4:2);
  if(near&&!glass)for(const s of[0,1])for(let u=2;u<d-3;u+=rnd(9,5)){const X=s?x+w:x-1.1;if(Math.abs(X)<20){block(X,z+u,1.1,3,3,3.14,{k:s?4:8,c:.03,A,under:1})}}}   // shop canopies over the pavement
for(const side of[1,-1])for(let col=0;col<5;col++)for(let z=-34;z<640;){
  const d=rnd(26,15),w=rnd(24,15),near=col<1,x0=side*(13.5+col*42+rnd(3)),x=side>0?x0:x0-w,h=near?rnd(17,8):col<2?rnd(26,10):rnd(46,12)*(col>3?1.2:1);
  const clear=(side<0&&x+w>-48&&z+d>BIM[1]-22&&z<BIM[1]+BIM[3]+10)||(side>0&&col<1&&z+d>278&&z<326);if(!clear){if(side>0&&col<1&&z+d>334&&z<367){const o=g;g=NEW();building(x,z,w,d,h,near,0);TOPS.pop();g=o}else building(x,z,w,d,h,near,col>2);if(col<2)PAR.push([x,z,w,d])}z+=d+(near?rnd(5,1.5):rnd(9,3))}
// the building with the AI hall: a slim glass tower across the road from the BIM building. Two of its floors are open to the camera
{const A=[-.07,0,-44,0],h=33.9;block(15,337,11.4,27,0,h,{k:0,kind:2,sd:.37,c:.14,top:2,A});for(const[x,z,w,d]of[[15,337,11.4,.35],[15,363.65,11.4,.35],[15,337,.35,27],[26.05,337,.35,27]])block(x,z,w,d,h-.1,h+.95,{k:0,c:.06,A,edge:3});block(18,346,5,8,h,h+2.6,{k:3,c:.08,A});TOPS.push([20.7,h,350.5]);}
for(const s of[1,-1]){for(let z=-40;z<640;z+=40)block(s>0?7:-7.3,z,.3,39.98,0,.17,{k:2,c:.05});
  for(let z=14;z<580;z+=28){const x=s*8.3,A=[-.25+z/600*.34,0,-10,0];rod([x,0,z],[x,.7,z],.13,.11,10,4,A);rod([x,.7,z],[x,8,z],.075,.055,8,4,A);rod([x,8,z],[x-s*2.3,8.35,z],.05,.04,6,4,A);block(x-s*2.35-.55,z-.16,1.1,.32,8.28,8.42,{k:4,c:.05,A,under:0});face([[x-s*2.35-.48,8.27,z-.12],[x-s*2.35+.48,8.27,z-.12],[x-s*2.35+.48,8.27,z+.12],[x-s*2.35-.48,8.27,z+.12]],9,0,A)}}
/* utility poles, built the way they are in the field: power on top, communications below */
const PZ=120,UZ=80,PX=9.4,POLES=[],FY=8.6,LN=[],ln=(pts,r=.03,kind=0,out=9)=>LN.push({pts,r,kind,out}),ins=new T3.LatheGeometry([[0,0],[.05,0],[.05,.05],[.095,.07],[.05,.1],[.09,.13],[.045,.16],[.075,.19],[.035,.22],[.035,.26],[0,.27]].map(a=>new T3.Vector2(...a)),14);
for(let z=0;z<=280;z+=40)POLES.push(z);
POLES.forEach((z,i)=>{const A=[-.2+z/600*.34,0,-15,0],r=(a,b,q,k=3,n=8)=>rod([PX+a[0],a[1],z+a[2]],[PX+b[0],b[1],z+b[2]],q,q,n,k,A);
  rod([PX,0,z],[PX,12.6,z],.185,.125,16,6,A);block(PX-1.35,z-.2,2.7,.11,11.72,11.86,{k:6,c:.015,A,under:1});for(const s of[-1,1])r([s*.75,11.74,-.16],[0,11,-.13],.018);
  for(const x of[-1.2,-.5,.5,1.2]){shape(ins,at(PX+x,11.88,z-.15),5,A);r([x,11.6,-.15],[x,11.9,-.15],.015)}
  if(i%2){r([.42,9.55,0],[.42,10.6,0],.27,3,20);rod([PX+.42,10.6,z],[PX+.42,10.68,z],.29,.22,20,4,A);r([.42,9.5,0],[.42,9.56,0],.24,4,20);for(const a of[-.14,.14])shape(ins,at(PX+.42+a,10.66,z+.05,0,0,0,.95),5,A);for(const y of[9.75,10.35])r([0,y,0],[.3,y,0],.05,4);r([.3,10.9,.05],[.5,11.8,-.15],.012,11,5);
    for(let q=0;q<9;q++){const t=q/9*4.2-2.1;r([.42+Math.cos(t)*.29,9.7,Math.sin(t)*.29],[.42+Math.cos(t)*.29,10.4,Math.sin(t)*.29],.018,4,4)}}
  // the fiber attachment: clamp, splice case and a coil of spare cable
  for(const y of[FY,FY-.42,FY-.8]){block(PX-.26,z-.07,.2,.14,y-.08,y+.08,{k:3,c:.02,A,under:1});r([-.24,y-.12,0],[-.24,y+.12,0],.02)}
  r([-.27,FY-.09,1],[-.27,FY-.09,1.75],.095,11,14);for(const q of[1.02,1.72])r([-.27,FY-.09,q-.02],[-.27,FY-.09,q+.02],.115,3,14);
  r([-.17,.2,.03],[-.17,FY-1,.03],.05,3,8);for(let y=1.4;y<7;y+=1.5)r([-.23,y,.03],[-.1,y,.03],.06,4,6);block(PX-.1,z-.24,.2,.05,1.7,2.05,{k:8,c:.01,A,under:1});
  if(i){const sp=(x,y,sag,r,kind)=>ln(Array.from({length:17},(_,k)=>[PX+x,y-4*sag*(k/16)*(1-k/16),z-40+k*2.5,-9]),r,kind);for(const x of[-1.2,-.5,.5,1.2])sp(x,12.14,.75,.012,0);sp(-.27,FY-.42,.95,.022,0);sp(-.27,FY-.8,1.05,.03,0)}});

/* ===== the tower: lattice, platform, nine panel antennas, radios, dishes, compound */
{const leg=y=>3.5-2.5*y/TH,C=[[1,1],[1,-1],[-1,-1],[-1,1]],pt=(a,y)=>[TX+a[0]*leg(y),y,TZ+a[1]*leg(y)];
 for(const a of C){rod(pt(a,0),pt(a,TH),.2,.12,10,3);block(TX+a[0]*3.5-.6,TZ+a[1]*3.5-.6,1.2,1.2,0,.5,{k:2,c:.08})}
 for(let y=0,s=5.6;y<TH-3;y+=s,s=Math.max(3.4,s*.94)){const y2=Math.min(TH,y+s);C.forEach((a,i)=>{const b=C[(i+1)%4];rod(pt(a,y),pt(b,y2),.06,.06,6,3);rod(pt(b,y),pt(a,y2),.06,.06,6,3);rod(pt(a,y2),pt(b,y2),.055,.055,6,3)})}
 for(const x of[-.28,.28])rod([TX+x,0,TZ-1.2],[TX+x,TH-3,TZ-.7],.035,.035,6,3);for(let y=.4;y<TH-3;y+=.42)rod([TX-.28,y,TZ-1.2+.5*y/TH],[TX+.28,y,TZ-1.2+.5*y/TH],.015,.015,4,3);for(let i=0;i<6;i++)rod([TX+.6+i*.09,.6,TZ-.9],[TX+.6+i*.09,TH-3,TZ-.5],.035,.035,6,11);
 const PY=TH-4.4;rod([TX,PY-.12,TZ],[TX,PY,TZ],2.7,2.7,24,4);for(const y of[PY+.6,PY+1.15])for(let i=0;i<24;i++){const a=i*.2618,b=a+.2618;rod([TX+Math.cos(a)*2.7,y,TZ+Math.sin(a)*2.7],[TX+Math.cos(b)*2.7,y,TZ+Math.sin(b)*2.7],.025,.025,5,3);if(y<PY+1&&i%2)rod([TX+Math.cos(a)*2.7,PY,TZ+Math.sin(a)*2.7],[TX+Math.cos(a)*2.7,PY+1.15,TZ+Math.sin(a)*2.7],.03,.03,5,3)}
 const put=(q,o,y,w,h,d,k,r)=>{const e=new T3.BoxGeometry(w,h,d,1,1,1),x=TX+Math.cos(q)*r-Math.sin(q)*o,z=TZ+Math.sin(q)*r+Math.cos(q)*o;shape(e,at(x,y,z,0,Math.PI/2-q,0),k)};
 const ant=new T3.ExtrudeGeometry(new T3.Shape([[-.17,-.06],[.17,-.06],[.21,0],[.17,.08],[-.17,.08],[-.21,0]].map(a=>new T3.Vector2(...a))),{depth:2.3,bevelEnabled:true,bevelSize:.03,bevelThickness:.05,bevelSegments:2});ant.rotateX(-Math.PI/2);
 for(let s=0;s<3;s++){const q=s*2.0944+3.6;for(const o of[-1.15,0,1.15]){const x=TX+Math.cos(q)*3.25-Math.sin(q)*o*1.15,z=TZ+Math.sin(q)*3.25+Math.cos(q)*o*1.15;rod([x-Math.cos(q)*.22,PY-.5,z-Math.sin(q)*.22],[x-Math.cos(q)*.22,PY+3,z-Math.sin(q)*.22],.045,.045,8,3);shape(ant,at(x,PY+.35,z,0,-Math.PI/2-q,0),5);put(q,o*1.15,PY+1.1,.34,.6,.2,4,2.86);put(q,o*1.15,PY+2,.3,.42,.16,2,2.87)}
   for(const y of[PY+.5,PY+2.4])rod([TX+Math.cos(q)*3-Math.sin(q)*1.6,y,TZ+Math.sin(q)*3+Math.cos(q)*1.6],[TX+Math.cos(q)*3+Math.sin(q)*1.6,y,TZ+Math.sin(q)*3-Math.cos(q)*1.6],.05,.05,8,3);rod([TX,PY+.5,TZ],[TX+Math.cos(q)*3,PY+.5,TZ+Math.sin(q)*3],.05,.05,8,3)}
 for(const[y,q,r]of[[43,3.9,.85],[37,5.3,.65],[40.5,2.6,.55]]){const x=TX+Math.cos(q)*(leg(y)+.7),z=TZ+Math.sin(q)*(leg(y)+.7),d=[Math.cos(q),0,Math.sin(q)];rod([x,y,z],V([x,y,z],d,.42),r,r,28,5);rod(V([x,y,z],d,-.35),[x,y,z],r*.35,r*.98,28,5);rod(V([x,y,z],d,-1),V([x,y,z],d,-.3),.06,.06,8,3)}
 rod([TX,TH-3,TZ],[TX,TH+3.4,TZ],.05,.02,8,3);rod([TX+.5,TH,TZ],[TX+.5,TH+.3,TZ],.1,.1,12,8);
 for(const[x,z,w,d,h]of[[15.5,TZ-4,1.4,2.6,2.3],[15.5,TZ,1.4,1.6,2],[30,TZ+3,2.6,4.6,2.9]]){block(x-.2,z-.2,w+.4,d+.4,0,.2,{k:2,c:.05});block(x,z,w,d,.2,h,{k:5,c:.05});for(let y=.5;y<h-.3;y+=.16)block(x-.03,z+.25,.04,d*.4,y,y+.07,{k:4,c:.008,under:1})}
 const F=[[14,TZ-9],[35,TZ-9],[35,TZ+10],[14,TZ+10]];F.forEach((a,i)=>{const b=F[(i+1)%4],n=8;for(let j=0;j<n;j++){const x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n;rod([x,0,z],[x,2.3,z],.035,.035,6,3)}for(const y of[.15,1.2,2.25])rod([a[0],y,a[1]],[b[0],y,b[1]],.022,.022,5,3)})}
// small cells on four street lamps
for(const z of[238,266,294,322]){rod([8.3,8,z],[8.3,8.9,z],.05,.05,8,4);rod([8.3,8.9,z],[8.3,9.9,z],.17,.17,18,5);rod([8.3,9.9,z],[8.3,9.98,z],.17,.09,18,4);block(8.12,z-.16,.36,.32,5,5.8,{k:5,c:.03,under:1})}

mesh();
/* ===== what the scan finds on the street: signals and signs, and the car that carries the scanner. Kinds: 6 lamp that is on, 7 speed sign, 8 signal, 9 crossing sign, 10 survey car */
// car body: cross-sections from tail to nose. Each: z, floor, then half width and height of sill, shoulder, belt and roof rail, then roof height
const CARIN=[-.1,0,0,0],hull=(S,m)=>{const p=[],ix=[],R=[[.1,.25],[.4,.4],[.25,.12],[.3,.35],[.6,.8]],mid=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  S.forEach(([z,y0,ws,wm,ym,wb,yb,wr,yr,yt],i)=>{const C=[[0,y0],[ws,y0],[wm,ym],[wb,yb],[wr,yr],[wr*.55,yt],[0,yt]],h=[C[0]];
    R.forEach(([t0,t1],c)=>{const a=mid(C[c+1],C[c],t0),b=mid(C[c+1],C[c+2],t1);for(let j=0;j<=4;j++)h.push(mid(mid(a,C[c+1],j/4),mid(C[c+1],b,j/4),j/4))});   // rounded corners
    const ring=[...h,C[6],...h.slice().reverse().map(([x,y])=>[-x,y])],N=ring.length;
    ring.forEach(([x,y],j)=>{p.push(x,y,z);if(i&&j){const c=i*N+j;ix.push(c-N-1,c-N,c,c-N-1,c,c-1)}})});
  const q=new T3.BufferGeometry;q.setAttribute('position',new T3.Float32BufferAttribute(p,3));q.setIndex(ix);q.computeVertexNormals();shape(q,m,18,CARIN,10)};
function car(x,z){const m=at(x,0,z),P=(a,b,c)=>new T3.Vector3(a,b,c).applyMatrix4(m).toArray(),bar=(a,b,q,k,kind=10,n=16)=>rod(P(...a),P(...b),q,q,n,k,CARIN,kind),
    part=(geo,k,...M)=>shape(geo,M.reduce((a,b)=>a.multiply(b),m.clone()),k,CARIN,10),size=(a,b,c)=>new T3.Matrix4().makeScale(a,b,c),V2=a=>a.map(v=>new T3.Vector2(...v));
  // a five-door hatchback. Glass, lamps, plate and trim are painted by the shader ("survey car")
  hull([[-2.085,.4,0,0,.46,0,.5,0,.53,.545],[-2.08,.39,.6,.7,.46,.7,.5,.65,.53,.55],[-2.055,.33,.77,.84,.5,.84,.65,.8,.77,.81],[-2.02,.29,.815,.88,.57,.88,.83,.83,.945,.98],[-1.985,.27,.83,.895,.61,.89,.9,.8,1.02,1.055],
    [-1.9,.25,.84,.905,.64,.89,.96,.74,1.11,1.145],[-1.8,.24,.845,.905,.66,.885,.975,.695,1.2,1.235],[-1.7,.24,.845,.905,.66,.88,.98,.655,1.285,1.32],[-1.6,.24,.845,.905,.66,.88,.978,.63,1.35,1.385],[-1.585,.24,.845,.905,.66,.88,.977,.63,1.37,1.42],
    [-1.3,.2,.845,.905,.66,.88,.975,.63,1.395,1.455],[-.3,.2,.845,.905,.66,.875,.955,.64,1.415,1.48],[.2,.2,.845,.905,.66,.87,.94,.63,1.385,1.447],[.45,.2,.845,.905,.66,.87,.935,.68,1.25,1.305],[.72,.2,.845,.905,.66,.865,.93,.74,1.09,1.14],
    [.98,.2,.845,.9,.66,.86,.925,.79,.955,.985],[1.36,.2,.84,.895,.64,.85,.89,.74,.915,.945],[1.75,.22,.82,.875,.6,.82,.82,.69,.85,.875],[2.02,.25,.78,.83,.55,.78,.73,.64,.76,.785],[2.18,.28,.72,.77,.5,.72,.62,.58,.66,.68],
    [2.26,.32,.6,.66,.45,.64,.53,.52,.57,.585],[2.275,.33,0,0,.45,0,.53,0,.57,.585]],m);
  // wheels. The shader cuts the arches; a dark wall inside closes them
  const tyre=new T3.LatheGeometry(V2([[.2,-.1],[.27,-.112],[.3,-.1],[.317,-.072],[.32,-.03],[.32,.03],[.317,.072],[.3,.1],[.27,.112],[.2,.1]]),32),rim=new T3.LatheGeometry(V2([[.214,.05],[.216,.103],[.203,.108],[.186,.088]]),32),spoke=new T3.BoxGeometry(.028,.018,.165);
  for(const s of[-1,1]){const w=[[.76,.2,-1.8],[.76,.2,1.86],[.76,.8,1.86],[.76,.8,-1.8]].map(v=>P(s*v[0],v[1],v[2]));face(s>0?w.reverse():w,11,10,CARIN);
    for(const a of[-1.3,1.36]){const W=at(s*.775,.32,a,0,0,-s*Math.PI/2);part(tyre,11,W);part(rim,3,W);bar([s*.785,.32,a],[s*.855,.32,a],.21,4,10,24);bar([s*.855,.32,a],[s*.88,.32,a],.045,3);
      for(let i=0;i<10;i++)part(spoke,3,W,at(0,.085,0,0,i*.6283),at(0,0,.118))}
    // mirror, feet of the roof bars, stays of the mast, a laser puck on each side
    bar([s*.86,.99,.8],[s*.925,1.015,.785],.017,4);part(new T3.SphereGeometry(1,14,10),18,at(s*.975,1.03,.775),size(.085,.052,.04));part(new T3.CircleGeometry(1,16),7,at(s*.975,1.03,.733,0,Math.PI),size(.066,.036,1));
    for(const a of[.05,-.95])bar([s*.56,1.4,a],[s*.56,1.53,a],.016,4);
    bar([s*.2,1.56,.05],[s*.2,1.56,-.95],.015,4);for(const t of[-1,1])bar([s*.2,1.57,-.45+t*.42],[0,2.02,-.45],.011,4);
    bar([0,1.93,-.45],[s*.13,1.96,-.45],.012,4);part(new T3.CylinderGeometry(.05,.05,.09,16),3,at(s*.165,1.985,-.45,0,0,-s*.8))}
  // roof bars, aerial, GPS antenna, and the mast: laser scanner with its lit ring under the camera head
  for(const a of[.05,-.95])part(new T3.BoxGeometry(1.2,.026,.07),4,at(0,1.54,a));part(new T3.BoxGeometry(.46,.02,.5),4,at(0,1.578,-.45));part(new T3.SphereGeometry(1,10,8),18,at(0,1.45,-1.36),size(.028,.05,.1));
  bar([0,1.55,-.95],[0,1.6,-.95],.011,3);part(new T3.CylinderGeometry(.055,.06,.03,16),5,at(0,1.615,-.95));
  bar([0,1.585,-.45],[0,2.17,-.45],.03,4);part(new T3.CylinderGeometry(.095,.095,.13,24),4,at(0,2.235,-.45));bar([0,2.3,-.45],[0,2.345,-.45],.1,8,6,24);part(new T3.SphereGeometry(.125,20,14),5,at(0,2.455,-.45));
  for(let i=0;i<6;i++)part(new T3.CircleGeometry(.042,12),7,at(0,2.455,-.45,0,i*1.0472),at(0,0,.1265))}
car(-1.75,0);const vanMesh=mesh(false),VAN=[-1.75,2.6,-6];   // VAN: where the label points, the camera head on the mast
{const cap=(a,b,q,kind=8)=>rod(a,b,q,q*.75,12,3,IN,kind);
 for(const s of[-1]){const x=s*7.9,z=65.5-s*3.1,f=s;block(x-.25,z-.25,.5,.5,.1,.4,{k:4,c:.05,kind:8});cap([x,.3,z],[x,7.1,z],.12);cap([x,6.5,z],[s*1.5,6.9,z],.08);
   for(const[a,y]of[[s*1.9,6.35],[s*4.8,6.18],[x,3.5]]){const u=a===x?s*-.32:0;block(a+u-.29,z-.03+f*.10,.58,.05,y-.68,y+.68,{k:4,c:.01,kind:8,under:1});block(a+u-.17,z-.12+f*.22,.34,.24,y-.55,y+.55,{k:4,c:.04,kind:8,under:1});
     for(let i=0;i<3;i++){const h=y+.34-i*.34,e=z+f*.34;rod([a+u,h,e],[a+u,h,e+f*.02],.115,.115,20,i<2?11:14,IN,i<2?0:6);for(let q=0;q<7;q++){const t=q/6*3.14159;rod([a+u+Math.cos(t)*.135,h+Math.sin(t)*.135,e],[a+u+Math.cos(t)*.135,h+Math.sin(t)*.135,e+f*.16],.03,.03,5,4)}}}}
 for(const z of[26,63.2])cap([z<60?-7.4:-7.65,.1,z],[z<60?-7.4:-7.65,z<60?3.3:2.95,z],.035,z<60?7:9)}
const carMesh=mesh();
// the signs themselves are painted: 0 speed limit, 1 people crossing
{const t=tex(512,256,x=>{x.fillStyle='#f4f4f0';x.fillRect(0,0,256,256);x.strokeStyle='#111';x.lineWidth=6;x.strokeRect(10,10,236,236);x.fillStyle='#111';x.textAlign='center';x.font='700 42px Arial';x.fillText('SPEED',128,58);x.fillText('LIMIT',128,98);x.font='700 136px Arial';x.fillText('35',128,222);
   x.fillStyle='#e6f23a';x.fillRect(256,0,256,256);x.strokeStyle=x.fillStyle='#111';x.lineWidth=6;x.strokeRect(266,10,236,236);x.translate(384,128);x.rotate(Math.PI/4);x.lineCap=x.lineJoin='round';x.beginPath();x.arc(4,-70,15,0,7);x.fill();x.lineWidth=17;x.beginPath();x.moveTo(2,-42);x.lineTo(-2,12);x.lineTo(28,62);x.moveTo(-2,12);x.lineTo(-30,64);x.stroke();x.lineWidth=11;x.beginPath();x.moveTo(-34,8);x.lineTo(2,-38);x.lineTo(36,0);x.stroke()},1);
 const m=new T3.MeshStandardMaterial({map:t,emissiveMap:t,emissive:'#fff',emissiveIntensity:.4,roughness:.5});
 [[.95,1.19,26,2.75,0],[.80,.80,63.2,2.55,1]].forEach(([w,h,z,y,i])=>{const q=new T3.PlaneGeometry(w,h),u=q.attributes.uv;for(let j=0;j<4;j++)u.setX(j,u.getX(j)/2+i/2);const o=new T3.Mesh(q,m);o.position.set(i?-7.65:-7.4,y,z-.05);o.rotation.set(0,Math.PI,i*Math.PI/4);city.add(o);carMesh.push(o)})}
/* ===== under the street, seen when the ground opens. Colours follow the US utility code: orange communications, blue water, yellow gas, red power */
{const X0=3.6,X1=12.7,Z0=48.5,Z1=62,Y=-2.9,wall=P=>face(P,24,4);wall([[X1,Y,Z1],[X1,0,Z1],[X1,0,Z0],[X1,Y,Z0]]);wall([[X0,Y,Z1],[X0,Y,Z0],[X0,0,Z0],[X0,0,Z1]]);wall([[X0,Y,Z0],[X1,Y,Z0],[X1,0,Z0],[X0,0,Z0]]);wall([[X1,Y,Z1],[X0,Y,Z1],[X0,0,Z1],[X1,0,Z1]]);wall([[X0,Y,Z0],[X0,Y,Z1],[X1,Y,Z1],[X1,Y,Z0]]);
 const pipe=(x,y,r,k,a=Z0,b=Z1)=>{rod([x,y,a],[x,y,b],r,r,28,k);for(let z=a+2.2;z<b;z+=4.4)rod([x,y,z-.09],[x,y,z+.09],r*1.13,r*1.13,28,k)};
 pipe(6.2,-1.95,.24,12);pipe(4.9,-1.3,.12,20);pipe(11.7,-.95,.13,18);
 const D=[[9.2,-1.06],[9.6,-1.06],[9.2,-1.46],[9.6,-1.46]];D.forEach(([x,y],i)=>i?pipe(x,y,.15,13,Z0,58.6):(pipe(x,y,.15,13,Z0,53.1),pipe(x,y,.15,13,57.5,58.6)));for(const z of[50,52.4,58]){block(8.98,z-.05,.84,.1,-1.69,-1.62,{k:3,c:.01,under:1});for(const x of[8.98,9.39,9.79])block(x,z-.05,.03,.1,-1.65,-.86,{k:3,c:.008,under:1})}
 block(9.05,Z0,.7,Z1-Z0-3.4,-.585,-.575,{k:13,c:.002,under:1});   // warning tape
 // handhole: concrete box, ring and lid
 block(8.3,58.6,2.2,2.6,-1.95,-.16,{k:2,c:.05});block(8.2,58.5,2.4,2.8,-.16,.0,{k:2,c:.03,under:1});block(8.5,58.8,1.8,2.2,0,.035,{k:4,c:.015});for(let i=0;i<7;i++)block(8.62,59+i*.28,1.56,.06,.035,.045,{k:3,c:.004});
 // the cable, cut open layer by layer
 const x=9.2,y=-1.06;rod([x,y,52.9],[x,y,54.5],.1,.1,36,11);for(let z=54.5;z<54.95;z+=.05){rod([x,y,z],[x,y,z+.03],.088,.088,32,3);rod([x,y,z+.03],[x,y,z+.05],.08,.08,32,3)}rod([x,y,54.95],[x,y,55.2],.076,.076,32,20);rod([x,y,55.2],[x,y,55.95],.017,.017,12,5);
 for(let i=0;i<12;i++){const a=i*.5236+.2,P=(r,z)=>[x+Math.cos(a)*r,y+Math.sin(a)*r,z],p=[[.056,55.18],[.058,55.4],[.075,55.6],[.11,55.8],[.15,55.98]].map(q=>P(...q));for(let j=0;j<4;j++)rod(p[j],p[j+1],.0145,.0145,12,12+i);
   for(let j=0;j<5;j++){const b=j*1.2566,c=[Math.cos(b)*.007,Math.sin(b)*.007],e=[P(.15,55.98),P(.2+j%2*.012,56.2)];rod([e[0][0]+c[0],e[0][1]+c[1],e[0][2]],[e[1][0]+c[0]*4,e[1][1]+c[1]*4,e[1][2]],.0022,.0022,5,12+(i+j*5)%12);shape(new T3.SphereGeometry(.0045,8,6),at(e[1][0]+c[0]*4,e[1][1]+c[1]*4,e[1][2]),8)}}}
for(let i=2;i<g.p.length;i+=3)g.p[i]+=UZ;mesh(false).forEach(m=>m.receiveShadow=false);   // too fine for the shadow map
/* ===== the building of the BIM step: structure, services, then the glass skin */
{const[X,Z,W0,D0]=BIM,fx=2,cols=[.8,8.6,16.8,24.6],rows=[.8,10,19.4,28.6];
 block(X-3,Z-3,W0+6,D0+6,0,.14,{k:2,c:.06});
 for(let i=0;i<=FL;i++){const y=i*FH,t=2.33+i*.02,A=[t,0,9,0];block(X+.25,Z+.25,W0-.5,D0-.5,y,y+.34,{k:2,c:.05,A,under:1});if(i==FL){for(const[a,b,c,e]of[[X,Z,W0,.4],[X,Z+D0-.4,W0,.4],[X,Z,.4,D0],[X+W0-.4,Z,.4,D0]])block(a,b,c,e,y,y+1.3,{k:3,c:.06,edge:3,A:[3.42,0,8,0]});for(const[a,b]of[[X+5,Z+6],[X+5,Z+17],[X+15,Z+17]]){block(a,b,5,7,y+.6,y+3,{k:3,c:.08,A:[3.43,0,8,0]});for(const c of[1.8,5.2])rod([a+2.5,y+3,b+c],[a+2.5,y+3.2,b+c],1.2,1.2,24,4,[3.43,0,8,0])}break}
   for(const a of cols)for(const b of rows)block(X+a-.28,Z+b-.28,.56,.56,y+.34,y+FH,{k:2,c:.04,A:[t+.02,0,9,0]});
   for(const[a,b,c,e]of[[9.6,11,.3,8],[15.6,11,.3,8],[9.6,18.7,6.3,.3],[9.6,11,2,.3]])block(X+a,Z+b,c,e,y+.34,y+FH,{k:1,c:.03,A:[t+.02,0,9,0]});
   for(const a of cols)block(X+a-.2,Z+.6,.4,28.2,y+FH-.3,y+FH,{k:2,c:.03,A:[t+.03,0,9,0],under:1});for(const b of rows)block(X+.6,Z+b-.2,24.2,.4,y+FH-.3,y+FH,{k:2,c:.03,A:[t+.03,0,9,0],under:1});
   // services under the ceiling: air ducts, cable tray, water, data
   const S=[2.9+i*.005,16,0,0],yy=y+FH-.62;block(X+19.2,Z+2,1.25,26,yy-.32,yy+.28,{k:10,c:.06,A:S,under:1});for(const b of[4.5,9.5,14.5,19.5,24.5]){if(i==7&&b<9)continue;block(X+20.4,Z+b,4.6,.6,yy-.08,yy+.3,{k:10,c:.05,A:S,under:1});block(X+3,Z+b+1,16.3,.5,yy-.05,yy+.28,{k:10,c:.05,A:S,under:1})}
   for(const[o,k,r]of[[0,8,.085],[.3,8,.085],[.75,3,.11],[1.1,9,.05]])rod([X+22.2+o,yy-.32,Z+(i==7?9.4:1.2)],[X+22.2+o,yy-.32,Z+28.8],r,r,8,k,S);for(let b=i==7?9.2:3;b<28;b+=3.1)rod([X+1.5,yy-.36,Z+b],[X+25,yy-.36,Z+b],.045,.045,6,k3(b),S);
   for(const[o,k]of[[0,8],[.32,8],[.64,3],[.96,10]])rod([X+17+o,y,Z+1.6],[X+17+o,y+FH,Z+1.6],.11,.11,10,k,S);
   // facade: one frame and one pane per module
   const q=3.34+i*.006,mod=(x,z,dx,dz,nx,nz,l,sd)=>{const F=[q+rnd(.02),nx*7,2.5,nz*7],P=(u,o,h)=>[x+dx*u+nx*o,y+h,z+dz*u+nz*o],pane=(u0,u1,h0,h1,o,k,kind)=>face([P(u0,o,h0),P(u1,o,h0),P(u1,o,h1),P(u0,o,h1)],k,kind,F,kind?[[0,0,sd],[l,0,sd],[l,3.7,sd],[0,3.7,sd]]:0);
     pane(0,l,.62,FH,.02,7,2);pane(0,l,0,.62,.1,4,0);rod(P(0,.12,0),P(0,.12,FH),.075,.075,6,3,F);rod(P(0,.1,.64),P(l,.1,.64),.05,.05,6,3,F);rod(P(0,.08,2.9),P(l,.08,2.9),.03,.03,6,3,F)};
   for(let j=0;j<13;j++){mod(X+j*fx+fx,Z,-1,0,0,-1,fx,i*31+j);mod(X+j*fx,Z+D0,1,0,0,1,fx,i*37+j)}for(let j=0;j<15;j++){mod(X,Z+j*fx,0,1,-1,0,fx,i*41+j);mod(X+W0,Z+j*fx+fx,0,-1,1,0,fx,i*43+j)}}}
// level 8: a water pipe that runs through the main air duct until it is moved down (kind 11, the overlap is the only red, material 18, in the building), and four antennas with their cables
{const[X,Z]=BIM,y=7*FH,yy=y+FH-.62,A=[2.95,16,0,0],B=[3.2,0,0,0];rod([X+16,yy,Z+7.2],[X+25.4,yy,Z+7.2],.19,.19,20,12,A,11);for(const a of[17.6,21.6,24.2])rod([X+a,yy,Z+7.2],[X+a+.14,yy,Z+7.2],.24,.24,20,12,A,11);block(X+19.16,Z+6.6,1.33,1.2,yy-.36,yy+.32,{k:18,c:.05,A:[2.95,0,0,0],under:1});
 for(const a of[6.5,19.5])for(const b of[7.5,22.5]){rod([X+a,y+2.0,Z+b],[X+a,y+2.12,Z+b],.55,.5,28,5,B);rod([X+a,y+2.12,Z+b],[X+a,y+2.16,Z+b],.3,.3,20,8,B);rod([X+a,y+2.06,Z+b],[X+a,y+2.06,Z+15],.06,.06,8,8,B)}rod([X+6.5,y+2.06,Z+15],[X+19.5,y+2.06,Z+15],.06,.06,8,8,B)}
function k3(b){return(b*10|0)%2?3:8}
const bimMesh=mesh(false);

/* ===== AI Solutions: a hall in the slim glass tower, two floors high. Five glass screens hang in an arc, one for each service (same order as the chips), over a polished floor; the city is behind the windows */
const hall=(()=>{const X=15.3,Z=338.2,D=24.6,Y=22.35,T=29.45,
  // every face of a block takes its kind, and id says which screen it belongs to
  slab=(x,z,w,d,y0,y1,o)=>{const k=g.k.length,f=g.f.length;block(x,z,w,d,y0,y1,{c:.01,...o});if(o.kind)for(let i=k+1;i<g.k.length;i+=2)g.k[i]=o.kind;if(o.id>=0)for(let i=f+2;i<g.f.length;i+=3)g.f[i]=o.id};
 slab(X,Z,10.9,D,Y-.3,Y,{k:4,kind:12});slab(X,Z,10.9,D,T,T+.2,{k:4,under:1});
 for(const x of[17.4,21,24.6])slab(x-.06,Z+.6,.12,D-1.2,T-.05,T-.01,{k:5,kind:14,under:1});
 // frame of the opening, windows at the back, wooden fins at the sides
 for(const[y,h]of[[Y-.3,.3],[T,.25]])slab(14.8,Z-.15,.55,D+.3,y,y+h,{k:4,c:.03,under:1});for(const z of[Z-.15,Z+D])slab(14.8,z,.55,.15,Y,T,{k:4});
 for(let z=Z;z<=Z+D+.1;z+=D/8)slab(25.95,z-.05,.18,.1,Y,T,{k:3});for(const y of[Y+.05,Y+3.55])slab(25.98,Z,.1,D,y,y+.09,{k:3,under:1});
 for(const z of[Z+.02,Z+D-.34])for(let x=X+.5;x<25.6;x+=.42)slab(x,z,.2,.3,Y,T,{k:6});
 // the screens: glass, edge, light below, two thin rods to the ceiling
 for(let i=0;i<5;i++){const[x,z,a]=scrAt(i),[w,h,y]=SCR,o=g.p.length;
  slab(-.05,-w/2-.05,.1,w+.1,y-.05,y+h+.05,{k:4,c:.02,under:1,id:i});slab(-.07,-w/2,.05,w,y-.13,y-.09,{k:8,kind:15,under:1,id:i});
  face([[-.062,y,w/2],[-.062,y,-w/2],[-.062,y+h,-w/2],[-.062,y+h,w/2]].reverse(),4,13,IN,[[1,0,i],[0,0,i],[0,1,i],[1,1,i]].reverse());
  for(const q of[-.9,.9])rod([0,y+h,q],[0,T,q],.018,.018,6,3);
  for(let j=o;j<g.p.length;j+=3)for(const q of[g.p,g.n]){const u=q[j],v=q[j+2],e=q===g.p;q[j]=u*Math.cos(a)-v*Math.sin(a)+(e?x:0);q[j+2]=u*Math.sin(a)+v*Math.cos(a)+(e?z:0)}}
 return mesh(false)})();
// what the screens show: five pictures side by side. Examples, not client work. AGENTS holds the titles
{const w=720,h=1300,s=phone?.6:1,c=document.createElement('canvas');c.width=w*5*s;c.height=h*s;const x=c.getContext('2d'),tx=UC.uUi.value=new T3.CanvasTexture(c);tx.colorSpace=T3.SRGBColorSpace;tx.anisotropy=8;
 const Y='#ffc81e',W='#f2f6ff',M='#93b0e8',B='#4d8dff',G='#4fdc9a',P='#12307a',font=getComputedStyle(document.body).fontFamily,
  T=(s,a,b,z,col=W,wt=500,al='left',f=font)=>{x.font=wt+' '+z+'px '+f;x.fillStyle=col;x.textAlign=al;x.fillText(s,a,b)},
  R=(a,b,u,v,r,fill,line,lw=2)=>{x.beginPath();x.roundRect(a,b,u,v,r);if(fill){x.fillStyle=fill;x.fill()}if(line){x.strokeStyle=line;x.lineWidth=lw;x.stroke()}},
  L=(p,col,lw=4)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.strokeStyle=col;x.lineWidth=lw;x.lineJoin=x.lineCap='round';x.stroke()},
  O=(a,b,r,fill,line,lw=4)=>{x.beginPath();x.arc(a,b,r,0,7);if(fill){x.fillStyle=fill;x.fill()}if(line){x.strokeStyle=line;x.lineWidth=lw;x.stroke()}},
  tick=(a,b,z,col)=>L([[a-z,b],[a-z*.25,b+z*.7],[a+z,b-z*.7]],col,z*.45);
 const PAGES=[
  // custom software
  ()=>{const src=["// find the best fiber route","export async function planRoute(","  start, home","){","  const map = await loadMap(start)","  const poles = map.poles","    .filter(pole => pole.safe)","","  const route = shortest(","    start, home, poles","  )","  await check(route, rules)","","  return {","    length: route.feet,","    cost: price(route),","    ready: true","  }","}"],mono='Consolas,Menlo,monospace';
   R(40,222,640,908,18,'#050f2e','#21469c');[['#ff6b5e',74],['#ffc81e',104],['#4fdc9a',134]].forEach(([k,a])=>O(a,258,9,k));T('planRoute.ts',172,267,26,M);L([[40,292],[680,292]],'#21469c',2);
   src.forEach((l,i)=>{const y=340+i*42;T(String(i+1),88,y,24,'#3d5fae',400,'right',mono);let a=112;for(const k of l.match(/\/\/.*|[a-zA-Z]+|\d+|\s+|./g)||[]){T(k,a,y,27,k.startsWith('//')?'#6f8fd0':/^(export|async|function|const|await|return|true)$/.test(k)?Y:/^(planRoute|loadMap|filter|shortest|check|price)$/.test(k)?'#7fb2ff':W,400,'left',mono);a+=x.measureText(k).width}});
   R(40,1154,640,76,18,'rgba(79,220,154,.14)');tick(84,1192,13,G);T('24 checks passed',118,1202,30,G)},
  // AI and machine learning
  ()=>{R(40,222,640,470,18,P);const im=new Image;im.onload=()=>{x.save();x.setTransform(s,0,0,s,w*s,0);x.save();x.beginPath();x.roundRect(40,222,640,470,18);x.clip();x.drawImage(im,40,222,640,470);x.fillStyle='rgba(8,24,70,.28)';x.fillRect(40,222,640,470);x.restore();
    for(const[a,b,u,v,n]of[[262,226,116,384,'Pole 98%'],[186,306,62,246,'Pole 96%'],[452,508,112,76,'Car 97%']]){R(a,b,u,v,4,null,Y,5);x.font='600 24px '+font;R(a-2,b+v,x.measureText(n).width+20,36,4,Y);T(n,a+8,b+v+27,24,'#0a1c4a',600)}x.restore();tx.needsUpdate=true;dirty=true;wake()};im.src='/story/street.jpg';
   T('Accuracy while learning',40,766,30,W,600);T('97%',680,766,34,Y,600,'right');for(let i=0;i<4;i++)L([[40,800+i*64],[680,800+i*64]],'#1d3f92',2);const p=Array.from({length:41},(_,i)=>[40+i*16,992-178*(1-Math.exp(-i/9))-Math.sin(i*1.9)*6*Math.exp(-i/22)]);
   x.beginPath();p.forEach(q=>x.lineTo(...q));x.lineTo(680,992);x.lineTo(40,992);x.fillStyle='rgba(77,141,255,.22)';x.fill();L(p,Y,6);O(...p[40],9,W);
   [['Poles',98],['Signs',95],['Equipment',93]].forEach(([n,v],i)=>{const y=1064+i*66;T(n,40,y,28,M);R(220,y-20,370,16,8,P);R(220,y-20,370*(v-60)/40,16,8,B);T(v+'%',680,y,28,W,600,'right')})},
  // automation
  ()=>{const s=[['New drawing arrives','09:00'],['Agent reads the drawing','09:01'],['Agent checks 42 rules','09:03'],['Engineer approves','09:20'],['Permit package is sent','09:21']];L([[88,290],[88,1130]],'#2a55b8',6);L([[88,290],[88,870]],Y,6);
   s.forEach(([n,z],i)=>{const y=222+i*204,now=i===3;R(150,y,530,150,20,now?'#1b459f':'#0c2665',now?Y:'#21469c',now?4:2);O(88,y+75,34,i<3?Y:'#0a1f56',i<3?null:now?Y:'#2a55b8',5);if(i<3)tick(88,y+76,14,'#0a1c4a');else T(String(i+1),88,y+87,32,now?Y:M,600,'center');T(n,182,y+66,33,W,600);T(z,182,y+114,27,M);T(['Done','Done','Done','Waiting','Next'][i],648,y+114,27,i<3?G:now?Y:M,500,'right')})},
  // cloud
  ()=>{T('99.98%',40,322,112,W,600);T('online in the last 90 days',40,374,30,M);for(let i=0;i<46;i++)R(40+i*14,414,8,92,4,i===29?Y:G);
   ['Maps','Design files','Sign-in','Reports'].forEach((n,i)=>{const y=556+i*168;R(40,y,640,144,20,'#0c2665','#21469c');O(84,y+50,10,G);T(n,112,y+61,33,W,600);T('Running',112,y+108,27,M);L(Array.from({length:25},(_,k)=>[372+k*11.5,y+74-Math.sin(k*.55+i*1.7)*17-Math.sin(k*1.3+i)*11]),i===1?Y:B,5)})},
  // mobile apps
  ()=>{R(150,222,420,912,58,'#03091d','#7f9fe0',5);x.save();x.beginPath();x.roundRect(166,238,388,880,44);x.clip();x.fillStyle='#16398c';x.fillRect(166,238,388,880);
   for(const p of[[[140,420],[580,520]],[[140,640],[580,700]],[[260,230],[230,820]],[[440,230],[470,820]],[[140,830],[580,560]]])L(p,'#2f5fc4',17);for(const[a,b,u,v]of[[292,420,110,80],[300,560,120,70],[176,530,50,70],[490,590,60,60]])R(a,b,u,v,8,'#1d489f');
   L([[252,300],[246,458],[452,500],[462,664],[330,726]],Y,10);for(const[a,b]of[[252,300],[246,458],[452,500],[462,664]])O(a,b,13,W,'#0a1c4a',4);O(330,726,26,'rgba(255,200,30,.3)');O(330,726,15,Y,W,5);
   x.fillStyle='#0a1f56';x.fillRect(166,812,388,306);T('Pole UP-2207',196,872,36,W,600);T('40 ft, transformer',196,916,27,M);R(196,950,328,76,38,Y);T('Start inspection',360,999,30,'#0a1c4a',600,'center');R(300,1080,120,8,4,M);x.restore();R(300,256,120,26,13,'#03091d')}];
 PAGES.forEach((f,i)=>{x.save();x.setTransform(s,0,0,s,i*w*s,0);x.beginPath();x.rect(0,0,w,h);x.clip();const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#0e2f85');q.addColorStop(1,'#07174a');x.fillStyle=q;x.fillRect(0,0,w,h);T(AGENTS[i],40,116,66,W,600);R(40,154,84,8,4,Y);T('Example',680,1268,24,'#6f8fd0',400,'right');f();x.restore()});
}

/* ===== ground: asphalt, markings, pavement, and what is drawn on the map */
const uG={uRoad:{value:new T3.Color},uPave:{value:new T3.Color},uLot:{value:new T3.Color}},groundM=new T3.MeshStandardMaterial;
groundM.onBeforeCompile=s=>{Object.assign(s.uniforms,UC,uG);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+GLSL+`uniform vec3 uRoad,uPave,uLot;float ln(float x,float h,float w){return smoothstep(h+w,h-w*.5,abs(x))*min(1.,h/w*2.);}`)
  .replace('#include <map_fragment>',`float ho=hole(vW);if(ho<0.)discard;vec2 P=vW.xz,w=clamp(fwidth(P),.004,9.);float ax=abs(P.x),far=smoothstep(.15,.8,w.y),road=1.-smoothstep(7.,7.+w.x,ax),pave=smoothstep(7.,7.+w.x,ax)*(1.-smoothstep(13.4,13.4+w.x,ax));
    float n1=ns(P*.13),n2=ns(P*1.1),n3=ns(P*23.),wet=smoothstep(.42,.72,n1*.8+n2*.25);
    float joint=max(ln(fract(P.x/1.5)*1.5-.75,.012,w.x),ln(fract(P.y/1.5)*1.5-.75,.012,w.y))*(1.-far);
    vec3 base=uRoad*(.8+.25*n2+.35*(n3-.5)*(1.-far));base=mix(base,uPave*(.86+.16*hs(floor(P/1.5+.5))*(1.-far)+.1*n2)*(1.-.45*joint),pave);base=mix(base,uLot*(.7+.5*ns(P*.35)+.25*(n3-.5)*(1.-far)),1.-min(1.,road+pave));
    float dash=smoothstep(4.,4.-w.y,abs(fract(P.y/9.)*9.-2.)*2.),mk=ln(ax-.17,.06,w.x)+ln(ax-3.5,.06,w.x)*mix(dash,.4,far)+ln(ax-6.55,.05,w.x),zc=min(min(abs(P.y-66.),abs(P.y-226.)),abs(P.y-346.));
    float cw=step(ax,6.4)*smoothstep(1.7,1.6,zc)*mix(smoothstep(.28,.24,abs(fract(P.x/1.1)-.5)),.5,smoothstep(.2,.7,w.x));mk*=smoothstep(2.6,2.7,zc);
    float paint=min(1.,(mk+cw)*road)*(.62+.38*n3);base=mix(base,mix(vec3(.55),vec3(.96),uInk),paint*.8);
    float ro=mix(mix(.78,.34,wet*road*(1.-uInk)),.5,paint),on=smoothstep(uWave+2.,uWave-2.,P.y),edge=exp(-abs(P.y-uWave)*.16)*step(P.y,uWave+4.);
    vec2 gd=(fract(P/6.)-.5)*6.;float dots=smoothstep(.34+w.y,.34-w.y*.5,length(gd))*min(1.,.5/w.y);
    vec3 emi=uAc*((1.-on)*dots*.55+edge*.55)*mix(1.,.5,uInk);base*=mix(.35,1.,max(on,uInk));
    // coverage of the tower, strongest close to it
    vec2 q=P-vec2(${TX}.,${TZ}.);float a=atan(q.y,q.x),d=length(q)/(1.+.2*sin(3.*a+1.)+.08*sin(5.*a+2.)),cv=smoothstep(1.55,1.95,uP)*(1.-smoothstep(2.5,2.75,uP)),grow=smoothstep(1.55,2.05,uP)*92.;
    float band=fract(d/14.-uTm*.9),rg=smoothstep(w.x*.12+.045,0.,min(band,1.-band)),heat=smoothstep(grow,grow-12.,d)*exp(-d/52.);emi+=uAc*exp(-ho*9.)*1.2;emi+=uAc*cv*heat*(.13+rg*.9);base=mix(base,uAc*.55,cv*heat*.34);
    // the plot of the new building, until it is built
    vec2 bq=abs(P-vec2(${BIM[0]+13}.,${BIM[1]+15}.))-vec2(14.5,16.5);float bd=max(bq.x,bq.y),pl=(1.-smoothstep(2.3,2.6,uP))*on;emi+=uAc*pl*(ln(bd,.16,max(w.x,w.y))*1.2+step(bd,0.)*(.05+.10*step(fract((P.x+P.y)/2.4),.5*(1.-far)+.25*far)));
    if(uP>.1&&uP<.9){vec2 c=P-vec2(-1.75,uScn);float t=max(c.y-2.25,0.),h=c.x/(1.+t*.2),k=smoothstep(0.,1.5,t)*exp(-t*.08-h*h);base*=mix(.22,1.,smoothstep(0.,.8,length(max(abs(c)-vec2(.78,2.05),0.))));emi+=vec3(1.,.88,.7)*(base*2.4+.03)*k*(1.-uInk);}   // under the survey car, and its headlights
    float q1=scan(P.y),z1=cw*road*step(P.y,100.)*found(.535,.65);base=mix(base,uAc,max(z1*.8,min(1.,q1)*uInk));emi+=uAc*(q1+z1*.42)*(1.-uInk);
    diffuseColor.rgb=base;`)
  .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directDiffuse*=on;reflectedLight.directSpecular*=on;')   // no shadows of buildings that are not there yet
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=ro;')
  .replace('#include <emissivemap_fragment>',`totalEmissiveRadiance+=emi+base*lamps(vW,vec3(0.,1.,0.))*on;
    if(uInk<.5&&road>.5){vec3 Vd=normalize(vW-cameraPosition),Rr=reflect(Vd,vec3(0.,1.,0.));float zz=mod(P.y,28.)-14.;   // street lamps mirrored in the wet road
      vec3 L=vec3(sign(P.x)*5.9-P.x,7.9,0.);vec2 u=vec2(Rr.x/max(.03,Rr.y)*7.9-L.x,0.);float s1=exp(-u.x*u.x*.5),t=mod(P.y+Rr.z/max(.03,Rr.y)*7.9-14.+14.,28.)-14.;totalEmissiveRadiance+=vec3(1.,.72,.42)*wet*on*s1*exp(-t*t*.02)*.16;}`)}
const ground=new T3.Mesh(new T3.PlaneGeometry(2600,2600).rotateX(-Math.PI/2).translate(0,0,300),groundM);ground.receiveShadow=true;ground.renderOrder=1;city.add(ground);

/* ===== trees: the real trunk and leaf places from story/tree.js, drawn many times */
const leafM=new T3.MeshStandardMaterial({side:T3.DoubleSide,roughness:.75,alphaTest:.42,alphaToCoverage:true,color:'#fff',map:tex(128,128,x=>{let s=3;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<26;i++){x.save();x.translate(18+r()*92,18+r()*92);x.rotate(r()*6.3);const v=150+r()*105|0;x.fillStyle=`rgb(${v},${v},${v})`;x.beginPath();x.moveTo(-15,0);x.quadraticCurveTo(0,-9,15,0);x.quadraticCurveTo(0,9,-15,0);x.fill();x.restore()}},1)}),barkM=new T3.MeshStandardMaterial({roughness:.9});
for(const m of[leafM,barkM])m.onBeforeCompile=s=>{Object.assign(s.uniforms,UC);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform float uWave;').replace('#include <project_vertex>','vec4 ww=instanceMatrix*vec4(transformed,1.);vec4 oo=instanceMatrix*vec4(0.,0.,0.,1.);transformed*=smoothstep(uWave,uWave-26.,oo.z);vW=ww.xyz;\n#include <project_vertex>');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+GLSL).replace('#include <emissivemap_fragment>','diffuseColor.rgb*=mix(.45,1.1,smoothstep(3.,8.,vW.y));totalEmissiveRadiance+=diffuseColor.rgb*lamps(vW,normalize(vec3(-vW.x,2.,0.)))*.8;float q=scan(vW.z);totalEmissiveRadiance+=uAc*q*.8*(1.-uInk);diffuseColor.rgb=mix(diffuseColor.rgb,uAc,min(1.,q)*uInk);')};
{const b64=(s,T)=>new T(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer),v=Float32Array.from(b64(TREE.v,Int16Array),x=>x/4000),leaf=Float32Array.from(b64(TREE.l,Int16Array),x=>x/4000);
 const trunk=new T3.BufferGeometry;trunk.setAttribute('position',new T3.BufferAttribute(v,3));trunk.setIndex(new T3.BufferAttribute(b64(TREE.f,Uint16Array),1));trunk.computeVertexNormals();
 const leaves=(n,s)=>{const p=[],nn=[],uv=[],ix=[];for(let i=0;i<n;i++){const j=(i*7%(leaf.length/3))*3,c=[leaf[j],leaf[j+1],leaf[j+2]],q=new T3.Quaternion().setFromEuler(new T3.Euler(rnd(6.3),rnd(6.3),rnd(6.3))),o=new T3.Vector3(c[0],(c[1]-1.7)*1.3,c[2]).normalize();
   for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const e=new T3.Vector3(a*s,b*s,0).applyQuaternion(q);p.push(c[0]+e.x,c[1]+e.y,c[2]+e.z);nn.push(o.x,o.y,o.z);uv.push(a/2+.5,b/2+.5)}ix.push(...[0,1,2,0,2,3].map(k=>i*4+k))}
   const q=new T3.BufferGeometry;q.setAttribute('position',new T3.Float32BufferAttribute(p,3));q.setAttribute('normal',new T3.Float32BufferAttribute(nn,3));q.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));q.setIndex(ix);return q};
 const near=[],far=[],put=(x,z,s)=>(z>10&&z<250&&Math.abs(x)<13?near:far).push(at(x,0,z,0,rnd(6.3),0,s));
 for(let z=-22;z<610;z+=rnd(17,11))if(Math.abs(z-385)>26&&(z<26||z>68))put(-11.4+rnd(.5,-.5),z,rnd(2.5,1.8));
 for(const z of[-14,22,56,101,154,178,219,258,352,392,430,470,520,570])put(12+rnd(.4),z,rnd(2.1,1.6));for(let i=0;i<70;i++){const x=rnd(230,-230),z=rnd(600,-20);if(!TOPS.some(t=>Math.abs(t[0]-x)<15&&Math.abs(t[2]-z)<16)&&Math.abs(x)>16&&Math.hypot(x+29,z-387)>32&&Math.hypot(x-TX,z-TZ)>18)put(x,z,rnd(3,1.9))}
 const inst=(q,m,L)=>{const o=new T3.InstancedMesh(q,m,L.length);L.forEach((a,i)=>o.setMatrixAt(i,a));o.castShadow=o.receiveShadow=true;o.frustumCulled=false;city.add(o)};
 inst(trunk,barkM,phone?near.slice(0,8):near);inst(leaves(phone?700:1300,.19),leafM,near);inst(leaves(260,.36),leafM,far);inst(new T3.CylinderGeometry(.035,.07,1.9,6).translate(0,.95,0),barkM,far)}

/* ===== every line: dark cables, the fiber, parcels, links and light trails. A line is never thinner than a pixel, and is drawn up to story position t */
const lineMat=(un)=>new T3.ShaderMaterial({...premul,uniforms:{uAc:U.uAc,uInk:U.uInk,uPx:{value:.001},...un},
  vertexShader:'attribute vec4 aL;attribute float aS;uniform float uPx;varying vec4 vL;varying float vS,vD;void main(){float d=distance(cameraPosition,position),r=max(aL.z,d*uPx*(aL.w>.5?1.1:.6));vL=aL;vS=aS;vD=d;gl_Position=projectionMatrix*viewMatrix*vec4(position+normal*r,1.);}',
  fragmentShader:`uniform vec3 uAc;uniform float uP,uInk,uFog;varying vec4 vL;varying float vS,vD;void main(){float t=vL.x;if(t>uP||uP>vL.y)discard;float f=exp(-uFog*uFog*vD*vD*(vL.w>.5?.35:1.))*min(1.,(vL.y-uP)*6.);
    if(vL.w<.5){gl_FragColor=vec4(mix(vec3(.035),vec3(.28,.31,.36),uInk)*f,f);return;}
    if(vL.w>2.5){if(uP>.16&&uP<1.56&&(uP<.8||vS<228.))discard;float s=fract(vS/170.+uP*(vL.w>3.5?-1.6:1.6)+vL.z*9.),a=smoothstep(.0,.35,s)*smoothstep(.5,.42,s)*(1.-uInk)*f*smoothstep(-.1,.3,uP);gl_FragColor=vec4((vL.w>3.5?vec3(1.,.09,.05):vec3(1.,.9,.72))*a*2.4,0.);return;}
    float head=exp(-(uP-t)*30.),flow=vL.w>1.5?.35+1.5*pow(fract(vS*.02-uP*3.),6.):1.+.6*pow(fract(vS*.012-uP*2.5),10.);vec3 c=uAc*(1.25*flow+head*3.)+vec3(.35)*(flow*.4+head);bool dot=uFog==0.&&vL.z>.002;if(uFog==0.)c=dot?vec3(1.):c*.6;
    gl_FragColor=uInk>.5?vec4(uFog>0.||(t>1.&&!dot)?uAc*f:vec3(f),f):vec4(c*f,f*.6);}`});
function lineMesh(L,un){const p=[],n=[],a=[],s=[],ix=[],N=6,x=new T3.Vector3,y=new T3.Vector3,d=new T3.Vector3;
  for(const l of L){let len=0;const base=p.length/3;l.pts.forEach((q,i)=>{const A=l.pts[Math.max(0,i-1)],B=l.pts[Math.min(l.pts.length-1,i+1)];d.set(B[0]-A[0],B[1]-A[1],B[2]-A[2]).normalize();x.set(Math.abs(d.y)>.95?1:0,Math.abs(d.y)>.95?0:1,0).cross(d).normalize();y.crossVectors(d,x);if(i)len+=Math.hypot(q[0]-l.pts[i-1][0],q[1]-l.pts[i-1][1],q[2]-l.pts[i-1][2]);
      for(let k=0;k<N;k++){const t=k/N*6.28318,c=Math.cos(t),e=Math.sin(t);p.push(q[0],q[1],q[2]);n.push(x.x*c+y.x*e,x.y*c+y.y*e,x.z*c+y.z*e);a.push(q[3],l.out,l.r,l.kind);s.push(len);if(i){const u=base+(i-1)*N+k,v=base+(i-1)*N+(k+1)%N;ix.push(u,v,v+N,u,v+N,u+N)}}})}
  console.assert(p.every(Number.isFinite)&&L.every(l=>l.pts.every((q,i)=>!i||q[3]>=l.pts[i-1][3])),'lines: bad point, or a line whose t goes backwards');
  const q=new T3.BufferGeometry;for(const[k,v,c]of[['position',p,3],['normal',n,3],['aL',a,4],['aS',s,1]])q.setAttribute(k,new T3.Float32BufferAttribute(v,c));q.setIndex(ix);const m=new T3.Mesh(q,lineMat(un));m.frustumCulled=false;return m}
for(const u of[[4.6,240]])for(const q of[.9,1.7])ln(Array.from({length:33},(_,k)=>[u[0]+Math.cos(k*.19635)*q,.3,u[1]+Math.sin(k*.19635)*q,1.7+k*.004]),.07,1,2.55);   // who the 5G beams serve
const FXX=PX-.27,main=[[FXX,.35,-60,-.6],[FXX,.35,0,.3],[FXX,FY,0,.66]];
POLES.slice(1).forEach((z,i)=>{for(let k=1;k<=12;k++)main.push([FXX,FY-3.6*(k/12)*(1-k/12),z-40+k/12*40,.66+(i+k/12)*.06])});
main.push([FXX,.35,280.1,1.72],[TX+.9,.35,TZ-3,1.78],[TX+.9,TH-3,TZ-.5,1.97]);
ln(main,.035,1);
// wind on the checked pole, and the cable that goes on underground
for(const[y,l]of[[11.2,3.1],[9.6,2.8],[7.2,2.4],[5.4,2],[3.6,1.6]]){const b=PX-.45,t=.8+(12-y)*.008;ln([[b-l,y,PZ,t],[b,y,PZ,t+.08]],.022,1,1.1);for(const e of[-.16,.16])ln([[b,y,PZ,t+.08],[b-.3,y+e,PZ,t+.1]],.022,1,1.1)}
{const A=[.02,0,-15,0],a=[PX,10.9,PZ+.1],b=[PX+1.3,.15,PZ+6.8],q=u=>V(a,V(b,a,-1),u);rod(a,b,.016,.016,6,3,A);rod(q(.72),q(.97),.045,.045,10,20,A);rod(q(.95),q(1.0),.06,.06,8,3,A);
 const x=PX+1.75;ln([[x,.1,PZ,.84],[x,12.6,PZ,.92]],.016,1,1.1);for(const y of[.1,12.6])ln([[x-.28,y,PZ,.84],[x+.28,y,PZ,.93]],.016,1,1.1);
 const m=Array.from({length:21},(_,k)=>{const t=(200-k*11)*D;return[PX+Math.cos(t)*1.15,1.0+Math.sin(t)*.75,PZ-.4,.88+k*.002]}),e=m[20];ln(m,.03,1,1.1);for(const[u,v]of[[.02,.36],[.36,.02]])ln([[e[0]+u,e[1]+v,PZ-.4,.92],[e[0],e[1],PZ-.4,.93]],.03,1,1.1)}
ln([[FXX+.1,8,PZ+.03,1.06],[FXX+.1,.2,PZ+.03,1.1],[9.2,-1.06,48.5+UZ,1.14],[9.2,-1.06,53.1+UZ,1.18]],.03,1,1.56);ln([[8.35,0,50.6+UZ,1.14],[8.35,-.91,50.6+UZ,1.18]],.012,1,1.33);for(const y of[0,-.91])ln([[8.2,y,50.6+UZ,1.14],[8.5,y,50.6+UZ,1.18]],.012,1,1.33);
ln([[FXX,.35,-60,-.28],[FXX,.35,280,-.02],[TX,.35,TZ-4,.02]],.14,1,.33);
for(const z of POLES)ln(Array.from({length:33},(_,k)=>[PX+Math.cos(k*.19635)*2.2,.4,z+Math.sin(k*.19635)*2.2,-.2+z/2000]),.09,1,.33);
for(const x of[2.1,1.4,5.2,4.5])ln([[x,.65,-60,-9],[x,.65,280,-9],[x,.65,620,-9]],.03+(x<3?0:.05),3,3.4);for(const x of[-2.1,-1.4,-5.2,-4.5])ln([[x,.75,-60,-9],[x,.75,280,-9],[x,.75,620,-9]],.03+(x>-3?.02:.07),4,3.4);
for(const[x,z,w,d]of PAR){const t=-.26+Math.max(0,z)/600*.2,a=x-.7,b=z-.7,c=x+w+.7,e=z+d+.7;ln([[a,.25,b,t],[c,.25,b,t+.03],[c,.25,e,t+.06],[a,.25,e,t+.09],[a,.25,b,t+.12]],.09,2,.33)}
mesh();const UL={uP:UC.uP,uFog:{value:0}},lines=lineMesh(LN,UL);city.add(lines);

/* ===== radio waves: pieces of spheres that grow from the antenna and fade. 0 = 4G, wide and slow, one third of a circle per sector. 1 = 5G, narrow beams aimed at people. 2 = small cells, all round. 3 = the soft light inside a 5G beam */
const TOPY=TH-2.2,roofAt=(x,z)=>{const t=TOPS.reduce((a,b)=>Math.hypot(b[0]-x,b[2]-z)<Math.hypot(a[0]-x,a[2]-z)?b:a);return[t[0],t[1]+1.3,t[2]]},USERS=[[4.6,1.2,240],roofAt(-28,262)],waves=(()=>{const p=[],a=[],b=[],c=[],ix=[],add=(o,az,tilt,ha,hv,R,n,kind,nx,ny)=>{for(let w=0;w<n;w++){const q=p.length/3;for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){p.push(...o);a.push(i/nx*2-1,j/ny*2-1,w/n,kind);b.push(az,tilt,ha,hv);c.push(R);if(i&&j){const e=q+i*(ny+1)+j;ix.push(e,e-1,e-ny-2,e,e-ny-2,e-ny-1)}}}};
  for(let k=0;k<3;k++)add([TX,TOPY,TZ],k*2.0944+3.6,-.07,.86,.085,92,7,0,44,4);
  for(const u of USERS){const x=u[0]-TX,y=u[1]-TOPY,z=u[2]-TZ,h=Math.hypot(x,z);add([TX,TOPY,TZ],Math.atan2(z,x),Math.atan2(y,h),.10,.022,Math.hypot(h,y),12,1,16,4);add([TX,TOPY,TZ],Math.atan2(z,x),Math.atan2(y,h),.10,0,Math.hypot(h,y),1,3,12,12)}
  for(const z of[238,266,294,322])add([8.3,9.4,z],0,0,Math.PI,.10,17,3,2,48,4);
  const q=new T3.BufferGeometry;for(const[k,v,n]of[['position',p,3],['aU',a,4],['aD',b,4],['aR',c,1]])q.setAttribute(k,new T3.Float32BufferAttribute(v,n));q.setIndex(ix);
  const m=new T3.Mesh(q,new T3.ShaderMaterial({...premul,side:T3.DoubleSide,uniforms:{uAc:U.uAc,uInk:U.uInk,uP:UC.uP,uTm:UC.uTm,uHi:UC.uHi},vertexShader:`attribute vec4 aU,aD;attribute float aR;uniform float uTm;varying vec4 vU;varying float q;
    void main(){vU=aU;q=fract(aU.z+uTm*(aU.w<.5?.13:aU.w<1.5?.22:.3));float r=mix(aU.w<1.5?3.4:.3,aR,q),h=aD.x+aU.x*aD.z,e=aD.y+aU.y*aD.w;if(aU.w>2.5){q=aU.y*.5+.5;r=mix(3.4,aR,q);}gl_Position=projectionMatrix*viewMatrix*vec4(position+vec3(cos(e)*cos(h),sin(e),cos(e)*sin(h))*r,1.);}`,
    fragmentShader:`uniform vec3 uAc,uHi;uniform float uInk,uP;varying vec4 vU;varying float q;void main(){float v=vU.y*vU.y,a;
      if(vU.w<.5)a=smoothstep(1.,.62,abs(vU.x))*(exp(-v*26.)*.5+(1.-v)*.07)*pow(1.-q,1.3);else if(vU.w<1.5)a=smoothstep(1.,.55,abs(vU.x))*exp(-v*7.)*(.95-q*.35);else if(vU.w<2.5)a=exp(-v*9.)*.55*pow(1.-q,1.2);else a=(1.-vU.x*vU.x)*(1.-q*.5)*.26;
      a*=smoothstep(0.,.06,q)*smoothstep(1.62,1.9,uP)*(1.-smoothstep(2.4,2.62,uP));if(a<.003)discard;vec3 c=vU.w<.5?mix(uHi,uAc,.15*uInk):uAc*1.25;gl_FragColor=vec4(c*a,a*mix(.12,.9,uInk));}`}));m.frustumCulled=false;city.add(m);return m})();

/* ===== the look of the city in each theme */
let envC;
function lightCity(ac,l){const i=l.ink,C=h=>new T3.Color(h),L=C(l.land),A=C(ac),k=(c,s)=>C(c).multiplyScalar(s),mx=(a,b,t)=>C(a).lerp(C(b),t);
  const pal=i?[C('#efe3d0'),C('#aec2dc'),C('#ddd8ce'),C('#a9b2bf'),C('#4b5563'),C('#f7f8fa'),C('#a58a6c'),C('#5a86b8'),A,C('#fff3dc'),C('#c3cad4'),C('#2d333d')]
    :[k(L,.85).lerp(C('#857a70'),.3),k(L,.6).lerp(C('#565a62'),.35),k(L,.8).lerp(C('#8a8a88'),.4),C('#aab0b9'),C('#1b1d21'),C('#dfe2e7'),C('#6b4d35'),mx(l.land,'#5d6f86',.5).multiplyScalar(.55),A,C('#ffd9a0'),C('#c4c8cf'),C('#101114')];
  pal.push(...TIA.map(C),C(i?'#a08a72':'#6b5440'));pal.forEach((c,j)=>UC.uPal.value[j].copy(c));uG.uRoad.value.copy(i?C('#6d7889'):k(L,.24).lerp(C('#1c1d21'),.5));uG.uPave.value.copy(i?C('#d2d0c8'):k(L,.62).lerp(C('#55555a'),.4));uG.uLot.value.copy(i?C('#92b583'):k(L,.36).lerp(C('#23301f'),.4));
  leafM.color.copy(i?C('#5d9452'):mx('#5b8a4e',l.land,.35));barkM.color.copy(i?C('#8b7a69'):C('#4a3a2e'));
  const s=new T3.Scene,sky=new T3.ShaderMaterial({side:T3.BackSide,uniforms:{a:{value:i?C('#9cc2ee'):k(l.sea,1.5).lerp(L,.10)},b:{value:i?C('#ffffff'):mx(l.land,ac,.35).multiplyScalar(1.15)},c:{value:i?C('#c9d0da'):k(L,.10)}},vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 w;uniform vec3 a,b,c;void main(){float y=normalize(w).y;gl_FragColor=vec4(y<0.?mix(b*.35,c,min(1.,-y*5.)):mix(b,a,pow(min(1.,y*1.7),.55)),1.);}'});
  s.add(new T3.Mesh(new T3.SphereGeometry(40,32,24),sky));const p=(x,y,z,w,h,c,v)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({color:C(c).multiplyScalar(v),side:T3.DoubleSide}));m.position.set(x,y,z);s.add(m);m.lookAt(0,0,0)};
  if(!i){p(-18,17,-17,13,9,'#fff0d8',6);p(24,7,-14,3,14,ac,2.4);p(-22,5,18,3,11,'#cfe0ff',2);p(6,28,8,20,4,'#ffffff',1.6)}
  envC?.dispose();envC=pm.fromScene(s,.02);city.environment=envC.texture;city.environmentIntensity=i?.46:1.35;sunC.intensity=i?2.5:4.2;sunC.color.set(i?'#fff4e4':'#e6ecff')}
{const c=sunC.shadow.camera,z=phone?2048:4096;sunC.position.set(0,0,235).addScaledVector(SUNC,420);sunC.target.position.set(0,0,235);c.left=-300;c.right=300;c.bottom=-250;c.top=250;c.near=60;c.far=800;sunC.shadow.mapSize.set(z,z);sunC.shadow.normalBias=.18;sunC.shadow.bias=-.0004;sunC.castShadow=true}

/* ===== joining the two scenes: a ring opens from the middle of the picture, with a bright edge */
const comb=sh('uniform sampler2D b;uniform vec2 c;uniform vec3 uAc;uniform float r,asp,ink;void main(){vec2 q=(u-c)*vec2(asp,1.);float d=length(q),e=d-r,k=smoothstep(.012,-.012,e),g=exp(-abs(e)*26.)*step(.001,r);vec2 o=normalize(q+1e-5)*g*.02;vec4 A=texture2D(t,u+o),B=texture2D(b,u-o);gl_FragColor=mix(A,B,k);gl_FragColor.rgb+=uAc*(g*.5+smoothstep(.006,0.,abs(e))*1.6)*(1.-ink*.5)*smoothstep(1.7,1.2,r);}',
  {t:{value:null},b:{value:null},p:{value:new T3.Vector2},c:{value:new T3.Vector2},uAc:U.uAc,r:{value:0},asp:{value:1},ink:U.uInk});
// the scenes are drawn smaller while the picture moves on a slow device, and once at full size when it comes to rest
let sets={},W=0,H=0,S=1,res=.85;const hf={type:T3.HalfFloatType,depthBuffer:false},freeSet=k=>{const q=sets[k];if(q){[q.rt,q.rt2,q.rt3,...q.bl].forEach(t=>t.dispose());delete sets[k]}},
 setOf=k=>sets[k]||(sets[k]=(()=>{const w=Math.round(cv.width*k),h=Math.round(cv.height*k),big=()=>new T3.WebGLRenderTarget(w,h,{type:T3.HalfFloatType,samples:4});return{rt:big(),rt2:big(),rt3:new T3.WebGLRenderTarget(w,h,hf),bl:[2,4,8,16,32,64].map(j=>new T3.WebGLRenderTarget(Math.max(2,w/j|0),Math.max(2,h/j|0),hf))}})());
function size(){W=st.clientWidth;H=st.querySelector('.stage').clientHeight;S=Math.min(devicePixelRatio||1,phone?2:1.6);R.setPixelRatio(S);R.setSize(W,H,false);Object.keys(sets).forEach(freeSet);cam.aspect=camC.aspect=W/H}
let shadowDirty=true;
function draw(p,k){const{rt,rt2,rt3,bl}=setOf(k),q=S*k;stars.material.uniforms.s.value=q*1.3;arcs.material.uniforms.uPx.value=2*Math.tan(14*D)/(H*q)*1.1;lines.material.uniforms.uPx.value=2*Math.tan(18*D)/(H*q);const w=p<2?sm(-.36,-.12,p):1-sm(4.42,4.76,p),l=look();let src=rt;
  const G=t=>{R.toneMapping=T3.ACESFilmicToneMapping;R.shadowMap.needsUpdate=sat.visible;R.setRenderTarget(t);R.clear();R.render(scene,cam)},K=t=>{R.shadowMap.needsUpdate=shadowDirty;shadowDirty=false;R.setRenderTarget(t);R.clear();R.render(city,camC)};
  if(w<=0)G(rt);else if(w>=1)K(rt);else{G(rt);K(rt2);const c=comb.uniforms;c.t.value=rt.texture;c.b.value=rt2.texture;c.r.value=w*w*1.75;c.asp.value=W/H;c.c.value.set(wide()?.66:.5,wide()?.52:.63);pass(comb,src=rt3)}
  if(l.bloom){let a=src;bl.forEach((t,i)=>{down.uniforms.t.value=a.texture;down.uniforms.p.value.set(.5/t.width,.5/t.height);down.uniforms.k.value=i?0:1;pass(down,t);a=t});R.autoClear=false;for(let i=bl.length-1;i>0;i--){up.uniforms.t.value=bl[i].texture;up.uniforms.p.value.set(.5/bl[i].width,.5/bl[i].height);pass(up,bl[i-1])}R.autoClear=true}
  fin.uniforms.t.value=src.texture;fin.uniforms.b.value=bl[0].texture;fin.uniforms.k.value=l.bloom*.42;fin.uniforms.asp.value=W/H;pass(fin,null)}

/* ===== globe camera. q: 0 whole globe, .5 the USA, 1 the Bay Area. e: the closing view, 0..1 */
const wide=()=>W>799,px=new T3.Vector2,pt=new T3.Vector2,v1=new T3.Vector3,v2=new T3.Vector3;
const sN=new Set(['bay','6','02','15','72','11']),BAY=[-122.2,37.8],hub=GD.states.filter((s,i,a)=>!sN.has(s.f)&&a.findIndex(o=>o.f===s.f)===i).map(s=>s.c),garc=[];
// shortcut: the closing lines go to every second state as decoration; replace with the real list of states when the client gives it
const fly2=(c,t,dt,up=9)=>{const a=vec(...BAY),b=vec(...c),L=a.angleTo(b);garc.push({pts:Array.from({length:49},(_,k)=>{const u=k/48,d=a.clone().lerp(b,u).normalize().multiplyScalar(1.012+Math.min(up,L*.32)*4*u*(1-u));return[d.x,d.y,d.z,t+u*dt]}),r:.0011,kind:1,out:9})},
 ring=(c,q,t,r=.0011)=>{const b=vec(...c),e=new T3.Vector3(Math.cos(c[0]*D),0,-Math.sin(c[0]*D)),n=new T3.Vector3().crossVectors(b,e);garc.push({pts:Array.from({length:25},(_,k)=>{const w=k/24*6.28318,d=b.clone().multiplyScalar(1.0135).addScaledVector(e,Math.cos(w)*q).addScaledVector(n,Math.sin(w)*q);return[d.x,d.y,d.z,t]}),r,kind:1,out:9})};
hub.filter((_,i)=>i%2==0).forEach((c,i)=>{const t=.12+i%8*.05;fly2(c,t,.4);ring(c,.0085,t+.4)});garc.forEach(l=>l.out=1.7);   // the state lines fade while the USA is on the far side, so they do not cross the close view of Europe
// the world: place, time its line starts, how long it flies
const dot=(c,t)=>{ring(c,.007,t,.007);ring(c,.018,t,.006);ring(c,.042,t,.0025)};
dot(BAY,1.04);[[EU,1.07,.21],[IND,1.28,.26],[AUS,1.31,.3]].forEach(([c,t,dt])=>{fly2(c,t,dt,.25);dot(c,t+dt)});
const arcs=lineMesh(garc,{uP:{value:-1},uFog:{value:0}});scene.add(arcs);
const SUN0=SUN.clone(),YA=new T3.Vector3(0,1,0);   // g: the closing turn, 0..1: from the USA east to India and Australia, then back to close in on Europe. The light turns with it
function pose(q,intro,e,g=0){const far=wide()?5.35:8.2,g1=sm(0,.28,g)-sm(.7,1,g),turn=e<0?0:(seg([[0,-97],[.28,-38],[.66,85],[1,EU[0]]],g)+97)*D;SUN.copy(SUN0);SUN.y-=.62*sm(.3,.66,g)*g1;SUN.normalize().applyAxisAngle(YA,turn);scene.environmentRotation.y=turn;const a=sm(0,.52,q),b=sm(.38,.74,q)*(e<0?1:0),lo=(e<0?mix(mix(-66,wide()?-105:-113,a),BAY[0],b):mix(-90,-97,e)+turn/D)+pt.x*mix(5,.8,a),la=e<0?mix(mix(20,38.2,a),BAY[1],b):mix(35,38,e)+seg([[0,0],[.28,-4],[.66,-32],[1,EU[1]-38]],g),th=((e<0?mix(mix(0,34,a),50,b):mix(46,36,e)*(1-g1))-pt.y*mix(4,1.5,a))*D,ds=e<0?Math.exp(mix(mix(Math.log(far),Math.log(wide()?1.42:2.1),a),Math.log(wide()?.36:.5),b)):mix(mix(.9,1.62,e)*(wide()?1:1.6),far*1.12,g1);
  const n=vec(lo,la),E=v1.set(Math.cos(lo*D),0,-Math.sin(lo*D)),north=new T3.Vector3().crossVectors(n,E),tg=n.clone().multiplyScalar(sm(0,.42,q)*(1-g1));
  cam.position.copy(tg).addScaledVector(n,Math.cos(th)*ds).addScaledVector(north,-Math.sin(th)*ds);cam.up.copy(north);cam.lookAt(tg);cam.near=Math.max(.01,ds*.05);
  if(wide())cam.setViewOffset(W,H,-W*mix(.15,e<0?.13:.17,a),mix(-H*.02,H*.02,a)-H*.05*g1,W,H);else cam.setViewOffset(W,H,0,H*.13,W,H);cam.updateMatrixWorld();
  arcs.visible=e>=0;arcs.material.uniforms.uP.value=e+g;if(e>=0){sun.position.copy(SUN).multiplyScalar(3);sun.target.position.set(0,0,0)}sat.visible=beam.visible=e<0;
  const k=sm(.1,.5,q),T=vec(mix(-97,BAY[0],k),mix(39,BAY[1],k)),rho=mix(9.5,1.7,k)*D,f=sm(.45,1.05,intro);
  U.uT.value.copy(T);U.uRho.value=rho*mix(.2,1,f);U.uSpot.value=e<0?f*mix(1,.35,sm(.75,1,q)):0;U.uFocus.value=e<0?sm(.3,.62,q):0;U.uLift.value=e<0?sm(.08,.5,q):1;U.uScan.value=e<0?intro*1.25:9;U.uFar.value=e<0?0:g1;U.uReg.value.set(sm(1.27,1.5,e+g),sm(1.53,1.7,e+g),sm(1.6,1.77,e+g));if(e>=0)return;
  // the satellite moves along its orbit; its dish always faces the spot it scans
  const P=vec(mix(wide()?-33:-44,-72,k),mix(33,48,q),mix(1.66,1.5,q)),scl=mix(.066,.04,a);
  sat.position.copy(P);sat.scale.setScalar(scl);v1.copy(T).sub(P).normalize();v2.copy(SUN).cross(v1).normalize();sat.quaternion.setFromRotationMatrix(new T3.Matrix4().makeBasis(v2,v1.clone().cross(v2),v1));sat.rotateZ(.5+pt.x*.1);
  beam.material.uniforms.uA.value.copy(P).addScaledVector(v1,scl*3.1);beam.material.uniforms.uB.value.copy(T).multiplyScalar(Math.cos(rho));beam.material.uniforms.uK.value=f*(1-sm(.6,.9,q));
  sun.position.copy(P).addScaledVector(SUN,2);sun.target.position.copy(P);const c=sun.shadow.camera,z=scl*11;if(c.right!==z){c.left=c.bottom=-z;c.right=c.top=z;c.near=.5;c.far=3;c.updateProjectionMatrix();sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.0006;sun.shadow.bias=-.0004}}

/* ===== city camera stops: story position, eye, look-at, fog */
const CAM=[[-.36,[-60,420,-60],[6,0,130],.0011],[.02,[-74,128,-34],[6,0,104],.0021],[.2,[-2.1,15,-21],[-1.6,0,-2],.004],[.27,[-1.9,12.5,-18.5],[-1.4,.2,1],.004],[.36,[0,3.1,-1],[0,3.4,40],.0042],[.47,[0,3.1,0],[0,3.4,41],.0042],[.54,[0,3.2,46.5],[0,3.3,90],.0042],[.64,[0,3.2,47.5],[0,3.2,91],.0042],
  [.93,[1.6,6.7,93],[7.7,7.3,122],.0036],[1.05,[1.8,6.8,94],[7.8,7.3,122],.0036],[1.24,[-3,6.6,124.6],[8.7,-1.0,136],.003],[1.3,[-2.4,6.2,125.4],[8.8,-1.05,136.2],.003],[1.41,[7.35,-.2,134.55],[9.22,-1.1,135.75],.003],[1.46,[7.3,-.12,134.75],[9.22,-1.08,135.8],.003],[1.52,[3.4,6.5,142],[9,5.5,176],.0034],[1.66,[-2.5,9,180],[12,20,246],.0036],[2,[-26,30,206],[22,41,302],.003],[2.35,[-2,50,250],[6,42,318],.0034],[2.58,[4,47,262],[-27,24,387],.0032],[2.74,[6,42,266],[-29,27,387],.003],[2.89,[7,40,269],[-29,27,387],.003],[3.13,[-12.6,28.2,370.6],[-22.9,29.1,377.2],.0034],[3.22,[-12.8,28.2,370.9],[-22.9,29,377.2],.0034],[3.28,[2,68,332],[-32,25,387],.003],[3.34,[2,67,333],[-32,25,387],.003],[3.58,[8,44,278],[-29,27,387],.003],[3.69,[11,46,279],[-29,27,387],.003],[3.87,[-2.4,28.4,346],[20.5,25.5,350.2],.0026],[4.42,[.4,27.8,348],[20.5,25.5,350.2],.0026]];
const seg=(a,p)=>{let k=1;while(k<a.length-1&&p>a[k][0])k++;const[x,u]=a[k-1],[y,v]=a[k];return mix(u,v,sm(x,y,p))};
console.assert(CAM.every((c,i)=>!i||c[0]>2.4||c[1][2]>=CAM[i-1][1][2]),'camera: goes backwards along the street');
const AI0=3.84,AI1=.115;   // when the first screen of the AI hall is shown, and how long each takes. Same as the AI chips in content/story.ts
function fly(p){let i=0;while(i<CAM.length-2&&p>CAM[i+1][0])i++;const[a,e,g,f]=CAM[i],[b,o,h,m]=CAM[i+1],u=Math.min(1,Math.max(0,(p-a)/(b-a))),s=mix(u,u*u*(3-2*u),.75),d=[0,1,2].map(k=>mix(g[k],h[k],s)),E=[0,1,2].map(k=>mix(e[k],o[k],s));
  const ai=sm(3.74,3.87,p);camC.fov=wide()?36:47;const mid=sm(.18,.3,p)*(1-sm(.66,.9,p));if(!wide()){const z=seg([[.3,0],[.36,18],[.47,18],[.54,12],[.64,12],[.75,0]],p);E[2]-=z;d[2]-=z;d[0]+=seg([[3,0],[3.13,2.2],[3.23,2.2],[3.28,0]],p);d[1]+=seg([[.47,0],[.54,-1.7],[.64,-1.7],[.75,0],[3,0],[3.13,1.3],[3.23,1.3],[3.28,0]],p)}   // a phone is narrow: it stands further back
  if(p>3.7){const q=seg([[3.74,0],[3.88,-5.7],[4.38,5.7]],p)*(wide()?1-sm(1.1,1.55,W/H):1);E[2]+=q*.75;d[2]+=q;if(!wide())E[0]+=3*sm(3.72,3.88,p)}   // and passes along the screens of the AI hall one by one, as does an upright tablet
  const r=Math.hypot(E[0]-d[0],E[1]-d[1],E[2]-d[2])*(1-mid*.85);camC.position.set(E[0]-pt.x*r*.05*(1-ai),Math.max(p>1.1&&p<1.6?-2:1.6,E[1]-pt.y*r*.035),E[2]-pt.x*r*.04*ai);camC.lookAt(...d);
  if(wide())camC.setViewOffset(W,H,W*mix(-.085*(1-mid),-.185,ai),0,W,H);else camC.setViewOffset(W,H,0,H*.10,W,H);camC.near=Math.min(4,.08+r*(1-mid*.5)*.03);camC.updateProjectionMatrix();camC.updateMatrixWorld();
  city.fog.density=UL.uFog.value=mix(f,m,s)*(U.uInk.value?.8:1);UC.uP.value=p;UC.uAi.value=(p-AI0)/AI1;UC.uWave.value=mix(-70,660,sm(-.28,.2,p));waves.visible=p>1.6&&p<2.65;VAN[2]=-.45+(UC.uScn.value=seg([[.27,-6],[.36,13],[.47,14.5],[.54,60.4],[.64,61.4],[.9,330]],p));vanMesh.forEach(m=>{m.position.z=UC.uScn.value;m.visible=p>.1&&p<.9});const street=p>.15&&p<1.3;if(carMesh[0].visible!==street){carMesh.forEach(m=>m.visible=street);shadowDirty=true}
  hall.forEach(m=>m.visible=p>3.7);
  const built=p>2.75;if(bimMesh[0].castShadow!==built){bimMesh.forEach(m=>m.castShadow=built);shadowDirty=true}}

/* ===== labels pinned to real places: position, from, to, words */
// where the line of each asset panel touches the thing it describes; the panels are `assets` in content/story.ts, in the same order
const PIN=[[PX-.2,8.6,40],[-7.88,2.75,26],[-1.6,6.35,68.4],[3,.05,65.2],
  [-29,30.4,372],[-25.2,31,372.5],[-21.5,29.75,379.2],[-35.5,28.7,379.5],[-31,33,371.9]];
const LAB=[[vec(-97,39,1.02),-9,-.88,'United States',1],[vec(...BAY,1.03),-.64,-.3,phone?'Bay Area':'Bay Area, California',1],[[-13,.3,52],-.12,.2,'Parcel'],[[PX,12.5,80],-.1,.2,'Pole located'],[[FXX,.4,18],-.08,.2,'Route'],[VAN,.17,.35,'Survey car with laser scanner'],
  [[PX+1.2,12.1,PZ-.2],.86,1.1,'Wire tension|450 lb each',0,'t',1],[[PX+1.75,8,PZ],.86,1.1,'Pole height|40 ft',0,'h',1],[[PX+.55,9.7,PZ],.86,1.1,'Transformer|220 lb',0,'x',1],[[PX-2.9,11.2,PZ],.86,1.1,'Wind 90 mph|420 lb',0,'w'],[[FXX-.1,FY-.4,PZ],.86,1.1,'Fiber cable|85 lb at 20 ft',0,'f'],[[PX+.85,3.9,PZ+4.5],.88,1.1,'Guy wire|950 lb',0,'g'],[[PX-1,1.2,PZ-.4],.9,1.1,'Ground moment|29,600 lb-ft',0,'m'],[[9.4,-.9,57.3+UZ],1.18,1.34,'Fiber ducts'],[[6.2,-1.7,52.6+UZ],1.2,1.34,'Water'],[[4.9,-1.18,58+UZ],1.2,1.34,'Gas'],[[11.7,-.8,51.5+UZ],1.2,1.34,'Power'],[[9.4,.04,60+UZ],1.2,1.34,'Handhole'],[[9.2,-.97,54.1+UZ],1.37,1.49,'Jacket'],[[9.2,-.98,54.72+UZ],1.37,1.49,'Steel armor'],[[9.24,-.92,55.95+UZ],1.38,1.49,'12 tubes'],[[TX,TH+3,TZ],1.75,2.5,'Cell tower, 3 sectors'],[[TX-6,TOPY-2.5,TZ-4],1.85,2.35,'4G: wide waves'],[[15,30,273],1.85,2.35,'5G: beam to user',0,'',1],[[8.3,9.9,266],1.8,2.3,'5G small cell'],[vec(...BAY,1.03),4.76,9,'United States',1],[vec(...EU,1.03),4.8,9,'Europe',1],[vec(...IND,1.03),4.872,9,'India',1],[vec(...AUS,1.03),4.882,9,'Australia',1,'',phone]];
function pins(p,intro){assets.forEach((e,i)=>{const on=p>+e.dataset.a&&p<+e.dataset.b;e.classList.toggle('on',on);if(p<e.dataset.a-.05||p>+e.dataset.b+.05)return;e.classList.toggle('fix',p>3.21);v1.set(...PIN[i]).project(camC);if(v1.z>1)return;const x=(v1.x*.5+.5)*W,y=(.5-v1.y*.5)*H;e.style.transform=`translate(${x}px,${y}px)`;if(wide())e.classList.toggle('l','l'in e.dataset||x+e.querySelector('article').offsetWidth+76>W);else{e.style.setProperty('--x',-x+'px');e.style.setProperty('--y',-y+'px')}});
  LAB.forEach(([q,a,b,w,gl,,left],i)=>{const e=tags[i],o=Math.min(1,(p-a)*14,(b-p)*14)*(i?1:sm(.6,1.05,intro)),wd=Math.max(...w.split('|').map(t=>t.length))*8.4+20;if(o<=0){if(e.style.visibility!=='hidden')e.style.visibility='hidden';return}
  gl?v1.copy(q):v1.set(...q);const front=!gl||q.dot(cam.position)>1.12;v1.project(gl?cam:camC);const x=(v1.x*.5+.5)*W,y=(.5-v1.y*.5)*H,ok=front&&v1.z<1&&x-(left?wd:0)>W*(wide()?left?.37:.42:.02)&&x+(left?0:wd)<W-(wide()&&!gl&&y<505?360:8)&&y>(wide()?w.includes('|')?168:gl?110:142:gl?130:230)&&y<H*(wide()?.92:.5);e.style.opacity=ok?o:0;e.style.visibility=ok?'visible':'hidden';e.style.transform=`translate(${x}px,${y}px)`})}

/* ===== theme, scroll, page ===== */
let st,assets=[],tags=[],name='',cur=-1,ready=0,warm=0,raf=0,t0=0,last=0,slow=16,dirty=true;
const look=()=>LOOK[name]||LOOK.mixed,root=document.documentElement;let acc='';
function theme(){const t=root.dataset.theme,cs=getComputedStyle(st),ac=cs.getPropertyValue('--accent').trim();if(t===name&&ac===acc)return;name=t;acc=ac;const l=look();
  U.uAc.value.set(ac);UC.uHi.value.set(cs.getPropertyValue('--hi').trim());U.uSea.value.set(l.sea);U.uLand.value.set(l.land);U.uM.value=l.m;U.uInk.value=l.ink;R.toneMappingExposure=l.ex;stars.visible=!l.ink;fin.uniforms.v.value=l.ink?.05:.3;
  [['g0',cs.getPropertyValue('--bg').trim()],['g1',l.mid]].forEach(([k,h])=>fin.uniforms[k].value.set(...[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)));light(l);lightCity(ac,l)}
// HOLD: [screens of scroll, story position]. Panels get most of the scroll, the camera moves between them get little.
// The last number is the height of .story in Story.css less one screen: change them together.
const still=matchMedia('(prefers-reduced-motion:reduce)'),HOLD=[[0,-1],[.5,-.36],[.85,.03],[1.05,.16],[1.45,.385],[1.95,.475],[2.05,.535],[2.55,.65],[2.8,.86],[3.55,1.09],[3.67,1.19],[4.22,1.335],[4.27,1.37],[4.77,1.485],[5.02,1.8],[5.72,2.3],[5.97,2.58],[6.47,2.745],[6.52,2.785],[6.97,2.895],[7.22,3.13],[7.72,3.232],[7.77,3.272],[8.22,3.34],[8.45,3.6],[8.9,3.71],[9.15,3.95],[9.8,4.4],[10.15,4.75],[11,5]],
 hseg=(v,i,o)=>{let k=1;while(k<HOLD.length-1&&v>HOLD[k][i])k++;const a=HOLD[k-1],b=HOLD[k];return mix(a[o],b[o],Math.min(1,Math.max(0,(v-a[i])/(b[i]-a[i]||1))))},goal=()=>{const b=st.getBoundingClientRect();return hseg(11*Math.min(1,Math.max(0,-b.top/(b.height-innerHeight))),0,1)},
 to=p=>st.offsetTop+hseg(p,1,0)/11*(st.offsetHeight-innerHeight);
console.assert(HOLD.every((h,i)=>!i||h[0]>=HOLD[i-1][0]&&h[1]>=HOLD[i-1][1]),'scroll: HOLD goes backwards');
function show(p,intro,k=1){const e=p>4.3?sm(4.4,4.75,p):-1;if(p<-.1||p>4.4)pose(e<0?Math.min(1,(p+1)/.72):.5,intro,e,Math.min(1,Math.max(0,(p-4.75)/.25)));if(p>-.4&&p<4.8)fly(p);fin.uniforms.c.value.set(wide()?.65:.5,wide()?.5:.63);draw(p,k);pins(p,intro);showStep(p)}
function tick(t){raf=0;if(!st||!st.offsetParent||!ready)return;const dt=Math.min(60,t-last||16),g=goal();last=t;t0=t0||t;const it=still.matches?1:Math.min(1,(t-t0)/2600),aim=warm?g:Math.min(g,-.4);   // the city waits until the graphics chip has prepared it
  cur=still.matches||Math.abs(aim-cur)<.0008?aim:mix(cur,aim,1-Math.exp(-dt/140));if(still.matches)pt.set(0,0);else pt.lerp(px,1-Math.exp(-dt/260));
  const live=!still.matches&&st.getBoundingClientRect().bottom>0&&((cur>.27&&cur<.72)||(cur>1.6&&cur<2.65)),moving=it<1||cur!==aim||(!still.matches&&pt.distanceTo(px)>.002),busy=moving||live;if(live)UC.uTm.value+=dt/1000;   // the scan and the radio waves keep moving
  if(dirty||st.getBoundingClientRect().bottom>0)show(cur,it,moving?res:live?Math.max(res,.75):1);dirty=false;
  if(busy){if(moving&&t-t0>900&&warm==1){slow=slow*.9+dt*.1;if(slow>21&&res>.55){if(res<1)freeSet(res);res=+(res*.85).toFixed(3);slow=16}}wake()}else{last=0;slow=16}   // slow device: fewer pixels
  if(!warm&&it>=1){warm=.5;(R.compileAsync?R.compileAsync(city,camC):Promise.resolve()).catch(()=>{}).then(()=>{fly(0);R.shadowMap.needsUpdate=true;shadowDirty=false;R.setRenderTarget(setOf(1).bl[5]);R.render(city,camC);R.setRenderTarget(null);last=0;setTimeout(()=>{warm=1;dirty=true;wake()},60)})}}
const wake=()=>{raf=raf||requestAnimationFrame(tick)},redo=()=>{if(!st||!st.offsetParent)return;theme();size();dirty=true;wake()};
addEventListener('scroll',wake,{passive:true});addEventListener('resize',redo);cv.addEventListener('webglcontextrestored',()=>{name='';shadowDirty=true;redo()});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&st?.offsetParent&&st.getBoundingClientRect().bottom>0){px.set(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1);wake()}},{passive:true});
return{redo,to,mount(el){st=el;el.querySelector('canvas').replaceWith(cv);const box=el.querySelector('.stage');assets=[...el.querySelectorAll('.asset')];tags=LAB.map(l=>{const d=document.createElement('div');d.className='tag';d.setAttribute('aria-hidden','true');const[a,b]=l[3].split('|');d.innerHTML='<span></span>';d.firstChild.textContent=a;if(b){const s=document.createElement('small');s.textContent=b;d.firstChild.append(s)}if(l[5])d.dataset.k=l[5];if(l[6])d.classList.add('l');box.append(d);return d});cur=Math.min(goal(),warm?9:-.4);redo()}}};
