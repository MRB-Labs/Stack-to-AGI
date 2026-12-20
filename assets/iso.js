/* Isometric line drawings: one scene per layer, one symbol per chain.

   Drawn in code, in the style of the layer cards on the @StackToAGI posts:
   a slab, a few objects on it, outlined in the layer's colour with faintly
   tinted faces. No images and no words: geometry only, so the copy guard has
   nothing to watch here. The colour comes from CSS (--c on the svg).

   Axes: x runs to the lower right, y to the lower left, z up. Draw back to
   front: an object with a smaller x + y sits behind one with a larger sum.
   Faces carry three tints, t (top), s1 (the face towards +y, lower left) and
   s2 (the face towards +x, lower right). l is a bare line, w a wire, d dashed. */
(function(){
const CS=Math.cos(Math.PI/6), U=14;

function kit(){
  let minX=1e9,minY=1e9,maxX=-1e9,maxY=-1e9;
  let T=[0,0,1];
  const P=(x,y,z)=>{x=T[0]+x*T[2]; y=T[1]+y*T[2]; z*=T[2]; const p=[(x-y)*CS*U,(x+y)*.5*U-z*U];
    if(p[0]<minX)minX=p[0]; if(p[0]>maxX)maxX=p[0]; if(p[1]<minY)minY=p[1]; if(p[1]>maxY)maxY=p[1]; return p;};
  const f=n=>n.toFixed(1);
  const pts=a=>a.map(p=>f(p[0])+' '+f(p[1])).join(' L');
  const poly=(a,c)=>`<path class="${c}" d="M${pts(a)} Z"/>`;
  const line=(a,c)=>`<path class="${c||'l'}" d="M${pts(a)}"/>`;
  const ring=(cx,cy,z,r,a0,a1,n)=>{const o=[];n=n||28;
    for(let i=0;i<=n;i++){const t=a0+(a1-a0)*i/n; o.push(P(cx+r*Math.cos(t),cy+r*Math.sin(t),z));} return o;};
  const D=Math.PI/180, FRONT0=-45*D, FRONT1=135*D;
  const k={
    plate(w,d,h){return k.box(0,0,-(h||.35),w,d,h||.35,'pl');},
    /* draw what follows at (ox, oy), shrunk by s; at(0,0,1) puts it back */
    at(ox,oy,s){T=[ox,oy,s||1]; return '';},
    box(x,y,z,w,d,h,c){const v=(i,j,m)=>P(x+i*w,y+j*d,z+m*h); c=c||'';
      return poly([v(1,0,0),v(1,1,0),v(1,1,1),v(1,0,1)],'s2 '+c)+
             poly([v(0,1,0),v(1,1,0),v(1,1,1),v(0,1,1)],'s1 '+c)+
             poly([v(0,0,1),v(1,0,1),v(1,1,1),v(0,1,1)],'t '+c);},
    /* a box whose top is inset on every side: an ingot, a stepped roof */
    frustum(x,y,z,w,d,h,i,c){const b=(a,j)=>P(x+a*w,y+j*d,z), t=(a,j)=>P(x+i+a*(w-2*i),y+i+j*(d-2*i),z+h); c=c?' '+c:'';
      return poly([b(1,0),b(1,1),t(1,1),t(1,0)],'s2'+c)+poly([b(0,1),b(1,1),t(1,1),t(0,1)],'s1'+c)+
             poly([t(0,0),t(1,0),t(1,1),t(0,1)],'t'+c);},
    /* a solid of revolution from [z, r] rings: drums, towers, discs */
    lathe(cx,cy,rings,c){const L=rings.map(q=>P(cx+q[1]*Math.cos(FRONT1),cy+q[1]*Math.sin(FRONT1),q[0])),
        R=rings.map(q=>P(cx+q[1]*Math.cos(FRONT0),cy+q[1]*Math.sin(FRONT0),q[0])),
        b=rings[0], top=rings[rings.length-1];
      const side=ring(cx,cy,b[0],b[1],FRONT0,FRONT1).concat(L.slice(1),R.slice(1).reverse());
      return poly(side,'s1 '+(c||''))+poly(ring(cx,cy,top[0],top[1],0,2*Math.PI),'t '+(c||''));},
    cyl(cx,cy,z,r,h,c){return k.lathe(cx,cy,[[z,r],[z+h,r]],c);},
    ellipse(cx,cy,z,r,c){return poly(ring(cx,cy,z,r,0,2*Math.PI),c||'t');},
    /* a circle standing in a vertical plane: wheels, nodes on a panel */
    vcircle(cx,cy,cz,r,axis,c){const o=[];for(let i=0;i<=24;i++){const t=i/24*2*Math.PI,a=r*Math.cos(t),b=r*Math.sin(t);
      o.push(axis==='x'?P(cx,cy+a,cz+b):P(cx+a,cy,cz+b));} return poly(o,c||'t');},
    /* a flat panel standing on the plane x = const or y = const */
    panel(x,y,z,len,h,axis,c){const v=axis==='x'?[P(x,y,z),P(x,y+len,z),P(x,y+len,z+h),P(x,y,z+h)]
        :[P(x,y,z),P(x+len,y,z),P(x+len,y,z+h),P(x,y,z+h)]; return poly(v,c||'s1');},
    pyramid(x,y,w,h){const a=P(x+w/2,y+w/2,h),b=(i,j)=>P(x+i*w,y+j*w,0);
      return poly([b(1,0),b(1,1),a],'s2')+poly([b(0,1),b(1,1),a],'s1');},
    line(a,c){return line(a.map(q=>P(q[0],q[1],q[2])),c);},
    /* any flat face from its corners: a tilted solar panel, a dam's water */
    face(a,c){return poly(a.map(q=>P(q[0],q[1],q[2])),c||'t');},
    /* a sphere: a circle wherever it stands; a path, so it takes the classes */
    ball(x,y,z,r,c){const p=P(x,y,z); P(x+r*.6,y-r*.6,z); P(x-r*.6,y+r*.6,z); P(x,y,z+r); P(x,y,z-r); const R=r*U*T[2];
      return `<path class="${c||'t'}" d="M${f(p[0]-R)} ${f(p[1])} a${f(R)} ${f(R)} 0 1 0 ${f(2*R)} 0 a${f(R)} ${f(R)} 0 1 0 ${f(-2*R)} 0"/>`;},
    /* the near half of a flat ring: a coil turn, a hoop round a column */
    arc(cx,cy,z,r,c){return line(ring(cx,cy,z,r,FRONT0,FRONT1),c||'l f');},
    /* a flat oval: a flexed gear, an elliptical cam */
    oval(cx,cy,z,rx,ry,c){const o=[];for(let i=0;i<=32;i++){const t=i/32*2*Math.PI; o.push(P(cx+rx*Math.cos(t),cy+ry*Math.sin(t),z));} return poly(o,c||'t');},
    curve(a,b,sag,c){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2-sag], A=P(...a),B=P(...b),M=P(...m);
      return `<path class="${c||'w'}" d="M${f(A[0])} ${f(A[1])} Q${f(M[0])} ${f(M[1])} ${f(B[0])} ${f(B[1])}"/>`;},
    /* horizontal slots on the lower-left face of a box: windows, rack units */
    slotsY(x,y,z,w,h,n,c){let s='';for(let i=0;i<n;i++){const x0=x+(i+.2)*w/n,x1=x+(i+.8)*w/n;
      s+=poly([P(x0,y,z),P(x1,y,z),P(x1,y,z+h),P(x0,y,z+h)],c||'s2');} return s;},
    rowsY(x,y,z,w,h,n){let s='';for(let i=1;i<=n;i++){const zz=z+i*h/(n+1); s+=line([P(x+.12,y,zz),P(x+w-.12,y,zz)],'l f');} return s;},
    pylon(x,y,h){const b=.5,t=.1,L=[[-1,-1],[1,-1],[1,1],[-1,1]];let s='';
      const at=(q,z)=>{const r=b+(t-b)*z/h;return [x+q[0]*r,y+q[1]*r,z];};
      L.forEach(q=>{s+=k.line([at(q,0),at(q,h)]);});
      for(let z=0;z<h-.3;z+=h/4){const z2=z+h/4; [[0,1],[1,2],[2,3]].forEach(e=>{
        s+=k.line([at(L[e[0]],z),at(L[e[1]],z2)])+k.line([at(L[e[1]],z),at(L[e[0]],z2)]);});}
      [h*.72,h*.9].forEach((z,i)=>{const r=1.1-i*.25; s+=k.line([[x,y-r,z],[x,y+r,z]])+
        k.line([[x,y-r,z],[x,y-r,z-.35]])+k.line([[x,y+r,z],[x,y+r,z-.35]]);});
      return s;},
    tube(a,b,wide){const A=P(...a),B=P(...b),d=`M${f(A[0])} ${f(A[1])} L${f(B[0])} ${f(B[1])}`;
      return `<path class="tube-o" style="stroke-width:${wide+2}" d="${d}"/><path class="tube" style="stroke-width:${wide}" d="${d}"/>`;},
    pin(x,y,z,n){const a=P(x,y,z),b=P(x,y,z+1.7);
      return `<g class="dc-pin" data-l="${n}" style="--c:var(--l${n})"><path class="pin-l" d="M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])}"/>`+
        `<circle cx="${f(b[0])}" cy="${f(b[1])}" r="10"/><text x="${f(b[0])}" y="${f(b[1])}" dy=".36em">${n}</text></g>`;},
    svg(body,label,pd){const pad=pd||6,w=maxX-minX+2*pad,h=maxY-minY+2*pad;
      return `<svg class="iso" viewBox="${f(minX-pad)} ${f(minY-pad)} ${f(w)} ${f(h)}" aria-hidden="true" focusable="false">${body}</svg>`;}
  };
  return k;
}

/* ── machines: drawn once, placed anywhere, s scales them ─────────────── */
/* A humanoid facing the viewer's left: far limbs first, then the body, then
   the near arm. */
function humanoid(k,x,y,z,s){s=s||1; const q=v=>v*s, T=(a,b,w)=>k.tube(a,b,w*U*s);
  const at=(dx,dy,dz)=>[x+q(dx),y+q(dy),z+q(dz)];
  return T(at(-.46,0,1.82),at(-.55,.12,1.42),.16)+T(at(-.55,.12,1.42),at(-.5,.38,1.16),.14)+
    T(at(-.17,0,1.02),at(-.2,.04,.16),.2)+k.box(x-q(.33),y-q(.12),z,q(.27),q(.46),q(.14))+
    T(at(.17,0,1.02),at(.2,.04,.16),.2)+k.box(x+q(.06),y-q(.12),z,q(.27),q(.46),q(.14))+
    k.box(x-q(.3),y-q(.17),z+q(.92),q(.6),q(.34),q(.24))+
    k.box(x-q(.37),y-q(.21),z+q(1.14),q(.74),q(.42),q(.76))+k.line([at(-.2,.21,1.62),at(.2,.21,1.62)],'l f')+
    k.vcircle(x,y+q(.215),z+q(1.42),q(.1),'y','t')+
    k.cyl(x,y,z+q(1.9),q(.08),q(.1))+k.box(x-q(.17),y-q(.16),z+q(2),q(.34),q(.32),q(.36))+
    k.panel(x-q(.13),y+q(.16),z+q(2.12),q(.26),q(.12),'y','t')+
    T(at(.46,0,1.82),at(.56,.14,1.42),.16)+T(at(.56,.14,1.42),at(.52,.42,1.14),.14)+
    k.box(x+q(.44),y+q(.36),z+q(1.02),q(.16),q(.14),q(.14));}
/* A quadcopter: far rotors, body and gimbal, near rotors. */
function drone(k,x,y,z,s){s=s||1; const r=.95*s, rot=(dx,dy)=>k.line([[x,y,z+.18*s],[x+dx*r,y+dy*r,z+.18*s]])+
    k.cyl(x+dx*r,y+dy*r,z+.1*s,.11*s,.2*s)+k.ellipse(x+dx*r,y+dy*r,z+.32*s,.52*s,'s1 glass')+k.ellipse(x+dx*r,y+dy*r,z+.32*s,.07*s,'t');
  return rot(-.7,-.7)+rot(.7,-.7)+rot(-.7,.7)+
    k.line([[x-.3*s,y,z-.05*s],[x-.3*s,y,z-.4*s]])+k.line([[x+.3*s,y,z-.05*s],[x+.3*s,y,z-.4*s]])+
    k.line([[x-.3*s,y-.35*s,z-.4*s],[x-.3*s,y+.35*s,z-.4*s]])+k.line([[x+.3*s,y-.35*s,z-.4*s],[x+.3*s,y+.35*s,z-.4*s]])+
    k.frustum(x-.38*s,y-.32*s,z,.76*s,.64*s,.28*s,.1*s)+k.cyl(x,y+.1*s,z-.22*s,.13*s,.22*s)+rot(.7,.7);}
/* A low autonomous car along x, its near side facing the viewer's left:
   a slab body, a glass canopy, a lidar puck, a light bar, two wheels. */
function car(k,x,y,s){s=s||1; const q=v=>v*s, wh=dx=>k.vcircle(x+q(dx),y+q(1.52),q(.34),q(.34),'y','s2')+k.vcircle(x+q(dx),y+q(1.53),q(.34),q(.13),'y','t');
  return k.frustum(x,y,q(.3),q(3.4),q(1.5),q(.48),q(.06))+
    k.frustum(x+q(.85),y+q(.14),q(.78),q(1.9),q(1.22),q(.5),q(.24),'glass')+
    k.line([[x+q(1.9),y+q(.2),q(.8)],[x+q(1.9),y+q(1.3),q(.8)]],'l f')+
    k.cyl(x+q(1.85),y+q(.75),q(1.28),q(.18),q(.16))+
    k.line([[x+q(3.38),y+q(.25),q(.62)],[x+q(3.38),y+q(1.25),q(.62)]])+k.line([[x+q(.3),y+q(1.5),q(.6)],[x+q(3.1),y+q(1.5),q(.6)]],'l f')+
    wh(.75)+wh(2.65);}
/* A six-axis arm on a round base, reaching towards +x. */
function arm(k,x,y,z,s,reach){s=s||1; reach=reach||2; const q=v=>v*s;
  return k.cyl(x,y,z,q(.75),q(.28))+k.cyl(x,y,z+q(.28),q(.5),q(.45))+k.vcircle(x,y+q(.3),z+q(.6),q(.2),'y','s2')+
    k.tube([x,y,z+q(.6)],[x+q(.4),y,z+q(2.4)],.34*U*s)+k.vcircle(x+q(.4),y+q(.18),z+q(2.4),q(.17),'y','s2')+
    k.tube([x+q(.4),y,z+q(2.4)],[x+q(reach),y,z+q(1.7)],.26*U*s)+
    k.line([[x+q(reach),y,z+q(1.7)],[x+q(reach+.15),y-q(.15),z+q(1.25)]])+k.line([[x+q(reach),y,z+q(1.7)],[x+q(reach+.15),y+q(.18),z+q(1.25)]]);}

/* ── the ten layer scenes ─────────────────────────────────────────────── */
const LAYER={
1:k=>k.plate(11,10)+
  k.box(1.2,1.6,0,3.6,3,2.6)+k.slotsY(1.5,4.6,.6,3,1.3,4)+
  k.lathe(6.8,1.6,[[0,1.55],[1.4,1.25],[2.8,1.0],[3.8,1.0],[4.6,1.1]])+
  k.box(4.85,2.6,0,.5,.5,4.4)+
  k.lathe(8.8,3.4,[[0,1.45],[1.3,1.15],[2.6,.92],[3.5,.92],[4.2,1.02]])+
  k.box(.8,5.6,0,1.3,1.3,.9)+k.cyl(1.15,5.95,.9,.12,.35)+k.cyl(1.5,6.2,.9,.12,.35)+
  k.box(2.4,5.9,0,1.3,1.3,.9)+k.cyl(2.75,6.25,.9,.12,.35)+k.cyl(3.1,6.5,.9,.12,.35)+
  k.box(4,6.2,0,1.3,1.3,.9)+k.cyl(4.35,6.55,.9,.12,.35)+k.cyl(4.7,6.8,.9,.12,.35)+
  k.pylon(7.6,5.4,4.2)+k.curve([7.6,4.3,3.0],[5.3,2.9,3.2],.5)+k.curve([7.6,6.5,3.0],[5.3,4.9,3.2],.5)+
  k.pylon(6.6,8,3.8)+k.curve([6.6,6.9,2.75],[7.6,4.3,3.0],.4)+k.curve([6.6,9.1,2.75],[7.6,6.5,3.0],.4),
2:k=>k.plate(11,10)+
  [[3.4,0],[2.75,-.5],[2.1,-1],[1.45,-1.5],[.8,-2]].map((q,i)=>k.ellipse(5.6,3.6,q[1],q[0],i?'s1':'t')).join('')+
  k.frustum(.6,4.6,0,1.3,.75,.6,.18)+k.frustum(1.2,5.8,0,1.3,.75,.6,.18)+k.frustum(2.4,6.2,0,1.3,.75,.6,.18)+k.frustum(3.2,7.4,0,1.3,.75,.6,.18)+
  k.pyramid(9,1.2,.8,1.7)+k.pyramid(9.6,2.7,.6,1.2)+k.pyramid(8.4,3,.7,1.4)+
  k.cyl(6.4,7.6,0,.65,1.2)+k.cyl(7.7,7.9,0,.65,1.2),
3:k=>k.plate(11,10)+
  k.box(4,.6,0,3.6,2.6,1.7)+k.box(4.4,.9,1.7,2.6,1.8,.45)+k.slotsY(4.2,3.2,.35,3.2,1,5)+
  k.ellipse(3.6,5.4,0,2.6,'t')+
  [-2,-1,0,1,2].map(i=>{const r=2.6,o=i*.9,h=Math.sqrt(r*r-o*o);return k.line([[3.6+o,5.4-h,0],[3.6+o,5.4+h,0]],'l f')+k.line([[3.6-h,5.4+o,0],[3.6+h,5.4+o,0]],'l f');}).join('')+
  k.box(8,3.6,0,1.5,1.5,2)+k.cyl(8.75,4.35,2,.45,.5)+k.box(9,5.6,0,1.4,1.4,1.3)+
  k.box(6,7.4,0,2.2,1.7,.2)+k.box(6.3,7.6,.2,1.6,1.3,.18)+k.box(6.5,7.75,.38,.6,1,.3)+k.box(7.2,7.75,.38,.6,1,.3),
4:k=>k.plate(11,11)+k.box(.5,.5,0,10,10,.12,'pl')+
  [0,1,2,3].map(i=>k.box(1.2,.9,.12+i*.28,1.8,1.8,.24)).join('')+
  k.box(2.4,3.2,.12,3,3,.22)+k.box(3.1,3.9,.34,1.6,1.6,.25)+
  [0,1,2,3,4,5].map(i=>k.line([[2.6+i*.5,6.2,.12],[2.6+i*.5,6.6,.12]])).join('')+
  [0,1,2].map(i=>k.box(7.2+i*.65,1.2,.12,.25,3.8,1.6)+[0,1,2,3].map(j=>k.panel(7.45+i*.65,1.5+j*.85,.4,.6,.9,'x','s2')).join('')).join('')+
  k.box(6.4,1,.12,.9,.9,.6)+k.box(6.4,1,.72,.9,.9,.12)+
  k.box(1.6,7,.12,6.4,1.5,1)+k.slotsY(1.9,8.5,.3,5.8,.45,9)+
  [2.4,3.4,4.4].map(x=>k.curve([x,8.5,.4],[x+.6,9.8,.12],-.2,'w')).join(''),
5:k=>k.plate(11,10)+
  k.panel(1,1,0,6.6,3.6,'y','s1 back')+k.panel(1,1,0,5.6,3.6,'x','s2 back')+
  [0,1,2].map(r=>[0,1,2,3,4].map(c=>k.box(1.8+c*1.15,1.8+r*1.55,0,.75,.75,2.3)+k.rowsY(1.8+c*1.15,2.55+r*1.55,0,.75,2.3,4)).join('')).join('')+
  k.box(8.2,5,0,1.4,1.4,.9)+k.ellipse(8.9,5.7,.9,.45,'s1')+
  k.box(8.8,6.9,0,1.4,1.4,.9)+k.ellipse(9.5,7.6,.9,.45,'s1')+
  k.box(4.6,7.2,0,2.4,1.6,1.3)+k.line([[5.8,7.2,1.3],[5.8,5.9,2.8]],'w'),
6:k=>k.plate(11,10)+
  k.box(4,.8,0,1.5,1.3,3.6)+[0,1,2].map(r=>k.slotsY(4.1,2.1,.3+r*1.15,1.3,.85,5,'s2')).join('')+
  k.box(5.8,1.3,0,1.5,1.3,3.2)+[0,1,2].map(r=>k.slotsY(5.9,2.6,.3+r*1.0,1.3,.75,5,'s2')).join('')+
  [0,.18,.36,.54].map(z=>k.box(1,4,z,3,2.2,.1)).join('')+k.line([[1.6,4.5,.64],[3.4,4.5,.64]],'l f')+k.line([[1.6,5,.64],[3,5,.64]],'l f')+
  k.lathe(8.4,4.4,[[0,1.1],[2.4,1.1]])+k.ellipse(8.4,4.4,.8,1.1,'l f')+k.ellipse(8.4,4.4,1.6,1.1,'l f')+
  k.lathe(8.6,6.8,[[0,.95],[1.8,.95]])+k.ellipse(8.6,6.8,.9,.95,'l f')+
  k.box(3.4,6.8,0,.9,.9,.7)+k.box(4.2,7.8,0,.9,.9,.7)+k.box(5.6,7,0,.9,.9,.7)+k.box(6.4,8,0,.9,.9,.7)+
  k.line([[4.3,7.25,.35],[4.6,7.8,.35]],'w')+k.line([[5.1,8.25,.35],[5.6,7.45,.35]],'w'),
7:k=>k.plate(11,10)+
  k.box(1.2,4.6,0,1.6,1.6,.35)+k.box(1.2,4.6,.35,1.6,1.6,.35)+k.box(1.2,4.6,.7,1.6,1.6,.35)+
  k.panel(4.6,.4,.2,7,5,'x','s2 glass')+
  (()=>{const cols=[[1.2,[1.4,2.4,3.4]],[2.8,[.9,1.8,2.7,3.6,4.5]],[4.6,[.9,1.8,2.7,3.6,4.5]],[6.2,[1.6,2.6,3.6]]];let s='';
    for(let i=0;i<cols.length-1;i++) cols[i][1].forEach(a=>cols[i+1][1].forEach(b=>{s+=k.line([[4.6,cols[i][0],a+.2],[4.6,cols[i+1][0],b+.2]],'w');}));
    cols.forEach(c=>c[1].forEach(z=>{s+=k.vcircle(4.6,c[0],z+.2,.22,'x','t');}));return s;})()+
  k.box(5.6,6.8,0,.8,.8,.7)+k.box(6.5,6.9,0,.8,.8,1.2)+k.box(7.4,7,0,.8,.8,.95)+k.box(8.3,7.1,0,.8,.8,1.6),
8:k=>k.plate(11,10)+
  k.panel(4,1,0,2.6,4.4,'y','s1')+k.panel(4,1,4,2.6,.4,'y','t')+[0,1,2,3,4,5].map(i=>k.line([[4.3,1,3.4-i*.5],[6.2,1,3.4-i*.5]],'l f')).join('')+
  k.panel(6.6,2.6,0,2.2,3.6,'y','s1')+k.panel(6.6,2.6,3.2,2.2,.4,'y','t')+k.box(6.9,2.6,.7,.7,0,.7)+[0,1].map(r=>[0,1].map(c=>k.panel(6.9+c*.9,2.6,.6+r*1.1,.7,.8,'y','s2')).join('')).join('')+
  k.panel(7.4,4.4,0,2.2,3.6,'y','s1')+k.panel(7.4,4.4,3.2,2.2,.4,'y','t')+k.panel(7.6,4.4,.3,.5,2.6,'y','s2')+[0,1,2,3,4].map(i=>k.line([[8.3,4.4,2.6-i*.45],[9.4,4.4,2.6-i*.45]],'l f')).join('')+
  k.line([[2.5,5.1,.6],[4.2,5.8,.2]],'w')+k.line([[3.4,7.5,.6],[4.2,6.4,.2]],'w')+k.line([[5.8,6.6,.6],[5,6.2,.2]],'w')+
  k.box(1.6,4.4,0,1.4,1.4,1.3)+k.line([[2.3,5.1,1.3],[2.3,5.1,1.9]])+k.ellipse(2.3,5.1,1.95,.1,'t')+k.slotsY(1.9,5.8,.5,.8,.25,1)+
  k.cyl(4.6,6.2,0,1,.4)+k.ellipse(4.6,6.2,.4,.55,'l f')+
  k.box(2.6,6.9,0,1.4,1.4,1.3)+k.line([[3.3,7.6,1.3],[3.3,7.6,1.9]])+k.ellipse(3.3,7.6,1.95,.1,'t')+k.slotsY(2.9,8.3,.5,.8,.25,1)+
  k.box(5.8,6.2,0,1.4,1.4,1.3)+k.line([[6.5,6.9,1.3],[6.5,6.9,1.9]])+k.ellipse(6.5,6.9,1.95,.1,'t')+k.slotsY(6.1,7.6,.5,.8,.25,1),
9:k=>k.plate(11,10)+
  k.cyl(2.4,3.2,0,.4,.8)+k.vcircle(2.4,3.2,1.9,1.15,'x','s1')+k.line([[2.4,3.2,1.9],[2.9,2.8,2.6]])+
  k.curve([2.9,2.8,2.6],[6.2,1.2,5.2],-1.2,'d')+k.curve([6.2,1.2,5.2],[7.8,4.6,2.6],-.8,'d')+
  k.box(3.2,.55,5.45,2.2,.9,.06)+[1,2,3].map(i=>k.line([[3.2+i*.55,.55,5.51],[3.2+i*.55,1.45,5.51]],'l f')).join('')+
  k.box(5.4,.2,4.8,1.4,1.4,1.4)+k.cyl(6.1,.9,6.2,.55,.25)+
  k.box(6.8,.55,5.45,2.2,.9,.06)+[1,2,3].map(i=>k.line([[6.8+i*.55,.55,5.51],[6.8+i*.55,1.45,5.51]],'l f')).join('')+
  k.cyl(3.8,6.8,0,1.6,.25)+k.cyl(3.8,6.8,.25,1.25,.9)+k.cyl(3.8,6.8,1.15,1.6,.25)+k.ellipse(3.8,6.8,1.4,.35,'l f')+
  (()=>{let s='';const x=7.8,y=5.6,h=3.4;[[-1,0],[1,0],[0,-1],[0,1]].forEach(q=>{s+=k.line([[x+q[0]*.45,y+q[1]*.45,0],[x,y,h]]);});
    [1,1.9,2.7].forEach(z=>{const r=.45*(1-z/h);s+=k.line([[x-r,y,z],[x,y+r,z],[x+r,y,z]]);});
    s+=k.box(x-.35,y-.12,h-.5,.18,.24,.5)+k.box(x+.17,y-.12,h-.5,.18,.24,.5);return s;})(),
10:k=>k.plate(12,10)+arm(k,2.4,2.2,0,1.3,2.4)+drone(k,9.4,2.4,3.4,1.15)+humanoid(k,9.2,6,0,1.5)+car(k,2.2,6.4,1.25)
};

/* ── one symbol per chain, smaller and plainer ────────────────────────── */
const tower=(k,x,y)=>k.lathe(x,y,[[0,1.2],[1.1,.95],[2.2,.78],[3,.78],[3.6,.86]]);
const rack=(k,x,y,h)=>k.box(x,y,0,.8,.8,h)+k.rowsY(x,y+.8,0,.8,h,4);
const db=(k,x,y,h)=>k.lathe(x,y,[[0,.8],[h,.8]])+k.ellipse(x,y,h/2,.8,'l f');
const SUB={
1:[k=>k.plate(6,6)+k.pylon(3,3,4.4)+k.curve([3,1.9,3.2],[.6,.2,2.4],.4)+k.curve([3,4.1,3.2],[4.6,6,2.2],.4),
   k=>k.plate(6,6)+k.box(1.4,1.4,0,3,2.6,2)+[0,1,2].map(i=>k.cyl(2+i*.9,2.7,2,.16,.7)).join('')+[0,1,2,3,4].map(i=>k.panel(4.4,1.7+i*.45,.3,.25,1.4,'x','s2')).join(''),
   /* thermal: liquid cooling at the rack, a coolant unit, a cold plate on the GPU */
   k=>k.plate(6,6)+k.box(.7,.7,0,1.3,1.3,3.2)+k.rowsY(.7,2,0,1.3,3.2,6)+
     k.line([[2,1.1,2.9],[3.1,1.1,2.9],[3.1,1.1,1.5]],'flow')+k.line([[2,1.6,2.6],[3.6,1.6,2.6],[3.6,1.6,1.5]],'l')+
     k.box(2.8,.8,0,1.4,1.3,1.5)+k.slotsY(2.95,2.1,.4,1.1,.7,3)+
     k.box(1.7,3.4,0,3.4,2,.14)+k.box(2.7,3.9,.14,1.4,1.1,.12)+k.box(2.6,3.8,.26,1.6,1.3,.24)+
     k.cyl(2.95,4.1,.5,.1,.5)+k.cyl(3.85,4.1,.5,.1,.5)+k.line([[2.95,4.1,1],[2.95,2.1,1.2]],'flow')+k.line([[3.85,4.1,1],[3.85,2.1,1.2]],'l'),
   k=>k.plate(6,6)+k.box(1,1.4,0,4,3.2,1.3)+[0,1,2].map(i=>[0,1].map(j=>k.cyl(1.8+i*1.2,2.2+j*1.5,1.3,.35,.35)).join('')).join('')],
2:[k=>k.plate(6,6)+[[2.4,0],[1.85,-.45],[1.3,-.9],[.75,-1.35]].map((q,i)=>k.ellipse(3,3,q[1],q[0],i?'s1':'t')).join(''),
   k=>k.plate(6,6)+k.frustum(.8,1.4,0,1.6,.9,.7,.22)+k.frustum(1.4,2.8,0,1.6,.9,.7,.22)+k.frustum(1.1,2,.7,1.6,.9,.7,.22)+k.cyl(4.2,3.4,0,.7,1.4)+k.cyl(3.6,4.9,0,.7,1.4)],
3:[k=>k.plate(6,6)+k.box(1.2,1.2,0,3.6,3.6,.3)+k.box(2.1,2.1,.3,1.8,1.8,.25)+
     [[1.4,1.6,2.1,2.4],[1.4,4.4,2.1,3.6],[4.6,1.6,3.9,2.4],[4.6,4.4,3.9,3.6]].map(q=>k.line([[q[0],q[1],.3],[q[2],q[3],.3]],'l f')).join(''),
   k=>k.plate(6,6)+k.box(.8,1.4,0,3.4,2.6,2.6)+k.cyl(4.8,2.7,0,.7,1.8)+k.box(4.1,3.9,0,1.4,1.2,.6)+k.slotsY(1.1,4,.6,2.8,.9,3),
   k=>k.plate(6,6)+k.box(1,1.2,0,4,3,1.8)+k.box(1.5,1.6,1.8,3,2.2,.5)+k.slotsY(1.2,4.2,.4,3.6,1,5),
   /* what comes out: a die lifted from its wafer, and the packaged chip */
   k=>k.plate(6,6)+k.ellipse(2.4,2.6,.02,2,'t')+
     [-1.5,-.75,0,.75,1.5].map(o=>{const h=Math.sqrt(4-o*o);return k.line([[2.4+o,2.6-h,.02],[2.4+o,2.6+h,.02]],'l f')+k.line([[2.4-h,2.6+o,.02],[2.4+h,2.6+o,.02]],'l f');}).join('')+
     k.box(2.4,1.85,.02,.75,.75,.02,'pl')+k.line([[2.78,2.22,.05],[2.78,2.22,1.6]],'d')+
     k.box(2.4,1.85,1.6,.75,.75,.14)+
     k.box(4.1,3.7,0,1.5,1.5,.16)+k.box(4.45,4.05,.16,.8,.8,.16)+
     [0,1,2,3].map(i=>k.line([[4.25+i*.33,5.2,.02],[4.25+i*.33,5.5,.02]])).join('')],
4:[k=>k.plate(6,6)+k.box(1.2,1.2,0,3.6,3.6,.25)+k.box(2,2,.25,2,2,.3)+[0,1,2,3,4].map(i=>k.line([[1.6+i*.7,4.8,0],[1.6+i*.7,5.3,0]])).join(''),
   k=>k.plate(6,6)+rack(k,1,2,3)+rack(k,2.1,2,3)+rack(k,3.2,2,3)+rack(k,4.3,2,3),
   k=>k.plate(7,6)+k.box(.8,.8,0,3,2.4,2.2)+k.slotsY(1,3.2,.5,2.6,.8,4)+
     k.box(4,3.8,.25,2.6,1.3,.6)+k.box(4.4,3.9,.85,1.4,1.1,.55)+k.vcircle(4.6,5.1,.25,.34,'y','s2')+k.vcircle(6.1,5.1,.25,.34,'y','s2')],
5:[k=>k.plate(6,6)+k.panel(1,1,0,4,2.6,'y','s1 back')+k.panel(1,1,0,4,2.6,'x','s2 back')+
     k.line([[1,1,2.6],[5,5,2.6]],'l f')+k.line([[1,5,0],[1,5,2.6]],'l f')+k.line([[5,1,0],[5,1,2.6]],'l f')+k.box(3.4,3.4,0,1,1,.8),
   k=>k.plate(6,6)+k.box(.8,.8,0,1.8,1.8,3)+k.box(3,1,0,1.8,1.6,2)+k.box(1.6,3.4,0,2.6,1.6,1.2),
   k=>k.plate(6,6)+k.panel(.8,.8,0,4.4,2.4,'y','s1 back')+k.panel(.8,.8,0,4.4,2.4,'x','s2 back')+
     [0,1].map(r=>[0,1,2].map(c=>rack(k,1.5+c*1.1,1.5+r*1.6,1.7)).join('')).join('')],
6:[k=>k.plate(6,6)+[0,.15,.3].map(z=>k.box(.8,2.6,z,2.2,1.8,.1)).join('')+k.line([[3.2,3.5,.5],[3.9,3.5,.5]])+db(k,4.6,3.2,2),
   k=>k.plate(6,6)+db(k,2,1.6,1.6)+db(k,4.2,1.8,2.2)+db(k,1.8,3.9,2.2)+db(k,4,4.2,1.4)],
7:[k=>k.plate(6,6)+k.panel(3,.4,.2,5,3.4,'x','s2 glass')+
     (()=>{const c=[[1.2,[1,2,3]],[2.7,[.7,1.6,2.5,3.3]],[4.2,[1.2,2.2]]];let s='';
       for(let i=0;i<2;i++)c[i][1].forEach(a=>c[i+1][1].forEach(b=>{s+=k.line([[3,c[i][0],a+.2],[3,c[i+1][0],b+.2]],'w');}));
       c.forEach(q=>q[1].forEach(z=>{s+=k.vcircle(3,q[0],z+.2,.22,'x','t');}));return s;})(),
   k=>k.plate(6,6)+k.box(4.2,.6,0,.9,.9,.8)+k.box(2.6,2,0,1.3,1.3,1.6)+k.box(.7,3.5,0,1.6,1.6,2.8)],
8:[k=>k.plate(6,6)+k.panel(1,1.2,0,3.2,3.2,'y','s1')+[0,1,2,3].map(i=>k.line([[1.3,1.2,2.6-i*.55],[3.8,1.2,2.6-i*.55]],'l f')).join('')+
     k.panel(2.4,3.2,0,3,2.6,'y','s1')+k.panel(2.7,3.2,.3,.8,2,'y','s2')+[0,1,2].map(i=>k.line([[3.8,3.2,2-i*.5],[5.1,3.2,2-i*.5]],'l f')).join(''),
   k=>k.plate(6,6)+k.line([[1.6,2.1,.5],[3,3,.2]],'w')+k.line([[4.3,1.7,.5],[3,3,.2]],'w')+k.line([[2.3,4.5,.5],[3,3,.2]],'w')+
     k.box(1,1.4,0,1.2,1.2,1.1)+k.line([[1.6,2,1.1],[1.6,2,1.6]])+k.box(3.8,1,0,1.2,1.2,1.1)+k.line([[4.4,1.6,1.1],[4.4,1.6,1.6]])+
     k.cyl(3,3,0,.8,.35)+k.box(1.8,4,0,1.2,1.2,1.1)+k.line([[2.4,4.6,1.1],[2.4,4.6,1.6]])],
9:[k=>k.plate(6,6)+k.cyl(2.6,3.2,0,1.6,.25)+k.cyl(2.6,3.2,.25,1.2,.9)+k.cyl(2.6,3.2,1.15,1.6,.25)+k.ellipse(2.6,3.2,1.4,.35,'l f')+
     k.curve([3.8,4.4,.6],[5.4,5.6,0],-.1,'w'),
   k=>k.plate(6,6)+k.cyl(1.8,3.8,0,.35,.7)+k.vcircle(1.8,3.8,1.7,1,'x','s1')+k.curve([1.8,3.8,1.7],[4.4,1.4,4.4],-.9,'d')+
     k.panel(2.6,.2,4,1.3,.8,'x','s2 glass')+k.box(3.8,.6,3.9,1,1,1)+k.panel(4.8,.2,4,1.5,.8,'y','s1 glass')],
10:[k=>k.plate(6,6)+k.cyl(3,3,0,1.6,.5)+k.cyl(3,3,.5,1.3,1.2)+k.cyl(3,3,1.7,.9,.6)+k.cyl(3,3,2.3,.35,.9),
    k=>k.plate(6,6)+arm(k,1.6,3,0,1.25,2.6),
    /* inside the machine: the edge computer, an actuator, the humanoid they drive */
    k=>k.plate(7,6)+k.box(.7,.8,0,2,1.4,.14)+k.box(1.2,1.1,.14,.9,.8,.18)+k.box(1.3,1.2,.32,.7,.6,.08)+
      [0,1,2].map(i=>k.line([[.9+i*.5,2.2,.14],[.9+i*.5,2.45,.14]])).join('')+
      k.cyl(1.4,4,0,.7,.4)+k.cyl(1.4,4,.4,.55,.9)+k.ellipse(1.4,4,.8,.55,'l f')+k.cyl(1.4,4,1.3,.18,.5)+
      humanoid(k,5.1,3.6,0,1.8)]
};

/* ── the physical world: one small scene per energy source, per material
   and per hard problem a machine meets outside the lab. The materials reuse
   the chain symbols above; what each becomes is already drawn there. ───── */
const solarRow=(k,y,dx)=>{dx=dx||0; let s=k.face([[.8+dx,y,1.15],[5.2+dx,y,1.15],[5.2+dx,y+1,.4],[.8+dx,y+1,.4]],'t');
  [1.9,3,4.1].forEach(x=>{s+=k.line([[x+dx,y,1.15],[x+dx,y+1,.4]],'l f');});
  [1.2,4.8].forEach(x=>{s+=k.line([[x+dx,y+.9,.45],[x+dx,y+.9,0]]);}); return s;};
const turbine=(k,x,y,h,b)=>{b=b||1.5; const hub=[x+.42,y,h];let s=k.lathe(x,y,[[0,.2],[h,.09]])+k.box(x-.38,y-.17,h-.2,.8,.34,.36);
  [90,210,330].forEach(a=>{const r=a*Math.PI/180;s+=k.tube(hub,[hub[0],y+Math.cos(r)*b,h+Math.sin(r)*b],2.6);});
  return s+k.vcircle(hub[0]+.02,y,h,.13,'x','t');};
const FIG={
  uranium:k=>k.plate(6,6)+k.lathe(1.9,1.9,[[0,1.25],[1,1],[2,.8],[2.9,.8],[3.5,.92]])+
    k.box(.6,4,0,2,1.3,1.1)+k.slotsY(.8,5.3,.3,1.6,.5,3)+
    k.lathe(4.2,3.6,[[0,1.05],[1.1,1.05],[1.55,.92],[1.95,.66],[2.2,.32],[2.28,.04]]),
  gas:k=>k.plate(6,6)+k.box(.9,.9,0,.55,.55,4.2)+k.box(1.6,1.3,0,3.4,2.2,1.8)+k.slotsY(1.8,3.5,.45,3,.75,4)+
    k.line([[2.2,3.5,1.1],[2.2,4.4,.35]],'w')+k.line([[.3,4.4,.35],[5.7,4.4,.35]])+k.line([[.3,4.75,.35],[5.7,4.75,.35]])+
    [1.2,3.2,5.2].map(x=>k.line([[x,4.6,.35],[x,4.6,0]])+k.box(x-.12,4.35,.2,.24,.5,.3)).join(''),
  sun:k=>k.plate(6,6)+k.vcircle(.3,1,3,.6,'x','t')+
    [0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;
      return k.line([[.3,1+Math.cos(r)*.85,3+Math.sin(r)*.85],[.3,1+Math.cos(r)*1.2,3+Math.sin(r)*1.2]]);}).join('')+
    solarRow(k,1.1)+solarRow(k,2.7)+solarRow(k,4.3),
  wind:k=>k.plate(6,6)+turbine(k,1.4,4,3.4)+turbine(k,4.2,1.4,4.2),
  water:k=>k.plate(6,6)+k.face([[.3,.3,1.9],[5.7,.3,1.9],[5.7,2.3,1.9],[.3,2.3,1.9]],'glass')+
    [[.9,.8],[2.6,1.1],[4.1,.7],[1.6,1.6],[3.5,1.7]].map(q=>k.line([[q[0],q[1],1.9],[q[0]+.7,q[1],1.9]],'l f')).join('')+
    k.frustum(.3,2.2,0,5.4,1.1,2.2,.35)+k.face([[2.4,3.3,.02],[3.6,3.3,.02],[3.6,2.75,2.2],[2.4,2.75,2.2]],'glass')+
    k.box(1,3.9,0,1.3,1.1,.8)+k.box(3.9,3.9,0,1.3,1.1,.8)+
    k.face([[2.3,3.3,.03],[3.7,3.3,.03],[3.9,5.8,.03],[2.1,5.8,.03]],'glass')+
    [3.9,4.6,5.3].map(y=>k.line([[2.6,y,.04],[3.3,y,.04]],'l f')).join(''),
  grid:k=>k.plate(6,6)+k.pylon(1.7,1.7,4.4)+k.box(2.8,3,0,2.2,1.6,1.3)+
    [0,1,2].map(i=>k.cyl(3.3+i*.6,3.5,1.3,.14,.6)).join('')+[0,1,2,3].map(i=>k.panel(5,3.15+i*.38,.2,.22,1,'x','s2')).join('')+
    k.curve([1.7,.6,3.2],[3.3,3.5,1.9],.5)+k.curve([1.7,2.8,3.2],[4.5,3.5,1.9],.4),
  /* materials: what each becomes, from the chain symbols */
  copper:k=>SUB[2][1](k), quartz:k=>SUB[3][3](k), magnet:k=>SUB[10][0](k),
  steel:k=>SUB[1][1](k), alloy:k=>FIG.gas(k), lithium:k=>SUB[1][3](k),
  /* moving and sensing in the world */
  perceive:k=>k.plate(7,6)+car(k,.5,2.4,1.1)+
    [[6.8,1.4],[6.8,3.3],[6.8,5.2]].map(q=>k.line([[2.54,3.23,1.45],[q[0],q[1],.05]],'d')).join('')+
    k.frustum(5.6,3,0,.7,.7,.9,.28)+k.box(5.2,.6,0,.9,.9,.9),
  touch:k=>k.plate(6,6)+k.box(3.3,2.3,0,1.6,1.4,.9)+k.cyl(4.1,3,.9,.26,.45)+arm(k,1.2,3,0,1.1,2.5)+
    [[-.35,.25],[.32,.25]].map(q=>k.line([[4.1,3+q[0],1.15],[4.1,3+q[0]*1.6,1.15]],'flow')).join(''),
  latency:k=>k.plate(6,6)+k.box(3.6,.5,0,.8,.9,2.6)+k.rowsY(3.6,1.4,0,.8,2.6,5)+k.box(4.5,.5,0,.8,.9,2.6)+k.rowsY(4.5,1.4,0,.8,2.6,5)+
    k.curve([4,.9,2.7],[1.9,3.4,3.9],-1.3,'d')+humanoid(k,1.9,3.4,0,1.6)+
    k.box(3,4.1,0,1.1,.9,.14)+k.box(3.25,4.3,.14,.6,.5,.14)+k.line([[3,4.5,.2],[2.4,3.9,1.6]],'flow'),
  carry:k=>k.plate(6,6)+k.box(3.6,.9,0,1.3,1,2.4)+k.slotsY(3.75,1.9,1.2,1,.5,2)+k.box(3.9,1.9,.6,.6,.2,.3)+
    humanoid(k,2,3,0,1.7)+k.box(3.4,3.9,0,1.7,1,.6)+[0,1,2,3].map(i=>k.cyl(3.7+i*.38,4.4,.6,.13,.12)).join('')+
    k.curve([4.2,2.1,.75],[4.2,3.9,.45],.25,'w'),
  wear:k=>k.plate(6,6)+k.cyl(2,2.2,0,1.1,.4)+k.cyl(2,2.2,.4,.85,1.1)+k.ellipse(2,2.2,.95,.85,'l f')+k.cyl(2,2.2,1.5,.6,.35)+k.cyl(2,2.2,1.85,.2,.6)+
    k.box(3.2,3.4,0,2.2,1.6,.3)+[[3.7,3.9],[4.5,3.9],[3.7,4.5],[4.5,4.5]].map((q,i)=>i%2?k.cyl(q[0],q[1],.3,.26,.14)+k.ellipse(q[0],q[1],.44,.12,'l'):k.cyl(q[0],q[1],.3,.18,.4)).join(''),
  safe:k=>k.plate(6,6)+k.ellipse(3,3,.02,2.3,'d')+k.box(3.8,1.2,0,.9,.9,.8)+k.line([[3.8,1.65,.8],[4.7,1.65,.8]],'l f')+humanoid(k,2.8,3.2,0,1.6)+
    k.box(.4,5,0,.9,.25,.55)+k.box(4.7,5,0,.9,.25,.55)
};
/* ── technology and physics: one figure per technology, in the order TECH
   lists them, layer by layer (sublayers run on). Each shows the mechanism
   or the physical limit the text names, not the industry around it. ───── */
/* a machine on a horizontal shaft along x, from rings of the given radii:
   a turbine's stages, a fibre's run */
const shaft=(k,x0,x1,y,z,R,c)=>R.map((r,i)=>k.vcircle(x0+(x1-x0)*i/(R.length-1),y,z,r,'x',c||'s1')).join('');
/* a quartz crystal: a six-sided prism with a pointed tip, near faces last */
const crystal=(k,x,y,z,r,h,tip)=>{const V=[0,1,2,3,4,5].map(i=>{const a=(i*60+30)*Math.PI/180;return [x+r*Math.cos(a),y+r*Math.sin(a)];});
  const F=[0,1,2,3,4,5].map(i=>{const m=(i*60+60)*Math.PI/180;return {i,v:Math.cos(m)+Math.sin(m),c:Math.cos(m)>Math.sin(m)?'s2':'s1'};}).sort((a,b)=>a.v-b.v);
  let s='';F.forEach(q=>{const a=V[q.i],b=V[(q.i+1)%6]; if(q.v>0) s+=k.face([[a[0],a[1],z],[b[0],b[1],z],[b[0],b[1],z+h],[a[0],a[1],z+h]],q.c);});
  F.forEach(q=>{const a=V[q.i],b=V[(q.i+1)%6]; s+=k.face([[a[0],a[1],z+h],[b[0],b[1],z+h],[x,y,z+h+tip]],q.v>0?'t':'s1');}); return s;};
const sheets=(k,x,y,n)=>{let s='';for(let i=0;i<n;i++) s+=k.box(x,y,i*.14,1,1.3,.08); return s;};
const chip=(k,x,y,w,d)=>k.box(x,y,0,w,d,.16)+k.box(x+w*.25,y+d*.25,.16,w*.5,d*.5,.16);
const sat=(k,x,y,z)=>k.box(x,y,z,.7,.7,.7)+k.box(x+.15,y-1.2,z+.3,.4,1.2,.05)+k.box(x+.15,y+.7,z+.3,.4,1.2,.05);
const TECHFIG={
1:[/* combined cycle: the gas turbine's stages, its exhaust boiling water, the steam turbine */
   k=>k.plate(7,5.6)+k.box(.7,1.2,0,2.9,.8,.7)+shaft(k,.5,3.6,1.6,1.5,[.62,.74,.66,.54,.46,.42,.44,.52,.66,.82,.94])+
     k.line([[3.7,1.6,1.5],[4.1,1.6,1.5]],'flow')+k.box(4.1,.7,0,1.8,1.9,2.6)+k.slotsY(4.25,2.6,.4,1.5,1.3,3)+k.cyl(5.3,1.3,2.6,.32,1.7)+
     k.curve([4.9,2.6,2],[2.6,3.9,1.9],-.5,'flow')+k.box(1.5,3.5,0,2.2,.8,.55)+shaft(k,1.4,3.5,3.9,1.2,[.42,.5,.58,.66,.74])+
     k.box(4,3.3,0,1.4,1.2,1.5),
   /* fission: a neutron splits a uranium nucleus into two fragments and three more neutrons */
   k=>k.plate(6,6)+
     k.line([[.6,4.4,1.6],[2.3,3.1,1.9]],'d')+k.ball(.6,4.4,1.6,.16,'s2')+
     k.line([[2.6,2.8,2],[4.4,1.4,3.2]],'d')+k.line([[2.6,2.8,2],[4.6,3.8,1.2]],'d')+
     [[3.6,.8,2],[4.8,2.6,2.4],[3.4,4.8,2.6]].map(q=>k.line([[2.6,2.8,2],q],'d')+k.ball(...q,.15,'s2')).join('')+
     k.ball(2.6,2.8,2,.8,'t')+k.ball(4.4,1.4,3.2,.52,'t')+k.ball(4.6,3.8,1.2,.56,'t'),
   /* a step-up transformer: few turns in, many turns out, so the same power rides a smaller current */
   k=>k.plate(7.4,5.4)+k.box(.9,1.6,0,2.4,.45,.45)+k.box(.9,1.6,.45,.45,.45,2.1)+k.box(2.85,1.6,.45,.45,.45,2.1)+k.box(.9,1.6,2.55,2.4,.45,.45)+
     k.cyl(1.12,1.82,.7,.48,1.6)+[0,1,2].map(i=>k.arc(1.12,1.82,1+i*.5,.48)).join('')+
     k.cyl(3.08,1.82,.7,.48,1.6)+[0,1,2,3,4,5,6,7,8].map(i=>k.arc(3.08,1.82,.82+i*.17,.48)).join('')+
     k.curve([3.5,1.9,2.1],[5.6,2.7,3.6],.2,'w')+k.pylon(5.6,3.2,4.4)+k.curve([5.6,4.3,3.2],[7.2,5.2,2.2],.4)+k.curve([5.6,2.1,3.2],[7.2,3,2.4],.4),
   /* grid voltage stepped down: the substation transformer, the switchgear, the rack's busbar */
   k=>k.plate(7.6,5)+k.box(.6,.8,0,2.2,1.8,1.6)+[0,1,2].map(i=>k.cyl(1.1+i*.6,1.5,1.6,.14,.6)).join('')+
     [0,1,2,3].map(i=>k.panel(2.8,1.05+i*.4,.2,.22,1.2,'x','s2')).join('')+
     k.curve([2.2,2.6,1],[3.4,2.2,1.2],.3,'w')+[0,1,2].map(i=>k.box(3.3+i*.75,1.2,0,.66,1.2,1.7)+k.slotsY(3.35+i*.75,2.4,.9,.56,.5,1)).join('')+
     k.curve([5.2,2.2,1],[6.1,2.2,2.2],.3,'w')+k.box(5.9,1.7,0,.9,1,2.6)+k.rowsY(5.9,2.7,0,.9,2.6,6)+k.line([[6.85,1.7,2.4],[6.85,2.7,2.4]],'flow'),
   /* air cooling: a heat sink's fins on the chip, cool air in, warm air rising out */
   k=>k.plate(6,6)+k.box(.9,1.5,0,4.2,3.2,.14)+k.box(2,2.3,.14,1.8,1.6,.2)+k.box(1.85,2.15,.34,2.1,1.9,.14)+
     [0,1,2,3,4,5,6,7].map(i=>k.line([[.2,2.35+i*.24,1.1],[1.75,2.35+i*.24,1.1]],i%3?'d':'flow')).join('')+
     [0,1,2,3,4,5,6,7].map(i=>k.box(1.9,2.2+i*.24,.48,2,.06,1.2)).join('')+
     [2.6,3.3,4].map((y,i)=>k.curve([4.1,y,1.2],[5.4,y-.4,2.6+i*.2],-.3,'d')).join(''),
   /* liquid: servers standing in a tank of boiling fluid, and a cold plate piped onto a chip */
   k=>k.plate(7.4,6)+k.panel(.6,.8,0,3,2.4,'y','s1 back')+k.panel(.6,.8,0,2.4,2.4,'x','s2 back')+
     [0,1,2,3,4].map(i=>k.panel(1+i*.5,1.1,.15,1.8,1.9,'x','s2')).join('')+
     [[1.3,2,2.3],[1.8,1.6,2.5],[2.3,2.4,2.2],[2.8,1.8,2.6],[3.2,2.5,2.35]].map(q=>k.ball(...q,.07,'l')).join('')+
     k.face([[.6,.8,2.1],[3.6,.8,2.1],[3.6,3.2,2.1],[.6,3.2,2.1]],'glass')+
     k.panel(.6,3.2,0,3,2.4,'y','glass')+k.panel(3.6,.8,0,2.4,2.4,'x','glass')+
     k.box(4.4,3.5,0,2.4,2,.12)+k.box(5,4,.12,1.2,1,.16)+k.box(4.9,3.9,.28,1.4,1.2,.22)+
     k.cyl(5.3,4.5,.5,.1,.8)+k.cyl(5.9,4.5,.5,.1,.8)+k.line([[5.3,4.5,1.3],[5.3,2.6,1.6]],'flow')+k.line([[5.9,4.5,1.3],[5.9,2.8,1.6]],'l')],
2:[/* high-purity quartz, and the crucible it becomes */
   k=>k.plate(6,6)+crystal(k,2,2,0,.5,1.8,.7)+crystal(k,1.4,3,0,.36,1.1,.45)+crystal(k,3,1.5,0,.4,1.3,.5)+
     k.lathe(3.9,4,[[0,.8],[.3,1],[1.3,1.2]])+k.ellipse(3.9,4,1.3,1.02,'pl'),
   /* by-product metals: a mountain of ore through the refinery for a speck of gallium */
   k=>k.plate(7,6)+k.lathe(2,2,[[0,1.9],[.6,1.55],[1.3,1],[1.9,.45],[2.1,.06]])+
     k.line([[3.4,2.6,.2],[4.2,2.6,.9]],'w')+k.cyl(4.9,2.2,0,.75,1.8)+k.cyl(4.6,3.9,0,.6,1.4)+
     k.curve([4.9,3,.6],[5.6,5,.2],.2,'d')+k.box(5.5,4.9,0,.36,.24,.18),
   /* Siemens and Czochralski: the distillation column, then a crystal pulled slowly out of the melt */
   k=>k.plate(6,6)+k.cyl(1.2,3.8,0,.5,4)+[1,2,3].map(i=>k.arc(1.2,3.8,i,.5)).join('')+k.curve([1.6,3.4,2.8],[3.2,1.6,1.2],-.6,'flow')+
     k.lathe(3.9,2.4,[[0,.9],[.9,1.12]])+k.ellipse(3.9,2.4,.8,1,'glass')+
     k.lathe(3.9,2.4,[[.8,.12],[1.1,.55],[1.3,.66],[3,.66],[3.3,.32],[3.45,.06]])+k.line([[3.9,2.4,3.45],[3.9,2.4,5]]),
   /* rare-earth separation: a long cascade of identical mixer-settlers, each moving the split a little */
   k=>k.plate(8.4,4)+[0,1,2,3,4,5,6].map(i=>k.box(.4+i*1.1,1.2,0,.9,1.6,.9)+k.cyl(.85+i*1.1,1.6,.9,.08,.4)+
     (i<6?k.curve([.85+i*1.1,2.4,.9],[1.95+i*1.1,2.4,.9],-.25,'flow'):'')).join('')],
3:[/* design software: blocks placed on a die and wired, polygon by polygon */
   k=>k.plate(6,6)+k.box(.8,.8,0,4.4,4.4,.2)+
     [[1.1,1.1,1.3,1.2],[2.7,1.1,2.1,.9],[1.1,2.6,1,1.5],[2.4,2.3,1.2,1.2],[3.9,2.3,1,2.2],[1.1,4.4,2.4,.4],[2.4,3.8,1.2,.4]].map(q=>k.box(q[0],q[1],.2,q[2],q[3],.12)).join('')+
     [[[2.4,1.7],[2.7,1.7]],[[2.1,3.2],[2.4,3.2]],[[3.6,2.9],[3.9,2.9]],[[3,3.5],[3,3.8]],[[1.6,4.1],[1.6,4.4]],[[4.4,1.4],[4.4,2.3]],[[3.6,4],[3.9,4]]].map(q=>k.line([[q[0][0],q[0][1],.33],[q[1][0],q[1][1],.33]],'flow')).join(''),
   /* EUV: a laser vaporises falling tin, the collector gathers the light, mirrors carry it to the wafer */
   k=>k.plate(7,6)+k.panel(.4,.4,0,6.2,4.6,'y','s1 back')+k.panel(.4,.4,0,5.2,4.6,'x','s2 back')+
     k.vcircle(1.1,2.4,2.2,1,'x','glass')+k.line([[2.2,2.4,4.2],[2.2,2.4,2.3]],'d')+[3.9,3.4,2.9].map(z=>k.ball(2.2,2.4,z,.07,'t')).join('')+
     k.box(.6,4.6,0,1.4,.8,.8)+k.line([[1.3,4.6,.6],[2.2,2.4,2.2]],'flow')+k.ball(2.2,2.4,2.2,.22,'t')+
     k.line([[2.2,2.4,2.2],[4.8,1.3,3.6],[3.6,3.6,3.4],[5,4.6,.4]],'flow')+
     k.box(4.4,.9,3.5,.8,.8,.12)+k.box(3.2,3.2,3.3,.8,.8,.12)+k.box(4.2,3.8,0,1.6,1.6,.3)+k.ellipse(5,4.6,.32,.7,'t'),
   /* etch and deposition: trenches a hundred times deeper than wide, ions driven straight down */
   k=>k.plate(6,5)+k.box(.8,1.2,0,4.4,2.4,1.8)+
     [0,1,2,3,4].map(i=>{const x=1.3+i*.75;return k.face([[x,1.2,1.8],[x+.2,1.2,1.8],[x+.2,3.6,1.8],[x,3.6,1.8]],'pl')+
       k.face([[x,3.6,1.8],[x+.2,3.6,1.8],[x+.2,3.6,.25],[x,3.6,.25]],'pl')+k.line([[x+.1,2.4,3.6],[x+.1,2.4,2]],'d')+k.ball(x+.1,2.4,3.7,.08,'t');}).join(''),
   /* photoresist: through the mask, photons land a few at a time, unevenly */
   k=>k.plate(6,6)+k.box(.8,.8,0,4.4,4.4,.2)+k.box(.8,.8,.2,4.4,4.4,.1,'glass')+
     [[1.6,2],[3,2],[2.3,3.4],[3.7,3.4]].map(q=>k.box(q[0],q[1],.3,.6,.6,.04)).join('')+
     [[1.8,2.2],[2,2.4],[3.3,2.1],[2.5,3.6],[2.6,3.7],[3.9,3.5],[4.1,3.8]].map(q=>k.line([[q[0],q[1],3],[q[0],q[1],.4]],'d')+k.ball(q[0],q[1],1.4+((q[0]*7+q[1]*3)%1.2),.07,'t')).join('')+
     k.face([[.8,.8,3],[5.2,.8,3],[5.2,5.2,3],[.8,5.2,3]],'glass')+
     [[1.6,2],[3,2],[2.3,3.4],[3.7,3.4]].map(q=>k.face([[q[0],q[1],3],[q[0]+.6,q[1],3],[q[0]+.6,q[1]+.6,3],[q[0],q[1]+.6,3]],'pl')).join(''),
   /* gate-all-around: stacked silicon sheets, the gate wrapped round all four sides of each */
   k=>k.plate(6,5)+k.box(.5,1.3,0,1,2.4,2.1)+[.5,1.05,1.6].map(z=>k.box(1.5,1.9,z,3,1.2,.16)).join('')+
     k.box(2.5,1.5,.2,1,2,1.9,'glass')+k.box(4.5,1.3,0,1,2.4,2.1),
   /* DRAM: a transistor and a tall, thin capacitor per bit, packed in an array */
   k=>k.plate(6,6)+k.box(.6,.6,0,4.8,4.8,.25)+
     [0,1,2].flatMap(i=>[0,1,2].map(j=>[i,j])).sort((a,b)=>a[0]+a[1]-b[0]-b[1]).map(q=>{const x=1.4+q[0]*1.3,y=1.4+q[1]*1.3;
       return k.box(x+.25,y-.45,.25,.4,.3,.25)+k.cyl(x,y,.25,.24,3)+k.ellipse(x,y,3.25,.1,'pl');}).join(''),
   /* CoWoS: the logic die and its memory stacks side by side on one silicon interposer */
   k=>k.plate(7,6)+k.box(.5,.5,0,6,5,.25)+k.box(.9,.9,.25,5.2,4.2,.16)+
     [[1.2,1.3],[4.9,1.3]].map(q=>[0,1,2,3,4,5].map(i=>k.box(q[0],q[1],.41+i*.14,.9,1.1,.1)).join('')).join('')+
     k.box(2.5,1.4,.41,2,3.2,.3)+
     [[1.2,3.2],[4.9,3.2]].map(q=>[0,1,2,3,4,5].map(i=>k.box(q[0],q[1],.41+i*.14,.9,1.1,.1)).join('')).join(''),
   /* warpage: heated, the substrate grows far more than the silicon on it */
   k=>k.plate(6,5)+k.box(1,1.2,0,4,2.6,.3)+k.box(2,1.9,.3,2,1.2,.3)+
     k.line([[1,3.8,-.05],[5,3.8,-.05]],'d')+k.curve([.4,3.8,.5],[5.6,3.8,.5],-.7,'d')+
     k.line([[5,2.5,.15],[5.8,2.5,.15]],'flow')+k.line([[1,2.5,.15],[.2,2.5,.15]],'flow')+
     k.line([[4,2.5,.6],[4.3,2.5,.6]],'flow')+k.line([[2,2.5,.6],[1.7,2.5,.6]],'flow')],
4:[/* a systolic array: operands pulse across a grid of multiply-accumulate cells */
   k=>k.plate(6,6)+[0,1,2,3].map(i=>k.line([[.2,1.35+i*1.05,.2],[4.9,1.35+i*1.05,.2]],'flow')+k.line([[1.35+i*1.05,.2,.2],[1.35+i*1.05,4.9,.2]],'flow')).join('')+
     [0,1,2,3].flatMap(i=>[0,1,2,3].map(j=>[i,j])).sort((a,b)=>a[0]+a[1]-b[0]-b[1]).map(q=>k.box(1+q[0]*1.05,1+q[1]*1.05,0,.7,.7,.4)).join(''),
   /* precision: halve the bits and the multiplier shrinks to a quarter */
   k=>k.plate(7.6,4)+[[.4,2.8,8],[3.8,1.4,4],[5.9,.7,2]].map(q=>{let s=k.box(q[0],.6,0,q[1],q[1],.3);
     for(let i=1;i<q[2];i++){const o=q[1]*i/q[2]; s+=k.line([[q[0]+o,.6,.3],[q[0]+o,.6+q[1],.3]],'l f')+k.line([[q[0],.6+o,.3],[q[0]+q[1],.6+o,.3]],'l f');} return s;}).join(''),
   /* the memory wall: the arithmetic sits on the chip, the data a long way off */
   k=>k.plate(8.4,4)+chip(k,.6,1.2,1.6,1.6)+k.box(1.2,1.8,.32,.3,.3,.14)+
     k.line([[2.2,2,.2],[6.2,2,.2]],'flow')+[3,3.9,4.8,5.6].map(x=>k.ball(x,2,.4,.1,'t')).join('')+
     [0,1,2].map(i=>k.box(6.4+i*.55,.9,0,.18,2.4,1.3)).join(''),
   /* HBM: memory dies stacked like floors, wired straight through by vias */
   k=>k.plate(6,6)+k.box(1.2,1.2,0,3.6,3.6,.22)+[0,1,2,3,4,5,6,7,8,9].map(i=>k.box(1.6,1.6,.22+i*.24,2.8,2.8,.18)).join('')+
     [2,2.5,3,3.5,4].map(x=>k.line([[x,4.4,.22],[x,4.4,2.6]],'l f')).join('')+[2,2.5,3,3.5,4].map(y=>k.line([[4.4,y,.22],[4.4,y,2.6]],'l f')).join(''),
   /* copper inside the rack, light between racks */
   k=>k.plate(8.4,5)+[.5,1.5].map(x=>k.box(x,.8,0,.8,.8,3)+k.rowsY(x,1.6,0,.8,3,5)).join('')+k.curve([1.1,1.6,.6],[1.7,1.6,.6],-.2,'w')+
     k.curve([1.9,1.2,3],[6.9,3.6,3],-1.4,'flow')+k.box(6.5,3.2,0,.8,.8,3)+k.rowsY(6.5,4,0,.8,3,5),
   /* RDMA: one accelerator writes straight into another's memory; the processors are left out */
   k=>k.plate(7.4,6)+k.box(.6,.8,0,2.6,2,.14)+k.box(.9,1.2,.14,.8,.8,.5,'back d')+k.box(2,1.1,.14,1,1.2,.3)+
     k.box(3.8,3.4,0,2.6,2,.14)+k.box(4.1,3.8,.14,.8,.8,.5,'back d')+k.box(5.2,3.7,.14,1,1.2,.3)+
     k.curve([2.5,1.7,.44],[5.7,4.3,.44],-1.8,'flow')],
5:[/* PUE: almost all the power goes to the computers; the rest cools them */
   k=>k.plate(7.4,5.4)+k.tube([.2,2.6,.25],[2,2.6,.25],12)+k.tube([2,2.6,.25],[3.3,2.6,.25],11)+k.tube([2,2.6,.25],[2,4.2,.25],2.5)+
     k.box(1.4,4.2,0,1.2,1,.9)+k.ellipse(2,4.7,.9,.36,'s1')+
     [0,1,2].map(i=>k.box(3.4+i*1.1,1.4,0,.8,.8,2.2)+k.rowsY(3.4+i*1.1,2.2,0,.8,2.2,4)+k.box(3.4+i*1.1,2.9,0,.8,.8,2.2)+k.rowsY(3.4+i*1.1,3.7,0,.8,2.2,4)).join(''),
   /* fault tolerance: a node fails, and the traffic is routed round it */
   k=>k.plate(6,6)+[0,1,2].flatMap(i=>[0,1,2].map(j=>[i,j])).sort((a,b)=>a[0]+a[1]-b[0]-b[1]).map(q=>{const x=1+q[0]*1.5,y=1+q[1]*1.5,dead=q[0]===1&&q[1]===1;
       return k.box(x,y,0,.8,.8,.8,dead?'back d':'')+(dead?'':k.rowsY(x,y+.8,0,.8,.8,2));}).join('')+
     k.line([[1.4,2.9,.8],[4.4,2.9,.8]],'d')+k.line([[1.4,2.9,.8],[1.4,4.4,.8],[2.9,4.4,.8],[4.4,4.4,.8],[4.4,2.9,.8]],'flow'),
   /* the edge: a small box next to the user, the data centre far over the horizon */
   k=>k.plate(7.4,5.4)+k.at(.6,.4,.42)+k.box(.4,.4,0,5,3.4,2.4)+k.slotsY(.7,3.8,.6,4.4,1.1,6)+k.at(0,0,1)+
     k.curve([2.3,1.1,1],[5.3,3.6,1.8],-1.2,'d')+k.box(4.8,3.2,0,1,.8,1.5)+k.slotsY(4.9,4,.4,.8,.5,2)+k.line([[5.3,3.6,1.5],[5.3,3.6,2.2]])+
     k.box(3.2,4.2,0,.5,.8,.06)],
6:[/* erasure coding: data split over drives with parity beside it; any one may fail */
   k=>k.plate(8.4,4)+[0,1,2,3,4,5].map(i=>{const x=.5+i*1.25,c=i===2?'back d':i>3?'glass':'';
     return k.box(x,1.2,0,.9,1.6,1.4,c)+(i===2?'':k.slotsY(x+.1,2.8,.3,.7,.3,2));}).join('')+
     k.line([[.5,2,1.45],[7.6,2,1.45]],'l f'),
   /* MinHash: near-duplicate documents hash into the same bucket */
   k=>k.plate(7,6)+[.6,2.3,4,5.7].map((x,i)=>sheets(k,x-.5,.6,3)).join('')+
     [[.6,1.4],[2.3,3.5],[4,3.5],[5.7,5.6]].map((q,i)=>k.line([[q[0],1.9,.3],[q[1],4.4,.4]],i===1||i===2?'flow':'w')).join('')+
     [1.4,3.5,5.6].map(x=>k.cyl(x,4.6,0,.55,.8)+k.ellipse(x,4.6,.8,.4,'pl')).join(''),
   /* provenance: each record sealed and chained to the one before */
   k=>k.plate(8.4,4)+[0,1,2,3].map(i=>{const x=.5+i*2;
     return (i?k.line([[x-.8,1.8,.5],[x,1.8,.5]],'flow'):'')+k.box(x,1.2,0,1.2,1.2,1)+k.cyl(x+.6,1.8,1,.3,.1);}).join(''),
   /* HNSW: a few long links on the top layer, more and shorter ones below */
   k=>k.plate(6,6)+[[0,[[1.2,1.4],[2.4,1],[1.6,2.6],[3,2.2],[2.6,3.6],[4,3],[1.4,4],[3.6,4.4],[4.6,1.6],[4.4,4.6]]],
       [1.5,[[1.4,1.6],[3,2.2],[2.6,3.6],[4.2,3.2],[1.6,4.2]]],[3,[[1.6,1.8],[3.8,3.4]]]].map(L=>{const z=L[0],N=L[1];
       let s=k.face([[.6,.6,z],[5.2,.6,z],[5.2,5.2,z],[.6,5.2,z]],'glass');
       N.forEach((a,i)=>N.slice(i+1).forEach(b=>{if(Math.hypot(a[0]-b[0],a[1]-b[1])<2.4) s+=k.line([[a[0],a[1],z],[b[0],b[1],z]],'w');}));
       return s+N.map(a=>k.ball(a[0],a[1],z,.13,'t')).join('');}).join('')+
     k.line([[3.8,3.4,3],[4.2,3.2,1.5],[4,3,0]],'flow')],
7:[/* attention: every token looks at every other one */
   k=>k.plate(8.4,4)+[0,1,2,3,4,5].map(i=>k.box(.5+i*1.25,1.6,0,.8,.8,.8)).join('')+
     [0,1,3,4,5].map(i=>k.curve([3.4,2,.8],[.9+i*1.25,2,.8],-Math.abs(i-2)*.45,i===3?'w':'flow')).join(''),
   /* 3D parallelism: one model cut three ways, by data, by tensor and by pipeline stage */
   k=>k.plate(6,6)+[0,1,2].map(z=>[0,1,2].flatMap(i=>[0,1,2].map(j=>[i,j])).sort((a,b)=>a[0]+a[1]-b[0]-b[1]).map(q=>
     k.box(1.2+q[0]*1.15,1.2+q[1]*1.15,z*1.15,1,1,1)).join('')).join(''),
   /* RL with verifiable rewards: the model answers, a checker scores it, the score trains the model */
   k=>k.plate(7.4,6)+k.box(.8,1,0,1.6,1.6,1.5)+k.line([[1.2,2.6,1],[2,2.6,1]],'l f')+k.line([[1.2,2.6,.6],[2,2.6,.6]],'l f')+
     k.line([[2.4,1.8,.8],[4.4,1.8,.8]],'flow')+[3,3.6].map(x=>k.box(x,1.6,0,.4,.4,.4)).join('')+
     k.box(4.6,1.2,0,1.4,1.4,1)+k.line([[4.9,1.9,1],[5.2,2.3,1],[5.8,1.5,1]],'l')+
     k.line([[5.3,2.6,.05],[5.3,3.9,.05],[1.6,3.9,.05],[1.6,2.6,.05]],'flow'),
   /* prefill reads the whole prompt at once; decode reads every weight for each new token */
   k=>k.plate(8.4,5)+[0,1,2,3,4].map(i=>k.box(.5,.8+i*.7,0,.5,.5,.5)+k.line([[1,1.05+i*.7,.25],[3.2,2.4,.25]],'flow')).join('')+
     chip(k,3.2,1.6,1.6,1.6)+k.box(6,1.2,0,1.2,1.2,3)+[1,2,3,4,5].map(i=>k.line([[6,2.4,i*.5],[7.2,2.4,i*.5]],'l f')).join('')+
     k.tube([6,1.8,.2],[4.8,2.2,.2],9)+k.line([[4,3.2,.2],[4,4.2,.2]],'d')+k.box(3.8,4.2,0,.4,.4,.4),
   /* the KV cache in pages: blocks of memory handed out wherever there is room */
   k=>k.plate(8.4,5)+[0,1,2,3].flatMap(i=>[0,1,2,3].map(j=>[i,j])).sort((a,b)=>a[0]+a[1]-b[0]-b[1]).map(q=>{
       const full=[1,0,1,1,0,1,1,0,0,1,1,0,1,0,1,1][q[0]*4+q[1]];return k.box(.6+q[0]*.95,.6+q[1]*.95,0,.75,.75,full?.45:.08,full?'':'back');}).join('')+
     k.box(5.2,.9,0,.8,.8,.7)+[0,1,2].map(i=>k.box(5.4,2+i*.5,0,.3,.3,.3)).join('')+k.box(6.2,2.8,0,1.6,1.6,1.6)],
8:[/* an agent's loop: plan, act, observe, reflect; the acting step runs inside a sandbox */
   k=>k.plate(6,6)+[[3,1.4],[1.4,3],[4.6,3],[3,4.6]].map(q=>k.cyl(q[0],q[1],0,.45,.5)).join('')+
     [[[3,1.4],[4.6,3]],[[4.6,3],[3,4.6]],[[3,4.6],[1.4,3]],[[1.4,3],[3,1.4]]].map(p=>k.curve([p[0][0],p[0][1],.5],[p[1][0],p[1][1],.5],-.5,'flow')).join('')+
     k.box(3.8,2.2,0,1.6,1.6,1.3,'glass'),
   /* hybrid retrieval: vectors, keywords and a graph answer the same question */
   k=>k.plate(7,6)+db(k,1.4,1.4,1.6)+[0,1,2].map(i=>k.box(4,.8,i*.12,1.6,1.2,.08)).join('')+
     [[1.4,3.8],[2.6,4.6],[1.2,5]].map((a,i,A)=>k.line([[a[0],a[1],.15],[A[(i+1)%3][0],A[(i+1)%3][1],.15]],'w')).join('')+
     [[1.4,3.8],[2.6,4.6],[1.2,5]].map(a=>k.ball(a[0],a[1],.2,.15,'t')).join('')+
     k.line([[2.2,1.8,.4],[4.6,4,.3]],'flow')+k.line([[4.8,2,.3],[4.8,3.6,.3]],'flow')+k.line([[2.6,4.6,.2],[4.2,4.6,.2]],'flow')+k.box(4.3,3.8,0,1.2,1.2,.8),
   /* a trace: every model call and tool call is a span on one timeline */
   k=>k.plate(7.4,6)+k.line([[.6,.6,0],[.6,5.6,0]],'l f')+
     [[.6,5.6],[.9,2],[3,1.8],[3.2,1],[4.9,1.4],[1.1,.8]].map((q,i)=>k.box(q[0],.8+i*.78,0,q[1],.42,.22,i?'':'s1')).join(''),
   /* prompt injection: trusted and untrusted text reach the model in one stream; a gate stands before any action */
   k=>k.plate(8.4,5)+k.box(.5,.8,0,.9,.9,.9)+k.box(.5,3.2,0,.9,.9,.9,'back d')+
     k.line([[1.4,1.25,.45],[3.3,2.4,.45]],'flow')+k.line([[1.4,3.65,.45],[3.3,2.9,.45]],'d')+
     k.box(3.3,2,0,1.4,1.4,1.2)+k.line([[4.7,2.7,.45],[5.8,2.7,.45]],'flow')+
     k.box(5.9,2,0,.2,.2,1.2)+k.box(5.9,3.2,0,.2,.2,1.2)+k.box(5.95,2.05,.9,.1,1.35,.14)+k.line([[6.1,2.7,.45],[6.9,2.7,.45]],'d')+k.box(7,2.3,0,.8,.8,.8)],
9:[/* DWDM: many wavelengths into one fibre, amplified on the way without leaving the light */
   k=>k.plate(8.4,4.4)+[0,1,2,3,4].map(i=>k.box(.4,.5+i*.7,0,.6,.4,.4)+k.line([[1,.7+i*.7,.2],[2.3,2.15,.35]],'flow')).join('')+
     k.box(2.3,1.7,0,.8,.9,.7)+k.line([[3.1,2.15,.35],[5,2.15,.35]],'flow')+k.box(5,1.8,0,.9,.7,.6)+k.ellipse(5.45,2.15,.6,.25,'l f')+
     k.line([[5.9,2.15,.35],[8.2,2.15,.35]],'flow'),
   /* hollow-core fibre: light runs through air in the middle, not through glass */
   k=>k.plate(6.4,6)+k.cyl(2.4,2.4,0,1.6,1.4)+[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return k.ellipse(2.4+.95*Math.cos(a),2.4+.95*Math.sin(a),1.4,.38,'l f');}).join('')+
     k.ellipse(2.4,2.4,1.4,.5,'pl')+k.cyl(4.9,4.7,0,.65,1.4)+k.ellipse(4.9,4.7,1.4,.2,'t'),
   /* beamforming: many small antennas, timed so their waves add up in one direction */
   k=>k.plate(7,6)+k.box(.8,2.4,0,3,3,.2)+[0,1,2,3].flatMap(i=>[0,1,2,3].map(j=>[i,j])).sort((a,b)=>a[0]+a[1]-b[0]-b[1]).map(q=>
     k.cyl(1.2+q[0]*.72,2.8+q[1]*.72,.2,.17,.16)).join('')+
     [[1.6,3.4],[2.3,3.9],[3,4.4]].map(q=>k.line([[q[0],q[1],.4],[5.4+q[0]*.2,.4+q[1]*.1,4.2]],'d')).join('')+sat(k,5.6,.6,4.2),
   /* lasers between satellites, above the air */
   k=>k.plate(8.4,5)+k.curve([.2,4.8,0],[8.2,4.8,0],-.8,'d')+sat(k,.6,1.6,3)+sat(k,3.8,1.6,3.6)+sat(k,7,1.6,3)+
     k.line([[1.3,1.95,3.35],[3.8,1.95,3.95]],'flow')+k.line([[4.5,1.95,3.95],[7,1.95,3.35]],'flow')],
10:[/* a brushless motor: coils round a rotor of magnets, switched in turn so it spins */
   k=>k.plate(6,6)+k.cyl(3,3,0,2,1)+
     (()=>{const C=[0,1,2,3,4,5,6,7,8].map(i=>{const a=i*40*Math.PI/180;return [3+1.45*Math.cos(a),3+1.45*Math.sin(a)];}).sort((a,b)=>a[0]+a[1]-b[0]-b[1]);
       const coil=q=>k.box(q[0]-.22,q[1]-.22,1,.44,.44,.4);
       return C.filter(q=>q[0]+q[1]<6).map(coil).join('')+k.cyl(3,3,1,.75,.55)+k.cyl(3,3,1.55,.16,1)+C.filter(q=>q[0]+q[1]>=6).map(coil).join('');})(),
   /* a strain-wave drive: an oval cam flexes a thin gear inside a rigid ring */
   k=>k.plate(6,6)+k.cyl(3,3,0,2,.8)+k.ellipse(3,3,.8,1.65,'pl')+
     [0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*30*Math.PI/180;return k.line([[3+1.65*Math.cos(a),3+1.65*Math.sin(a),.8],[3+1.85*Math.cos(a),3+1.85*Math.sin(a),.8]],'l f');}).join('')+
     k.oval(3,3,.84,1.6,1.15,'t')+k.oval(3,3,.88,1.05,.62,'s2')+k.cyl(3,3,.88,.22,.4),
   /* LiDAR: time the laser's echo to place each point; a skin of sensors feels the grip */
   k=>k.plate(7,6)+k.cyl(1.2,1.4,0,.14,1.8)+k.cyl(1.2,1.4,1.8,.42,.45)+
     [[4.4,1.6,1.2],[4.4,2.2,.7],[4.4,2.6,1.3],[5,3.4,.6]].map(q=>k.line([[1.6,1.5,2],q],'d')).join('')+
     k.box(4.4,1.2,0,1.4,1.6,1.5)+[[4.4,1.6,1.2],[4.4,2.2,.7],[4.4,2.6,1.3],[4.4,1.6,.5],[4.4,2.6,.4]].map(q=>k.ball(...q,.07,'t')).join('')+
     k.box(1.4,4,0,2.2,1.3,.16)+[0,1,2,3].flatMap(i=>[0,1].map(j=>k.cyl(1.7+i*.5,4.35+j*.55,.16,.1,.08))).join('')+k.box(2.2,4.2,.24,.8,.8,.6),
   /* lithium-ion: ions shuttle across the separator between anode and cathode */
   k=>k.plate(6.4,5)+k.box(.8,1,0,.6,3,2.4)+[[1.7,1.6,1.6],[1.9,2.6,.8],[2.2,3.2,1.9],[2.6,1.8,1.1],[2.8,3.4,.6],[3.1,2.4,1.7]].map(q=>k.ball(...q,.11,'t')).join('')+
     k.panel(2.4,1,0,3,2.4,'x','glass')+k.line([[1.6,4.4,2],[3.5,4.4,2]],'flow')+k.box(3.6,1,0,.6,3,2.4),
   /* two loops: a slow one that sees and decides, a fast one that keeps the body upright */
   k=>k.plate(6,6)+k.line([[2.9,3.1,3.7],[.4,1.4,0]],'d')+k.line([[2.9,3.1,3.7],[.4,3.6,0]],'d')+
     k.ellipse(3,3.2,.05,.9,'flow')+humanoid(k,3,3.2,0,1.8)+k.ellipse(3,3.2,2.6,2.1,'d')]
};
const draw=fn=>{const k=kit(); const body=fn(k); return k.svg(body);};

/* ── the data centre campus, every layer in its place ─────────────────────
   One site cut open, like a cutaway drawing: the grid and the generators on
   the left, the cooling plant on the right, the hall in the middle, and what
   runs in it floating above. Each part is tagged with its layer so the page
   can light one layer and fade the rest. Parts are painted back to front by
   their sort key, x + y of the corner nearest the viewer; things in the air
   come last. */
function campus(k){
  const parts=[], put=(l,key,svg)=>parts.push([key,`<g data-l="${l}" style="--c:var(--l${l})">${svg}</g>`]);
  const rack=(x,y,z,h,n)=>k.box(x,y,z,.8,.9,h)+k.rowsY(x,y+.9,z,.8,h,n||4);
  const F=.15;                                   /* the hall's floor level */
  parts.push([-1,`<g class="dc-ground">${k.plate(44,34)}</g>`]);

  /* Far off behind the campus, drawn at half size: the power station that
     feeds the grid, the mine the metal comes from, and the fab that makes
     the chips, run by its own robots. Dashed lines bring each one in. */
  const far=(ox,oy,fn)=>{k.at(ox,oy,.5); const o=fn(); k.at(0,0,1); return o;};
  parts.push([-90,`<g class="dc-ground">${far(-31,-14,()=>k.plate(16,14))}${far(-35,7,()=>k.plate(16,14))}${far(-33,-3,()=>k.plate(16,14))}${far(-19,-17,()=>k.plate(16,14))}${far(-5,-31,()=>k.plate(16,14))}</g>`]);
  put(1,-80,far(-33,-3,()=>k.lathe(3.6,3.4,[[0,2.2],[1.8,1.75],[3.6,1.45],[4.8,1.5],[5.6,1.7]])+
    k.lathe(8.6,2.8,[[0,2.2],[1.8,1.75],[3.6,1.45],[4.8,1.5],[5.6,1.7]])+
    k.box(12.6,2.4,0,.6,.6,5)+k.box(8.6,7.2,0,4.4,2.8,2.4)+k.slotsY(8.8,10,.6,4,1.2,5)+
    k.lathe(4.6,9.8,[[0,1.9],[1.9,1.9],[2.6,1.7],[3.2,1.25],[3.55,.7],[3.7,.08]])+
    k.box(12.4,11,0,1.5,1.3,1.1)+k.box(10.4,11.6,0,1.5,1.3,1.1)));
  /* Nuclear is one way to feed the grid, not the only one: a wind farm behind
     it and a solar field with battery containers in front, on the same line. */
  put(1,-82,far(-31,-14,()=>turbine(k,12,2.6,6.4,2.6)+turbine(k,7.6,6.2,6,2.6)+turbine(k,3.2,9.8,5.6,2.6)));
  put(1,-79.6,far(-35,7,()=>[1,3.2,5.4,7.6].map(y=>solarRow(k,y)+solarRow(k,y,4.8)).join('')+
    [0,1,2].map(i=>k.box(1.2+i*3.4,10.2,0,2.8,1.4,1.3)+k.slotsY(1.4+i*3.4,11.6,.35,2.4,.6,4)).join('')));
  put(2,-79,far(-19,-17,()=>[[4.6,0],[3.7,-.6],[2.8,-1.2],[1.9,-1.8],[1,-2.4]].map((q,i)=>k.ellipse(6,6,q[1],q[0],i?'s1':'t')).join('')+
    k.frustum(12.6,2,0,1.6,.9,.7,.22)+k.frustum(13.2,3.4,0,1.6,.9,.7,.22)+k.frustum(12.9,2.7,.7,1.6,.9,.7,.22)+
    k.box(11.6,10.4,.5,2.8,1.6,.9)+k.box(13.7,10.5,.5,.9,1.4,1.3)+k.vcircle(12.2,12,.5,.45,'y','s2')+k.vcircle(14,12,.5,.45,'y','s2')));
  put(3,-78,far(-5,-31,()=>k.box(1,1,0,14,12,.1,'pl')+k.panel(1,1,.1,14,3.4,'y','s1 back')+k.panel(1,1,.1,12,3.4,'x','s2 back')+
    k.box(2.6,2.4,.1,5,2,1.7)+k.box(3.2,2.6,1.8,2.6,1.6,.7)+k.box(9.2,2.4,.1,2,1.8,2)+k.box(12,2.4,.1,2,1.8,2)+
    k.line([[2,6.2,3.2],[14.4,6.2,3.2]])+k.box(6,5.9,2.3,.8,.6,.7)+k.line([[6.4,6.2,3],[6.4,6.2,3.2]])+
    k.box(3,9.4,.1,2.6,1.6,1.3)+k.box(9.6,9.4,.1,2.6,1.6,1.3)+k.ellipse(13.2,10.4,.1,.9,'t')));
  put(10,-77,far(-5,-31,()=>arm(k,7.6,6.6,.1,1.1,2)+arm(k,7,10.2,.1,1.1,1.8)));
  put(1,-70,k.pylon(-14,1.2,3.6)+k.pylon(-5,1.6,3.6)+k.curve([-22.6,2.2,2],[-14,.1,3.1],.4,'l')+
    k.curve([-24.5,-9.5,1.2],[-14,.1,3.1],.5,'l')+k.curve([-27,14,.7],[-14,2.3,3.1],.5,'l')+
    k.curve([-14,.1,3.1],[-5,.5,3.1],.4,'l')+k.curve([-5,.5,3.1],[2.6,1.3,4],.4,'l'));
  put(2,-69,k.line([[-11,-15,.02],[-5,-23,.02]],'d'));
  put(3,-68,k.line([[4,-24,.02],[14,-.4,.02]],'d'));

  /* 5 · the building: a floor laid in tiles and a low cut wall round it */
  put(5,0,k.box(10,8,0,22,18,F,'pl')+
    [...Array(10)].map((_,i)=>k.line([[10+(i+1)*2,8,F],[10+(i+1)*2,26,F]],'l f')).join('')+
    [...Array(8)].map((_,i)=>k.line([[10,8+(i+1)*2,F],[32,8+(i+1)*2,F]],'l f')).join(''));
  put(5,18,k.box(10,7.7,0,22.3,.3,.7)+k.box(9.7,7.7,0,.3,18.6,.7));

  /* 1 · the grid comes in over pylons to the substation */
  put(1,5,k.pylon(2.6,2.4,5.6)); put(1,10,k.pylon(7.6,2.2,5.6));
  put(1,11,k.curve([2.6,1.3,4],[2.2,7.2,1.5],.3,'l')+k.curve([7.6,1.1,4],[4.6,7.2,1.5],.3,'l'));
  [[1.6,7.4],[4.0,7.4],[6.4,7.4]].forEach((q,i)=>put(1,q[0]+q[1]+1.5,
    k.box(q[0],q[1],0,1.7,1.5,1.3)+k.cyl(q[0]+.45,q[1]+.4,1.3,.14,.45)+k.cyl(q[0]+.85,q[1]+.75,1.3,.14,.45)+k.cyl(q[0]+1.25,q[1]+1.1,1.3,.14,.45)));
  /* backup generators, each a container with its exhaust stack */
  [13,16.6,20.2].forEach(y=>put(1,y+6.5,k.box(1.4,y,0,4.6,2.3,1.8)+k.slotsY(1.6,y+2.3,.35,4.2,1,6)+k.cyl(4.9,y+.6,1.8,.22,.8)));
  /* feeds into the hall, drawn heavy on the ground */
  put(1,19,k.line([[8.1,8.2,.05],[9.5,8.2,.05],[9.5,10.7,.05],[11,10.7,.05]],'flow')+
           k.line([[6,14.2,.05],[9.5,14.2,.05],[9.5,13,.05],[11,13,.05]],'flow')+
           k.line([[6,21.4,.05],[9.5,21.4,.05],[9.5,15,.05],[11,15,.05]],'flow'));
  /* inside: UPS cabinets and battery strings */
  [10,12.2,14.4].forEach(y=>put(1,11+y+1.5,k.box(11,y,F,1.1,1.5,1.9)+k.slotsY(11.1,y+1.5,F+.4,.9,1,2)));
  [11.2,12.4,13.6].forEach(x=>put(1,x+24,k.box(x,17.4,F,.8,6.4,1.1)+[0,1,2,3,4,5].map(j=>k.line([[x+.8,17.8+j*1,F+.25],[x+.8,17.8+j*1,F+.85]],'l f')).join('')));

  /* 9 · fibre arrives from the tower and the dish, through a vault, to the network racks */
  put(9,40,(()=>{const x=40.5,y=3,h=6;let o='';[[-1,0],[1,0],[0,-1],[0,1]].forEach(q=>{o+=k.line([[x+q[0]*.6,y+q[1]*.6,0],[x,y,h]]);});
    [1.4,2.8,4.2].forEach(z=>{const r=.6*(1-z/h);o+=k.line([[x-r,y,z],[x,y+r,z],[x+r,y,z]]);});
    return o+k.box(x-.45,y-.15,h-.9,.22,.3,.7)+k.box(x+.23,y-.15,h-.9,.22,.3,.7);})());
  put(9,39,k.cyl(36.6,2.6,0,.4,.8)+k.vcircle(36.6,2.6,2,1.2,'x','s1')+k.line([[36.6,2.6,2],[37.2,2.1,2.8]]));
  put(9,38.5,k.cyl(33.2,5.2,0,.7,.18));
  put(9,39.2,k.curve([40.5,3,4.6],[33.2,5.2,.2],-.6,'d')+k.curve([36.6,2.6,2],[33.2,5.2,.2],-.3,'d')+
            k.line([[33.2,5.2,.05],[29.2,5.2,.05],[29.2,9.2,.05]],'d'));
  [26.8,27.8,28.8].forEach(x=>put(9,x+10.1,rack(x,9.2,F,2.4,6)));
  put(9,1001,k.box(15.8,9.35,2.85,13.8,.3,.08)+[17,20,23,26].map(x=>k.line([[x,9.5,2.85],[x,9.5,2.55]],'l f')).join(''));

  /* 4 · the compute rows */
  [10.2,13.4,16.6].forEach(y=>{for(let i=0;i<10;i++){const x=15.9+i*1;put(4,x+y+1.7,rack(x,y,F,2.4));}});

  /* 1 · air handlers on the far wall, the cooling plant outside it, the pipes between */
  [11.8,15.8,19.8].forEach(y=>put(1,31.4+y+1.8,k.box(30.4,y,F,1,1.8,2)+k.rowsY(30.4,y+1.8,F,1,2,5)));
  [10,14.4,18.8].forEach(y=>put(1,40.5+y+2.6,k.box(34.6,y,0,5.6,2.6,1.2)+[0,1,2].map(j=>k.ellipse(35.7+j*1.7,y+1.3,1.2,.62,'s1')+k.ellipse(35.7+j*1.7,y+1.3,1.2,.18,'t')).join('')));
  put(1,46,[11.3,15.7,20.1].map(y=>k.line([[34.6,y,.55],[32.3,y,.55],[31.4,y+1.2,.55]],'flow')).join(''));

  /* 6 · storage cabinets and the databases on them */
  for(let i=0;i<7;i++){const x=15.9+i*1;put(6,x+21.6,rack(x,20.7,F,2.1,7));}
  put(6,46.6,k.lathe(24.6,21,[[F,.8],[F+1.9,.8]])+k.ellipse(24.6,21,F+.65,.8,'l f')+k.ellipse(24.6,21,F+1.3,.8,'l f'));
  put(6,48.8,k.lathe(26.8,21,[[F,.8],[F+1.5,.8]])+k.ellipse(26.8,21,F+.75,.8,'l f'));

  /* 5 · the hall's near walls, low, so the room stays open to view */
  put(5,57,k.box(10,26,0,22.3,.3,.7)); put(5,58.5,k.box(32,7.7,0,.3,18.6,.7));

  /* 2 · materials in the laydown yard: cable drums, steel, ingots */
  [[2.6,28.4],[4.6,28.6],[3.4,30.8]].forEach(q=>put(2,q[0]+q[1]+1,k.lathe(q[0],q[1],[[0,.95],[.9,.95]])+k.ellipse(q[0],q[1],.9,.35,'l')));
  put(2,36,[0,.35,.7].map(z=>k.box(5.8,27.4,z,.5,4.4,.3)+k.box(6.6,27.4,z,.5,4.4,.3)).join(''));
  put(2,38.5,k.frustum(7.9,28,0,1.2,.7,.5,.16)+k.frustum(7.9,29,0,1.2,.7,.5,.16)+k.frustum(7.9,28.5,.5,1.2,.7,.5,.16));

  /* 10 · a humanoid in the aisle, an arm and a car at the dock, a drone over it */
  put(10,46,humanoid(k,21,23.8,F,1.3));
  put(10,62,k.box(34.6,27.4,0,6.6,5.4,.2)+k.box(38.6,28,.2,1.3,1.3,1));
  put(10,64,arm(k,36.3,29.4,.2,1.1,2.3));
  put(10,66,car(k,37.3,30.9,1.1));
  put(10,1010,drone(k,40.2,28.2,3.8,1.1));

  /* in the air above the hall: 3 · a server tray lifted out of a rack,
     with its chips; 7 · the model the racks run; 8 · the agents on top */
  put(4,1029,k.line([[18.3,10.65,F+2.4],[18.3,10.65,5.6]],'d'));
  put(4,1030,k.box(16.6,9.6,5.6,3.6,2.6,.16)+[0,1,2,3,4].map(i=>k.line([[16.9+i*.7,12.2,5.6],[16.9+i*.7,12.5,5.6]])).join(''));
  put(3,1031,[[17,10],[18.5,10],[17,11.2],[18.5,11.2]].map(q=>k.box(q[0],q[1],5.76,.95,.9,.22)+k.box(q[0]+.2,q[1]+.2,5.98,.55,.5,.1)).join('')+
    [0,1,2].map(i=>k.box(19.75,10+i*.75,5.76,.55,.55,.5)).join(''));
  /* a glass deck in the air behind the hall: what runs on the hardware */
  parts.push([1010,`<g class="dc-deck">${k.box(13,.6,4.2,18.6,6.2,.08,'glass')}${k.line([[17,6.8,4.2],[17.3,10.2,F+2.4]],'d')}${k.line([[27,6.8,4.2],[27.2,10.2,F+2.4]],'d')}</g>`]);
  put(7,1020,k.panel(14.2,3.4,4.3,6,3.6,'y','s1 glass')+(()=>{const cols=[[15,[.8,1.8,2.8]],[16.6,[.5,1.4,2.3,3.1]],[18.2,[.5,1.4,2.3,3.1]],[19.5,[1.2,2.2]]];let o='';
    for(let i=0;i<cols.length-1;i++) cols[i][1].forEach(a=>cols[i+1][1].forEach(b=>{o+=k.line([[cols[i][0],3.4,a+4.3],[cols[i+1][0],3.4,b+4.3]],'w');}));
    cols.forEach(c=>c[1].forEach(z=>{o+=k.vcircle(c[0],3.4,z+4.3,.2,'y','t');}));return o;})());
  const win=(x,y,z,w,h)=>k.panel(x,y,z,w,h,'y','s1')+k.panel(x,y,z+h-.4,w,.4,'y','t')+
    [1,2,3].map(i=>k.line([[x+.3,y,z+h-.4-i*.5],[x+w-(i===3?1:.3),y,z+h-.4-i*.5]],'l f')).join('');
  put(8,1030,win(22.4,2.2,4.3,3,2.3)); put(8,1032,win(25,3.8,4.3,3,2.3)); put(8,1034,win(27.6,5.4,4.3,3,2.3));

  parts.sort((a,b)=>a[0]-b[0]);
  const pins=[[1,-30.7,1.9,1.9],[2,-16,-14,.2],[3,-3.1,-29.2,1.7],[4,25,16.6,2.7],[5,12,26.2,.9],
    [6,18,21.1,2.4],[7,17,3.4,7.9],[8,26.5,3.8,6.6],[9,40.5,3,6.3],[10,21,23.8,2.9]];
  return parts.map(p=>p[1]).join('')+pins.map(q=>k.pin(q[1],q[2],q[3],q[0])).join('');
}

window.ISO={
  layer:n=>LAYER[n]?draw(LAYER[n]):'',
  sub:(n,bi)=>SUB[n]&&SUB[n][bi]?draw(SUB[n][bi]):'',
  fig:key=>FIG[key]?draw(FIG[key]):'',
  tech:(n,i)=>TECHFIG[n]&&TECHFIG[n][i]?draw(TECHFIG[n][i]):'',
  dc:()=>{const k=kit(); const body=campus(k); return k.svg(body,'',16).replace('class="iso"','class="iso dc-svg"');}
};
})();
