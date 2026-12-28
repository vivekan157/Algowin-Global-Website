/* Algowin home story. One 3D scene, drawn from scan points while the visitor scrolls.
   Story position p: -1 globe, 0 Map, 1 Design, 2 Connect, 3 Model, 4 Operate, 5 Scale.
   Points are drawn by the graphics chip (WebGL). Without it, a lighter 2D version of the same scene is used. */
const storyEngine=()=>{
const phone=innerWidth<800,Q=+new URLSearchParams(location.search).get('q')||(phone?1.6:4);   // point density
const BOX=[];   // [x,z,w,d,y0,h] of every building, used to hide what is behind it
let seed=7;const R=(a=1,b=0)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return b+(a-b)*seed/4294967296};
const P=[],L=[],LAB=[],pt=(x,y,z,k)=>P.push(x,y,z,k),ln=(pts,w=1,kind=0,out=9)=>L.push({pts,w,kind,out}),ALW=-9;
// a wall scanned in rows: bright corners, window frames and floor bands, a few lit windows
function facade(ax,az,bx,bz,h,den,y0=0){const len=Math.hypot(bx-ax,bz-az),lit=R(99)|0,bay=3+R(1.2),fl=3.7,put=(u,v,k)=>pt(ax+(bx-ax)*u/len,y0+v,az+(bz-az)*u/len,k);
  for(let n=len*h*den*Q;n>0;n--){const u=R(len),v=Math.min(h,Math.round(R(h)/.16)*.16),a=u%bay,b=v%fl,win=!y0&&a>.9&&a<bay-.25&&b>1&&b<3.3;
    if(win){const frame=a<1.05||a>bay-.4||b<1.17||b>3.13,on=((u/bay|0)*7+(v/fl|0)*13+lit)%11<2;if(frame)put(u,v,.95);else if(on)put(u,v,.8);else if(R()<.12)put(u,v,.3)}
    else put(u,v,b<.33?.75:.36+.12*v/h)}
  for(let n=len*9*den*Q;n>0;n--)put(R(len),h-R(.22),1.2);
  for(let n=h*7*den*Q;n>0;n--)put(R()<.5?R(.2):len-R(.2),R(h),1.1)}
function building(x,z,w,d,h,den,y0=0){BOX.push([x,z,w,d,y0,h]);   // the far side is never seen
  facade(x,z,x,z+d,h,den,y0);facade(x+w,z,x+w,z+d,h,den,y0);facade(x,z,x+w,z,h,den,y0);if(y0)facade(x,z+d,x+w,z+d,h,den,y0);
  for(let n=w*d*den*.6*Q;n>0;n--)pt(x+R(w),y0+h,z+Math.round(R(d)/.3)*.3,.3);
  if(!y0){building(x+w*R(.55,.15),z+d*R(.5,.1),w*.24,d*.26,R(3.4,1.8),den,h);if(h>19)building(x+w*.14,z+d*.3,w*.6,d*.55,R(8,4),den,h)}}
function tree(x,z,s){for(let i=0;i<50;i++)pt(x+R(.2,-.2),R(3*s),z+R(.2,-.2),.6);
  for(let b=0;b<7;b++){const bx=x+R(1.9,-1.9)*s,by=(4.6+R(2.1,-1.4))*s,bz=z+R(1.9,-1.9)*s,r=R(1.9,1.1)*s;
    for(let i=0;i<130*Math.min(Q,9);i++){const a=R(6.283),c=R(1,-1),q=Math.sqrt(1-c*c),e=r*R(1.05,.8);pt(bx+Math.cos(a)*q*e,by+c*e*.8,bz+Math.sin(a)*q*e,.45+.4*c)}}}
for(let z=-30;z<620;z+=(.75+R(.25))/Math.sqrt(Q))for(let x=-10;x<10;x+=.6/Math.sqrt(Q))pt(x+R(.5),0,z,Math.abs(x)<7?.2:.34);
for(let z=-30;z<620;z+=.16){pt(7,.12,z,.75);pt(-7,.12,z,.75);if(z%9<4)pt(R(.09,-.09),.02,z,1)}
const BIM=[-42,372,26,30,50];
for(const side of[1,-1])for(let col=0;col<5;col++)for(let z=-28;z<610;){
  const d=R(26,15),w=R(24,15),near=col<1,x0=side*(13+col*48+R(3)),x=side>0?x0:x0-w,h=near?R(17,8):R(30,8);
  const clear=near&&((side<0&&z+d>BIM[1]-24&&z<BIM[1]+BIM[3]+8)||(side>0&&z+d>282&&z<322));   // room for the tower and the modelled building
  if(!clear)building(x,z,w,d,h,near?1.5:.32);z+=d+R(9,2)}
for(let z=-20;z<600;z+=R(24,13))for(const s of[1,-1])if(Math.abs(z-300)>26&&Math.abs(z-385)>30)tree(s*11.2,z,R(1.05,.7));
for(let i=0;i<60;i++)tree(R(230,-230),R(600,-20),R(1.5,.9));

const POLES=[];for(let z=0;z<=280;z+=40)POLES.push(z);
POLES.forEach((z,i)=>{ln([[9,0,z,ALW],[9,12.5,z,ALW]],2.2);ln([[7.7,11.6,z,ALW],[10.3,11.6,z,ALW]],1.6);
  if(i)for(const dx of[-1.2,0,1.2])ln(Array.from({length:11},(_,k)=>[9+dx,11.7-4*.9*(k/10)*(1-k/10),z-40+k*4,ALW]),.6)});
const TX=24,TZ=302,TH=58,leg=y=>3.6-2.7*y/TH;
for(const[a,b]of[[1,1],[1,-1],[-1,-1],[-1,1]]){ln([[TX+a*leg(0),0,TZ+b*leg(0),ALW],[TX+a*leg(TH),TH,TZ+b*leg(TH),ALW]],1.4);
  for(let y=0;y<TH;y+=5.8){const c=a*b>0?[a,-b]:[-a,b],y2=y+5.8;ln([[TX+a*leg(y),y,TZ+b*leg(y),ALW],[TX+c[0]*leg(y2),y2,TZ+c[1]*leg(y2),ALW],[TX+a*leg(y2),y2,TZ+b*leg(y2),ALW]],.7)}}
for(let s=0;s<3;s++){const a=s*2.094+3.6;for(const o of[-.3,0,.3]){const x=TX+Math.cos(a+o)*2.6,z=TZ+Math.sin(a+o)*2.6;ln([[x,TH-5,z,ALW],[x,TH-1.5,z,ALW]],3.2)}
  for(let r=0;r<4;r++)ln(Array.from({length:17},(_,k)=>{const q=a+(k/8-1)*.85,d=16+r*17;return[TX+Math.cos(q)*d,TH-3-r*r*2.6,TZ+Math.sin(q)*d,1.6+r*.13+k*.01]}),1.1,1,2.7)}
// coverage on the ground, strongest near the tower, and small 5G cells on lamp posts
for(let j=5;j>0;j--)ln(Array.from({length:61},(_,k)=>{const q=k*Math.PI/30,d=j*13*(1+.2*Math.sin(3*q+1)+.09*Math.sin(5*q+j));return[TX+Math.cos(q)*d,.4,TZ+Math.sin(q)*d,1.86-j*.05]}),1,4,2.5);
for(const z of[262,288,314,340]){ln([[8.6,0,z,ALW],[8.6,8.6,z,ALW],[6.6,8.9,z,ALW]],1.1);ln([[8.6,8.8,z,1.7],[8.6,10,z,1.75]],4,1,2.7);
  for(const d of[2.4,4.4])ln(Array.from({length:31},(_,k)=>[8.6+Math.cos(k*.2095)*d,9.4,z+Math.sin(k*.2095)*d,1.76+k*.004]),1.1,1,2.7)}
// parcels and the planned route, drawn on the map
ln([[9,.3,-60,-1],[9,.3,290,.45]],2.4,1,.9);
for(const s of[1,-1])for(let z=-20;z<300;z+=32){const a=s*12,b=s*44,t=-.7+z/420;ln([[a,.2,z,t],[b,.2,z,t+.08],[b,.2,z+30,t+.16],[a,.2,z+30,t+.24],[a,.2,z,t+.3]],.9,2)}
// the building that is scanned first, then modelled
building(BIM[0],BIM[1],BIM[2],BIM[3],BIM[4],1.6);
const arc=(a,b,t0,t1,up)=>Array.from({length:21},(_,k)=>{const u=k/20;return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+up*4*u*(1-u),a[2]+(b[2]-a[2])*u,t0+(t1-t0)*u]});
// THE line: map route -> up the first pole -> pole to pole -> up the tower -> across to the building -> down its riser
const main=[[9,.3,-30,-.6],[9,.3,0,.3],[9,10.4,0,.5]];
POLES.slice(1).forEach((z,i)=>{for(let k=1;k<=10;k++)main.push([9,10.4-3.4*(k/10)*(1-k/10),z-40+k*4,.5+(i+k/10)*.17])});
main.push([TX,.4,TZ-4,1.72],[TX,TH-3,TZ,1.97]);
ln(main,3.2,3);
LAB.push([28,.2,60,-1,.6,'Parcel'],[9,.3,-10,-1,.6,'Route'],[9,12.5,120,.8,1.35,'Pole loading checked'],[9,9.6,180,1.05,1.6,'OSP fiber'],[TX,TH,TZ,1.75,2.5,'4G / 5G sectors'],[TX+30,.4,TZ+34,1.85,2.4,'Coverage map'],[8.6,10,288,1.85,2.4,'5G small cell'],[BIM[0]+26,33,BIM[1],2.7,3.45,'Scan to model']);

// shuffled, so that drawing only the first part is the same scene with fewer points
const PT=new Float32Array(P),N=PT.length/4;P.length=0;
for(let i=N-1;i>0;i--){const j=Math.random()*(i+1)|0;for(let k=0;k<4;k++){const t=PT[i*4+k];PT[i*4+k]=PT[j*4+k];PT[j*4+k]=t}}
console.assert(PT.every(Number.isFinite)&&L.every(l=>l.pts.every((q,i)=>!i||q[3]>=l.pts[i-1][3])),'scene: bad point, or a line whose t goes backwards');
const inBim=(x,y,z,top)=>y<top&&x>BIM[0]-.1&&x<BIM[0]+BIM[2]+.1&&z>BIM[1]-.1&&z<BIM[1]+BIM[3]+.1;

/* ===== camera stops: story position, eye, look-at ===== */
const CAM=[[0,[-70,150,-10],[8,0,95]],[.95,[-2,5.5,22],[8,9.5,90]],[1.45,[-2.5,7,120],[9,11,190]],[2,[-14,22,222],[22,37,302]],[2.35,[-6,52,236],[10,42,310]],[3,[4,36,314],[-34,25,388]],[4,[74,92,286],[-26,18,398]],[5,[10,300,150],[-12,0,385]]];
const mix=(a,b,t)=>a+(b-a)*t,cam=p=>{let i=0;while(i<CAM.length-2&&p>CAM[i+1][0])i++;const[a,e,g]=CAM[i],[b,f,h]=CAM[i+1],u=Math.min(1,Math.max(0,(p-a)/(b-a))),s=mix(u,u*u*(3-2*u),.75);return[e.map((v,k)=>mix(v,f[k],s)),g.map((v,k)=>mix(v,h[k],s))]};


/* ===== points on the graphics chip ===== */
function glInit(){
  const c=document.createElement('canvas'),g=c.getContext('webgl',{antialias:false,powerPreference:'high-performance'});if(!g)return null;
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},pr=g.createProgram();
  g.attachShader(pr,sh(g.VERTEX_SHADER,`attribute vec4 a;uniform vec3 e,r,u,f;uniform vec4 V,B;uniform float F,S,fog,pa,top;varying float A,H,Z;
    void main(){vec3 q=a.xyz-e;float d=dot(q,f),x=dot(q,r),y=dot(q,u);
      gl_Position=vec4((2.*V.x/V.z-1.)*d+2.*F*x/V.z,(1.-2.*V.y/V.w)*d+2.*F*y/V.w,(1501.*d-3000.)/1499.,d);
      if(a.w>0.&&(d<1.5||(a.y<top&&a.x>B.x&&a.x<B.z&&a.z>B.y&&a.z<B.w)))gl_Position=vec4(2.,2.,2.,1.);
      float px=F/max(d,1.)*.085;Z=clamp(px,1.,3.2*S);gl_PointSize=Z;H=clamp(floor(a.y*.9)/32.,0.,1.);
      A=min(.95,a.w*pa*1.25)*exp(-d/fog)*min(1.,d/9.)*clamp(px*1.5,.3,1.);}`));
  g.attachShader(pr,sh(g.FRAGMENT_SHADER,`precision mediump float;uniform vec3 lo,hi;varying float A,H,Z;
    void main(){if(Z>2.4&&length(gl_PointCoord-.5)>.5)discard;gl_FragColor=vec4(mix(lo,hi,sqrt(H))*A,A);}`));
  g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return null;g.useProgram(pr);
  // buildings as plain boxes: they only write depth. Kept just inside the walls, so the wall points stay visible
  const tri=[];for(const[x,z,w,d,y,h]of BOX){const i=.18,v=[0,1,2,3,4,5,6,7].map(k=>[k&1?x+w-i:x+i,k&2?y+h-i:y,k&4?z+d-i:z+i,0]);
    for(const k of[0,1,3,0,3,2,4,5,7,4,7,6,0,2,6,0,6,4,1,3,7,1,7,5,2,3,7,2,7,6])tri.push(...v[k])}
  const buf=d=>{const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);return b},bp=buf(PT),bt=buf(new Float32Array(tri)),at=g.getAttribLocation(pr,'a'),U={};
  for(const k of['e','r','u','f','V','B','F','S','fog','pa','top','lo','hi'])U[k]=g.getUniformLocation(pr,k);
  g.enableVertexAttribArray(at);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
  c.addEventListener('webglcontextlost',()=>{GL=null;redo()});
  return{c,render(e,r,u,f,ox,oy,F,fog,pa,top){if(c.width!=W||c.height!=H){c.width=W;c.height=H}g.viewport(0,0,W,H);
    g.uniform3fv(U.e,e);g.uniform3fv(U.r,r);g.uniform3fv(U.u,u);g.uniform3fv(U.f,f);g.uniform4f(U.V,ox,oy,W,H);g.uniform4f(U.B,BIM[0]-.1,BIM[1]-.1,BIM[0]+BIM[2]+.1,BIM[1]+BIM[3]+.1);
    g.uniform1f(U.F,F);g.uniform1f(U.S,S);g.uniform1f(U.fog,fog);g.uniform1f(U.pa,pa/Math.sqrt(load));g.uniform1f(U.top,top);
    g.uniform3fv(U.lo,T.lut[0].map(v=>v/255));g.uniform3fv(U.hi,T.lut[32].map(v=>v/255));
    g.depthMask(true);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
    g.disable(g.BLEND);g.colorMask(false,false,false,false);g.bindBuffer(g.ARRAY_BUFFER,bt);g.vertexAttribPointer(at,4,g.FLOAT,false,0,0);g.drawArrays(g.TRIANGLES,0,tri.length/4);
    g.colorMask(true,true,true,true);g.depthMask(false);g.enable(g.BLEND);g.bindBuffer(g.ARRAY_BUFFER,bp);g.vertexAttribPointer(at,4,g.FLOAT,false,0,0);g.drawArrays(g.POINTS,0,N*load|0)}}}

/* ===== one frame ===== */
let cv,cx,gb,st,T,W=0,H=0,S=1,GL,load=1,cpu;
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),g1=document.createElement('canvas'),g2=document.createElement('canvas'),g3=document.createElement('canvas');
function look(){const g=getComputedStyle(document.documentElement),v=n=>g.getPropertyValue('--'+n).trim(),ac=rgb(v('accent')),lo=rgb(v('lo')),hi=rgb(v('hi')).map((c,k)=>mix(c,ac[k],.22));
  T={ac:v('accent'),txt:v('txt'),bg:rgb(v('bg')),bg2:rgb(v('bg2')),pa:+v('pa'),glow:+v('glow2'),h0:v('hi'),hi:`rgb(${hi})`,lut:Array.from({length:33},(_,i)=>lo.map((c,k)=>mix(c,hi[k],Math.sqrt(i/32))))}}
function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;S=Math.min(devicePixelRatio||1,load<.6?1:1.5,Math.sqrt(2.6e6/(w*h)));W=cv.width=Math.round(w*S);H=cv.height=Math.round(h*S);
  for(const[c,k]of[[g1,4],[g2,14],[g3,4]]){c.width=W/k|0;c.height=H/k|0}cpu=null}
function cpuPoints(e,r,u,f,ox,oy,F,fog,pa,solid,pr,to){   // shortcut: at most 300k points and coarse hiding, only for devices without WebGL
  const C=7,cw=W/C+2|0,n=Math.min(N,300000);if(!cpu)cpu={cell:new Float32Array(cw*(H/C+2|0)),x:new Float32Array(n),y:new Float32Array(n),d:new Float32Array(n)};
  const{cell,x:SX,y:SY,d:SD}=cpu,img=cx.getImageData(0,0,W,H),D=img.data;cell.fill(1e9);
  if(solid>0)model(solid,e,pr,to,(x,y,z)=>{const q=pr(x,y,z);if(q[2]<2)return;const[a,b]=to(q);if(a>=0&&b>=0&&a<W&&b<H){const c=(b/C|0)*cw+(a/C|0);if(q[2]<cell[c])cell[c]=q[2]}});
  for(let i=0,j=0;i<n;i++,j+=4){const x=PT[j]-e[0],y=PT[j+1]-e[1],z=PT[j+2]-e[2],d=x*f[0]+y*f[1]+z*f[2];SD[i]=0;if(d<1.5||inBim(PT[j],PT[j+1],PT[j+2],solid))continue;
    const k=F/d,sx=ox+(x*r[0]+z*r[2])*k,sy=oy-(x*u[0]+y*u[1]+z*u[2])*k;if(sx<0||sy<0||sx>=W-3||sy>=H-3)continue;
    SX[i]=sx;SY[i]=sy;SD[i]=d;const c=(sy/C|0)*cw+(sx/C|0);if(d<cell[c])cell[c]=d}
  for(let i=0,j=0;i<n;i++,j+=4){const d=SD[i];if(!d||d>cell[(SY[i]/C|0)*cw+(SX[i]/C|0)]*1.22+5)continue;
    const a=Math.min(.95,PT[j+3]*pa*1.25)*Math.exp(-d/fog)*Math.min(1,d/9);if(a<.02)continue;
    const c=T.lut[Math.min(32,PT[j+1]*.9|0)],s=d<16*S?3:d<90*S?2:1;
    for(let yy=0;yy<s;yy++)for(let xx=0,o=((SY[i]|0)+yy)*W+(SX[i]|0)<<2;xx<s;xx++,o+=4){D[o]+=(c[0]-D[o])*a;D[o+1]+=(c[1]-D[o+1])*a;D[o+2]+=(c[2]-D[o+2])*a}}
  cx.putImageData(img,0,0)}
function draw(p){
  const[e,g]=cam(p),n=v=>{const l=Math.hypot(...v);return v.map(c=>c/l)},f=n(g.map((v,k)=>v-e[k])),r=n([f[2],0,-f[0]]),u=[f[1]*r[2],f[2]*r[0]-f[0]*r[2],-f[1]*r[0]];
  const wide=W/S>800,ox=W*(wide?.64:.5),oy=H*(wide?.5:.34),F=H*(wide?.95:.62),fog=150+e[1]*3,high=1-.4*Math.min(1,e[1]/300);   // calmer from high up, so the links stand out
  const pr=(x,y,z)=>{x-=e[0];y-=e[1];z-=e[2];return[x*r[0]+z*r[2],x*u[0]+y*u[1]+z*u[2],x*f[0]+y*f[1]+z*f[2]]},to=q=>[ox+q[0]*F/q[2],oy-q[1]*F/q[2]];
  const solid=BIM[4]*Math.min(1,Math.max(0,(p-2.45)/.78)),sky=cx.createLinearGradient(0,0,0,H);
  for(const[o,m]of[[0,0],[.25,.2],[.5,1],[.75,.2],[1,0]])sky.addColorStop(o,`rgb(${T.bg.map((v,k)=>mix(v,T.bg2[k],m)|0)})`);
  // 1. sky, the solid model, then the points
  cx.globalAlpha=1;cx.fillStyle=sky;cx.fillRect(0,0,W,H);if(solid>0)model(solid,e,pr,to);
  if(GL){GL.render(e,r,u,f,ox,oy,F,fog,T.pa*high,solid);if(GL)cx.drawImage(GL.c,0,0)}
  else cpuPoints(e,r,u,f,ox,oy,F,fog,T.pa*high,solid,pr,to)
  // 2. soft glow: the picture made small, then added back on itself
  if(T.glow){const a=g1.getContext('2d'),b=g2.getContext('2d'),c=g3.getContext('2d');a.drawImage(cv,0,0,g1.width,g1.height);b.drawImage(g1,0,0,g2.width,g2.height);c.drawImage(g2,0,0,g3.width,g3.height);
    cx.globalCompositeOperation='screen';cx.globalAlpha=.42*T.glow;cx.drawImage(g1,0,0,W,H);cx.globalAlpha=.38*T.glow;cx.drawImage(g3,0,0,W,H);cx.globalCompositeOperation='source-over'}
  // 3. lines. kind: 0 structure, 1 signal, 2 measured, 3 the main line, 4 a filled area
  cx.lineCap=cx.lineJoin='round';let tip;
  for(const l of L){if(l.pts[0][3]>=p||p>l.out)continue;cx.beginPath();let a=null,dm=1e9;
    for(let q=0;q<l.pts.length;q++){let v=l.pts[q],end=false;
      if(v[3]>p){const o=l.pts[q-1],m=(p-o[3])/(v[3]-o[3]);v=[0,1,2].map(k=>mix(o[k],v[k],m));end=true}
      let b=pr(v[0],v[1],v[2]);
      if(a&&(a[2]>1||b[2]>1)){let A=a,B=b;const cut=(m,o)=>{const s=(1-m[2])/(o[2]-m[2]);return m.map((c,k)=>mix(c,o[k],s))};if(A[2]<1)A=cut(A,B);if(B[2]<1)B=cut(B,A);
        if(l.kind!=4||q==1)cx.moveTo(ox+A[0]*F/A[2],oy-A[1]*F/A[2]);cx.lineTo(ox+B[0]*F/B[2],oy-B[1]*F/B[2]);dm=Math.min(dm,A[2],B[2])}
      a=b;if(end)break}
    if(dm>1e8)continue;
    if(l.kind==4){const al=Math.min(1,(p-l.pts[0][3])*5,(l.out-p)*5);cx.fillStyle=cx.strokeStyle=T.ac;cx.globalAlpha=al*.09;cx.fill();cx.globalAlpha=al*.5;cx.lineWidth=S;cx.stroke();continue}
    const al=Math.exp(-dm/(fog*1.7))*Math.min(1,(l.out-p)*5),w=l.w*S;cx.strokeStyle=l.kind%2?T.ac:T.hi;
    if(l.kind==3){tip=a;if(T.glow){cx.globalAlpha=.13*T.glow;cx.lineWidth=w*6;cx.stroke();cx.lineWidth=w*3;cx.stroke()}cx.globalAlpha=1;cx.lineWidth=w}
    else{cx.globalAlpha=al*[.75,1,.6][l.kind];cx.lineWidth=l.kind?w:Math.min(w*4,Math.max(w*.7,w*45/dm))}
    cx.stroke()}
  cx.globalAlpha=1;
  if(tip&&tip[2]>1){cx.fillStyle=T.ac;cx.beginPath();cx.arc(ox+tip[0]*F/tip[2],oy-tip[1]*F/tip[2],5*S,0,7);cx.fill()}
  // 4. labels pinned to real places in the scene
  cx.font=`500 ${12*S}px "JetBrains Mono",Consolas,monospace`;
  for(const[x,y,z,a,b,s]of LAB){const q=pr(x,y,z),al=Math.min(1,(p-a)*7,(b-p)*7);if(al<=0||q[2]<4)continue;
    const X=ox+q[0]*F/q[2],Y=oy-q[1]*F/q[2],tw=cx.measureText(s).width;if(X<W*(wide?.44:.02)||X+tw+20*S>W||Y<120*S||Y>H*(wide?.95:.6))continue;
    cx.globalAlpha=al*.85;cx.fillStyle=`rgb(${T.bg})`;cx.fillRect(X-4*S,Y-62*S,tw+16*S,22*S);cx.globalAlpha=al;cx.strokeStyle=cx.fillStyle=T.txt;cx.lineWidth=S;cx.beginPath();cx.arc(X,Y,3.5*S,0,7);cx.moveTo(X,Y-4*S);cx.lineTo(X,Y-40*S);cx.lineTo(X+tw+8*S,Y-40*S);cx.stroke();cx.fillText(s,X+4*S,Y-47*S)}
  cx.globalAlpha=1}

// the solid model up to height top: glass by bay and floor, slabs, roof. Also fills the depth cells, so it hides what is behind it
function model(top,e,pr,to,dep){const[x,z,w,d]=BIM,fl=BIM[4]/12,col=(m,ink=T.lut[32])=>`rgb(${T.bg.map((c,k)=>mix(c,ink[k],m)|0)})`,glass=T.lut[2];
  const quad=(q,f)=>{cx.fillStyle=cx.strokeStyle=f;cx.lineWidth=.6;cx.beginPath();q.forEach((v,i)=>{const b=to(pr(...v));i?cx.lineTo(...b):cx.moveTo(...b)});cx.closePath();cx.fill();cx.stroke()};
  const wall=(a,b,n,tone)=>{const at=(u,y)=>[mix(a[0],b[0],u),y,mix(a[1],b[1],u)];
    for(let i=0;i*fl<top;i++){const y0=i*fl,y1=Math.min(top,y0+fl);
      for(let j=0;j<n;j++){const g=.5+.5*Math.sin(i*2.3+j*1.7+tone*9);quad([at(j/n,y0),at((j+1)/n,y0),at((j+1)/n,y1),at(j/n,y1)],col(tone+.12*g+.22*y0/BIM[4],glass));quad([at(j/n,y0),at((j+.05)/n,y0),at((j+.05)/n,y1),at(j/n,y1)],col(tone*.5+.25))}
      quad([at(0,y0),at(1,y0),at(1,Math.min(y1,y0+.4)),at(0,Math.min(y1,y0+.4))],col(tone*.5+.62))}
    if(dep)for(let i=0;i<=160;i++)for(let j=0;j<=240;j++)dep(...at(i/160,top*j/240))};
  if(e[2]<z)wall([x,z],[x+w,z],8,.5);if(e[0]>x+w)wall([x+w,z],[x+w,z+d],9,.28);
  if(e[1]>top){quad([[x,top,z],[x+w,top,z],[x+w,top,z+d],[x,top,z+d]],col(.42));if(dep)for(let i=0;i<=120;i++)for(let j=0;j<=120;j++)dep(x+w*i/120,top,z+d*j/120)}
  cx.strokeStyle=T.ac;cx.lineWidth=2*S;cx.beginPath();[[x,top,z],[x+w,top,z],[x+w,top,z+d]].forEach((v,i)=>{const b=to(pr(...v));i?cx.lineTo(...b):cx.moveTo(...b)});cx.stroke()}

/* ===== the opening: globe -> USA -> one state, as SVG, so it stays sharp and takes the theme colours ===== */
const D2R=Math.PI/180,vec=(lo,la)=>{const c=Math.cos(la*D2R);return[c*Math.sin(lo*D2R),Math.sin(la*D2R),c*Math.cos(lo*D2R)]},ring=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push(vec(a[i],a[i+1]));return o};
const mask=(()=>{const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),w=c.width=2880,h=c.height=1440,at=(o,l)=>(l-90)*-8;   // land test: red = land, green = USA, blue = the Bay Area
  const fill=(rs,f)=>{x.fillStyle=f;x.beginPath();for(const a of rs){for(let i=0;i<a.length;i+=2)x[i?'lineTo':'moveTo']((a[i]+180)*8,at(0,a[i+1]));x.closePath()}x.fill('evenodd')};
  fill(GEO.w,'#f00');fill(GEO.u,'#ff0');fill(GEO.b,'#fff');const d=x.getImageData(0,0,w,h).data;return(lo,la)=>{const i=(Math.min(h-1,(90-la)*8|0)*w+Math.min(w-1,(lo+180)*8|0))*4;return d[i+2]>128?3:d[i+1]>128?2:d[i]>128?1:0}})();
const DOT=[[],[],[]];   // world, USA, Bay Area: finer and finer, so the scan stays dense while zooming in
{const n=Q>9?110000:24000;for(let i=0;i<n;i++){const la=Math.asin(1-2*(i+.5)/n)/D2R,lo=(i*137.50776)%360-180,m=mask(lo,la);if(m)DOT[0].push(vec(lo,la))}
  const q=Q>9?1:2;for(let la=24;la<50;la+=.17*q)for(let lo=-125;lo<-66;lo+=.22*q)if(mask(lo,la)>1)DOT[1].push(vec(lo+R(.1),la+R(.08)));
  for(let la=36.8;la<39;la+=.018*q)for(let lo=-123.7;lo<-121.1;lo+=.022*q)if(mask(lo,la)>2)DOT[2].push(vec(lo+R(.01),la+R(.01)))}
const WR=GEO.w.map(ring),UR=GEO.u.map(ring),SR=Object.values(GEO.s).flat().map(ring),GR=GEO.b.map(ring),GRAT=[];
for(let lo=-180;lo<180;lo+=15)GRAT.push(Array.from({length:57},(_,i)=>vec(lo,-84+i*3)));for(let la=-75;la<90;la+=15)GRAT.push(Array.from({length:121},(_,i)=>vec(-180+i*3,la)));
const SAT=vec(-24,47),ORB=(()=>{const c=[SAT[1]*.9-SAT[2]*.35,-SAT[0]*.9,SAT[0]*.35],l=Math.hypot(...c);return Array.from({length:181},(_,i)=>{const a=i*2*D2R;return SAT.map((v,k)=>1.72*(v*Math.cos(a)+c[k]/l*Math.sin(a)))})})();   // a circle through the satellite
function globe(p){const sv=gb,q=p+1;sv.style.opacity=Math.min(1,Math.max(0,-p/.25));sv.style.display=p<0?'':'none';if(p>=0)return;
  const w=sv.clientWidth,h=sv.clientHeight,wide=w>800,M=wide?h:w*1.05,ox=w*(wide?.65:.5),oy=h*(wide?.55:.36),sm=(a,b)=>{const t=Math.min(1,Math.max(0,(q-a)/(b-a)));return t*t*(3-2*t)};
  const a=sm(.05,.5),b=sm(.4,.78),lo=mix(mix(-70,-105,a),-122.2,b),la=mix(mix(20,38,a),37.8,b),r=M*Math.exp(mix(mix(Math.log(.37),Math.log(1.22),a),Math.log(20),b));
  const f=vec(lo,la),e=[Math.cos(lo*D2R),0,-Math.sin(lo*D2R)],n=[f[1]*e[2],f[2]*e[0]-f[0]*e[2],-f[1]*e[0]],dot=(v,k)=>v[0]*k[0]+v[1]*k[1]+v[2]*k[2],X=v=>(ox+dot(v,e)*r).toFixed(1),Y=v=>(oy-dot(v,n)*r).toFixed(1);
  const path=rs=>{let d='';for(const g of rs){let on=false;for(const v of g){if(dot(v,f)>.01){d+=(on?'L':'M')+X(v)+' '+Y(v);on=true}else on=false}}return d};
  // on the canvas: sky, sphere and scan dots (thousands of them, too slow as SVG). It fades into the street with the SVG on top
  const op=Math.min(1,-p/.25),glo=rgb(T.h0).map((c,j)=>mix(c,rgb(T.ac)[j],.45)|0);
  cx.setTransform(S,0,0,S,0,0);cx.globalAlpha=op;cx.fillStyle=`rgb(${T.bg})`;cx.fillRect(0,0,w,h);
  if(r<w*2){const g=cx.createRadialGradient(ox,oy,0,ox,oy,r*1.3),m=T.glow?1:.35;g.addColorStop(.74,`rgba(${glo},${.34*m})`);g.addColorStop(.84,`rgba(${glo},${.09*m})`);g.addColorStop(1,`rgba(${glo},0)`);cx.fillStyle=g;cx.beginPath();cx.arc(ox,oy,r*1.3,0,7);cx.fill()}
  {const gx=ox-r*.32,gy=oy-r*.48,g=cx.createRadialGradient(gx,gy,0,gx,gy,r*1.7);g.addColorStop(0,`rgb(${T.bg2})`);g.addColorStop(1,`rgb(${T.bg})`);cx.fillStyle=g;cx.beginPath();cx.arc(ox,oy,r,0,7);cx.fill()}
  const L3=[-.55,.62,.56],ds=(set,size,al,c)=>{if(al<=0)return;const lit=[[],[],[]];
    for(let i=0;i<set.length;i++){const v=set[i],z=dot(v,f);if(z<.02)continue;const a=dot(v,e),b=dot(v,n),x=ox+a*r,y=oy-b*r;if(x<0||y<0||x>w||y>h)continue;
      const l=a*L3[0]+b*L3[1]+z*L3[2]+((i*.618)%1-.5)*.4;lit[l>.62?2:l>.2?1:0].push(x,y)}   // the scatter softens the day/night edge
    cx.fillStyle=c;lit.forEach((q,j)=>{cx.globalAlpha=op*al*[.3,.62,1][j];for(let i=0;i<q.length;i+=2)cx.fillRect(q[i]-size/2,q[i+1]-size/2,size,size)})};
  ds(DOT[0],mix(1.5,2.1,a)*M/760,1-sm(.5,.72)*.8,T.h0);ds(DOT[1],mix(.9,1.7,a)*M/760,sm(.02,.4),T.h0);ds(DOT[2],mix(1.2,1.8,b)*M/760,sm(.36,.5),T.ac);
  cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1;
  // satellite, and its beam down to a circle on the ground: the whole country first, then the one state
  const k=sm(.1,.48),tl=mix(-97,-122.2,k),ta=mix(39,37.8,k),rho=mix(11,1.8,k),S0=vec(mix(-24,-72,k),47).map(c=>c*1.72),sx=ox+dot(S0,e)*r,sy=oy-dot(S0,n)*r,tc=vec(tl,ta);
  const te=[Math.cos(tl*D2R),0,-Math.sin(tl*D2R)],tn=[tc[1]*te[2],tc[2]*te[0]-tc[0]*te[2],-tc[1]*te[0]],circ=m=>Array.from({length:73},(_,i)=>{const g=i*5*D2R,c=Math.cos(rho*m*D2R),s=Math.sin(rho*m*D2R);return[0,1,2].map(j=>tc[j]*c+(te[j]*Math.cos(g)+tn[j]*Math.sin(g))*s)});
  const tx=+X(tc),ty=+Y(tc),ang=Math.atan2(ty-sy,tx-sx),side=v=>{let d=Math.atan2(+Y(v)-sy,+X(v)-sx)-ang;return d>Math.PI?d-6.283:d<-Math.PI?d+6.283:d},C=circ(1),hi=C.reduce((m,v)=>side(v)>side(m)?v:m),lw=C.reduce((m,v)=>side(v)<side(m)?v:m);
  const scl=M/760*mix(1,1.7,a),fade=1-sm(.72,.95),panel=x=>`<rect x="${x}" y="-17" width="74" height="34"/><path d="M${x} -5.7h74M${x} 5.7h74${[1,2,3,4].map(i=>`M${x+i*14.8} -17v34`).join('')}" stroke-width=".7"/>`;
  const tag=(x,y,s,al)=>al<=0?'':`<g opacity="${al.toFixed(2)}"><circle cx="${x}" cy="${y}" r="3.5" fill="none" stroke="var(--txt)"/><path d="M${x} ${y-4}V${y-40}H${x+s.length*8.2+12}" fill="none" stroke="var(--txt)"/><rect x="${x-3}" y="${y-62}" width="${s.length*8.2+14}" height="21" fill="var(--bg)" opacity=".85"/><text x="${x+4}" y="${y-47}">${s}</text></g>`;
  const orb=()=>{let d='',on=false;for(const o of ORB){if(dot(o,f)>0||Math.hypot(dot(o,e),dot(o,n))>1){d+=(on?'L':'M')+X(o)+' '+Y(o);on=true}else on=false}return d};
  sv.setAttribute('viewBox',`0 0 ${w} ${h}`);
  sv.innerHTML=`<defs><linearGradient id="g3" gradientUnits="userSpaceOnUse" x1="${sx}" y1="${sy}" x2="${tx}" y2="${ty}"><stop stop-color="var(--accent)" stop-opacity=".6"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".14"/></linearGradient>
    <filter id="g4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs>
  <path d="${orb()}" fill="none" stroke="var(--hi)" opacity="${.35*(1-sm(.1,.35))}" stroke-dasharray="2 6"/>
  <circle cx="${ox}" cy="${oy}" r="${Math.min(r,w*4)}" fill="none" stroke="var(--hi)" stroke-opacity=".75" stroke-width="1.2"/>
  <g fill="none" stroke-linejoin="round"><path d="${path(GRAT)}" stroke="var(--hi)" stroke-width=".6" opacity=".13"/>
  <path d="${path(WR)}" stroke="var(--hi)" stroke-width=".9" opacity=".6"/>
  <path d="${path(SR)}" stroke="var(--hi)" stroke-width="1" opacity="${.75*sm(.15,.45)}"/>
  <path id="g5" d="${path(UR)}" fill="var(--accent)" fill-opacity="${.2*(1-sm(.2,.48))}" stroke="var(--accent)" stroke-width="1.6"/>
  <path d="${path(GR)}" fill="var(--accent)" fill-opacity=".3" stroke="var(--accent)" stroke-width="2.4" opacity="${sm(.3,.48)}"/></g>
  <g opacity="${fade}"><path d="M${sx} ${sy}L${X(hi)} ${Y(hi)}${path([C]).replace(/M/g,'L')}L${X(lw)} ${Y(lw)}Z" fill="url(#g3)" opacity=".75"/>
  <g fill="none" stroke="var(--accent)">${T.glow?`<path d="${path([C])}" stroke-width="6" opacity=".6" filter="url(#g4)"/>`:''}<path d="${path([C])}" stroke-width="1.8"/><path d="${path([circ(1.35)])}" opacity=".45"/><path d="${path([circ(1.75)])}" opacity=".2"/><path d="M${sx} ${sy}L${tx} ${ty}" stroke-width="2.4"/></g><circle cx="${tx}" cy="${ty}" r="4.5" fill="var(--accent)"/></g>
  <g transform="translate(${sx} ${sy}) rotate(${ang/D2R-90}) scale(${scl})" fill="var(--bg2)" stroke="var(--hi)" stroke-width="1.3">${panel(-98)}${panel(24)}<path d="M-24 0h48" stroke-width="3"/><rect x="-14" y="-22" width="28" height="38" rx="2" fill="var(--bg)"/><path d="M-14 -10h28M-14 4h28" stroke-width=".8"/><path d="M-13 28Q0 10 13 28Z" fill="var(--hi)"/><path d="M0 22v12" stroke="var(--accent)" stroke-width="2"/></g>
  ${tag(tx,ty,'United States',1-sm(.08,.2))}${tag(tx,ty,'Bay Area, California',Math.min(sm(.42,.5),fade))}`}

/* ===== scroll ===== */
const still=matchMedia('(prefers-reduced-motion:reduce)');let cur=-1,raf=0,dirty=true,last=0,slow=0;
const goal=()=>{const b=st.getBoundingClientRect();return 6*Math.min(1,Math.max(0,-b.top/(b.height-innerHeight)))-1};
function tick(t){raf=0;if(!st||!st.offsetParent)return;const g=goal(),dt=t-last;last=t;
  // slow device: after a run of slow frames, draw fewer points, then fewer pixels
  if(GL&&cur>0&&dt<200){slow=slow*.9+dt*.1;if(slow>20&&load>.3){load*=.7;slow=16;size()}}
  cur=still.matches||Math.abs(g-cur)<.0008?g:mix(cur,g,1-Math.exp(-Math.min(dt||16,60)/130));

  if(dirty||st.getBoundingClientRect().bottom>0){if(cur>-.25)draw(Math.max(0,cur));globe(cur);showStep(cur)}dirty=false;if(cur!=g)wake()}
const wake=()=>{raf=raf||requestAnimationFrame(tick)},redo=()=>{if(!st||!st.offsetParent)return;look();size();dirty=true;wake()};
addEventListener('scroll',wake,{passive:true});addEventListener('resize',redo);document.fonts.ready.then(redo);
return{redo,to:p=>st.offsetTop+(p+1)/6*(st.offsetHeight-innerHeight),mount(el){st=el;cv=el.querySelector('canvas');cx=cv.getContext('2d');gb=el.querySelector('.globe');

  if(GL===undefined)GL=new URLSearchParams(location.search).has('nogl')?null:glInit();cur=goal();redo()},
  at(p){cur=p;dirty=true;if(p>-.25)draw(Math.max(0,p));globe(p)},info:()=>({N,gl:!!GL,load,W,H,cur})}};
