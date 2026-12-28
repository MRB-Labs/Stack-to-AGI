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
    /* a point on screen, and the current scale: for the moving parts */
    pt(x,y,z){return P(x,y,z);}, sc(){return T[2];},
    /* draw without widening the frame: what runs past it is cropped */
    free(fn){const b=[minX,minY,maxX,maxY], o=fn(); [minX,minY,maxX,maxY]=b; return o;},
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
/* A humanoid facing the viewer's left: slim limbs with round joints, a smooth
   body that narrows to the waist, and a dark visor across the head. Far limbs
   first, then the body, then the near arm. */
function humanoid(k,x,y,z,s){s=s||1; const q=v=>v*s, at=(dx,dy,dz)=>[x+q(dx),y+q(dy),z+q(dz)];
  const T=(a,b,w)=>k.tube(at(...a),at(...b),w*U*s), J=(p,r)=>k.ball(...at(...p),q(r),'s2');
  const leg=d=>T([d*.13,0,1.06],[d*.17,.05,.6],.17)+T([d*.17,.05,.56],[d*.17,0,.12],.12)+J([d*.17,.06,.58],.085)+
    k.frustum(x+q(d*.17-.1),y-q(.12),z,q(.2),q(.42),q(.12),q(.03));
  const arm=(d,hand)=>T([d*.4,0,1.76],[d*.47,.08,1.38],.13)+T([d*.47,.08,1.36],hand,.1)+J([d*.4,0,1.76],.12)+J([d*.47,.08,1.37],.07)+J(hand,.075);
  /* an arc round the head or chest, on the side it faces */
  const bow=(r,h,a,b)=>[...Array(9)].map((_,i)=>{const t=(a+(b-a)*i/8)*Math.PI/180; return at(r*Math.cos(t),r*Math.sin(t),h);});
  return arm(-1,[-.4,.4,1.2])+leg(-1)+leg(1)+
    k.lathe(x,y,[[z+q(.98),q(.14)],[z+q(1.08),q(.22)],[z+q(1.18),q(.17)]])+
    k.lathe(x,y,[[z+q(1.18),q(.15)],[z+q(1.36),q(.21)],[z+q(1.6),q(.31)],[z+q(1.78),q(.32)],[z+q(1.88),q(.22)],[z+q(1.92),q(.09)]])+
    k.line(bow(.31,1.62,30,120),'l f')+k.vcircle(x+q(.02),y+q(.3),z+q(1.56),q(.055),'y','t')+
    k.cyl(x,y,z+q(1.9),q(.07),q(.12))+
    k.lathe(x,y,[[z+q(2),q(.09)],[z+q(2.06),q(.16)],[z+q(2.18),q(.195)],[z+q(2.3),q(.18)],[z+q(2.38),q(.12)],[z+q(2.41),q(.03)]])+
    k.face([...bow(.19,2.13,25,135),...bow(.185,2.27,135,25)],'visor')+
    arm(1,[.42,.44,1.18]);}
/* A quadcopter: far rotors, body and gimbal, near rotors. */
function drone(k,x,y,z,s){s=s||1; const r=.95*s, rot=(dx,dy)=>k.line([[x,y,z+.18*s],[x+dx*r,y+dy*r,z+.18*s]])+
    k.cyl(x+dx*r,y+dy*r,z+.1*s,.11*s,.2*s)+k.ellipse(x+dx*r,y+dy*r,z+.32*s,.52*s,'s1 glass')+k.ellipse(x+dx*r,y+dy*r,z+.32*s,.07*s,'t');
  return rot(-.7,-.7)+rot(.7,-.7)+rot(-.7,.7)+
    k.line([[x-.3*s,y,z-.05*s],[x-.3*s,y,z-.4*s]])+k.line([[x+.3*s,y,z-.05*s],[x+.3*s,y,z-.4*s]])+
    k.line([[x-.3*s,y-.35*s,z-.4*s],[x-.3*s,y+.35*s,z-.4*s]])+k.line([[x+.3*s,y-.35*s,z-.4*s],[x+.3*s,y+.35*s,z-.4*s]])+
    k.frustum(x-.38*s,y-.32*s,z,.76*s,.64*s,.28*s,.1*s)+k.cyl(x,y+.1*s,z-.22*s,.13*s,.22*s)+rot(.7,.7);}
/* A driverless car along x, its near side facing the viewer's left: one smooth
   curve from nose to tail, a glass canopy, closed wheel discs, a light bar
   across each end and a flat sensor on the roof. */
function car(k,x,y,s){s=s||1; const V=(a,b,c)=>[x+a*s,y+b*s,c*s];
  const bz=(a,b,c,n)=>[...Array(n+1)].map((_,i)=>{const t=i/n,u=1-t; return [0,1].map(j=>u*u*a[j]+2*u*t*b[j]+t*t*c[j]);});
  /* the roof line from tail to nose as [x, z]; the canopy stands on the waist */
  const roof=[...bz([.12,.7],[.75,1.16],[1.65,1.16],7),...bz([1.65,1.16],[2.65,1.14],[3.4,.58],8).slice(1)];
  const waist=X=>.7-.12*(X-.12)/3.28, inset=(X,Z)=>.05+.3*Math.max(0,Z-waist(X))/.5;
  const n=roof.length, near=roof.map(q=>V(q[0],1.5-inset(...q),q[1])), far=roof.map(q=>V(q[0],inset(...q),q[1]));
  const wheel=X=>k.vcircle(...V(X,1.5,.33),.33*s,'y','s2')+k.vcircle(...V(X,1.51,.33),.24*s,'y','t')+k.vcircle(...V(X,1.52,.33),.07*s,'y','s2');
  let o=k.face([V(0,.05,.58),V(0,1.5,.58),V(.12,1.45,.7),V(.12,.05,.7)],'t')+
    k.face([...near,...far.slice().reverse()],'t');
  o+=k.face([...near.slice(8),...far.slice(8).reverse()],'glass-d')+
    k.face([V(3.4,.05,.58),V(3.4,1.45,.58),V(3.6,1.4,.44),V(3.6,.1,.44)],'t');
  o+=k.face([V(3.6,.1,.44),V(3.6,1.4,.44),V(3.56,1.44,.2),V(3.56,.06,.2)],'s2');
  o+=k.face([V(0,1.5,.22),V(0,1.5,.58),V(.12,1.45,.7),V(3.4,1.45,.58),V(3.6,1.4,.44),V(3.56,1.44,.2)],'s1');
  /* the side window: the canopy's edge a little inside the roof line */
  const win=roof.slice(2,n-2); o+=k.face([V(.5,1.44,.72),...win.map(q=>V(q[0],1.5-inset(q[0],q[1])+.01,q[1]-.05)),V(3.05,1.44,.64)],'glass-d')+
    k.line([V(1.72,1.44,.68),V(1.72,1.22,1.1)],'l f');
  return o+wheel(.78)+wheel(2.82)+k.line([V(1.2,1.5,.32),V(2.4,1.5,.31)],'l f')+
    k.ellipse(...V(1.6,.75,1.17),.2*s,'s2')+k.ellipse(...V(1.6,.75,1.22),.13*s,'t')+
    k.line([V(3.61,.14,.42),V(3.61,1.38,.42)],'lamp')+k.line([V(0,1.5,.52),V(.3,1.5,.54)],'lamp');}
/* A six-axis arm on a round base, reaching towards +x. */
function arm(k,x,y,z,s,reach){s=s||1; reach=reach||2; const q=v=>v*s;
  return k.cyl(x,y,z,q(.75),q(.28))+k.cyl(x,y,z+q(.28),q(.5),q(.45))+k.vcircle(x,y+q(.3),z+q(.6),q(.2),'y','s2')+
    k.tube([x,y,z+q(.6)],[x+q(.4),y,z+q(2.4)],.34*U*s)+k.vcircle(x+q(.4),y+q(.18),z+q(2.4),q(.17),'y','s2')+
    k.tube([x+q(.4),y,z+q(2.4)],[x+q(reach),y,z+q(1.7)],.26*U*s)+
    k.line([[x+q(reach),y,z+q(1.7)],[x+q(reach+.15),y-q(.15),z+q(1.25)]])+k.line([[x+q(reach),y,z+q(1.7)],[x+q(reach+.15),y+q(.18),z+q(1.25)]]);}

/* A cell tower: a tapering lattice, a round platform, three panel antennas and
   the radio leaving it as arcs on both sides (waves=false where something else
   already shows the signal). */
function mast(k,x,y,h,waves){const b=.13*h, t=.05*h, top=h*.8, r=z=>b+(t-b)*z/top, u=h/4;
  const C=[[-1,-1],[1,-1],[1,1],[-1,1]], at=(q,z)=>[x+q[0]*r(z)*.7,y+q[1]*r(z)*.7,z];
  let s=C.map(q=>k.line([at(q,0),at(q,top)])).join('');
  for(let i=0;i<4;i++){const z=top*i/4,z2=top*(i+1)/4; [[1,2],[2,3]].forEach(e=>{
    s+=k.line([at(C[e[0]],z),at(C[e[1]],z2)],'l f')+k.line([at(C[e[1]],z),at(C[e[0]],z2)],'l f')+k.line([at(C[e[0]],z2),at(C[e[1]],z2)],'l f');});}
  const p=(dx,dy)=>k.box(x+dx*u-.07*u,y+dy*u-.07*u,top-.1*u,.17*u,.17*u,.85*u);
  s+=p(-.3,-.3)+k.cyl(x,y,top,.34*u,.07*u)+k.line([[x,y,top],[x,y,h*1.12]])+p(.34,-.1)+p(-.1,.34)+k.ball(x,y,h*1.12,.06*u,'t');
  if(waves!==false) [.55,.95,1.35].forEach(R=>[[-40,40],[140,220]].forEach(a=>{const o=[];
    for(let i=0;i<=10;i++){const g=(a[0]+(a[1]-a[0])*i/10)*Math.PI/180; o.push([x+R*u*Math.cos(g)*.8,y-R*u*Math.cos(g)*.8,h+R*u*Math.sin(g)*1.1]);}
    s+=k.line(o,'wv');}));
  return s;}
/* A ground station: a wide dish on a pedestal, tilted up at the sky so its
   bowl, ribs and the feed on its three struts all show. */
function dish(k,x,y,z,s){s=s||1; const n=[.42,.3,.857], c=[x,y,z+1.75*s];
  const u=[.581,-.814,0], v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];
  const P=(r,a,d)=>[0,1,2].map(i=>c[i]+s*(r*(Math.cos(a)*u[i]+Math.sin(a)*v[i])+d*n[i]));
  const ring=(r,d)=>[...Array(29)].map((_,i)=>P(r,i/28*2*Math.PI,d)), F=P(0,0,1.05);
  return k.cyl(x,y,z,.55*s,.2*s)+k.cyl(x,y,z+.2*s,.26*s,.95*s)+k.box(x-.34*s,y-.34*s,z+1.05*s,.68*s,.68*s,.35*s)+
    k.face(ring(.75,-.32),'s2')+k.face(ring(1.15,-.12),'s2')+k.face(ring(1.4,0),'s1')+k.face(ring(1.3,-.03),'t')+k.line(ring(.75,-.2),'l f')+
    [0,1,2,3,4,5,6,7].map(i=>k.line([P(.12,i*Math.PI/4,-.3),P(1.3,i*Math.PI/4,-.03)],'l f')).join('')+
    [.5,2.6,4.7].map(a=>k.line([P(1.32,a,0),F])).join('')+k.ball(...F,.13*s,'t');}
/* A satellite: a body, its dish looking down, and two long wings of cells. */
function sat(k,x,y,z,s){s=s||1; const wing=y0=>k.box(x+.12*s,y0,z+.32*s,.5*s,1.35*s,.05*s)+
    [1,2,3].map(i=>k.line([[x+.12*s,y0+i*.34*s,z+.37*s],[x+.62*s,y0+i*.34*s,z+.37*s]],'l f')).join('')+k.line([[x+.37*s,y0,z+.37*s],[x+.37*s,y0+1.35*s,z+.37*s]],'l f');
  return wing(y-1.5*s)+k.box(x,y,z,.74*s,.74*s,.74*s)+k.ellipse(x+.37*s,y+.37*s,z+.75*s,.22*s,'s2')+wing(y+.89*s)+
    k.cyl(x+.37*s,y+.37*s,z-.2*s,.26*s,.16*s);}
/* A fibre cable cut open along x: jacket, armour, inner tube, and the strands
   fanning out with light at every end. */
function fibre(k,x,y,z,s,len){s=s||1; len=len||3; const w=v=>v*U*s;
  return k.tube([x,y,z],[x+len,y,z],w(.9))+k.tube([x+len,y,z],[x+len+.6*s,y,z],w(.62))+
    k.tube([x+len+.6*s,y,z],[x+len+1.1*s,y,z],w(.38))+
    [-2,-1,0,1,2].map(i=>{const a=[x+len+1.1*s,y-i*.05*s,z+i*.04*s],b=[x+len+2.5*s,y-i*.42*s,z+(.35-Math.abs(i)*.1)*s];
      return k.curve(a,b,.12*s,'l')+k.ball(...b,.1*s,'lit');}).join('');}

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
/* the three ways a signal travels: glass in the ground, radio from the tower, a satellite overhead */
9:k=>k.plate(12,10)+
  sat(k,9.4,.6,6.4,1.15)+k.curve([3.4,3.2,3.4],[9.4,1.1,6.7],-.7,'d')+
  dish(k,2.8,2.8,0,1.15)+k.line([[3.6,3.4,.03],[5.2,3.4,.03]],'flow')+
  k.box(5.2,2.4,0,2,1.7,1.5)+k.slotsY(5.4,4.1,.35,1.6,.8,4)+k.line([[7.2,3.4,.03],[8.6,3.4,.03]],'flow')+
  mast(k,9.2,3.6,4.6)+k.line([[6.2,4.1,.03],[6.2,5.6,.03],[1.3,5.6,.03],[1.3,7.4,.03]],'flow')+
  fibre(k,1.2,7.6,.5,1.25,3.6)+
  k.box(9.8,7,0,.95,.14,1.75)+k.panel(9.89,7.14,.14,.77,1.47,'y','glass'),
10:k=>k.plate(12,10)+arm(k,2.4,2.2,0,1.3,2.4)+drone(k,9.4,2.4,3.4,1.15)+humanoid(k,9.2,6,0,1.5)+car(k,2.2,6.4,1.25)
};

/* ── one symbol per chain, smaller and plainer ────────────────────────── */
const tower=(k,x,y)=>k.lathe(x,y,[[0,1.2],[1.1,.95],[2.2,.78],[3,.78],[3.6,.86]]);
const rack=(k,x,y,h)=>k.box(x,y,0,.8,.8,h)+k.rowsY(x,y+.8,0,.8,h,4);
const db=(k,x,y,h)=>k.lathe(x,y,[[0,.8],[h,.8]])+k.ellipse(x,y,h/2,.8,'l f');
/* ── one scene per chain: what that sub-layer physically is, drawn small
   enough to sit on a card and detailed enough to tell apart ───────────── */
const fan=(k,x,y,z,w,d,n)=>{let s=k.box(x,y,z,w,d,.45);for(let i=0;i<n;i++){const cx=x+w*(i+.5)/n;
  s+=k.ellipse(cx,y+d/2,z+.45,Math.min(w/n,d)*.36,'s1')+k.ellipse(cx,y+d/2,z+.45,Math.min(w/n,d)*.1,'t');} return s;};
const xfmr=(k,x,y,s)=>{s=s||1;const q=v=>v*s;return k.box(x,y,0,q(1.6),q(1.2),q(1.2))+
  [0,1,2,3].map(i=>k.panel(x+q(1.6),y+q(.15+i*.27),q(.15),q(.18),q(.9),'x','s2')).join('')+
  [0,1,2].map(i=>k.cyl(x+q(.35+i*.45),y+q(.6),q(1.2),q(.1),q(.45))).join('');};
const cell=(k,x,y,z,h)=>k.cyl(x,y,z,.18,h)+k.ellipse(x,y,z+h,.08,'s2');
const tray=(k,x0,x1,y,z)=>k.box(x0,y,z,x1-x0,.3,.06)+k.line([[x0,y,z],[x0,y,z-.3]],'l f')+k.line([[x1,y,z],[x1,y,z-.3]],'l f');
const SUB={
1:[/* fuel and flow to an energised connection: a plant, a wind turbine, the line, the substation */
   k=>k.plate(8,6.5)+tower(k,1.4,1.4)+k.box(2.8,.4,0,1.6,1.2,1.5)+k.slotsY(2.9,1.6,.45,1.4,.55,4)+k.cyl(4,.7,1.5,.18,1.4)+
     turbine(k,.9,4.4,3,1.1)+k.pylon(6.3,2.8,3.8)+k.curve([4.4,1,1.4],[6.3,1.7,2.39],.2,'l')+
     k.curve([6.3,3.9,2.39],[5.7,5.34,1.5],.2,'l')+k.curve([1.3,4.4,1.6],[3.72,5.04,1.5],.15,'l')+
     xfmr(k,3.4,4.5,.9)+xfmr(k,5.4,4.8,.9),
   /* metal to a regulated voltage: transformer, switchgear lineup, UPS strings, busway into the rack */
   k=>k.plate(8,6.5)+xfmr(k,.8,.8,1.2)+
     [0,1,2,3].map(i=>k.box(3.4+i*.8,.8,0,.75,1,2.2)+k.rowsY(3.4+i*.8,1.8,0,.75,2.2,3)+k.box(3.55+i*.8,1.8,.25,.2,.02,.2)).join('')+
     k.line([[2.7,1.5,1.1],[3.4,1.5,1.1]],'flow')+k.line([[5.4,1.8,.05],[5.4,3.5,.05],[6.6,3.5,.05],[6.6,4.2,.05]],'flow')+
     [0,1].map(i=>k.box(.9+i*1.2,3.8,0,1.05,1,1.7)+k.rowsY(.9+i*1.2,4.8,0,1.05,1.7,5)).join('')+
     k.line([[3.15,4.3,.05],[4.4,4.6,.05]],'l f')+
     rack(k,4.4,4.2,2.2)+rack(k,5.3,4.2,2.2)+rack(k,6.2,4.2,2.2),
   /* thermal: chillers on the roof and outside, the hot and cold loops, the hall in between */
   k=>k.plate(9,8)+k.box(1,1,0,5.6,4.2,.12,'pl')+k.panel(1,1,.12,5.6,1.9,'y','s1 back')+k.panel(1,1,.12,4.2,1.9,'x','s2 back')+
     [0,1,2].map(r=>[0,1,2,3,4].map(c=>rack(k,1.6+c*.95,1.5+r*1.25,1.3)).join('')).join('')+
     [0,1,2].map(r=>k.line([[1.6,1.9+r*1.25,1.35],[5.95,1.9+r*1.25,1.35],[5.95,1.9+r*1.25,2.15]],'flow')).join('')+
     k.face([[1,1,2.15],[6.6,1,2.15],[6.6,5.2,2.15],[1,5.2,2.15]],'glass')+
     [0,1,2,3].map(i=>fan(k,1.4+i*1.3,1.4,2.15,1.1,.9,2)).join('')+
     [0,1,2].map(r=>k.line([[6.25,2.3+r*1.25,2.15],[6.25,2.3+r*1.25,.6],[7.3,2.3+r*1.25,.6]],'d')).join('')+
     [0,1,2].map(i=>fan(k,7.2,1.6+i*1.5,0,1.3,1.2,2)).join('')+
     [0,1,2].map(i=>fan(k,1.6+i*1.7,6,0,1.4,1.2,2)).join('')+
     [0,1,2].map(i=>k.line([[2.3+i*1.7,6,.3],[2.3+i*1.7,5.2,.3]],'flow')).join(''),
   /* energy inside the machine: the pack opened, its cells and management board, feeding the robot */
   k=>k.plate(8,6.5)+k.box(.6,.6,0,2.6,2,.18)+
     [0,1,2,3].map(i=>[0,1,2].map(j=>cell(k,1+i*.55,1+j*.6,.18,.8)).join('')).join('')+
     k.box(1.1,3.5,0,1.6,1.1,.1)+k.box(1.4,3.75,.1,.5,.5,.12)+k.box(2.05,3.75,.1,.4,.3,.08)+
     k.line([[3.2,1.6,.3],[5.8,1.6,.3],[5.8,3.2,.3],[6.7,3.2,.3]],'flow')+k.line([[2.7,4,.05],[3.4,4,.05],[3.4,3,.05],[3.8,3,.05]],'l f')+
     k.cyl(3.6,5,0,.55,.3)+k.cyl(3.6,5,.3,.45,.55)+k.ellipse(3.6,5,.6,.45,'l f')+
     humanoid(k,7.3,3.4,0,1.6)],
2:[/* resource to qualified material: the pit, the haul, the refinery, the ingot */
   k=>k.plate(9,6.5)+[[1.7,0],[1.3,-.35],[.9,-.7],[.5,-1.05]].map((q,i)=>k.ellipse(1.9,2.6,q[1],q[0],i?'s1':'t')).join('')+
     k.box(3.9,.3,0,1.3,.9,.55)+k.box(5.2,.35,0,.55,.8,.85)+k.frustum(3.95,.35,.55,1.2,.8,.35,.15)+
     k.vcircle(4.2,1.2,.22,.22,'y','s2')+k.vcircle(5,1.2,.22,.22,'y','s2')+k.vcircle(5.5,1.15,.22,.22,'y','s2')+
     k.line([[3.6,2.6,.1],[5.7,2.6,1.3]],'w')+k.box(5.7,2.2,0,1.4,1.2,1.3)+k.slotsY(5.8,3.4,.35,1.2,.5,3)+
     k.lathe(7.9,1.4,[[0,.38],[3.2,.38],[3.4,.2]])+k.lathe(8.2,2.6,[[0,.3],[2.4,.3],[2.6,.15]])+
     k.cyl(7.6,4.6,0,.7,1)+k.ellipse(7.6,4.6,.5,.7,'l f')+
     k.frustum(2.2,4.8,0,1.3,.75,.55,.18)+k.frustum(3.7,4.8,0,1.3,.75,.55,.18)+k.frustum(2.95,4.8,.55,1.3,.75,.55,.18)+
     k.line([[5.1,5.6,.05],[5.9,5.6,.05]],'d')+k.box(5.9,5.2,0,.7,.7,.08,'glass')+k.ellipse(6.25,5.55,.08,.25,'t'),
   /* where the material ends up: cable, crystal, magnet, cell, each on its own pad */
   k=>k.plate(8,6.5)+k.vcircle(1,1.8,1.05,1,'x','s1')+k.cyl(1,1.8,.05,.05,0)+k.vcircle(2.2,1.8,1.05,1,'x','t')+
     k.line([[1,1.8,1.05],[2.2,1.8,1.05]])+[0,1,2,3].map(i=>k.line([[1.2+i*.25,.85,1.25],[1.2+i*.25,2.75,1.25]],'l f')).join('')+
     k.lathe(5,1.6,[[0,.1],[.35,.6],[2.6,.6],[2.9,.25],[3.1,.05]])+k.ellipse(5,1.6,1.3,.6,'l f')+
     k.cyl(2,4.6,0,.9,.32)+k.cyl(2,4.6,.4,.9,.32)+k.cyl(2,4.6,.8,.9,.32)+k.ellipse(2,4.6,1.12,.35,'s2')+
     [0,1,2].map(i=>[0,1].map(j=>cell(k,4.6+i*.5,4.2+j*.55,0,1.1)).join('')).join('')+
     k.box(6.4,3.6,0,.9,.9,1.4)+k.lathe(6.85,4.05,[[1.4,.2],[1.7,.2]])],
3:[/* design: the floorplan on screen, the die it becomes, the mask between */
   k=>k.plate(8,6.5)+k.box(1.6,.8,0,.5,.4,.9)+k.panel(.5,1,.9,3,2,'y','s1')+
     [[.8,1.3,1.6,.8],[1.4,1.3,2.5,.8],[2.5,1.3,3.2,.5]].map(q=>k.panel(q[0],1,q[1],q[2]-q[0]+.4,q[3],'y','s2')).join('')+
     [0,1,2].map(i=>k.line([[.8+i*.9,1,1.05],[1.5+i*.9,1,1.05]],'l f')).join('')+
     k.box(3.2,2.8,0,3.4,2.8,.2)+[0,1].map(i=>[0,1].map(j=>k.box(3.4+i*.85,3+j*.75,.2,.7,.6,.14)).join('')).join('')+
     k.box(5.2,3,.2,1.2,2.4,.08)+[0,1,2,3,4].map(j=>k.line([[5.3,3.2+j*.45,.29],[6.3,3.2+j*.45,.29]],'l f')).join('')+
     k.box(3.4,4.6,.2,1.6,.8,.1)+k.box(3.2,2.8,2.4,3.4,2.8,.04,'glass')+
     k.line([[4.9,4.2,2.4],[4.9,4.2,.4]],'d')+k.line([[3.5,3.1,2.44],[4.5,3.1,2.44],[4.5,3.8,2.44]],'l f'),
   /* inputs that arrive at the fab: gases, chemicals, masks, wafers, the tool itself */
   k=>k.plate(8,6.5)+[0,1,2].map(i=>k.lathe(.9+i*.6,.9,[[0,.24],[1.7,.24],[1.9,.12],[2.1,.06]])).join('')+
     k.cyl(3.6,1.4,0,.8,1.7)+k.ellipse(3.6,1.4,.6,.8,'l f')+k.ellipse(3.6,1.4,1.2,.8,'l f')+k.cyl(3.6,1.4,1.7,.12,.3)+
     k.box(4.9,1,0,2.4,2.2,1.9)+k.box(5.2,1.3,1.9,1.6,1.4,.45)+k.slotsY(5,3.2,.45,2.2,.8,3)+k.box(6.2,3.2,.6,.6,.4,.06)+
     k.box(.8,3.4,0,1.1,1,1)+k.frustum(.8,3.4,1,1.1,1,.25,.12)+k.panel(.95,4.4,.3,.8,.45,'y','s2')+
     [0,.16,.32].map(z=>k.box(2.5,3.8,z,1.3,1.3,.08,'glass')).join('')+
     [0,.14,.28,.42].map(z=>k.cyl(5,5,z,.75,.06)).join(''),
   /* production: the campus's own fab */
   k=>k.plate(20,17)+fab(k).map(q=>q[2]).join(''),
   /* what comes out: a die lifted from its wafer, the logic package with its memory stacks */
   k=>k.plate(8,6.5)+k.ellipse(2.4,2.6,.02,2,'t')+
     [-1.5,-.75,0,.75,1.5].map(o=>{const h=Math.sqrt(4-o*o);return k.line([[2.4+o,2.6-h,.02],[2.4+o,2.6+h,.02]],'l f')+k.line([[2.4-h,2.6+o,.02],[2.4+h,2.6+o,.02]],'l f');}).join('')+
     k.box(2.4,1.85,.02,.75,.75,.02,'pl')+k.line([[2.78,2.22,.05],[2.78,2.22,1.6]],'d')+k.box(2.4,1.85,1.6,.75,.75,.14)+
     k.box(4.6,3.4,0,2.8,2.4,.16)+k.box(4.8,3.6,.16,2.4,2,.1)+k.box(5.5,4,.26,1,1.2,.14)+
     [0,1].map(i=>[0,1,2,3].map(z=>k.box(4.95+i*1.75,3.9,.26+z*.13,.45,.6,.11)).join('')+[0,1,2,3].map(z=>k.box(4.95+i*1.75,4.7,.26+z*.13,.45,.6,.11)).join('')).join('')+
     [0,1,2,3,4,5].map(i=>k.line([[4.8+i*.45,5.8,.02],[4.8+i*.45,6.1,.02]])).join('')],
4:[/* component families on one board: the accelerator and its memory, the switch, the optics, power */
   k=>k.plate(8,6.5)+k.box(.6,.6,0,6.8,5.2,.12)+
     k.box(1.2,1.2,.12,2.4,2.4,.14)+k.box(1.9,1.9,.26,1,1,.18)+
     [[1.4,1.4],[3.05,1.4],[1.4,3.05],[3.05,3.05],[1.4,2.22],[3.05,2.22]].map(q=>[0,1,2,3].map(z=>k.box(q[0],q[1],.26+z*.1,.35,.35,.09)).join('')).join('')+
     k.box(4.6,1.2,.12,1.6,1.6,.12)+[0,1,2,3,4].map(i=>k.panel(4.75+i*.3,1.35,.24,1.3,.55,'x','s2')).join('')+
     [0,1,2].map(i=>k.box(6.6,1.1+i*.65,.12,.6,.45,.28)).join('')+
     [0,1,2,3].map(i=>k.cyl(4.8+i*.42,3.6,.12,.15,.45)).join('')+k.box(4.6,4.3,.12,1.8,1,.3)+
     [0,1,2,3,4,5,6].map(i=>k.box(1.1+i*.75,5.4,.12,.45,.3,.2)).join(''),
   /* integration to an operating cluster: rows of racks, the spine, cable trays over the aisle */
   k=>k.plate(9,7)+[0,1,2,3,4,5].map(i=>rack(k,1+i*.95,1,2.8)).join('')+
     tray(k,1,6.7,2.25,3.2)+[0,1,2,3,4,5].map(i=>k.line([[1.4+i*.95,2.25,3.2],[1.4+i*.95,1.8,2.8]],'w')).join('')+
     k.box(7.1,1,0,.9,.8,3.2)+[0,1,2,3,4,5,6,7].map(i=>k.line([[7.15,1.8,.4+i*.32],[7.95,1.8,.4+i*.32]],'l f')).join('')+
     [0,1,2,3,4,5].map(i=>rack(k,1+i*.95,3.6,2.8)).join('')+
     k.line([[7.55,1.8,3.2],[7.55,2.4,3.4],[1.4,2.4,3.4]],'flow')+
     k.box(1,5.6,0,6,.9,.5)+k.slotsY(1.2,6.5,.12,5.6,.26,8),
   /* where it is installed: the hall on one side, a car and a drone at the edge */
   k=>k.plate(9,6.5)+k.box(.8,.8,0,4,2.6,2)+k.slotsY(1,3.4,.5,3.6,.9,6)+[0,1].map(i=>fan(k,1.2+i*1.7,1.1,2,1.4,1,2)).join('')+
     k.line([[5,2.1,.05],[6.2,3.6,.05]],'d')+mast(k,6.8,1.4,3.4)+
     k.box(1.9,5,0,1.3,1,.12)+drone(k,2.55,5.5,1.4,.7)+car(k,4.6,3.2,.9)],
5:[/* site to operating facility: a staked plot, a frame going up under a crane, the finished hall */
   k=>k.plate(9,7)+k.line([[5,.6,.02],[7.8,.6,.02],[7.8,2.2,.02],[5,2.2,.02],[5,.6,.02]],'d')+
     [[5,.6],[7.8,.6],[5,2.2],[7.8,2.2]].map(q=>k.line([[q[0],q[1],0],[q[0],q[1],.5]])).join('')+
     k.box(.8,2.2,0,3,2.2,.12)+[[.8,2.2],[2.3,2.2],[3.8,2.2],[.8,4.4],[2.3,4.4],[3.8,4.4]].map(q=>k.line([[q[0],q[1],.12],[q[0],q[1],1.7]])).join('')+
     k.line([[.8,2.2,1.7],[3.8,2.2,1.7],[3.8,4.4,1.7],[.8,4.4,1.7],[.8,2.2,1.7]])+k.line([[2.3,2.2,1.7],[2.3,4.4,1.7]],'l f')+
     k.box(4.4,2.4,0,.25,.25,4.4)+k.line([[4.52,2.52,4.4],[1.4,2.52,4.4]])+k.line([[4.52,2.52,4.4],[6.2,2.52,4.4]])+
     k.line([[1.4,2.52,4.4],[4.52,2.52,5]])+k.line([[6.2,2.52,4.4],[4.52,2.52,5]])+k.box(5.6,2.35,4.1,.5,.35,.3)+
     k.line([[2.4,2.52,4.4],[2.4,2.52,2.6]],'l f')+k.box(2.22,2.35,2.4,.35,.35,.2)+
     k.box(4.6,4.2,0,3,2.2,1.5)+k.slotsY(4.8,6.4,.4,2.6,.6,5)+[0,1].map(i=>fan(k,4.8+i*1.4,4.4,1.5,1.2,.9,2)).join(''),
   /* commercial structures: a hyperscale hall, a colocation hall split into cages, a GPU cloud in containers */
   k=>k.plate(9,7)+k.box(.8,.8,0,4,2.4,1.8)+k.slotsY(1,3.2,.45,3.6,.8,6)+[0,1,2].map(i=>fan(k,1+i*1.3,1.1,1.8,1.1,.9,2)).join('')+
     k.box(5.4,.8,0,.12,2.8,.06)+k.box(5.4,.8,0,2.8,.12,.06)+
     [[5.6,1],[7,1],[5.6,2.4],[7,2.4]].map(q=>k.panel(q[0],q[1],0,1.2,1.1,'x','s2 back')+k.panel(q[0],q[1],0,1.2,1.1,'y','s1 back')+
       rack(k,q[0]+.2,q[1]+.2,1)).join('')+
     [0,1,2].map(i=>k.box(1+i*1.1,4.2+i*.5,0,2.6,1,1.05)+k.slotsY(1.1+i*1.1,5.2+i*.5,.25,2.4,.55,4)).join('')+
     k.line([[5.5,4.6,.05],[8,4.6,.05],[8,6.5,.05],[5.5,6.5,.05],[5.5,4.6,.05]],'d'),
   /* what the enclosure contains: the hall opened up, every layer that runs inside it */
   k=>k.plate(9,7)+k.box(.8,.8,0,7,5,.1,'pl')+k.panel(.8,.8,.1,7,2.4,'y','s1 back')+k.panel(.8,.8,.1,5,2.4,'x','s2 back')+
     [0,1,2].map(i=>k.box(1.1,1.3+i*1.3,.1,.7,1,1.8)+k.rowsY(1.1,2.3+i*1.3,.1,.7,1.8,4)).join('')+
     [0,1].map(r=>[0,1,2,3,4].map(c=>rack(k,2.6+c*.95,1.4+r*1.9,1.9)).join('')).join('')+
     tray(k,2.6,7.2,2.6,2.3)+k.box(7.2,1.4,.1,.8,.8,2.1)+
     [0,1,2].map(i=>k.line([[7.6,2.2,.4+i*.5],[7.6,2.6,2.3]],'w')).join('')+
     db(k,3.1,5.2,1)+db(k,4.4,5.2,1)+humanoid(k,6.4,5.3,.1,1.1)],
6:[/* origin to a governed data product: sources, ingest, storage, labelling, the catalogue */
   k=>k.plate(9,7)+k.box(.8,.8,0,.7,.7,.5)+k.vcircle(1.15,1.5,.3,.16,'y','s2')+
     sheets(k,.7,2.4,4)+k.cyl(1.2,4.6,0,.1,1.6)+k.box(.95,4.35,1.6,.5,.5,.3)+
     [[1.5,1.2,.3],[1.7,3,.4],[1.45,4.6,1.7]].map(q=>k.line([[q[0],q[1],q[2]],[3,3,.3]],'flow')).join('')+
     k.box(3,2.6,0,1.2,.8,.6)+k.line([[4.2,3,.3],[4.8,3,.3]],'flow')+
     rack(k,4.8,1,2.4)+rack(k,5.7,1,2.4)+rack(k,4.8,2,2.4)+rack(k,5.7,2,2.4)+
     k.panel(4.6,4.6,0,1.8,1.6,'y','s1')+[0,1,2].map(i=>k.line([[4.8,4.6,1.2-i*.35],[6.2,4.6,1.2-i*.35]],'l f')).join('')+
     k.box(5,4.6,.25,.35,0,.25)+humanoid(k,4.2,5.6,0,.9)+
     db(k,7.6,3.6,1.6)+k.line([[6.5,2.6,.4],[7.4,3.2,.4]],'flow')+k.box(7.2,5.4,0,.9,.9,.6)+k.cyl(7.65,5.85,.6,.18,.2),
   /* four data products: a training corpus, a vector index, operational tables, an evaluation set */
   k=>k.plate(8,7)+sheets(k,.9,.9,7)+
     (()=>{let s=k.box(4.4,.8,0,2.4,2.4,2.4,'glass');
       const P=[[4.8,1.2,.5],[5.9,1.4,1.9],[6.3,2.6,.7],[5.1,2.8,1.4],[5.6,2,.4],[4.9,1.9,2],[6.4,1.3,1.2],[5.4,1.1,1.1],[6,2.9,2]];
       [[0,7],[7,4],[1,6],[3,5],[2,8]].forEach(e=>{s+=k.line([P[e[0]],P[e[1]]],'w');});
       P.forEach(q=>{s+=k.ball(q[0],q[1],q[2],.14,'t');}); return s;})()+
     db(k,1.6,4.6,2)+db(k,2.9,4.9,1.3)+
     k.panel(4.6,4.2,0,2.4,2.2,'y','s1')+[0,1,2,3].map(i=>k.box(4.8,4.2,1.7-i*.45,.22,0,.22)+k.line([[5.2,4.2,1.8-i*.45],[6.7,4.2,1.8-i*.45]],'l f')).join('')],
7:[/* research to deployed capability: compute in, data in, the network trained, the model served */
   k=>k.plate(9,7)+rack(k,.6,3.8,2.6)+rack(k,1.5,3.8,2.6)+rack(k,.6,4.8,2.6)+rack(k,1.5,4.8,2.6)+k.line([[2.3,4.4,1.2],[4.3,3.8,1.2]],'flow')+
     sheets(k,2.8,5.4,4)+k.line([[3.4,5.4,.5],[4.3,4.8,.8]],'flow')+
     k.panel(4.4,1,.3,4.6,3.2,'x','s2 glass')+
     (()=>{const c=[[1.4,[.8,1.7,2.6]],[2.6,[.6,1.4,2.2,3]],[3.8,[.6,1.4,2.2,3]],[5,[1.2,2.2]]];let s='';
       for(let i=0;i<3;i++)c[i][1].forEach(a=>c[i+1][1].forEach(b=>{s+=k.line([[4.4,c[i][0],a+.3],[4.4,c[i+1][0],b+.3]],'w');}));
       c.forEach(q=>q[1].forEach(z=>{s+=k.vcircle(4.4,q[0],z+.3,.2,'x','t');}));return s;})()+
     k.line([[4.6,5.4,.8],[5.8,5.4,.3]],'flow')+k.box(5.8,4.8,0,1.3,1.2,1)+k.slotsY(5.9,6,.3,1.1,.4,3)+
     k.line([[7.1,5.4,.5],[7.8,5.4,.5]],'d')+k.box(7.8,5,0,.5,.1,.9)+k.panel(7.85,5.1,.1,.4,.7,'y','s1 glass'),
   /* three deployment modes: the cloud hall, the edge cabinet, the device in hand */
   k=>k.plate(9,6.5)+k.box(4,.6,0,4,2.4,1.9)+k.slotsY(4.2,3,.5,3.6,.8,6)+[0,1].map(i=>fan(k,4.4+i*1.7,.9,1.9,1.4,1,2)).join('')+
     mast(k,1.4,1.4,3.2)+k.box(2.2,2.6,0,1.1,1,1.9)+k.rowsY(2.2,3.6,0,1.1,1.9,5)+
     k.box(.8,4.6,0,1.6,1.1,.08)+k.face([[.8,4.6,.08],[2.4,4.6,.08],[2.4,4.6,1.1],[.8,4.6,1.1]],'s1')+
     k.box(3.6,4.4,0,.75,.1,1.4)+k.panel(3.66,4.5,.12,.62,1.16,'y','glass')+
     k.line([[1.4,1.4,2.7],[2.7,3.1,1.9]],'d')+k.line([[4,2.8,1],[3.3,3,1.2]],'d')+k.line([[2.75,3.6,1.2],[2,4.6,1]],'d')],
8:[/* from model access to operated work: the plan, the tools it calls, the system it changes */
   k=>k.plate(9,7)+k.panel(.8,1,0,3,3,'y','s1')+k.panel(.8,1,2.6,3,.4,'y','t')+
     [0,1,2,3].map(i=>k.line([[1.1,1,2.2-i*.45],[3.4-((i*2)%3)*.4,1,2.2-i*.45]],'l f')).join('')+
     [[4.4,1.6],[5.6,2.6],[6.8,3.6]].map((q,i)=>k.ball(q[0],q[1],2.4-i*.4,.3,'t')).join('')+
     k.line([[3.8,1,1.6],[4.4,1.6,2.4],[5.6,2.6,2],[6.8,3.6,1.6]],'w')+
     k.panel(2.4,3.6,0,2.6,2,'y','s1')+k.panel(2.4,3.6,1.6,2.6,.4,'y','t')+[0,1,2].map(i=>k.box(2.7+i*.75,3.6,.4,.55,0,.6)).join('')+
     k.line([[4.4,1.6,2.1],[3.6,3.6,1.6]],'d')+
     k.box(5.8,4.8,0,1.4,1.2,1.3)+k.slotsY(5.9,6,.4,1.2,.4,3)+k.line([[6.8,3.6,1.3],[6.5,4.8,1.3]],'flow')+
     db(k,7.8,5.6,1),
   /* the control plane: identity, policy, a gate every call passes, the audit log */
   k=>k.plate(8,7)+k.ellipse(4,3.6,.02,2.9,'d')+
     [[1.8,1.4],[5.6,1.4],[1.6,5.2]].map(q=>k.box(q[0]-.5,q[1]-.5,0,1,1,.9)+k.line([[q[0],q[1],.9],[q[0],q[1],1.4]])+
       k.ball(q[0],q[1],1.5,.12,'t')+k.line([[q[0],q[1],.4],[4,3.6,.5]],'w')).join('')+
     k.cyl(4,3.6,0,.8,.5)+k.cyl(4,3.6,.5,.5,.4)+
     k.box(5.4,4.6,0,.2,.2,1.3)+k.box(6.6,4.6,0,.2,.2,1.3)+k.box(5.4,4.6,1.1,1.4,.2,.18)+
     k.line([[4.6,4,.3],[6,4.7,.3],[7.2,5.6,.3]],'flow')+sheets(k,6.6,1.6,4)],
9:[/* component to endpoint: laser, module, fibre spool, the cable out to a tower and a phone */
   k=>k.plate(9,6.5)+k.box(.8,.8,0,.9,.7,.25)+k.box(1,.95,.25,.4,.35,.12)+
     k.box(2.2,.8,0,1.9,.7,.45)+[0,1,2,3].map(i=>k.panel(2.4+i*.4,.8,.45,.7,.25,'x','s2')).join('')+
     k.line([[1.7,1.15,.15],[2.2,1.15,.2]],'flow')+
     k.vcircle(5,1.3,1,.95,'x','s1')+k.vcircle(5.5,1.3,1,.95,'x','t')+k.vcircle(5.5,1.3,1,.3,'x','s2')+
     k.line([[4.1,1.1,.25],[5,1.3,.4]],'flow')+k.curve([5.5,2.2,.4],[2.6,4.6,.1],.2,'flow')+
     mast(k,2.4,4.6,3.6)+k.curve([2.4,4.6,3.2],[5.6,5.2,1.1],-.4,'d')+
     k.box(5.4,5,0,.6,.08,1.1)+k.panel(5.44,5.08,.1,.52,.9,'y','glass'),
   /* what flows: telemetry up, weights down, supervision both ways, by fibre, radio and satellite */
   k=>k.plate(9,7)+rack(k,.8,1,2.6)+rack(k,1.7,1,2.6)+sat(k,6.2,.4,4.4)+
     dish(k,1.6,4.6,0,.72)+
     k.curve([2,4.2,2.2],[6.55,1.1,4.4],-.6,'d')+k.curve([6.55,1.4,4.4],[7,5.4,1.3],-.4,'d')+
     k.line([[2.6,1.8,.05],[4.4,3.6,.05]],'flow')+mast(k,4.4,3.6,3.2)+k.line([[4.4,3.6,2.8],[6.5,5.3,1.2]],'d')+
     car(k,6,4.8,.8)],
10:[/* component branches: motor, reducer, sensor, compute, battery, magnet, converging on the joint */
   k=>k.plate(9,7)+k.cyl(1.4,1.4,0,.7,.3)+k.cyl(1.4,1.4,.3,.55,.9)+k.ellipse(1.4,1.4,.75,.55,'l f')+k.cyl(1.4,1.4,1.2,.18,.4)+
     k.cyl(4,1.1,0,.75,.3)+k.oval(4,1.1,.3,.62,.5,'t')+k.cyl(4,1.1,.3,.18,.3)+
     k.frustum(6.4,1,0,.9,.9,.9,.25)+k.cyl(6.85,1.45,.9,.25,.3)+
     k.box(.8,3.6,0,1.4,1.2,.1)+k.box(1.1,3.85,.1,.8,.7,.15)+
     k.box(1.4,5.6,0,1.8,1,.5)+[0,1,2].map(i=>cell(k,1.7+i*.6,6.1,.5,.25)).join('')+
     k.cyl(7.2,4.2,0,.7,.25)+k.cyl(7.2,4.2,.25,.7,.25)+k.ellipse(7.2,4.2,.5,.25,'s2')+
     [[1.4,1.4,.4],[4,1.1,.3],[6.85,1.45,.3],[1.5,4.2,.1],[2.3,6.1,.4],[7.2,4.2,.3]].map(q=>k.line([q,[4.3,4.2,.4]],'w')).join('')+
     k.cyl(4.3,4.2,0,.9,.35)+k.cyl(4.3,4.2,.35,.7,.6)+k.cyl(4.3,4.2,.95,.35,.5),
   /* integration and lifecycle: the line that builds it, the fleet it joins, the way back to refurbishment */
   k=>k.plate(9,7)+k.box(.8,1.2,0,6,1,.5)+[0,1,2,3,4,5,6,7,8].map(i=>k.vcircle(1.1+i*.68,2.2,.35,.12,'y','s2')).join('')+
     k.box(1.4,1.4,.5,.7,.6,.5)+k.box(3.3,1.4,.5,.7,.6,.8)+
     arm(k,2.6,.6,0,.8,1.4)+arm(k,4.6,.6,0,.8,1.4)+
     humanoid(k,6.4,1.8,.5,1)+humanoid(k,7.8,4.6,0,1.2)+humanoid(k,6.2,5.8,0,1.2)+
     k.box(1.4,4.6,0,1.6,1.2,.8)+k.box(1.6,4.8,.8,1.2,.8,.06)+
     k.curve([5.4,6,.05],[3,5.4,.05],-.2,'d')+k.curve([1.4,4.6,.4],[1.4,2.6,.3],-.3,'d'),
   /* inside the machine: sensors feed the edge computer, which drives the actuators, all on one battery */
   k=>k.plate(9,7)+k.box(.7,.8,0,2,1.4,.14)+k.box(1.2,1.1,.14,.9,.8,.18)+k.box(1.3,1.2,.32,.7,.6,.08)+
     [0,1,2].map(i=>k.line([[.9+i*.5,2.2,.14],[.9+i*.5,2.45,.14]])).join('')+
     k.frustum(3.6,.8,0,.8,.8,.7,.22)+k.cyl(4,1.2,.7,.22,.3)+
     k.cyl(1.4,4.2,0,.7,.4)+k.cyl(1.4,4.2,.4,.55,.9)+k.ellipse(1.4,4.2,.8,.55,'l f')+k.cyl(1.4,4.2,1.3,.18,.5)+
     k.box(1,5.6,0,2,1,.5)+[0,1,2].map(i=>cell(k,1.4+i*.6,6.1,.5,.25)).join('')+
     k.line([[3.6,1.3,.3],[2.7,1.5,.2]],'flow')+k.line([[1.7,2.2,.1],[1.5,3.5,.3]],'flow')+
     k.line([[3,6.1,.3],[5.2,5,.3]],'l f')+k.line([[2.1,4.6,.6],[5.2,4.4,1]],'d')+
     humanoid(k,6.2,3.6,0,1.9)]
};

/* ── the physical world: one small scene per energy source, per material
   and per hard problem a machine meets outside the lab. The materials reuse
   the chain symbols above; what each becomes is already drawn there. ───── */
const solarRow=(k,y,dx)=>{dx=dx||0; let s=k.face([[.8+dx,y,1.15],[5.2+dx,y,1.15],[5.2+dx,y+1,.4],[.8+dx,y+1,.4]],'t');
  [1.9,3,4.1].forEach(x=>{s+=k.line([[x+dx,y,1.15],[x+dx,y+1,.4]],'l f');});
  [1.2,4.8].forEach(x=>{s+=k.line([[x+dx,y+.9,.45],[x+dx,y+.9,0]]);}); return s;};
const turbine=(k,x,y,h,b)=>{b=b||1.5; const hub=[x+.42,y,h];let s=k.lathe(x,y,[[0,.2],[h,.09]])+k.box(x-.38,y-.17,h-.2,.8,.34,.36);
  /* the blades are drawn flat in their own plane and laid on it by one
     matrix, so on the campus they can turn about the hub (mv-rotor) */
  [90,210,330].forEach(a=>{const r=a*Math.PI/180; k.pt(hub[0],y+Math.cos(r)*b,h+Math.sin(r)*b);});
  const c0=k.pt(...hub), sc=k.sc()*U, m=[-CS*sc,.5*sc,0,-sc].map(n=>n.toFixed(3)).join(' ');
  const bl=[90,210,330].map(a=>{const r=a*Math.PI/180, d=`M0 0 L${(Math.cos(r)*b).toFixed(3)} ${(Math.sin(r)*b).toFixed(3)}`;
    return `<path class="tube-o" vector-effect="non-scaling-stroke" style="stroke-width:4.6" d="${d}"/><path class="tube" vector-effect="non-scaling-stroke" style="stroke-width:2.6" d="${d}"/>`;}).join('');
  return s+`<g transform="matrix(${m} ${c0[0].toFixed(1)} ${c0[1].toFixed(1)})"><g class="mv mv-rotor" style="animation-delay:-${((x*7+y*3)%5)/2}s">${bl}</g></g>`+
    k.vcircle(hub[0]+.02,y,h,.13,'x','t');};
const FIG={
  /* the three projects of the investor page */
  /* the Investor space tabs */
  'it-moat':k=>k.plate(9,9)+k.ellipse(4.5,4.5,.01,4.2,'s2')+k.ellipse(4.5,4.5,.02,3.1,'t')+k.box(3,3,0,3,3,3.6)+
    [[3,3],[5.1,3],[3,5.1],[5.1,5.1]].map(q=>k.box(q[0],q[1],3.6,.9,.9,.9)).join('')+k.panel(4,6,0,1,1.7,'y','s2')+k.slotsY(3.4,6,2.3,2.2,.7,2),
  'it-layers':k=>[0,1,2,3,4].map(i=>k.box(0,0,i*1.35,7.5,7.5,.45,i===4?'':'pl')).join(''),
  'it-market':k=>k.plate(9.5,6)+[1.2,2.1,3.2,4.9].map((h,i)=>k.box(.9+i*2.1,2.2,0,1.3,1.6,h)).join('')+k.line([[1.5,3.8,2.1],[3.6,3.8,3],[5.7,3.8,4.1],[7.8,3.8,5.8]],'w'),
  'it-breaks':k=>k.box(0,0,0,3.7,7,.9)+k.box(0,0,1.7,3.7,7,.9)+k.box(0,0,3.4,3.7,7,.9)+k.box(5.2,0,-.9,3.7,7,.9)+k.box(5.7,0,.5,3.7,7,.9)+k.box(6.3,0,1.8,3.7,7,.9),
  'pj-gw':k=>LAYER[5](k),
  'pj-space':k=>k.plate(6,6)+sat(k,1.2,1.6,1.6,4),
  'pj-hu':k=>k.plate(6,6)+[[.7,.9],[2.6,.9],[4.5,.9],[.7,3.4],[2.6,3.4],[4.5,3.4]].map(p=>humanoid(k,p[0],p[1],0,1)).join(''),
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
  /* materials: what each becomes (these were the chain symbols before the
     infrastructure cards were redrawn as scenes) */
  copper:k=>k.plate(6,6)+k.frustum(.8,1.4,0,1.6,.9,.7,.22)+k.frustum(1.4,2.8,0,1.6,.9,.7,.22)+k.frustum(1.1,2,.7,1.6,.9,.7,.22)+k.cyl(4.2,3.4,0,.7,1.4)+k.cyl(3.6,4.9,0,.7,1.4),
  quartz:k=>k.plate(6,6)+k.ellipse(2.4,2.6,.02,2,'t')+
     [-1.5,-.75,0,.75,1.5].map(o=>{const h=Math.sqrt(4-o*o);return k.line([[2.4+o,2.6-h,.02],[2.4+o,2.6+h,.02]],'l f')+k.line([[2.4-h,2.6+o,.02],[2.4+h,2.6+o,.02]],'l f');}).join('')+
     k.box(2.4,1.85,.02,.75,.75,.02,'pl')+k.line([[2.78,2.22,.05],[2.78,2.22,1.6]],'d')+
     k.box(2.4,1.85,1.6,.75,.75,.14)+
     k.box(4.1,3.7,0,1.5,1.5,.16)+k.box(4.45,4.05,.16,.8,.8,.16)+
     [0,1,2,3].map(i=>k.line([[4.25+i*.33,5.2,.02],[4.25+i*.33,5.5,.02]])).join(''),
  magnet:k=>k.plate(6,6)+k.cyl(3,3,0,1.6,.5)+k.cyl(3,3,.5,1.3,1.2)+k.cyl(3,3,1.7,.9,.6)+k.cyl(3,3,2.3,.35,.9),
  steel:k=>k.plate(6,6)+k.box(1.4,1.4,0,3,2.6,2)+[0,1,2].map(i=>k.cyl(2+i*.9,2.7,2,.16,.7)).join('')+[0,1,2,3,4].map(i=>k.panel(4.4,1.7+i*.45,.3,.25,1.4,'x','s2')).join(''),
  alloy:k=>FIG.gas(k),
  lithium:k=>k.plate(6,6)+k.box(1,1.4,0,4,3.2,1.3)+[0,1,2].map(i=>[0,1].map(j=>k.cyl(1.8+i*1.2,2.2+j*1.5,1.3,.35,.35)).join('')).join(''),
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
    k.box(.4,5,0,.9,.25,.55)+k.box(4.7,5,0,.9,.25,.55),
  /* technology and physics: the later points, which name their drawing (f in TECH,
     fourth item in HOWTO); the first ones are TECHFIG and HOWFIG, by position */
  /* light on a cell: too weak passes through, just right frees an electron, too strong wastes the rest as heat */
  'p-gap':k=>k.plate(9,5)+k.box(1,1.2,1.1,7,2.6,.7,'glass')+[[1.2,1.4],[7.8,1.4],[1.2,3.6],[7.8,3.6]].map(q=>k.line([[q[0],q[1],0],[q[0],q[1],1.1]])).join('')+k.line([[2.2,2.5,5],[2.2,2.5,1.8]],'flow')+k.line([[2.2,2.5,1.1],[2.2,2.5,.1]],'d')+k.line([[4.5,2.5,5],[4.5,2.5,2]],'flow')+k.ball(4.5,2.5,1.95,.24,'wf')+k.line([[6.8,2.5,5],[6.8,2.5,2]],'flow')+k.ball(6.8,2.5,1.95,.24,'wf')+[0,1,2].map(i=>k.curve([7.1+i*.3,2.4,2.2],[7.4+i*.35,2.1,3.6],-.2,'d')).join(''),
  /* wind slows as it crosses the rotor, so the stream widens: it can never be stopped */
  'p-betz':k=>k.plate(10,6)+[[.6,1.15],[1.9,1.25],[3.2,1.4]].map(q=>k.vcircle(q[0],3,3,q[1],'x','glass')).join('')+[-.8,0,.8].map(d=>k.line([[.6,3+d,3.1],[4.2,3+d*1.2,3.1]],'flow')).join('')+turbine(k,4.4,3,3,1.9)+[[6.4,2],[7.8,2.25],[9.2,2.4]].map(q=>k.vcircle(q[0],3,3,q[1],'x','glass')).join('')+[-1.2,0,1.2].map(d=>k.line([[5.6,3+d,3.1],[7.6,3+d*1.2,3.1]],'d')).join(''),
  /* heat falls from hot to cold through the engine; only part of it leaves as work */
  'p-carnot':k=>k.plate(10,6)+k.box(.5,1.5,0,1.8,2.2,3.6,'t')+k.tube([2.3,2.6,1.2],[4,2.6,1.2],20)+k.box(4,1.7,0,1.5,1.8,2.2)+k.vcircle(4.75,3.51,1.2,.62,'y','t')+k.vcircle(4.75,3.52,1.2,.16,'y','s2')+k.tube([5.5,2.6,.8],[7.4,2.6,.8],10)+k.box(7.4,1.5,0,2,2.2,1)+k.line([[4.75,3.6,1.2],[4.75,5.6,1.2]],'flow'),
  /* supply on one pan, demand on the other, and a needle that must stay in the middle */
  'p-balance':k=>k.plate(9,5)+k.frustum(3.9,1.9,0,1.2,1.2,.4,.2)+k.line([[4.5,2.5,.4],[4.5,2.5,3.8]])+k.line([[1.6,2.5,3.6],[7.4,2.5,3.6]],'flow')+k.ball(4.5,2.5,3.8,.2,'wf')+[1.6,7.4].map(x=>k.line([[x,2.5,3.6],[x-.9,2.5,1.5]],'w')+k.line([[x,2.5,3.6],[x+.9,2.5,1.5]],'w')+k.cyl(x,2.5,1.35,1,.15)).join('')+k.box(1.1,2,1.5,1,1,.9)+k.vcircle(1.6,3.01,1.95,.32,'y','t')+k.box(6.9,2.1,1.5,.9,.8,1.3)+k.rowsY(6.9,2.9,1.5,.9,1.3,3),
  /* oxygen holds on; an electric current pulls the metal one way and the oxygen the other */
  'p-oxide':k=>k.plate(9,5.6)+k.box(.6,1.2,0,.35,3,3)+[[4,1.9],[4.6,3.1],[3.7,3.9]].map((q,i)=>k.ball(q[0],q[1],1+i*.5,.42,'s1')+k.ball(q[0]+.6,q[1],1+i*.5,.27,'wf')).join('')+k.line([[3.4,2.6,1.4],[1.2,2.6,1.4]],'flow')+k.line([[5.7,2.6,1.4],[7.6,2.6,1.4]],'flow')+k.box(7.9,1.2,0,.35,3,3)+k.curve([.78,2.6,3],[8.05,2.6,3],-2,'w')+[1.5,2.4].map(y=>k.ball(1.4,y,.5,.42,'s1')).join('')+[1.8,2.8].map(y=>k.ball(7.4,y,.4,.27,'wf')).join(''),
  /* one part metal in two hundred: the heap that has to be moved for a single bar */
  'p-grade':k=>k.plate(10,6.4)+[0,1,2,3].map(z=>grid2(5-z,4-z).map(q=>k.box(.5+z*.5+q[0]*1.1,.6+z*.5+q[1]*1.1,z*.9,1,1,.8,z===1&&q[0]===2&&q[1]===2?'wf':'')).join('')).join('')+k.line([[6.3,3,.05],[7.7,3,.05]],'flow')+k.frustum(8,2.7,0,1.1,.6,.4,.12,'wf'),
  /* below the limit the atoms' magnets line up; heat shakes them out of line */
  'p-curie':k=>k.plate(10.4,5.4)+[0,5.3].map((o,b)=>k.box(.6+o,.9,0,4,3.6,.5)+grid2(4,3).map((q,i)=>{const x=1.1+o+q[0]*1,y=1.5+q[1]*1.15,a=b?i*2.4:0,dx=.34*Math.cos(a),dy=.34*Math.sin(a);return k.line([[x-dx,y-dy,.55],[x+dx,y+dy,.55]],'flow')+k.ball(x+dx,y+dy,.55,.1,'wf');}).join('')).join('')+[6.5,7.6,8.7].map(x=>k.curve([x,4.9,.1],[x+.1,4.9,2],-.1,'d')).join(''),
  /* a thick wall turns the electron back; a wall a few atoms thin lets some through */
  /* a crystal of silicon atoms, and the one that does not belong */
  'p-stray':k=>k.plate(9,7)+[.6,2.1].map(z=>[0,1,2,3].map(j=>k.line([[1.2,1+j*1.6,z],[7.6,1+j*1.6,z]],'l f')).join('')+
    [0,1,2,3,4].map(i=>k.line([[1.2+i*1.6,1,z],[1.2+i*1.6,5.8,z]],'l f')+[0,1,2,3].map(j=>(z<1?'':k.line([[1.2+i*1.6,1+j*1.6,.6],[1.2+i*1.6,1+j*1.6,2.1]],'l f'))+
      k.ball(1.2+i*1.6,1+j*1.6,z,i===3&&j===2&&z>1?.48:.27,i===3&&j===2&&z>1?'lit':'s1')).join('')).join('')).join(''),
  /* four lights to one scale: lamp, two lasers, extreme ultraviolet */
  'p-shorter':k=>k.plate(10,8)+[365,248,193,13.5].map((nm,i)=>{const L=nm/365*3.2,y=1.1+i*1.9,o=[],st=L/12;
    for(let x=0;x<=8;x+=st) o.push([1+x,y,1+.62*Math.sin(x/L*2*Math.PI)]);
    return k.panel(1,y,0,8,2,'y','glass')+k.line([[1,y,1],[9,y,1]],'l f')+k.line(o,i===3?'l f':'flow');}).join(''),
  /* the sum and the small memory share a chip; the big memory is a journey away */
  'p-fetch':k=>k.plate(12,6)+k.box(.7,1.2,0,3.4,3.4,.3)+k.box(1,1.6,.3,.7,.7,.3)+k.box(1,3,.3,.9,.9,.6)+k.box(2.6,1.7,.3,1.1,2.2,.35)+
    k.line([[1.9,3.4,.35],[2.6,3.4,.35]],'flow')+[0,.35,.7].map(d=>k.line([[4.1,2.5+d,.06],[8.6,2.5+d,.06]],'flow')).join('')+
    [0,1,2].map(i=>k.box(8.6+i*.9,.9,0,.25,4.2,1.9)+[0,1,2,3].map(j=>k.panel(8.86+i*.9,1.2+j,.4,.7,1.1,'x','s2')).join('')).join(''),
  /* a roof over the chip's speed: a slope set by memory, a flat part set by arithmetic */
  'p-roof':k=>k.plate(11,5.5)+k.face([[1,1.4,0],[5.6,1.4,3.4],[5.6,3.8,3.4],[1,3.8,0]],'t')+k.face([[5.6,1.4,3.4],[10,1.4,3.4],[10,3.8,3.4],[5.6,3.8,3.4]],'t')+
    k.face([[10,1.4,0],[10,3.8,0],[10,3.8,3.4],[10,1.4,3.4]],'s2')+k.face([[1,3.8,0],[5.6,3.8,3.4],[10,3.8,3.4],[10,3.8,0]],'s1')+
    k.line([[5.6,3.8,0],[5.6,3.8,3.4]],'d')+k.ball(2.7,2.6,1.5,.3,'lit')+k.ball(8.4,2.6,3.65,.3,'lit'),
  /* two fibres, two pulses let go together: through air it has arrived, through glass it is two thirds there */
  'p-glass':k=>k.plate(12,6)+[[1.7,8.8,1],[4.2,5.9,0]].map(q=>k.box(.5,q[0]-.5,0,.6,1,1.1)+k.box(10.6,q[0]-.5,0,.6,1,1.1)+
    k.tube([1.1,q[0],.6],[10.6,q[0],.6],9)+(q[2]?k.line([[1.1,q[0],.6],[10.6,q[0],.6]],'d'):'')+
    k.line([[1.3,q[0],.6],[q[2]?10.4:7.4,q[0],.6]],'flow')+k.ball(q[2]?10.4:7.4,q[0],.6,.36,'lit')).join(''),
  'p-tunnel':k=>k.plate(10,6)+k.box(4,.6,0,1.6,2,2.4)+k.ball(2.2,1.6,1.1,.3,'wf')+k.line([[.5,1.6,1.1],[1.9,1.6,1.1]],'flow')+k.curve([3.9,1.7,1.1],[1,2.3,.3],-.5,'d')+k.box(4.6,3.4,0,.3,2,2.4)+k.line([[.5,4.4,1.1],[3.3,4.4,1.1]],'flow')+k.ball(3.6,4.4,1.1,.3,'wf')+k.line([[4.9,4.4,1.1],[7,4.4,1.1]],'d')+k.ball(7.3,4.4,1.1,.3,'glass')+k.ball(8.6,4.4,1.1,.2,'glass'),
  /* heat gives a few electrons enough energy to hop the barrier, however well it is shut */
  'p-switch':k=>k.plate(9.6,5)+k.box(.5,1,0,3.4,2.8,.4)+k.box(3.9,1,0,1.6,2.8,2.7)+k.box(5.5,1,0,3.4,2.8,.4)+grid2(4,3).map(q=>k.ball(.95+q[0]*.8,1.5+q[1]*.9,.65,.24,'wf')).join('')+grid2(2,2).map(q=>k.ball(1.4+q[0]*1.1,1.8+q[1]*1.1,1.2,.24,'wf')).join('')+k.ball(2,2.4,2,.24,'wf')+k.curve([2.2,2.4,2.2],[6.8,2.4,.9],-2.4,'flow')+k.ball(7,2.4,.65,.24,'wf'),
  /* the same dose in few big photons or many small ones: few leave a ragged edge */
  'p-shot':k=>k.plate(10.4,5.4)+[0,5.2].map((o,b)=>k.box(.6+o,.9,0,4,3.6,.25)+k.box(1.7+o,.9,.25,1.8,3.6,.05,'t')+Array.from({length:b?34:9},(_,i)=>{const x=.8+o+(i*.618%1)*3.6,y=1.1+(i*.414%1)*3.2;return k.ball(x,y,.34,b?.09:.17,'wf')+(i<(b?12:5)?k.line([[x,y,3.4],[x,y,.6]],'d'):'');}).join('')).join(''),
  /* smaller chips, the same heat: once voltage stopped falling, every shrink runs hotter */
  'p-dennard':k=>k.plate(10,5)+[[.5,2.8],[4.2,1.9],[7.2,1.2]].map((q,i)=>chip(k,q[0],1.2,q[1],q[1])+[0,1,2,3].map(j=>k.curve([q[0]+q[1]*(.2+j*.2),1.2+q[1]*.5,.5],[q[0]+q[1]*(.24+j*.2),1.1+q[1]*.5,2+i*1.1],-.1,'flow')).join('')).join(''),
  /* one long thin wire crawls; the same wire cut by repeaters keeps up */
  'p-rc':k=>k.plate(10.4,5.4)+k.box(.5,1,0,.9,.9,.8)+k.tube([1.4,1.45,.4],[8.9,1.45,.4],2)+k.box(8.9,1,0,.9,.9,.8)+[2.2,2.9,3.4].map((x,i)=>k.ball(x,1.45,.7,.24-.06*i,'wf')).join('')+k.box(.5,3.4,0,.9,.9,.8)+[0,1,2,3].map(i=>k.line([[1.4+i*1.95,3.85,.4],[2.75+i*1.95,3.85,.4]],'flow')+(i<3?k.pyramid(2.75+i*1.95,3.55,.6,.8):'')).join('')+k.box(8.9,3.4,0,.9,.9,.8),
  /* add machines and the shared work shrinks; the part that must run alone does not */
  'p-amdahl':k=>k.plate(10.6,5.6)+[[.5,1,3.6],[3.8,2,1.8],[7.1,4,.9]].map(q=>k.box(q[0],3.6,0,2.6,.9,1.2,'t')+Array.from({length:q[1]},(_,i)=>k.box(q[0]+i*2.6/q[1],1.2,0,2.6/q[1]-.12,1.6,q[2])).join('')).join('')+[3.15,6.45].map(x=>k.line([[x,4.1,.05],[x+.6,4.1,.05]],'flow')).join(''),
  /* grid to chip: every converter on the way keeps a little */
  'p-cascade':k=>k.plate(11,4.6)+[0,1,2,3,4].map(i=>(i<5?k.tube([.1+i*2.1,2.2,.6],[1+i*2.1,2.2,.6],15-i*2.4):'')+k.box(1+i*2.1,1.4,0,1.2,1.6,1.5-i*.1)+k.curve([1.6+i*2.1,2,1.6],[1.8+i*2.1,1.8,3],-.2,'d')).join(''),
  /* the last tenth of capacity is where the line forms */
  'p-queue':k=>k.plate(10.6,5.8)+[[1,1,'d'],[4,10,'flow']].map((q,r)=>k.box(8.2,q[0]-.3,0,1.4,1.4,1.7)+k.rowsY(8.2,q[0]+1.1,0,1.4,1.7,4)+Array.from({length:r?9:1},(_,i)=>k.box(7.3-i*.8,q[0]+.1,0,.55,.55,.55)).join('')+k.line([[9.6,q[0]+.4,.3],[10.5,q[0]+.4,.3]],'flow')).join(''),
  /* a rare fault, a hundred thousand machines: something is always down */
  'p-many':k=>k.plate(10,7)+grid2(9,6).map(q=>{const x=.5+q[0]*1.02,y=.6+q[1]*1.05,dead=(q[0]*5+q[1]*7)%17===3;return k.box(x,y,0,.7,.7,dead?.2:.55,dead?'back d':'')+(dead?'':k.rowsY(x,y+.7,0,.7,.55,1));}).join(''),
  /* the same few points on a line, a square, a cube: each new direction pushes them apart */
  'p-dims':k=>k.plate(11,5.4)+k.line([[.5,3,.1],[3,3,.1]])+[.6,1.1,1.7,2.3,2.9].map(x=>k.ball(x,3,.1,.14,'wf')).join('')+k.face([[3.9,1.4,.05],[6.7,1.4,.05],[6.7,4.2,.05],[3.9,4.2,.05]],'t')+[[4.2,1.8],[6.3,2],[5.2,2.9],[4.3,3.9],[6.4,3.7]].map(q=>k.ball(q[0],q[1],.15,.14,'wf')).join('')+k.box(7.6,1.4,0,2.8,2.8,2.8,'glass')+[[7.8,1.6,.3],[10,1.8,2.4],[8,3.8,2.5],[10.1,3.8,.3],[8.2,1.7,2.6]].map(q=>k.ball(...q,.14,'wf')).join(''),
  /* charge leaks out of every cell; a stored bit has to be read and written again */
  'p-decay':k=>k.plate(10.4,4.6)+[1,.84,.66,.45,.24].map((h,i)=>{const x=1.3+i*1.95;return k.cyl(x,2.2,0,.65,2.6*h,'t')+k.cyl(x,2.2,0,.7,2.7,'glass')+(i<4?k.line([[x+.75,3.2,.02],[x+1.2,3.2,.02]],'flow'):'')+k.line([[x+.3,2.9,.4],[x+.5,3.7,.02]],'d');}).join(''),
  /* twice the tokens, four times the pairs */
  'p-square':k=>k.plate(10.2,6.9)+[4,8].map((n,b)=>grid2(n,n).map(c=>k.box(.5+b*3.4+c[0]*.72,.6+c[1]*.72,0,.6,.6,c[0]===c[1]?.5:.22,c[0]===c[1]?'t':'')).join('')).join(''),
  /* every weight has to come through the pipe for each token out */
  'p-pipe':k=>k.plate(10,5.6)+k.box(.5,.9,0,3.4,3.6,3)+[1,2].map(z=>k.line([[.5,4.5,z],[3.9,4.5,z]],'l f')+k.line([[3.9,.9,z],[3.9,4.5,z]],'l f')).join('')+k.tube([3.9,2.7,.5],[6.6,2.7,.5],6)+[4.5,5.2,5.9].map(x=>k.ball(x,2.7,.5,.13,'wf')).join('')+chip(k,6.6,1.9,1.6,1.6)+k.line([[8.2,2.7,.2],[9,2.7,.2]],'flow')+k.box(9,2.5,0,.4,.4,.4),
  /* the ball feels only the slope beneath it, and rolls to the nearest low place */
  'p-slope':k=>k.plate(9,9)+[4,3.3,2.6,1.9,1.2,.5].map((r,i)=>k.ellipse(4.5,4.5,3-i*.5,r,i%2?'s1':'t')).join('')+k.line([[1.3,4.2,2.95],[2.2,3.4,2.3],[3.1,3.6,1.6],[4,4.3,.75]],'flow')+k.ball(1.3,4.2,3.15,.26,'wf')+k.ball(4.4,4.5,.7,.26,'glass'),
  /* one right path, and a wrong turning offered at every step */
  'p-forks':k=>k.plate(10.6,6)+[0,1,2,3,4,5].map(i=>k.cyl(1+i*1.7,3,0,.42,.3)+(i<5?k.line([[1.45+i*1.7,3,.3],[2.25+i*1.7,3,.3]],i<3?'flow':'d')+k.line([[1.2+i*1.7,2.6,.3],[1.9+i*1.7,1.3,.3]],'d')+k.cyl(2+i*1.7,1.1,0,.28,.2,'back'):'')).join('')+k.line([[1.2,3.5,.3],[2,4.8,.3]],'d')+k.cyl(2.1,5,0,.28,.2,'back'),
  /* a long roll of pages under a small window: what has slid past is out of sight */
  'p-window':k=>k.plate(11,4.8)+Array.from({length:10},(_,i)=>k.box(.4+i*1.03,1.5,0,.85,1.5,.1,i>3&&i<8?'t':'back d')+(i>3&&i<8?[.4,.8,1.1].map(y=>k.line([[.55+i*1.03,1.5+y,.11],[1.1+i*1.03,1.5+y,.11]],'l f')).join(''):'')).join('')+k.box(4.4,1.2,0,4.1,2.1,1.7,'glass')+k.line([[9.8,3.9,.02],[1,3.9,.02]],'flow'),
  /* the request got through; the answer did not. Was the work done or not? */
  'p-lost':k=>k.plate(10.4,5.6)+k.box(.6,1.6,0,1.7,1.7,1.7)+k.box(8,1.6,0,1.7,1.7,1.7)+k.line([[2.3,2,1.2],[8,2,1.2]],'flow')+k.box(4.7,1.8,1.05,.6,.4,.3,'t')+k.line([[8,3,.5],[5.7,3,.5]],'flow')+k.line([[4.6,3,.5],[2.3,3,.5]],'d')+k.line([[4.8,2.6,.5],[5.5,3.4,.5]])+k.line([[5.5,2.6,.5],[4.8,3.4,.5]]),
  /* the agent works in a blink and then waits: on a tool, on a page, on a person */
  'p-wait':k=>k.plate(10.6,5)+[[.5,.35,1],[1,2.2,0],[3.3,.35,1],[3.8,1.5,0],[5.4,.35,1],[5.9,3.6,0],[9.6,.35,1]].map(q=>k.box(q[0],1.5,0,q[1],1.6,q[2]?1.9:.35,q[2]?'t':'back d')).join('')+k.line([[.5,4,.02],[10,4,.02]],'flow'),
  /* light loses half its strength every fifteen kilometres, so amplifiers sit along the way */
  'p-fade':k=>k.plate(11,4.8)+k.tube([.3,2.2,.5],[10.7,2.2,.5],7)+[0,1].map(b=>[0,1,2,3].map(i=>k.ball(1+b*5.4+i*.95,2.2,.5,.42/Math.pow(1.6,i),'wf')).join('')).join('')+[5.1,10].map(x=>k.box(x-.3,1.6,0,.8,1.2,1.2)).join('')+k.line([[1,3.8,.02],[4.6,3.8,.02]],'d'),
  /* steps that stand clear of the noise can be told apart; more steps drown */
  'p-noise':k=>k.plate(10.6,6.6)+[[.7,[2.6,1,2.6,2.6,1,2.6]],[4.7,[2.6,2.1,1.6,2.4,1.9,2.2]]].map(r=>r[1].map((h,i)=>k.box(.6+i*1.6,r[0],0,1,.9,h)+k.box(.6+i*1.6,r[0],h,1,.9,.3+((i*7+r[0]*3)%5)*.13,'glass')).join('')).join(''),
  /* twice as far, the same power is spread over four times the area */
  'p-spread':k=>k.plate(11,7)+mast(k,.9,3.4,3.4)+[1,2,3].map(n=>{const x=1.4+n*2.6,s=n*1.25,y=3.4-s/2,z=2.6-s/2;let o=k.panel(x,y,z,s,s,'x','glass');for(let i=1;i<n;i++)o+=k.line([[x,y+i*1.25,z],[x,y+i*1.25,z+s]],'l f')+k.line([[x,y,z+i*1.25],[x,y+s,z+i*1.25]],'l f');return o+k.panel(x,y,z,1.25,1.25,'x','t');}).join('')+[[1.52,.72],[5.27,4.47]].map(q=>k.line([[.9,3.4,2.9],[9.2,q[0],q[1]]],'d')).join(''),
  /* double every side: the leg is four times as strong and carries eight times the weight */
  'p-cube':k=>k.plate(10,6)+[[.8,1,1.2],[4.8,.7,2.6]].map(q=>[[0,0],[1,0],[0,1],[1,1]].map(c=>k.box(q[0]+c[0]*q[2]*.8,q[1]+c[1]*q[2]*.8,0,q[2]*.2,q[2]*.2,q[2]*.7)).join('')+k.box(q[0],q[1],q[2]*.7,q[2],q[2],q[2])).join('')+[1.3,2.6].map((d,i)=>k.line([[7.4,.7+d,1.82],[4.8,.7+d,1.82]],'l f')).join('')+k.line([[6.1,3.3,1.82],[6.1,3.3,4.42]],'l f')+k.line([[4.8,3.3,3.12],[7.4,3.3,3.12]],'l f'),
  /* a pole on a cart: standing still means never ceasing to correct */
  'p-pendulum':k=>k.plate(9,5)+k.line([[.6,3.4,.02],[8.4,3.4,.02]],'d')+k.box(3.2,1.7,.35,2.4,1.5,.7)+[3.7,5.1].map(x=>k.vcircle(x,3.21,.35,.34,'y','t')).join('')+k.line([[4.4,2.4,1.05],[3.2,2.4,4.6]],'d')+k.tube([4.4,2.4,1.05],[5.2,2.4,4.6],4)+k.ball(5.2,2.4,4.7,.42,'t')+k.curve([3.3,2.4,4.9],[5.1,2.4,5.3],-.4,'flow')+k.line([[5.8,2.4,.7],[7.6,2.4,.7]],'flow'),
  /* twice the speed, four times the road to stop in */
  'p-brake':k=>k.plate(12,6)+car(k,.4,.8,.7)+k.line([[3,1.4,.05],[4.7,1.4,.05]],'flow')+k.box(4.7,.8,0,.15,1.1,.8)+car(k,.4,3.6,.7)+k.line([[3,4.2,.05],[9.8,4.2,.05]],'flow')+k.box(9.8,3.6,0,.15,1.1,.8),
  /* a solar cell taken apart: glass, contacts, the silicon and its thin junction, the metal back */
  'pvcell':k=>k.plate(7.4,7.4)+k.box(1,1,0,5.4,5.4,.2)+k.box(1,1,1,5.4,5.4,.5)+k.box(1,1,1.5,5.4,5.4,.12,'t')+[0,1,2,3,4,5].map(i=>k.line([[1.4+i*.95,1,1.64],[1.4+i*.95,6.4,1.64]])).join('')+[2.6,4.6].map(y=>k.box(1,y,1.62,5.4,.22,.06)).join('')+k.box(1,1,3,5.4,5.4,.12,'glass')+[2,3.6,5.2].map(x=>k.line([[x-.6,3.6,5.6],[x,3.6,3.2]],'flow')).join(''),
  /* a wind turbine opened: blades, shaft, generator, all on one tower */
  'windgen':k=>k.plate(8,6)+turbine(k,5.2,2.4,5,2.8)+k.box(.7,3.4,0,2.6,1.4,1.3,'glass')+shaft(k,.9,3,4.1,.65,[.2,.2,.5,.5,.5,.5,.2,.2])+k.line([[5.2,2.4,.1],[3.3,4.1,.1]],'d'),
  /* two wells into hot rock: cold water down one, hot water up the other */
  'geothermal':k=>k.box(0,0,-4.2,8,5,4.2,'pl')+k.face([[0,5,-3],[8,5,-3],[8,5,-4.2],[0,5,-4.2]],'t')+k.line([[1.6,5,0],[1.6,5,-3.5],[6.2,5,-3.5]],'flow')+k.line([[6.6,5,0],[6.6,5,-3.1],[2.2,5,-3.1]],'l')+[2.4,3.4,4.4,5.4].map(x=>k.line([[x,5,-3.5],[x+.35,5,-3.1]],'l f')).join('')+k.box(2.7,1.6,0,2.6,1.6,1.3)+k.slotsY(2.9,3.2,.35,2.2,.5,4)+k.cyl(1.6,4.4,0,.22,.6)+k.cyl(6.6,4.4,0,.22,.6)+k.curve([4,2,1.4],[4.5,1.7,3],-.3,'d'),
  /* a battery container with its side off: racks of cells */
  'gridbattery':k=>k.plate(9.4,5.4)+k.box(.6,.7,0,8,1.5,2.4,'back')+k.box(.6,.7,2.4,8,1.5,.12)+[0,1,2,3,4,5,6].map(i=>k.box(.9+i*1.08,1.4,0,.9,.8,2.2)+[0,1,2,3].map(j=>k.slotsY(.95+i*1.08,2.2,.15+j*.52,.8,.34,3)).join('')).join('')+k.box(1.2,3.6,0,2.4,1.1,1)+k.slotsY(1.4,4.7,.25,2,.5,4)+xfmr(k,6.2,3.5,.8)+k.line([[3.6,4.1,.1],[6.2,4.1,.1]],'flow'),
  /* a UPS: mains straight through, batteries hanging on the same line */
  'ups':k=>k.plate(9.6,5.8)+k.tube([.1,1.9,.5],[2,1.9,.5],7)+k.box(2,.9,0,1.3,1.8,2.6)+k.slotsY(2.1,2.7,1.6,1.1,.6,2)+k.box(4.2,.9,0,1.3,1.8,2.6)+k.slotsY(4.3,2.7,1.6,1.1,.6,2)+k.line([[3.3,1.9,.5],[4.2,1.9,.5]],'flow')+k.tube([5.5,1.9,.5],[7.6,1.9,.5],7)+rack(k,7.6,1.5,2.6)+[0,1,2,3].map(i=>k.box(1.7+i*1.1,4,0,.9,1.1,.9)+k.cyl(1.95+i*1.1,4.5,.9,.1,.15)+k.cyl(2.35+i*1.1,4.5,.9,.1,.15)).join('')+k.line([[3.75,4,.4],[3.75,1.9,.4]],'flow'),
  /* a fuel cell stack: gas on one side of each plate, air on the other, no flame */
  'fuelcell':k=>k.plate(8.4,5.6)+k.box(1.6,1.2,0,.3,2.6,2.8)+[0,1,2,3,4,5,6,7].map(i=>k.panel(2.2+i*.5,1.3,.15,2.4,2.5,'x',i%2?'t':'s2')).join('')+k.box(6,1.2,0,.3,2.6,2.8)+k.line([[.2,3.2,.6],[1.6,3.2,.6]],'flow')+k.line([[.2,1.8,2.2],[1.6,1.8,2.2]],'d')+k.curve([6.3,2.5,2.4],[8,2.5,1.2],-.4,'flow'),
  /* the same rack at 54 volts and at 800: a slab of copper or a strip */
  'dc800':k=>k.plate(9.6,5.4)+[[.8,16],[5.4,3]].map(q=>k.box(q[0],1.2,0,2.2,1.5,4)+k.rowsY(q[0],2.7,0,2.2,4,8)+k.tube([q[0]+3,2.2,.2],[q[0]+3,2.2,3.8],q[1])+[.8,1.8,2.8].map(z=>k.line([[q[0]+2.2,2.2,z],[q[0]+3,2.2,z]])).join('')).join(''),
  /* the refrigeration loop: evaporator, compressor, condenser, valve */
  'chiller':k=>k.plate(9,6.6)+k.box(1.2,.8,0,5.4,1.5,1.2)+k.slotsY(1.4,2.3,.3,5,.6,9)+k.box(1.2,4.2,0,5.4,1.5,1.2)+k.slotsY(1.4,5.7,.3,5,.6,9)+k.cyl(7.6,3.3,0,.75,1.5)+k.ellipse(7.6,3.3,1.5,.4,'s1')+k.line([[6.6,1.5,.7],[7.6,1.5,.7],[7.6,2.5,.7]],'flow')+k.line([[7.6,4.1,.7],[7.6,5,.7],[6.6,5,.7]],'flow')+k.line([[1.2,5,.7],[.6,5,.7],[.6,1.5,.7],[1.2,1.5,.7]],'d')+k.pyramid(.3,3,.6,.9),
  /* a cooling tower: warm water falls through rising air and a little of it leaves as vapour */
  'evaptower':k=>k.plate(7.6,6.4)+k.box(1.2,1,0,4.6,4,.5)+k.box(1.4,1.2,.5,4.2,3.6,2.5,'glass')+[0,1,2,3,4,5].map(i=>k.line([[1.8+i*.7,3.2,2.7],[1.8+i*.7,3.2,.6]],'d')).join('')+k.box(1.2,1,3,4.6,4,.35)+k.cyl(3.5,3,3.35,1.4,.5)+k.ellipse(3.5,3,3.86,1.1,'s1')+k.line([[2.6,3,3.88],[4.4,3,3.88]])+k.line([[3.5,2.1,3.88],[3.5,3.9,3.88]])+[-.6,0,.6].map(d=>k.curve([3.5+d,3,4],[3.9+d,2.7,5.8],-.3,'flow')).join('')+k.tube([5.8,3.6,.25],[7.4,3.6,.25],7),
  /* flotation: bubbles carry the wanted mineral to the top, the rest sinks */
  'flotation':k=>k.plate(7,6)+k.lathe(3,3,[[0,1.8],[2.6,2]],'glass')+Array.from({length:14},(_,i)=>{const a=i*2.4,r=.3+(i*.37%1.3);return k.ball(3+r*Math.cos(a),3+r*Math.sin(a),.4+(i*.618%1)*2,.15,i%3?'glass':'wf');}).join('')+k.line([[3,3,4.6],[3,3,.5]])+k.box(2.4,2.8,.4,1.2,.4,.15)+k.ellipse(3,3,2.6,1.9,'t')+Array.from({length:12},(_,i)=>k.ball(3+1.5*Math.cos(i*2.4)*(i%4+1)/4,3+1.5*Math.sin(i*2.4)*(i%4+1)/4,2.75,.24,i%2?'s1':'wf')).join('')+k.curve([4.7,3.6,2.7],[6.2,4.6,.3],-.3,'flow'),
  /* lithium from brine: ponds that take a year, and a column that takes hours */
  'brine':k=>k.plate(9.6,6)+grid2(3,3).map(q=>k.box(.4+q[0]*1.6,.6+q[1]*1.65,0,1.45,1.5,.2)+k.face([[.55+q[0]*1.6,.75+q[1]*1.65,.21],[1.7+q[0]*1.6,.75+q[1]*1.65,.21],[1.7+q[0]*1.6,1.95+q[1]*1.65,.21],[.55+q[0]*1.6,1.95+q[1]*1.65,.21]],q[0]===2?'wf':'glass')).join('')+[0,1].map(i=>k.cyl(6.7+i*1.6,2.2,0,.6,3.4)+[.8,1.6,2.4].map(z=>k.arc(6.7+i*1.6,2.2,z,.6)).join('')).join('')+k.curve([7.3,2.2,3],[7.9,2.2,.6],-.4,'flow')+k.box(7.3,4.3,0,.8,.8,.5,'wf'),
  /* electrorefining: copper dissolves off the thick plates and grows, pure, on the thin ones */
  'electrorefine':k=>k.plate(8.4,5.4)+k.box(.8,1,0,6.6,3,.2)+[0,1,2,3,4,5,6,7].map(i=>k.panel(1.3+i*.78,1.3,.3,2.4,2.1,'x',i%2?'t':'s2')+k.line([[1.3+i*.78,1,2.5],[1.3+i*.78,4,2.5]])).join('')+k.panel(.8,4,0,6.6,2.2,'y','glass')+k.panel(7.4,1,0,3,2.2,'x','glass')+k.curve([1.3,1,2.6],[6.8,1,2.6],-1.6,'w'),
  /* electrical steel: a coil of thin sheet, cut and stacked into a transformer core */
  'goes':k=>k.plate(9.4,5.4)+k.vcircle(2,2,1.6,1.5,'y','s2')+k.vcircle(2,3.3,1.6,1.5,'y','t')+[1.2,.9,.6].map(r=>k.vcircle(2,3.31,1.6,r,'y','l f')).join('')+k.line([[2,3.3,.1],[4.8,3.3,.1]],'flow')+[0,1,2,3,4,5].map(i=>{const y=1.2+i*.36;return k.box(5,y,0,.7,.24,3)+k.box(7.8,y,0,.7,.24,3)+k.box(5.7,y,0,2.1,.24,.7)+k.box(5,y,3,3.5,.24,.7);}).join(''),
  /* a magnet pressed from powder while a field holds every grain the same way */
  'sinter':k=>k.plate(8.4,5.6)+[0,1].map(i=>k.box(.6+i*4.2,1.2,0,1,2.8,2.6)+[.6,1.3,2].map(z=>k.line([[.6+i*4.2,4,z],[1.6+i*4.2,4,z]],'l f')).join('')).join('')+k.box(2.2,1.7,0,2,1.8,1.3)+[.35,.7,1.05].map(z=>k.line([[1.7,3.5,z],[4.6,3.5,z]],'flow')).join('')+k.box(2.5,2,2.4,1.4,1.2,1)+k.line([[3.2,2.6,2.3],[3.2,2.6,1.4]],'d')+k.box(6.6,2.2,0,1.2,1.2,.6,'wf'),
  /* a turbine blade grown as one crystal, picked by a spiral at its foot */
  'blade':k=>k.plate(6.6,5.4)+k.cyl(3,2.6,0,1.3,.3)+k.curve([3.4,2.6,.3],[2.6,2.6,.8],.1,'l')+k.curve([2.6,2.6,.8],[3.4,2.6,1.2],.1,'l')+k.curve([3.4,2.6,1.2],[3,2.6,1.5],.1,'l')+k.box(2.2,2,1.5,1.7,1.2,.5)+k.face([[2.4,3.1,2],[3.7,2.3,2],[3.9,1.9,5.2],[2.9,2.5,5.2]],'s1')+k.face([[3.7,2.3,2],[3.9,2.1,2],[4.1,1.8,5.2],[3.9,1.9,5.2]],'s2')+[0,1,2,3,4,5].map(i=>k.ball(2.95+i*.05,2.72-i*.03,2.5+i*.45,.06,'wf')).join('')+k.line([[5.2,3.6,5],[5.2,3.6,.4]],'d'),
  /* a glass rod softened in a furnace and drawn into kilometres of thread */
  'fibredraw':k=>k.plate(6.6,5.6)+k.lathe(2.6,2.4,[[4.6,.12],[4.9,.55],[6.6,.55]])+k.cyl(2.6,2.4,4,1,.7,'glass')+k.line([[2.6,2.4,4.6],[2.6,2.4,1.2]],'flow')+k.box(2.2,2,2.4,.8,.8,.3)+k.curve([2.6,2.4,1.2],[4.4,3.4,1.5],.5,'flow')+k.vcircle(4.4,2.9,1,.95,'y','s2')+k.vcircle(4.4,3.7,1,.95,'y','t')+k.vcircle(4.4,3.71,1,.3,'y','s2')+k.line([[1.2,1.4,0],[1.2,1.4,6.4]])+k.line([[1.2,1.4,4.3],[1.8,2,4.3]]),
  /* a photomask: the pattern in metal on glass, a thin film keeping dust out of focus */
  'mask':k=>k.plate(7.4,7)+k.box(1,.8,0,4.8,4.8,.12)+[0,1,2,3].flatMap(i=>[0,1,2,3].map(j=>k.box(1.3+i*1.1,1.1+j*1.1,.12,.5,.5,.02,'wf'))).join('')+k.face([[.8,.6,2.2],[6.2,.6,2.2],[6.2,6,2.2],[.8,6,2.2]],'glass')+k.box(.8,.6,3,5.4,5.4,.22,'glass')+[[1.3,1.1,1.6,.5],[3.4,1.1,.5,2.2],[1.3,2.2,.5,2.8],[2.4,3.8,2.4,.5],[4.6,1.8,.6,1.6]].map(q=>k.box(q[0],q[1],3.22,q[2],q[3],.06,'t')).join('')+[[1,.8],[5.8,5.6]].map(q=>k.line([[q[0],q[1],3],[q[0],q[1],.2]],'d')).join(''),
  /* polishing: the wafer pressed face down on a turning pad, slurry between */
  'cmp':k=>k.plate(8,7)+k.cyl(3.8,3.6,0,3.2,.5)+k.ellipse(3.8,3.6,.51,2.6,'l f')+k.ellipse(3.8,3.6,.51,1.6,'l f')+k.cyl(4.6,4.2,.55,1.35,.12,'wf')+k.cyl(4.6,4.2,.7,1.4,.7)+k.cyl(4.6,4.2,1.4,.3,1.6)+k.ellipse(4.6,4.2,2.2,.8,'flow')+k.line([[1.2,1.6,2.6],[2.6,2.8,2.4]])+k.line([[2.6,2.8,2.4],[2.6,2.8,.6]],'d'),
  /* implanting: ions bent by a magnet, then fired into the silicon */
  'implant':k=>k.plate(9.4,6.4)+k.box(.5,.8,0,1.2,1.2,1.2)+k.line([[1.7,1.4,.8],[5.4,1.4,.8]],'flow')+k.box(5.2,.7,0,2.2,1.8,.4)+k.box(5.2,.7,1.3,2.2,1.8,.4)+k.line([[5.4,1.4,.8],[6.4,2,.8],[6.4,4.8,.8]],'flow')+k.box(5.7,3,.3,1.4,.5,1.1,'glass')+k.vcircle(6.4,5.2,1.1,1.1,'y','t')+[[6,1.3],[6.7,.9],[6.4,1.6],[5.9,.7]].map(q=>k.ball(q[0],5.25,q[1],.08,'wf')).join(''),
  /* an electron column over a wafer, finding the one die that is wrong */
  'inspect':k=>k.plate(7.6,7)+k.cyl(3.6,3.6,0,2.8,.14)+grid2(5,5).map(q=>{const x=1.75+q[0]*.76,y=1.75+q[1]*.76;return Math.hypot(x+.33-3.6,y+.33-3.6)<2.3?k.box(x,y,.14,.64,.64,.05,q[0]===3&&q[1]===3?'wf':'t'):'';}).join('')+k.line([[4.3,4.3,2.4],[4.3,4.3,.2]],'flow')+k.lathe(4.3,4.3,[[2.2,.2],[2.8,.7],[5,.7]])+k.arc(4.3,4.3,3.5,.7)+k.arc(4.3,4.3,4.2,.7)+k.curve([4.3,4.3,.4],[6.4,3.6,2.4],-.3,'d')+k.box(6.1,3.2,2.3,.7,.7,.5),
  /* signal wires above the transistors, power brought in from underneath */
  'backside':k=>k.plate(7.4,6)+[1.2,2.6,4].map(y=>k.box(1,y,0,5.4,.8,.5,'t')).join('')+[1.6,3.4,5.2].map(x=>k.cyl(x,3,.5,.12,.9)).join('')+k.box(1,1,1.4,5.4,4,.25)+[0,1,2,3,4].map(i=>k.box(1.3+i*1.05,1.4,1.65,.6,3.2,.35)).join('')+k.box(1,1,2.6,5.4,4,.08,'glass')+[0,1,2,3,4,5].map(i=>k.line([[1,1.4+i*.6,2.72],[6.4,1.4+i*.6,2.72]],'w')).join('')+[0,1,2,3,4,5].map(i=>k.line([[1.5+i*.9,1,3.5],[1.5+i*.9,5,3.5]],'w')).join('')+k.line([[.2,3,.2],[1,3,.2]],'flow'),
  /* 3D NAND: hundreds of storeys, a staircase to reach each, holes drilled through all */
  'nand':k=>k.plate(8.6,5.6)+Array.from({length:12},(_,i)=>k.box(.8,1,i*.27,7-i*.27,3.4,.18)).join('')+grid2(4,4).map(q=>k.ellipse(1.3+q[0]*.75,1.45+q[1]*.8,3.16,.18,'wf')).join('')+[0,2,4,6,8,10].map(i=>k.line([[7.65-i*.27,2.7,i*.27+.2],[7.65-i*.27,2.7,3.9]],'w')).join(''),
  /* hybrid bonding: copper pad to copper pad, no solder, two chips made one */
  'hybrid':k=>k.plate(7.4,6.6)+k.box(1,1,0,5.2,4.6,.6)+grid2(8,7).map(q=>k.ellipse(1.4+q[0]*.62,1.4+q[1]*.62,.61,.17,'wf')).join('')+k.box(1,1,2.6,5.2,4.6,.6,'glass')+[[1.4,5.12],[3.88,5.12],[5.74,5.12],[5.74,3.26],[5.74,1.4]].map(q=>k.line([[q[0],q[1],2.6],[q[0],q[1],.65]],'d')).join(''),
  /* a probe card: a needle for every pad, before anything is cut */
  'probe':k=>k.plate(7.4,7)+k.cyl(3.5,3.5,0,2.9,.14)+grid2(5,5).map(q=>{const x=1.65+q[0]*.76,y=1.65+q[1]*.76;return Math.hypot(x+.33-3.5,y+.33-3.5)<2.4?k.box(x,y,.14,.64,.64,.04):'';}).join('')+grid2(4,4).map(q=>k.line([[2.6+q[0]*.55,2.6+q[1]*.55,2.6],[2.9+q[0]*.35,2.9+q[1]*.35,.25]],'w')).join('')+k.cyl(3.5,3.5,2.6,1.8,.3)+k.cyl(3.5,3.5,2.9,1,.7)+k.curve([3.5,3.5,3.6],[6.8,2.4,4.2],-.6,'w'),
  /* chiplets: small good dies joined into one large processor */
  'chiplets':k=>k.plate(8,6.6)+k.box(.8,.8,0,6.2,4.8,.22)+k.box(2.8,1.2,.22,2.2,4,.35,'t')+[[1.1,1.2],[1.1,2.6],[1.1,4],[5.2,1.2],[5.2,2.6],[5.2,4]].map(q=>k.box(q[0],q[1],.22,1.4,1.2,.35)+k.line([[q[0]<3?2.5:5,q[1]+.6,.58],[q[0]<3?2.8:5.2,q[1]+.6,.58]],'flow')).join(''),
  /* one chip the size of the whole wafer, next to an ordinary one */
  'waferscale':k=>k.plate(10,7)+k.cyl(3.7,3.5,0,3.1,.12,'back')+k.box(1.6,1.4,.12,4.2,4.2,.2)+grid2(7,7).map(q=>k.box(1.68+q[0]*.6,1.48+q[1]*.6,.32,.5,.5,.06)).join('')+chip(k,7.9,4.4,1.1,1.1),
  /* the storage shelf: flash drives in a row, wide lanes to the accelerators */
  'flash':k=>k.plate(9,5.6)+k.box(.6,1,0,4,3.2,.2)+[0,1,2,3,4,5,6,7].map(i=>k.box(.8+i*.47,1.2,.2,.3,2.8,1.5)).join('')+[0,1,2,3].map(i=>k.line([[4.6,1.5+i*.75,.2],[6.4,1.5+i*.75,.2]],'flow')).join('')+chip(k,6.4,1.1,1.5,1.5)+chip(k,6.4,2.8,1.5,1.5),
  /* a fat tree: every machine has as many roads up as it has down */
  'fattree':k=>k.plate(10,6)+grid2(8,1).map(q=>k.box(.5+q[0]*1.15,3.8,0,.8,.8,.8)).join('')+[0,1,2,3].map(i=>[0,1].map(j=>k.line([[.9+(i*2+j)*1.15,3.9,.8],[1.45+i*2.3,2.6,2]],'w')).join('')+[0,1].map(j=>k.line([[1.45+i*2.3,2.5,2.4],[3.2+j*3.6,1.4,4]],'w')).join('')).join('')+[0,1,2,3].map(i=>k.box(.9+i*2.3,2.2,2,1.1,.7,.35)).join('')+[0,1].map(j=>k.box(2.4+j*3.6,1,4,1.6,.8,.4,'t')).join(''),
  /* co-packaged optics: the light starts beside the switch chip, not at the edge of the box */
  'cpo':k=>k.plate(8.4,8)+k.box(1.2,1,0,5.8,5.8,.22)+k.box(3,2.8,.22,2.2,2.2,.35,'t')+[0,1,2].flatMap(i=>[[2.4+i*1.2,1.3,0,-1],[1.5,2.4+i*1.1,-1,0],[2.4+i*1.2,5.7,0,1],[6,2.4+i*1.1,1,0]]).sort((a,b)=>a[0]+a[1]-b[0]-b[1]).map(q=>k.line([[q[0]+.4,q[1]+.4,.4],[q[0]+.4+q[2]*2,q[1]+.4+q[3]*2,.4]],'flow')+k.box(q[0],q[1],.22,.8,.8,.25)).join(''),
  /* power from straight underneath: a thousand amps with only millimetres to travel */
  'vpd':k=>k.plate(8,6.4)+grid2(3,3).map(q=>k.box(1.4+q[0]*1.6,.9+q[1]*1.4,0,1.2,1,.7)+k.line([[2+q[0]*1.6,1.4+q[1]*1.4,.7],[2+q[0]*1.6,1.4+q[1]*1.4,1.7]],'flow')).join('')+k.box(.8,.6,1.7,6,4.8,.22,'glass')+k.box(2,1.4,1.92,3.4,3,.25)+k.box(2.5,1.9,2.17,2.4,2,.3,'t'),
  /* a rack that is one computer: trays of processors, switches between, one spine behind */
  'rackscale':k=>k.plate(8.6,5.6)+k.box(.8,1,0,2.8,2,5)+Array.from({length:12},(_,i)=>k.slotsY(.9,3,.2+i*.4,2.6,.26,i>4&&i<7?1:4,i>4&&i<7?'wf':'t')).join('')+Array.from({length:7},(_,i)=>k.line([[3.6,1.3+i*.24,.3],[3.6,1.3+i*.24,4.7]],'w')).join('')+k.box(5.2,2.2,0,2.4,2.4,.16)+[[5.4,2.4],[6.5,2.4],[5.4,3.5],[6.5,3.5]].map(q=>k.box(q[0],q[1],.16,.9,.9,.22)).join('')+k.line([[3.6,2.8,1],[5.2,3.2,.2]],'d'),
  /* contained aisles: cold air in the front, hot air kept to a lane of its own */
  'aisle':k=>k.plate(9,7)+racks(k,1.4,.9,6,2.2)+k.face([[1.4,1.7,2.2],[7.7,1.7,2.2],[7.7,3.6,2.2],[1.4,3.6,2.2]],'glass')+[0,1,2,3,4].map(i=>k.curve([2+i*1.25,2.6,.4],[2.1+i*1.25,2.6,3.8],-.1,'d')).join('')+k.panel(7.7,1.7,0,1.9,2.2,'x','glass')+racks(k,1.4,3.6,6,2.2)+[0,1,2,3,4,5].map(i=>k.line([[1.8+i*1.05,6.4,.4],[1.8+i*1.05,4.5,.4]],'flow')).join(''),
  /* a coolant unit: two loops that trade heat through a plate and never mix */
  'cdu':k=>k.plate(10,5.6)+k.box(3.8,1.2,0,2,2.4,3)+[0,1,2,3,4].map(i=>k.line([[4.1+i*.35,3.6,.4],[4.1+i*.35,3.6,2.6]],'l f')).join('')+k.tube([.2,1.8,2.2],[3.8,1.8,2.2],7)+k.tube([.2,3,.6],[3.8,3,.6],7)+k.tube([5.8,1.8,2.2],[7.8,1.8,2.2],4)+k.tube([5.8,3,.6],[7.8,3,.6],4)+k.box(7.8,1.2,0,1.6,2.4,3.2)+k.rowsY(7.8,3.6,0,1.6,3.2,7),
  /* two full paths to every rack; either can carry it alone */
  'redundant':k=>k.plate(10,6)+[.8,3.8].map((y,i)=>xfmr(k,.5,y,.85)+k.line([[2.1,y+.5,.2],[3.6,y+.5,.2]],i?'d':'flow')+k.box(3.6,y,0,1.3,1.1,1.7)+k.slotsY(3.7,y+1.1,.9,1.1,.5,2)+k.line([[4.9,y+.5,.2],[6.2,y+.5,.2],[6.9,i?3.4:2.2,.2]],i?'d':'flow')).join('')+racks(k,6.9,2.2,2,3),
  /* a hall delivered in finished pieces */
  'prefab':k=>k.plate(9,7)+k.box(.6,.9,0,3.6,2,1.7)+k.slotsY(.8,2.9,.35,3.2,.9,5)+k.box(4.4,.9,0,3.6,2,1.7)+k.slotsY(4.6,2.9,.35,3.2,.9,5)+k.box(2.5,4.4,3,3.6,2,1.7)+k.slotsY(2.7,6.4,3.35,3.2,.9,5)+[[2.5,4.4],[6.1,4.4],[6.1,6.4],[2.5,6.4]].map(q=>k.line([[q[0],q[1],4.7],[4.3,5.4,6.6]],'w')).join('')+k.line([[4.3,6.4,2.9],[4.3,6.4,.1]],'d')+k.face([[2.5,4.4,.02],[6.1,4.4,.02],[6.1,6.4,.02],[2.5,6.4,.02]],'pl'),
  /* one accelerator cut into sealed slices for several tenants */
  'slices':k=>k.plate(8,6)+k.box(1,1,0,5.6,3.8,.2)+[0,1,2,3].map(i=>k.box(1.2+i*1.32,1.2,.2,1.1,3.4,.5,i===1?'t':'')+k.box(1.2+i*1.32,1.2,.7,1.1,3.4,1,'glass')+k.box(1.5+i*1.32,2.3,.7,.5,.9,.4,i===3?'back d':'wf')).join(''),
  /* a hall that eases off when the grid is short: training slows, batteries lend */
  'flex':k=>k.plate(10.4,6)+k.pylon(1.1,2.4,4)+k.curve([1.1,3.4,2.9],[3,3.2,1.2],.3,'flow')+k.box(3,1.2,0,3.4,2.6,1.7)+k.slotsY(3.2,3.8,.4,3,.9,6)+k.box(3.1,4.6,0,1.4,.9,.8)+k.box(4.7,4.6,0,1.4,.9,.8)+[2.6,2.6,1.1,1.1,2.6].map((h,i)=>k.box(7.1+i*.62,1.6,0,.5,.8,h,i>1&&i<4?'t':'')).join('')+k.line([[7.1,2.4,2.6],[10.1,2.4,2.6]],'d'),
  /* a table stored by column: read the two you need, skip the rest */
  'columns':k=>k.plate(8.6,6)+[0,1,2,3,4,5].map(i=>[0,1,2].map(j=>k.box(.7+i*1.2,.9+j*1.5,0,.9,1.35,i===1||i===4?1.6:.5,i===1||i===4?'t':'back')).join('')).join('')+[1,4].map(i=>k.line([[1.15+i*1.2,3.1,1.7],[1.15+i*1.2,3.1,3.2]],'flow')).join(''),
  /* an ordered log: writers add at one end, each reader keeps its own place */
  'log':k=>k.plate(11,5.2)+Array.from({length:9},(_,i)=>k.box(.6+i*1.05,1.8,0,.9,1,.7,i===0?'wf':'')).join('')+k.line([[.8,.5,1.6],[1,1.7,.9]],'flow')+[[2,'flow'],[5,'flow'],[8,'d']].map(q=>k.box(.75+q[0]*1.05,3.9,0,.6,.6,.6)+k.line([[1.05+q[0]*1.05,3.9,.4],[1.05+q[0]*1.05,2.8,.5]],q[1])).join(''),
  /* words cut into pieces, each piece a number the model knows */
  'tokens':k=>k.plate(9.6,5.6)+k.box(.6,.9,0,8.2,1.2,.3)+[1.5,2.4,4.6,5.5,7.6].map(x=>k.line([[x,.9,.31],[x,2.1,.31]],'d')).join('')+[[.6,.8],[1.7,.6],[2.6,2],[4.9,.6],[5.8,1.7],[7.8,.9]].map((q,i)=>k.line([[q[0]+q[1]/2,2.2,.1],[q[0]+q[1]/2,3.2,.1]],'flow')+k.box(q[0],3.3,0,q[1],1.1,.9,i%2?'t':'')).join(''),
  /* meaning as position: like things land close together */
  'embed':k=>k.plate(7,7)+k.box(.8,.8,0,5.2,5.2,4.2,'glass')+[[2,2,3,4],[4.7,2.2,1.3,5],[2.6,4.8,1.2,4],[4.9,4.6,3.2,3]].map((c,j)=>Array.from({length:c[3]},(_,i)=>k.ball(c[0]+.42*Math.cos(i*2.3),c[1]+.42*Math.sin(i*2.3),c[2]+(i%3-1)*.3,.16,j===1?'wf':'t')).join('')).join('')+k.line([[2,2,3],[4.7,2.2,1.3]],'d'),
  /* a person compares two answers and says which is better */
  'label':k=>k.plate(8.6,6)+humanoid(k,1.7,3.4,0,1.7)+windowAt(k,3.6,1.6,.5,2,2.2,3)+windowAt(k,6,1.6,.5,2,2.2,3)+k.ball(7,1.7,3.3,.3,'wf')+k.line([[2.6,3.8,1.9],[5.9,2.2,1.6]],'flow')+k.box(6.2,4.2,0,1.2,1.2,.6),
  /* made data: a model writes examples, a checker keeps only the ones that hold */
  'synth':k=>k.plate(10.6,5)+k.box(.6,1.4,0,1.6,1.6,1.6)+k.vcircle(1.4,3.01,.9,.4,'y','t')+[0,1,2,3].map(i=>k.box(2.8+i*.8,2,0,.5,.6,.3,i%2?'back d':'')).join('')+k.box(6,1.2,0,.3,2.2,2.2)+k.box(6,1.2,2.2,.3,2.2,.3)+k.panel(6.31,1.6,.2,1.4,1.6,'x','glass')+k.line([[6.6,2.3,.3],[7.8,2.3,.3]],'flow')+sheets(k,8,1.7,8)+k.curve([5.9,3.2,.3],[4.8,4.4,.1],-.3,'d'),
  /* mixture of experts: a router wakes two specialists, the rest stay asleep */
  'moe':k=>k.plate(10.6,7.4)+k.box(.5,2.6,0,.7,.7,.7,'wf')+k.line([[1.2,2.95,.35],[2.2,2.95,.35]],'flow')+k.lathe(2.8,2.95,[[0,.6],[.9,.6]])+[0,1,2,3,4,5,6,7].map(i=>{const x=5.2+(i%2)*2.8,y=.5+(i>>1)*1.75,on=i===2||i===5;return k.line([[3.4,2.95,.6],[x,y+.5,.5]],on?'flow':'d')+k.box(x,y,0,1.2,1,on?1.1:.4,on?'t':'back');}).join(''),
  /* from noise to picture, a little cleaner at each step */
  'diffuse':k=>k.plate(11,4.8)+[0,1,2,3].map(b=>k.box(.5+b*2.65,1,0,2.1,2.4,.15)+grid2(5,5).map((q,i)=>{const n=1-b/3,inr=Math.hypot(q[0]-2,q[1]-2)<1.6;return k.box(.65+b*2.65+q[0]*.37,1.15+q[1]*.43,.15,.3,.35,.08+n*((i*7%5)*.2)+(1-n)*(inr?.7:0),(n>.5?i%3===0:inr)?'t':'');}).join('')+(b<3?k.line([[2.65+b*2.65,2.2,.05],[3.1+b*2.65,2.2,.05]],'flow'):'')).join(''),
  /* thinking longer: many lines of attack, one that checks out */
  'think':k=>k.plate(9.6,7.4)+k.box(.5,2.8,0,.9,.9,.9)+[.5,2.2,3.9,5.6].map((y,i)=>{const g=i===2;return k.line([[1.4,3.25,.4],[2.4,y+.3,.4]],g?'flow':'d')+[0,1,2,3].slice(0,g?4:2+i%2).map(j=>k.box(2.5+j*1.3,y,0,.8,.7,g?.6:.25,g?'t':'back')+(j?k.line([[2.1+j*1.3-.1,y+.35,.25],[2.5+j*1.3,y+.35,.25]],g?'flow':'d'):'')).join('');}).join('')+k.line([[7.2,4.25,.3],[8,4.25,.3]],'flow')+k.cyl(8.5,4.25,0,.5,.6,'wf'),
  /* a large model teaches a small one its answers */
  'distil':k=>k.plate(9.4,5.6)+k.box(.6,.9,0,3.2,3.2,3.2)+[1,2].map(i=>k.line([[.6+i*1.07,4.1,0],[.6+i*1.07,4.1,3.2]],'l f')+k.line([[.6,4.1,i*1.07],[3.8,4.1,i*1.07]],'l f')).join('')+[.8,1.4,2].map((z,i)=>k.curve([3.8,2.5,z],[6.6,2.6,.4+i*.3],-.3,'flow')).join('')+k.box(6.6,2,0,1.3,1.3,1.3,'t'),
  /* the same curve kept in fine steps or in coarse ones */
  'quant':k=>k.plate(10.6,4.6)+[16,4].map((n,b)=>Array.from({length:n},(_,i)=>{const w=4.4/n,t=(i+.5)/n;return k.box(.6+b*5+i*w,1.2,0,w,1.6,.4+2.4*Math.sin(t*Math.PI),b?'t':'');}).join('')).join(''),
  /* seats refilled the moment they empty: no request waits for the slowest */
  'batch':k=>k.plate(9.6,5.8)+[0,1,2,3].map(r=>{const c=[[0,3],[3,4],[7,2]].map(q=>[(q[0]+r*2)%9,q[1]]);return k.box(.5,.7+r*1.2,0,8.4,.95,.1,'pl')+[[.5,[2.6,1.2,3.6,1.9][r]],[.5+[2.7,1.3,3.7,2][r],[3.4,4.2,2,2.8][r]],[.6+[6.1,5.5,5.7,4.8][r],[2.1,2.8,2.6,3.5][r]]].map((q,i)=>k.box(q[0],.8+r*1.2,.1,q[1],.75,.45,i%2?'t':'')).join('');}).join('')+k.line([[6.6,.3,.02],[6.6,5.6,.02]],'d'),
  /* one socket for many tools */
  'tools':k=>k.plate(9,7)+k.box(3.4,2.6,0,1.8,1.8,1.4)+k.vcircle(3.95,4.41,.9,.15,'y','t')+k.vcircle(4.6,4.41,.9,.15,'y','t')+[[4.3,2.6,4.3,1.6],[3.4,3.5,2.2,3.5],[5.2,3.5,6.4,3.5],[4.3,4.4,4.3,5.4]].map(q=>k.line([[q[0],q[1],.4],[q[2],q[3],.4]],'flow')).join('')+db(k,4.3,.9,1)+sheets(k,1.1,2.9,6)+k.box(6.5,3,0,1.4,1.1,.9)+k.slotsY(6.6,4.1,.25,1.2,.4,3)+k.box(3.7,5.5,0,1.3,.9,.1)+k.panel(3.7,5.5,.1,1.3,.9,'y','t'),
  /* work that survives a crash: it restarts from the last step written down */
  'durable':k=>k.plate(10.4,5.4)+[0,1,2,3,4].map(i=>k.box(.6+i*1.9,1.2,0,1.1,1.1,1,i===3?'back d':i===4?'glass':'')+(i<4?k.line([[1.7+i*1.9,1.75,.4],[2.5+i*1.9,1.75,.4]],i<2?'flow':'d'):'')+(i<3?k.line([[1.15+i*1.9,2.3,.2],[1.15+i*1.9,3.6,.2]],'w')+k.cyl(1.15+i*1.9,3.9,0,.42,.35,'wf'):'')).join('')+k.curve([5.3,3.9,.4],[6.9,2.4,.5],-.9,'flow'),
  /* one lead agent, several helpers, each with its own small job */
  'crew':k=>k.plate(9,6.6)+k.box(3.6,.8,0,1.6,1.6,1.7,'t')+k.line([[4.4,1.6,1.7],[4.4,1.6,2.3]])+k.ball(4.4,1.6,2.4,.14,'wf')+[0,1,2,3].map(i=>k.line([[4.4,2.4,.4],[1.3+i*2.05,4.2,.4]],i%2?'flow':'d')+k.box(.8+i*2.05,4.2,0,1,1,1)+k.vcircle(1.1+i*2.05,5.21,.6,.1,'y','t')+k.vcircle(1.5+i*2.05,5.21,.6,.1,'y','t')).join(''),
  /* the agent at a screen made for people: it looks, moves the pointer, clicks */
  'screen':k=>k.plate(8,5.6)+windowAt(k,1,1.4,.5,4.6,3.2,5)+k.box(2.9,1.2,0,.8,.8,.5)+k.box(1.6,2.6,.0,3.4,1.1,.12)+k.panel(3.4,1.42,1,1.2,.5,'y','wf')+k.face([[4.3,1.5,1.3],[4.3,1.5,.55],[4.5,1.5,.75],[4.8,1.5,.65]],'t')+k.box(6.2,2.2,0,1,1,1)+k.curve([6.2,2.6,.9],[4.7,1.6,.9],-.5,'flow'),
  /* a badge of its own, opening only the doors the job needs */
  'badge':k=>k.plate(9.6,5.4)+k.box(.7,2,0,1.2,1.2,1.3)+k.box(.95,3.21,.35,.7,.05,.5,'wf')+[0,1,2,3].map(i=>{const ok=i===1;return k.box(4.4,.6+i*1.15,0,.25,.95,2,ok?'glass':'')+(ok?'':k.ball(4.7,1.1+i*1.15,1,.13,'wf'))+k.box(6.6,.65+i*1.15,0,1.3,.85,.8,ok?'t':'back');}).join('')+k.line([[1.9,2.5,.5],[4.4,2.2,.5]],'flow')+k.line([[4.65,2.2,.5],[6.6,2.2,.5]],'flow'),
  /* the last step waits for a person's hand */
  'approve':k=>k.plate(9.6,5.4)+k.box(.6,1.5,0,1.4,1.4,1.4)+k.line([[2,2.2,.5],[4,2.2,.5]],'flow')+k.box(4.1,1.1,0,.25,.25,2)+k.box(4.1,3.1,0,.25,.25,2)+k.box(4.1,1.2,1.2,.25,2,.18,'wf')+k.line([[4.4,2.2,.5],[7,2.2,.5]],'d')+k.box(7.1,1.5,0,1.6,1.4,1)+humanoid(k,5.6,4,0,1.4),
  /* coherent light: phase and strength both carry data, so sixteen signals instead of two */
  'coherent':k=>k.plate(10.4,6)+k.box(.5,1.8,0,1.4,1.6,.9)+k.tube([1.9,2.6,.45],[5,2.6,.45],5)+k.face([[5.4,.8,.05],[9.6,.8,.05],[9.6,5,.05],[5.4,5,.05]],'t')+k.line([[5.4,2.9,.06],[9.6,2.9,.06]],'l f')+k.line([[7.5,.8,.06],[7.5,5,.06]],'l f')+grid2(4,4).map(q=>k.ball(6+q[0]*1,1.4+q[1]*1,.2,.17,'wf')).join(''),
  /* a subsea cable: armour, copper, glass, and a repeater on the sea floor */
  'subsea':k=>k.box(0,0,-1.2,10,5,1.2,'pl')+k.face([[0,0,3.6],[10,0,3.6],[10,5,3.6],[0,5,3.6]],'glass')+k.tube([.3,3.2,.35],[9.7,3.2,.35],9)+k.tube([4,3.2,.35],[6,3.2,.35],18)+k.frustum(3,.9,3.4,4,1.4,.8,-.2)+k.box(5.6,1.2,4.2,.9,.8,.8)+k.curve([3.2,1.6,3.4],[.5,3.2,.4],.8,'w')+k.vcircle(9.7,3.2,.35,.3,'x','t')+k.vcircle(9.72,3.2,.35,.12,'x','wf'),
  /* a transceiver: laser, modulator and detector in a plug the size of a finger */
  'transceiver':k=>k.plate(9.4,5.4)+k.box(1.6,1.6,0,5.8,1.9,.25)+[0,1,2,3,4,5].map(i=>k.box(1.7,1.75+i*.28,.25,.6,.16,.05,'wf')).join('')+k.box(2.8,1.9,.25,1.2,1.2,.3)+[0,1,2,3].map(i=>k.box(4.5,1.75+i*.42,.25,.7,.28,.25,'t')+k.line([[5.2,1.89+i*.42,.4],[6.2,2.5,.4]],'flow')).join('')+k.box(6.2,2.1,.25,.6,.8,.35)+k.line([[7.4,2.5,.4],[9.2,2.5,.4]],'flow')+k.box(1.6,1.6,2,5.8,1.9,.7,'glass'),
  /* a switch made of mirrors: light goes in one port and out another, never becoming electricity */
  'mirrors':k=>k.plate(8.6,7)+[0,1,2].map(i=>k.box(.5,1.2+i*1.7,0,.9,.9,1)).join('')+grid2(1,3).map(q=>k.face([[4,1.2+q[1]*1.7,.2],[4.8,1.7+q[1]*1.7,.2],[4.8,1.7+q[1]*1.7,1.4],[4,1.2+q[1]*1.7,1.4]],'wf')).join('')+[[0,2],[1,0],[2,1]].map(q=>k.line([[1.4,1.65+q[0]*1.7,.6],[4.4,1.5+q[0]*1.7,.7],[7.1,1.65+q[1]*1.7,.6]],q[0]===1?'d':'flow')).join('')+[0,1,2].map(i=>k.box(7.1,1.2+i*1.7,0,.9,.9,1)).join(''),
  /* a duct in the ground: a drum of fibre, and air pushing the cable through */
  'conduit':k=>k.box(0,0,-1.8,10,3.6,1.8,'pl')+k.tube([.2,3.6,-.9],[9.8,3.6,-.9],14)+k.line([[.2,3.6,-.9],[6.4,3.6,-.9]],'flow')+k.ball(6.5,3.6,-.9,.16,'wf')+k.vcircle(1.7,1,1.2,1.1,'y','s2')+k.vcircle(1.7,2,1.2,1.1,'y','t')+k.vcircle(1.7,2.01,1.2,.3,'y','s2')+k.curve([2.8,2,1.2],[4,2.6,.3],.2,'flow')+k.box(3.8,2.2,0,.9,.8,.5)+k.box(5.4,.8,0,1.9,1.1,1)+k.slotsY(5.6,1.9,.25,1.5,.5,4)+k.curve([5.4,1.4,.5],[4.7,2.5,.4],.2,'w'),
  /* a network of one's own over a factory: small masts, every machine in reach */
  'private5g':k=>k.plate(10,7)+k.box(.6,.7,0,8.4,5.2,.1,'pl')+mast(k,1.4,1.5,3.8,false)+mast(k,8.2,1.5,3.8,false)+[1.4,8.2].map(x=>[.7,1.3,1.9].map(r=>k.ellipse(x,1.5,3.4,r,'d')).join('')).join('')+car(k,2,3.9,.6)+arm(k,5.6,3.2,0,.7,1.8)+drone(k,7.6,4.4,1.6,.7),
  /* a planetary roller screw: threaded rollers round a screw turn spin into a straight push */
  'rollerscrew':k=>k.plate(9,5)+shaft(k,.8,8,2.5,1.5,Array(19).fill(.42))+[[-.62,.5],[.62,.5],[0,-.8]].map(q=>shaft(k,3,5.6,2.5+q[0],1.5+q[1],Array(8).fill(.26),'t')).join('')+k.vcircle(5.9,2.5,1.5,1.25,'x','glass')+k.vcircle(2.8,2.5,1.5,1.25,'x','glass')+k.line([[2.8,2.5,2.75],[5.9,2.5,2.75]])+k.line([[2.8,3.75,1.5],[5.9,3.75,1.5]])+k.line([[6.4,4.2,.6],[8.4,4.2,.6]],'flow'),
  /* a hand: tendons down every finger, a sensor at every tip */
  'hand':k=>k.plate(7,6)+k.box(2.2,2,0,2.2,1.4,1.2)+k.box(2,2,1.2,2.6,1.2,1.7)+[0,1,2,3].map(i=>{const x=2.25+i*.68,h=[1.5,1.9,1.8,1.3][i];return k.tube([x,2.5,2.9],[x,2.6,2.9+h*.55],5.5)+k.tube([x,2.6,2.9+h*.55],[x,3.1,2.9+h],5)+k.ball(x,3.15,2.95+h,.15,'wf')+k.line([[x,3.2,1.4],[x,3.2,2.8]],'l f');}).join('')+k.tube([4.6,2.8,1.9],[5.3,3.4,2.4],5.5)+k.tube([5.3,3.4,2.4],[5.3,3.9,3.1],5)+k.ball(5.3,3.95,3.15,.15,'wf'),
  /* two eyes, one point: the shift between the two views gives the distance */
  'stereo':k=>k.plate(9.6,6)+[1.3,3.9].map(y=>k.box(.6,y,0,1.1,.9,.9)+k.vcircle(1.71,y+.45,.5,.28,'x','t')).join('')+k.box(.6,2.2,.3,.5,1.7,.3)+k.box(6.8,2.3,0,1.4,1.4,1.4)+k.ball(6.8,3,1,.16,'wf')+[1.75,4.35].map(y=>k.line([[1.75,y,.5],[6.8,3,1]],'flow')).join('')+k.line([[1.8,1.75,.02],[1.8,4.35,.02]],'d'),
  /* the inner ear: three axes of turn and push, and a ring that reads the joint's angle */
  'imu':k=>k.plate(9,5.6)+k.box(.9,1.5,0,2.2,2.2,.35)+k.box(1.4,2,.35,1.2,1.2,.5,'t')+[[[2,2.6,.9],[2,2.6,3.2]],[[2.6,2.6,.6],[4.4,2.6,.6]],[[2,3.2,.6],[2,5,.6]]].map(q=>k.line(q,'flow')).join('')+k.cyl(6.5,2.6,0,1.6,.3)+Array.from({length:24},(_,i)=>{const a=i*Math.PI/12;return k.line([[6.5+1.25*Math.cos(a),2.6+1.25*Math.sin(a),.31],[6.5+1.52*Math.cos(a),2.6+1.52*Math.sin(a),.31]]);}).join('')+k.cyl(6.5,2.6,.3,.4,1)+k.box(7.5,3.2,.3,.5,.5,.6,'wf'),
  /* the whole computer on one board: camera in, torque out */
  'soc':k=>k.plate(8.6,6)+k.box(1.6,1,0,4.8,3.6,.2)+k.box(3,1.9,.2,1.8,1.8,.3,'t')+[1.3,2.3,3.3].map(y=>k.box(5.3,y,.2,.7,.8,.25)).join('')+[1.3,2.3,3.3].map(y=>k.box(1.9,y,.2,.7,.8,.25)).join('')+Array.from({length:7},(_,i)=>k.box(3.05+i*.25,1.95,.5,.1,1.7,.7)).join('')+k.box(.2,2.3,0,.7,.7,.7)+k.vcircle(.55,3.01,.35,.2,'y','t')+k.line([[.9,2.7,.3],[1.6,2.7,.3]],'flow')+k.line([[6.4,2.7,.2],[7.2,2.7,.2]],'flow')+k.cyl(7.7,2.7,0,.5,.7),
  /* two circuits watch the same person; if either sees danger, or they disagree, it stops */
  'twochannel':k=>k.plate(9.6,6)+k.ellipse(2.2,3,.02,1.9,'d')+k.ellipse(2.2,3,.02,1.2,'t')+arm(k,2.2,3,0,.8,1.8)+[1.2,3.6].map(y=>k.box(5.4,y,0,1.2,1,.9)+k.line([[4,3,.4],[5.4,y+.5,.4]],'flow')+k.line([[6.6,y+.5,.4],[7.8,2.9,.4]],'flow')).join('')+k.cyl(8.3,2.9,0,.55,.5)+k.cyl(8.3,2.9,.5,.38,.35,'wf'),
  /* the same robot twice: one that may fall a million times, one that must not */
  'twin':k=>k.plate(9.4,6)+humanoid(k,6.7,3,0,1.7)+k.box(.7,.9,0,3.9,3.9,4.4,'glass')+[1,2,3].map(i=>k.line([[.7+i*.98,.9,.02],[.7+i*.98,4.8,.02]],'l f')+k.line([[.7,.9+i*.98,.02],[4.6,.9+i*.98,.02]],'l f')).join('')+humanoid(k,2.6,2.8,0,1.7)+k.curve([4.6,3.6,2.4],[5.9,3.3,2.2],-.5,'flow')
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
/* ── layer description: one figure per point of "the engineering that governs
   the layer", in HOWTO's order. Where a technology figure above already draws
   the same mechanism, it is that one. ──────────────────────────────────── */
const racks=(k,x,y,n,h,g)=>{let s='';for(let i=0;i<n;i++) s+=k.box(x+i*(g||1.05),y,0,.8,.8,h)+k.rowsY(x+i*(g||1.05),y+.8,0,.8,h,5); return s;};
const grid2=(a,b)=>{const o=[];for(let i=0;i<a;i++)for(let j=0;j<b;j++)o.push([i,j]); return o.sort((p,q)=>p[0]+p[1]-q[0]-q[1]);};
const windowAt=(k,x,y,z,w,h,n)=>k.panel(x,y,z,w,h,'y','s1')+k.panel(x,y,z+h-.35,w,.35,'y','t')+
  Array.from({length:n||3},(_,i)=>k.line([[x+.25,y,z+h-.75-i*.4],[x+w-(i%2?.9:.3),y,z+h-.75-i*.4]],'l f')).join('');
const HOWFIG={
1:[/* everything in comes out as heat: one thick cable in, equally thick warm air out */
   k=>k.plate(8.6,6)+k.tube([.1,3,.3],[2.4,3,.3],13)+racks(k,2.4,1.2,4,2.6)+racks(k,2.4,3.2,4,2.6)+
     [0,1,2,3].map(i=>[0,1].map(j=>{const x=2.8+i*1.05,y=1.6+j*2; return k.curve([x,y,2.7],[x+.1,y,4],.0,'d')+k.curve([x,y,4],[x+.6,y-.3,5.2],-.4,'flow');}).join('')).join('')+
     k.tube([6.6,3,.3],[8.5,3,.3],13),
   /* the same heat carried by air and by water: 3,500 times the volume, drawn to scale */
   k=>k.plate(9.4,6.4)+k.box(.6,.8,0,4.6,4.6,4.6,'glass')+
     [[1.2,2,3.8],[2.6,1.4,2.9],[3.9,3,3.6],[1.9,3.8,1.6],[3.2,4.4,2.4],[4.4,2.2,1.2],[2.4,2.6,.8],[1.3,4.6,3]].map(q=>k.curve(q,[q[0]+.7,q[1]-.1,q[2]+.1],-.18,'d')).join('')+
     k.line([[5.2,5.4,.02],[6.8,5.4,.02]],'d')+k.box(7.2,3,0,1.2,1.2,.12)+k.box(7.65,3.45,.12,.3,.3,.3,'t')+
     k.tube([7.8,.4,.2],[7.8,3,.2],4)+k.tube([7.8,4.2,.2],[7.8,6.2,.2],4),
   /* the same power at two voltages: low needs a fat hot cable, high goes far on a thin one */
   k=>k.plate(10,6.6)+k.tube([.3,4.8,.5],[9.7,4.8,.5],20)+[1.4,3,4.6,6.2,7.8].map(x=>k.curve([x,4.7,1.2],[x+.25,4.5,2.5],-.25,'d')).join('')+
     k.pylon(1.6,1.5,3.6)+k.pylon(8,1.5,3.6)+[.5,1.5,2.5].map(y=>k.curve([1.6,y,2.6],[8,y,2.6],.35)).join('')+k.curve([1.6,1.5,3.4],[8,1.5,3.4],.35,'flow'),
   /* the sun's day against a load that never stops: panels, batteries, and the flat line they must make */
   k=>k.plate(9,6.4)+k.panel(.5,.5,0,7.8,4.4,'y','s1 back')+k.line([[.9,.5,.5],[8,.5,.5]],'l f')+
     k.line(Array.from({length:25},(_,i)=>{const t=i/24; return [.9+7.1*t,.5,.5+3.4*Math.max(0,Math.sin((t-.22)/.56*Math.PI))*(t>.22&&t<.78?1:0)];}),'l')+
     k.line([[.9,.5,2],[8,.5,2]],'flow')+
     [0,1,2].map(i=>k.face([[.8+i*1.5,2.6,1.2],[2+i*1.5,2.6,1.2],[2+i*1.5,3.8,.3],[.8+i*1.5,3.8,.3]],'t')+[1,2].map(j=>k.line([[.8+i*1.5+j*.4,2.6,1.2],[.8+i*1.5+j*.4,3.8,.3]],'l f')).join('')+k.line([[.8+i*1.5,3.2,.75],[2+i*1.5,3.2,.75]],'l f')).join('')+
     [0,1,2,3].map(i=>k.box(5.6+i*.8,2.8,0,.6,1.4,1.2)+k.rowsY(5.6+i*.8,4.2,0,.6,1.2,3)).join('')+k.line([[5,3.4,.2],[5.6,3.4,.2]],'flow')+k.line([[1,5.2,.05],[8.4,5.2,.05]],'flow')],
2:[/* dilution: one wanted atom among many, then among few, then alone */
   k=>k.plate(9.6,5)+k.box(.4,.7,0,3.4,3.4,.2)+grid2(6,6).map(q=>k.ball(.75+q[0]*.54,1.05+q[1]*.54,.4,.17,q[0]===3&&q[1]===2?'wf':'s1')).join('')+
     k.line([[3.8,2.4,.2],[4.5,2.4,.2]],'flow')+k.box(4.6,1.4,0,2,2,.2)+grid2(3,3).map(q=>k.ball(5+q[0]*.58,1.8+q[1]*.58,.4,.19,q[0]===1&&q[1]===1?'wf':'s1')).join('')+
     k.line([[6.6,2.4,.2],[7.5,2.4,.2]],'flow')+k.box(7.6,1.9,0,1,1,.2)+k.ball(8.1,2.4,.52,.32,'wf'),
   /* fifteen neighbours, each a hair smaller than the last: nothing for a sieve to hold */
   k=>k.plate(10.6,5.4)+[[0,.9],[1,2.4],[2,3.9]].map(q=>[0,1,2,3,4].map(i=>{const j=q[0]*5+i, R=.56-j*.012; return k.box(.7+i*1.9,q[1]-.5,0,1.3,1.1,.16)+k.ball(1.35+i*1.9,q[1]+.05,.16+R,R,'s1')+k.ball(1.35+i*1.9,q[1]+.05,.16+R,.13,'wf')+
     (i<4?k.line([[2+i*1.9,q[1]+.05,.05],[2.6+i*1.9,q[1]+.05,.05]],'flow'):'');}).join('')).join(''),
   /* purity by the nine: each step cleaner than the last and far taller to climb */
   k=>k.plate(9.4,4.6)+[[4.2,0],[2.4,1],[1.3,3],[.7,5],[.35,9]].map((q,i)=>{const x=.5+i*1.75;
     return k.box(x,1.2,0,1.5,1.8,q[0])+[[.3,.4],[.8,.3],[1.2,.6],[.4,1],[.9,.9],[1.2,1.3],[.3,1.5],[.7,1.4],[.6,.7]].slice(0,q[1]).map(d=>k.ball(x+d[0],1.2+d[1],q[0]+.06,.075,'wf')).join('')+
       (i<4?k.line([[x+1.5,2.1,.1],[x+1.75,2.1,.1]],'flow'):'');}).join(''),
   /* the same atoms, disordered and in line: the arrangement is what is sold */
   k=>k.plate(9.2,5.4)+k.box(.4,.9,0,3.6,3.6,.5)+[[[.4,2.2],[1.6,1.9],[2.1,.9]],[[1.6,1.9],[2,3.2],[1.4,4.5]],[[2,3.2],[3.2,2.8],[4,3.4]],[[3.2,2.8],[2.9,1.5],[4,1.3]],[[.4,3.4],[2,3.2]]].map(a=>k.line(a.map(p=>[p[0],p[1],.5]),'l')).join('')+
     [[.8,1.3,.5,.3],[1.3,1.4,.2,.5],[2.4,1.3,.5,-.3],[3.4,2,.1,.6],[.8,2.8,.6,0],[2.3,2.2,.5,.4],[1,3.9,.3,-.5],[2.6,3.8,.6,.2],[3.3,4,-.4,.3]].map(q=>k.line([[q[0],q[1],.5],[q[0]+q[2],q[1]+q[3],.5]],'l f')).join('')+
     k.line([[4.1,2.7,.25],[5,2.7,.25]],'flow')+k.box(5.1,.9,0,3.6,3.6,.5)+[1,2,3,4,5,6].map(i=>k.line([[5.1,.9+i*.51,.5],[8.7,.9+i*.51,.5]],'l f')).join('')+
     grid2(5,5).map(q=>k.ball(5.45+q[0]*.72,1.25+q[1]*.72,.62,.12,'t')).join('')],
3:[/* the wider the lens, the steeper the cone and the finer the spot */
   k=>k.plate(9,5.6)+[[2,.75,.55],[6.3,1.75,.16]].map(q=>{const x=q[0],y=2.8; return k.ellipse(x,y,0,1.7,'pl')+k.ellipse(x,y,.02,q[2],'wf')+
     [-1,1].map(s=>k.line([[x+s*q[1]*.7,y-s*q[1]*.7,3],[x+s*q[2]*.7,y-s*q[2]*.7,.02]],'flow')).join('')+k.cyl(x,y,3,q[1],.22)+k.ellipse(x,y,3.22,q[1]*.6,'l f')+
     [-1,0,1].map(s=>k.line([[x+s*q[1]*.55,y-s*q[1]*.55,4.7],[x+s*q[1]*.55,y-s*q[1]*.55,3.25]],'d')).join('');}).join(''),
   /* a lens swallows this light, so only mirrors can carry it to the wafer */
   k=>k.plate(10,6)+k.line([[2.2,1.6,4.8],[2.2,1.6,2.6]],'flow')+k.cyl(2.2,1.6,2.1,1,.45,'glass')+k.ellipse(2.2,1.6,2.55,.5,'l f')+k.line([[2.2,1.6,2],[2.2,1.6,.1]],'d')+k.cyl(2.2,1.6,0,1.1,.12)+
     k.box(5,.8,3.6,1.5,1.2,.18)+k.box(7.9,2.4,1.6,1.5,1.2,.18)+k.cyl(6,4.4,0,1.2,.14)+k.ellipse(6,4.4,.14,.3,'wf')+
     k.line([[8.9,.8,2.2],[5.8,1.4,3.6],[8.6,3,1.8],[6,4.4,.15]],'flow'),
   /* a chip is a stack: pattern after pattern, each through its own mask */
   k=>k.plate(6.4,6.4)+[0,1,2,3,4,5].map(i=>{const z=i*.52; return k.box(1,1,z,4.2,4.2,.16)+
     (i%2?[1.5,2.3,3.1,3.9].map(y=>k.box(1.3,y,z+.16,3.6,.28,.1)).join(''):[1.5,2.3,3.1,3.9].map(x=>k.box(x,1.3,z+.16,.28,3.6,.1)).join(''));}).join('')+
     k.face([[1,1,5],[5.2,1,5],[5.2,5.2,5],[1,5.2,5]],'glass')+[1.5,2.3,3.1,3.9].map(y=>k.face([[1.3,y,5],[4.9,y,5],[4.9,y+.28,5],[1.3,y+.28,5]],'pl')).join('')+
     [[1.6,1.6],[4.6,1.6],[1.6,4.6],[4.6,4.6]].map(q=>k.line([[q[0],q[1],4.9],[q[0],q[1],3]],'d')).join(''),
   /* the same specks of dust on two wafers: small dies lose a few, large dies lose most */
   k=>k.plate(10,5.4)+[[2.5,.62],[7.3,1.3]].map(w=>{const cx=w[0],cy=2.7,R=2.1,d=w[1],D=[[-.9,-.5],[.55,-1.1],[1.1,.45],[-.2,.9],[-1.3,.8],[.3,-.1]],n=Math.floor(R/d)+1; let s=k.cyl(cx,cy,0,R,.12);
     grid2(2*n,2*n).forEach(q=>{const x=(q[0]-n)*d,y=(q[1]-n)*d; if([[0,0],[d,0],[0,d],[d,d]].some(c=>Math.hypot(x+c[0],y+c[1])>R-.02)) return;
       const hit=D.some(p=>p[0]>=x&&p[0]<x+d&&p[1]>=y&&p[1]<y+d); s+=k.face([[cx+x+.04,cy+y+.04,.12],[cx+x+d-.04,cy+y+.04,.12],[cx+x+d-.04,cy+y+d-.04,.12],[cx+x+.04,cy+y+d-.04,.12]],hit?'pl':'t');});
     return s+D.map(p=>k.ball(cx+p[0],cy+p[1],.16,.09,'wf')).join('');}).join(''),
   /* processor and memory stacks coming down onto the slice of silicon that joins them */
   k=>k.plate(8,6.6)+k.box(1,.9,0,6,4.8,.25)+k.box(1.5,1.3,.25,5,4,.14)+[...Array(6)].map((_,i)=>k.line([[2+i*.8,1.3,.4],[2+i*.8,5.3,.4]],'w')).join('')+
     [[1.8,1.6],[1.8,3.6],[5.1,1.6],[5.1,3.6]].map(q=>k.line([[q[0]+.55,q[1]+.65,.4],[q[0]+.55,q[1]+.65,2]],'d')+[0,1,2,3,4].map(i=>k.box(q[0],q[1],2+i*.24,1.1,1.3,.17)).join('')).join('')+
     k.line([[4,3.3,.4],[4,3.3,2.8]],'d')+k.box(3.1,2.1,2.8,1.8,2.4,.22,'t')],
4:[/* energy spent: the sum itself is the low block, fetching the numbers is the tower */
   k=>k.plate(9.6,5.6)+chip(k,.7,1.6,2,2)+k.box(1.25,2.15,.5,.9,.9,.3,'t')+k.line([[2.7,2.6,.05],[5.6,2.6,.05]],'flow')+k.line([[5.6,3,.05],[2.7,3,.05]],'flow')+
     [0,1,2,3,4,5,6,7].map(i=>k.box(5.8,1.4,i*.52,2.4,2.4,.4)+k.slotsY(6,3.8,i*.52+.1,2,.2,6)).join(''),
   /* a narrow fast road against a very wide short one */
   k=>k.plate(10,6.6)+k.box(.6,.7,0,1.3,1.3,1.2)+k.tube([1.9,1.35,.3],[7.6,1.35,.3],2.4)+k.box(7.6,.6,0,1.8,1.6,.5)+
     k.box(1.6,3,0,6.8,3,.2)+[...Array(11)].map((_,i)=>k.line([[4.1,3.3+i*.24,.22],[5.4,3.3+i*.24,.22]],'flow')).join('')+[0,1,2,3,4,5,6,7].map(i=>k.box(1.9,3.3,.2+i*.3,2.2,2.4,.22)).join('')+k.box(5.4,3.3,.2,2.6,2.4,.5,'t'),
   /* one run over many machines: every board tied to every other through the switches above */
   k=>k.plate(8.4,8)+grid2(4,3).map(q=>{const x=.7+q[0]*1.85,y=1+q[1]*2.3; return k.box(x,y,0,1.4,1.6,.14)+[0,1].map(i=>[0,1].map(j=>k.box(x+.15+i*.62,y+.2+j*.68,.14,.48,.5,.16)).join('')).join('');}).join('')+
     [[2.4,3.8],[5.2,3.8]].map(c=>grid2(4,3).map(q=>k.line([[1.4+q[0]*1.85,1.8+q[1]*2.3,.3],[c[0]+.4,c[1]+.3,3.6]],'w')).join('')).join('')+
     [[2,3.4],[4.8,3.4]].map(c=>k.box(c[0],c[1],3.6,1.8,.9,.4)+k.slotsY(c[0]+.1,c[1]+.9,3.7,1.6,.2,7)).join('')+k.line([[3.8,3.85,3.8],[4.8,3.85,3.8]],'flow'),
   /* the same floor space, ten times the power: a thin cable and a fan, against busbars and coolant pipes */
   k=>k.plate(9,5.6)+k.tube([.1,2.4,.2],[1.3,2.4,.2],2.5)+k.box(1.3,1.7,0,1.3,1.4,3.4)+k.rowsY(1.3,3.1,0,1.3,3.4,8)+k.curve([1.95,2.4,3.5],[2.2,2.2,4.3],-.2,'d')+
     k.tube([3.9,1.9,.4],[5.6,1.9,.4],13)+k.box(5.6,1.7,0,1.3,1.4,3.4)+Array.from({length:8},(_,i)=>k.box(5.7,3.1,.18+i*.4,1.1,.06,.26,'t')).join('')+
     k.tube([7.3,2.1,.1],[7.3,2.1,3.3],6)+k.tube([7.3,2.8,.1],[7.3,2.8,3.3],6)+[.7,1.5,2.3,3.1].map(z=>k.line([[6.9,2.1,z],[7.3,2.1,z]],'flow')+k.line([[6.9,2.8,z],[7.3,2.8,z]])).join('')+
     k.line([[7.3,2.8,.1],[7.3,5.3,.1]],'flow')+[0,1,2,3].map(i=>k.curve([5.8+i*.32,2.2,3.5],[6+i*.32,1.9,4.9],-.2,'d')).join('')],
5:[/* the hall as a heat exchanger: cold in low on one side, hot out high on the other, fans on the roof */
   k=>k.plate(9.4,7)+k.tube([.1,5.4,.25],[1.4,5.4,.25],9)+k.panel(1.4,1.2,0,6.4,3.4,'y','s1 back')+k.panel(1.4,1.2,0,4.8,3.4,'x','s2 back')+
     racks(k,2.1,1.9,5,1.9)+racks(k,2.1,3.7,5,1.9)+k.line([[1.4,5.4,.1],[7.4,5.4,.1]],'flow')+[0,1,2,3,4].map(i=>k.curve([2.5+i*1.05,3,1.9],[2.6+i*1.05,2.8,3.3],0,'d')).join('')+
     k.face([[1.4,1.2,3.4],[7.8,1.2,3.4],[7.8,6,3.4],[1.4,6,3.4]],'glass')+[0,1,2].map(i=>k.box(2+i*1.9,2.4,3.4,1.4,1.6,.5)+k.ellipse(2.7+i*1.9,3.2,3.9,.5,'s1')+k.ellipse(2.7+i*1.9,3.2,3.9,.12,'t')+k.curve([2.7+i*1.9,3.2,4],[3.1+i*1.9,3,5.3],-.2,'flow')).join('')+
     k.panel(1.4,6,0,6.4,3.4,'y','glass')+k.tube([7.8,2.4,2.6],[9.2,2.4,2.6],9),
   /* two ways to lose heat: a tower that drinks water, a bank of fans that eats power */
   k=>k.plate(9.6,6)+k.box(.7,1,0,3.2,3.4,.5,'pl')+k.face([[.9,1.2,.42],[3.7,1.2,.42],[3.7,4.2,.42],[.9,4.2,.42]],'glass')+tower(k,2.3,2.7)+
     [[-.3,0],[.1,.2],[.4,-.1]].map(q=>k.curve([2.3+q[0],2.7+q[1],3.7],[2.6+q[0]*2,2.4+q[1],5.2],-.4,'d')).join('')+k.tube([.1,5,.2],[1.5,4.4,.2],7)+
     k.box(5.4,1.2,.8,3.4,3,.9)+[[5.5,1.3],[8.6,1.3],[5.5,4.1],[8.6,4.1]].map(q=>k.line([[q[0],q[1],0],[q[0],q[1],.8]])).join('')+grid2(3,2).map(q=>k.cyl(6+q[0]*1.1,2+q[1]*1.4,1.7,.48,.14)+k.ellipse(6+q[0]*1.1,2+q[1]*1.4,1.84,.36,'s1')+k.line([[5.7+q[0]*1.1,2+q[1]*1.4,1.84],[6.3+q[0]*1.1,2+q[1]*1.4,1.84]],'l f')+k.line([[6+q[0]*1.1,1.7+q[1]*1.4,1.84],[6+q[0]*1.1,2.3+q[1]*1.4,1.84]],'l f')).join('')+
     k.box(8,4.9,0,.7,.6,1)+k.curve([8.3,4.9,.9],[8,4.2,1.2],.2,'flow'),
   /* a hall is paid for full or empty: the sold racks stand, the unsold ones are only outlines */
   k=>k.plate(8.8,6.6)+grid2(6,3).map(q=>{const x=.7+q[0]*1.3,y=.9+q[1]*1.95,on=[1,1,1,1,1,1,1,0,1,1,0,1,1,1,0,0,1,0][q[0]*3+q[1]]; return k.box(x,y,0,.9,.9,2.1,on?'':'back d')+(on?k.rowsY(x,y+.9,0,.9,2.1,5):'');}).join(''),
   /* inference sits in the city beside its users; training goes where the power is */
   k=>k.plate(11,7)+k.box(6.8,.8,0,3.4,2.6,1.3)+k.slotsY(7,3.4,.3,3,.7,6)+[0,1,2].map(i=>k.ellipse(7.5+i*1,1.8,1.3,.32,'s1')).join('')+k.pylon(5.4,1.4,3.4)+k.curve([5.4,2.3,2.4],[6.9,1.6,1.3],.3)+
     [[.7,2.6,1,2.6],[2,2.2,.8,3.6],[.7,4,.9,1.6],[3.2,3,.9,2.2],[2,4.7,.9,1.2]].map(b=>k.box(b[0],b[1],0,b[2],b[2],b[3])+k.slotsY(b[0]+.05,b[1]+b[2],.3,b[2]-.1,b[3]-.6,3,'pl')).join('')+
     k.box(3.7,5,0,.7,.7,.9)+k.rowsY(3.7,5.7,0,.7,.9,3)+[.5,.9,1.3].map(r=>k.ellipse(4.05,5.35,.92,r,'l f')).join('')+k.curve([4.4,5.3,.4],[8.4,3.4,.4],-.9,'d')],
6:[/* storage built as wide as the cluster it feeds: many lanes, all running */
   k=>k.plate(9.4,6.6)+[0,1,2,3].map(i=>k.box(.5,.7+i*1.4,0,1.5,1.1,2.4)+[0,1,2].map(r=>k.slotsY(.6,1.8+i*1.4,.25+r*.72,1.3,.5,5)).join('')).join('')+
     [0,1,2,3].map(i=>k.tube([2,1.25+i*1.4,.4],[6.2,1.25+i*1.4,.4],8)+[2.9,4,5.1].map(x=>k.box(x,1.1+i*1.4,.72,.4,.3,.22,'t')).join('')).join('')+
     [0,1,2,3].map(i=>chip(k,6.3,.65+i*1.4,1.2,1.2)+chip(k,7.7,.65+i*1.4,1.2,1.2)).join(''),
   /* the same page over and over: the copies go, one stays */
   k=>k.plate(10,6)+grid2(3,3).map(q=>{const one=q[0]===1&&q[1]===1; return k.box(.6+q[0]*1.5,.7+q[1]*1.7,0,1.1,1.3,.2,one?'t':'back d')+(one?[.3,.6,.9].map(z=>k.line([[2.3,2.4+z,.21],[3,2.4+z,.21]],'l f')).join(''):'');}).join('')+
     k.line([[5.1,3,.05],[6.6,3,.05]],'flow')+k.box(6.8,2.2,0,1.8,2,.2)+[.4,.8,1.2,1.6].map(z=>k.line([[7.1,2.2+z,.21],[8.3,2.2+z,.21]])).join(''),
   /* the exam behind its wall: one page crossing into the training pile spoils the measurement */
   k=>k.plate(9,6)+[0,1,2].map(i=>sheets(k,.7+i*1.15,1.2+(i%2)*.3,7-i*2)).join('')+sheets(k,1.2,3.4,4)+sheets(k,2.5,3.5,6)+
     k.box(4.5,.6,0,.25,4.8,2.6)+k.box(5.8,1.8,0,2.2,2.2,1.5)+k.line([[6.9,4,.4],[6.9,4,.9]])+k.vcircle(6.9,4.01,.75,.24,'y','t')+k.box(6.2,2.2,1.5,1.3,1.3,.08)+k.box(6.2,2.2,1.66,1.3,1.3,.08)+
     k.curve([6.8,2.8,1.8],[3,4.1,1],-2.6,'d')+k.box(4.4,3.1,3.15,.7,.8,.06,'wf'),
   /* records arrive with their origin attached; once mixed, no label survives */
   k=>k.plate(9.6,6)+[[.5,.8],[.5,2.4],[.5,4]].map((q,i)=>k.box(q[0],q[1],0,1.1,1.1,.8)+[k.cyl,k.box,k.frustum][i](...[[q[0]+.55,q[1]+.55,.8,.26,.3],[q[0]+.3,q[1]+.3,.8,.5,.5,.3],[q[0]+.2,q[1]+.2,.8,.7,.7,.35,.25]][i],'wf')+k.line([[1.6,q[1]+.55,.3],[3.6,2.95,.9]],'flow')).join('')+
     k.lathe(4.9,2.95,[[0,1.3],[1.9,1.3]])+k.ellipse(4.9,2.95,1.9,1.05,'pl')+k.ellipse(4.9,2.95,1.9,.65,'l f')+k.ellipse(4.9,2.95,1.9,.3,'l f')+
     k.line([[6.2,2.95,.4],[7.2,2.95,.4]],'flow')+[[7.3,1.2],[7.3,2.5],[7.3,3.8],[8.4,1.8],[8.4,3.1]].map(q=>k.box(q[0],q[1],0,.8,.8,.6)).join('')],
7:[/* a power law: ten times the compute, then ten times again, for the same step up */
   k=>k.plate(10.4,6)+[[.5,.62],[2.1,1.34],[4.6,2.88]].map((q,i)=>k.box(q[0],1.2,0,q[1],q[1],q[1])+[1,2,3].slice(0,i*1.5+.5|0).map(j=>k.line([[q[0]+q[1]*j/(i*1.5+1.5|0),1.2+q[1],0],[q[0]+q[1]*j/(i*1.5+1.5|0),1.2+q[1],q[1]]],'l f')).join('')).join('')+
     [0,1,2].map(i=>k.box(1+i*1.4,4.9,0,1.4,.7,.35*(i+1),'s1')).join('')+k.line([[.6,5.2,.7],[5.4,5.2,1.7]],'flow'),
   /* one clock for the whole cluster: the ring moves at the pace of its slowest node */
   k=>k.plate(7.4,7.4)+(()=>{const N=[...Array(10)].map((_,i)=>{const a=i*36*Math.PI/180; return [3.6+2.6*Math.cos(a),3.6+2.6*Math.sin(a),i];});
     return N.map((q,i)=>{const n=N[(i+1)%10],slow=i===2||i===1; return k.line([[q[0],q[1],.3],[n[0],n[1],.3]],slow?'d':'flow');}).join('')+
       N.slice().sort((a,b)=>a[0]+a[1]-b[0]-b[1]).map(q=>k.box(q[0]-.42,q[1]-.42,0,.84,.84,q[2]===2?.45:1.1,q[2]===2?'back d':'')+(q[2]===2?'':k.rowsY(q[0]-.42,q[1]+.42,0,.84,1.1,3))).join('');})()+
     k.cyl(3.6,3.6,0,.9,.2)+k.line([[3.6,3.6,.2],[3.6,2.95,.2]])+k.line([[3.6,3.6,.2],[4.05,3.6,.2]]),
   /* training is one large bill; inference is a small one that never stops arriving */
   k=>k.plate(11,5.6)+k.box(.5,.8,0,3,3,3)+[1,2].map(i=>k.line([[.5+i,3.8,0],[.5+i,3.8,3]],'l f')+k.line([[.5,3.8,i],[3.5,3.8,i]],'l f')+k.line([[3.5,.8+i,0],[3.5,.8+i,3]],'l f')+k.line([[3.5,.8,i],[3.5,3.8,i]],'l f')).join('')+
     k.line([[4.2,4.7,.02],[10.8,4.7,.02]],'flow')+[0,1,2,3,4,5,6,7].map(i=>k.box(4.3+i*.8,2.2,0,.55,.55,.55)+k.box(4.3+i*.8,3.4,0,.55,.55,.55)).join(''),
   /* closed prices come down until they meet the floor that free models set */
   k=>k.plate(9.6,5)+[4,2.9,2.1,1.55,1.2,1.05].map((h,i)=>k.box(.6+i*1.45,1.4,0,1,1.2,h)).join('')+k.face([[.2,.8,.9],[9.4,.8,.9],[9.4,3.6,.9],[.2,3.6,.9]],'glass')+
     k.line([[.2,3.6,.9],[9.4,3.6,.9]],'flow')+k.line([[1.1,1.4,4.4],[2.55,1.4,3.3],[4,1.4,2.5],[5.45,1.4,1.95],[6.9,1.4,1.6],[8.35,1.4,1.45]],'d')],
8:[/* nothing under it: windows of software standing over an empty plot */
   k=>k.box(0,0,-.35,8.4,6,.35,'back d')+[1,2,3].map(i=>k.line([[i*2.1,0,0],[i*2.1,6,0]],'w')+k.line([[0,i*1.5,0],[8.4,i*1.5,0]],'w')).join('')+
     windowAt(k,1.2,1.2,1.6,3.2,2.6,4)+windowAt(k,3.6,2.7,1.6,3.2,2.6,4)+windowAt(k,5.2,4.4,1.6,2.8,2.3,3)+[[1.2,1.2],[4.4,1.2],[3.6,2.7],[6.8,2.7],[5.2,4.4],[8,4.4]].map(q=>k.line([[q[0],q[1],1.6],[q[0],q[1],0]],'d')).join(''),
   /* the model is the small part; the customer's own records are the large one */
   k=>k.plate(9.6,6.4)+[0,1,2].map(i=>k.box(.5+i*1.5,.7,0,1.3,1.2,3.2)+[0,1,2,3].map(r=>k.panel(.6+i*1.5,1.9,.2+r*.75,1.1,.6,'y','s2')+k.line([[1+i*1.5,1.9,.5+r*.75],[1.3+i*1.5,1.9,.5+r*.75]])).join('')).join('')+
     db(k,6.2,1.6,1.8)+db(k,1.5,4.1,1.3)+sheets(k,3,3.6,8)+[[2.4,4.2],[4,4.2],[5.8,2.4],[4.6,2]].map((q,i)=>k.line([[q[0],q[1],.2],[6.9,4.7,.4]],'flow')).join('')+k.box(6.9,4.2,0,1,1,1)+k.box(7.15,4.45,1,.5,.5,.12),
   /* the desks empty while the work goes on: one agent does what six seats were billed for */
   k=>k.plate(9.6,6.4)+grid2(3,2).map(q=>{const x=.6+q[0]*1.75,y=1+q[1]*2.6,on=q[0]===0&&q[1]===0,c=on?'':'back d'; return k.box(x,y,.62,1.3,.8,.1,c)+[[.1,.7],[1.2,.7]].map(l=>k.line([[x+l[0],y+l[1],0],[x+l[0],y+l[1],.62]],on?'l':'d')).join('')+
     k.panel(x+.35,y+.25,.8,.65,.5,'y',on?'t':'back d')+k.box(x+.4,y+1.15,.36,.5,.5,.08,c)+k.panel(x+.4,y+1.65,.4,.5,.55,'y',on?'s1':'back d');}).join('')+
     k.box(6.9,2.2,0,1.5,1.5,1.5)+k.vcircle(7.4,3.71,.95,.14,'y','t')+k.vcircle(7.95,3.71,.95,.14,'y','t')+k.line([[7.35,3.7,.5],[8,3.7,.5]])+k.line([[7.65,2.95,1.5],[7.65,2.95,2.1]])+k.ball(7.65,2.95,2.2,.11,'t')+
     [0,1,2].map(i=>k.line([[7,4.2+i*.5,.05],[9.2,4.2+i*.5,.05]],'flow')).join(''),
   /* billed by the meter: every agent that runs turns the dial, whoever is at the desk */
   k=>k.plate(9.4,6)+grid2(3,4).map(q=>k.box(.6+q[0]*1.1,.7+q[1]*1.25,0,.6,.6,.6)+k.line([[1.2+q[0]*1.1,1+q[1]*1.25,.2],[5.6,2.9,.7]],'w')).join('')+
     k.box(5.6,1.8,0,2.2,2,2.6)+k.vcircle(6.7,3.81,1.5,.82,'y','t')+[-60,-20,20,60,100,-100].map(a=>{const t=a*Math.PI/180;return k.line([[6.7+.64*Math.sin(t),3.82,1.5+.64*Math.cos(t)],[6.7+.8*Math.sin(t),3.82,1.5+.8*Math.cos(t)]]);}).join('')+
     k.line([[6.7,3.83,1.5],[7.15,3.83,1.95]],'flow')+k.line([[7.8,2.8,.4],[9.2,2.8,.4]],'flow')],
9:[/* a metre of copper between neighbours; kilometres of glass between buildings */
   k=>k.plate(12,6)+racks(k,.6,.8,2,2.6)+k.tube([1,2,.35],[2.1,2,.35],6)+k.box(8.6,.7,0,2.8,2.2,1.5)+k.slotsY(8.8,2.9,.3,2.4,.8,5)+
     k.box(.6,3.6,0,2,1.7,1.3)+k.slotsY(.8,5.3,.3,1.6,.7,4)+k.line([[2.6,4.6,.05],[7,4.6,.05],[9.8,4.6,.05],[9.8,2.9,.05]],'flow')+[3.8,5.6,7.4].map(x=>k.cyl(x,4.6,0,.28,.16)).join(''),
   /* a pulse of light, part of the way along a fibre, and the clock that runs meanwhile */
   k=>k.plate(11,5.4)+k.box(.5,1.4,0,1.2,1.4,1.6)+k.slotsY(.6,2.8,.3,1,1,2)+k.box(8.9,1,0,1.7,2.2,1.4)+k.slotsY(9,3.2,.3,1.5,.8,4)+
     k.tube([1.7,2.1,.25],[8.9,2.1,.25],7)+[2.6,3.4,4.2].map((x,i)=>k.ball(x,2.1,.27,.1+.05*i,'wf')).join('')+k.line([[2.6,2.9,.02],[8.2,2.9,.02]],'flow')+k.line([[8.2,3.4,.02],[2.6,3.4,.02]],'d')+
     k.line([[5.3,1,0],[5.3,1,1.7]])+k.vcircle(5.3,1,2.7,1,'y','t')+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const t=i*Math.PI/6;return k.line([[5.3+.84*Math.sin(t),1.01,2.7+.84*Math.cos(t)],[5.3+.96*Math.sin(t),1.01,2.7+.96*Math.cos(t)]],'l f');}).join('')+k.line([[5.3,1.01,2.7],[5.3,1.01,3.4]])+k.line([[5.3,1.01,2.7],[5.8,1.01,2.85]],'flow'),
   /* what leaves at full rate and what arrives: headers, repeats and gaps take their share */
   k=>k.plate(10.4,5)+k.box(.4,1.4,0,1.2,1.8,1.5)+k.slotsY(.5,3.2,.4,1,.5,4)+k.box(8.8,1.4,0,1.2,1.8,1.5)+k.slotsY(8.9,3.2,.4,1,.5,4)+
     k.box(1.6,1.7,.3,7.2,1.2,.08,'pl')+[1,1,0,1,2,1,0,1,1,2].map((v,i)=>v===2?'':k.box(1.75+i*.7,1.85,.38,.5,.9,v?.6:.3,v?'':'back d')).join('')+
     k.line([[1.8,3.9,.02],[8.7,3.9,.02]],'d')+k.line([[1.8,4.4,.02],[6.2,4.4,.02]],'flow'),
   /* the trench cut open: cheap glass inside a duct, inside a right of way nobody will grant again */
   k=>k.box(0,0,-2.6,9,2.2,2.6,'pl')+k.box(0,2.2,-2.6,9,.9,.7,'pl')+k.tube([0,2.65,-1.7],[9,2.65,-1.7],11)+k.vcircle(9,2.65,-1.7,.4,'x','pl')+[[-.13,.1],[.13,.1],[0,-.14]].map(q=>k.vcircle(9.02,2.65+q[0],-1.7+q[1],.1,'x','wf')).join('')+
     k.box(0,3.1,-2.6,9,1.5,2.6,'pl')+k.face([[0,.4,.01],[9,.4,.01],[9,1.7,.01],[0,1.7,.01]],'s2')+[0,1,2,3,4].map(i=>k.line([[.5+i*1.8,1.05,.02],[1.4+i*1.8,1.05,.02]],'l')).join('')+
     k.box(2.2,3.4,0,1.1,.9,1.6)+k.slotsY(2.3,4.3,.4,.9,.8,2)+k.box(5.6,3.4,0,1.4,.9,1.1)+k.slotsY(5.7,4.3,.3,1.2,.5,3)],
10:[/* a small fast motor, a reducer, and a heavy weight held at arm's length */
   k=>k.plate(9.6,5)+k.box(.7,1.5,0,1.8,1.8,2)+k.vcircle(2.52,2.4,1.1,.42,'x','t')+k.tube([2.5,2.4,1.1],[3.2,2.4,1.1],3)+k.box(3.2,1.3,0,1.7,2.2,2.3)+k.vcircle(4.92,2.4,1.25,.82,'x','t')+k.vcircle(4.93,2.4,1.25,.45,'x','s1')+
     k.box(4.95,2.1,1.05,3.1,.6,.42)+k.line([[7.8,2.4,1.05],[7.8,2.4,.95]])+k.box(7.2,1.8,0,1.3,1.3,.95),
   /* the same torque twice: with magnets it is small, without them it is large */
   k=>k.plate(10,6)+k.cyl(2.3,3,0,1.3,1.1)+k.ellipse(2.3,3,1.1,.95,'s1')+[...Array(10)].map((_,i)=>{const a=i*Math.PI/5;return k.box(2.3+1.02*Math.cos(a)-.14,3+1.02*Math.sin(a)-.14,1.1,.28,.28,.22,i%2?'wf':'');}).join('')+k.cyl(2.3,3,1.1,.3,.7)+
     k.cyl(6.9,2.9,0,2.3,1.9)+k.ellipse(6.9,2.9,1.9,1.9,'s1')+k.ellipse(6.9,2.9,1.9,1.2,'l f')+k.cyl(6.9,2.9,1.9,.4,.8),
   /* a grip that presses, and the true force coming back */
   k=>k.plate(9,5.6)+k.box(1.2,2,0,.8,1.6,2.4)+k.box(4,2,0,.8,1.6,2.4)+k.ball(3,2.8,1.2,.95,'s1')+k.box(1.9,2.4,.9,.2,.8,.7,'wf')+k.box(3.9,2.4,.9,.2,.8,.7,'wf')+k.box(1.2,2.3,2.4,3.6,1,.35)+
     k.curve([4.8,3.2,1.2],[7,3.2,.8],.4,'flow')+chip(k,6.8,2.2,1.6,1.6),
   /* the short loop on board, and the long way round that is too slow */
   k=>k.plate(11.4,6)+k.box(.9,2.2,.5,2.6,1.8,1.2)+[[1.4,4],[2.9,4]].map(q=>k.vcircle(q[0],q[1],.45,.42,'y','t')).join('')+k.box(1.6,2.6,1.7,1.1,1,.25,'t')+k.ellipse(2.15,3.1,2.05,1,'flow')+
     k.box(7.6,1,0,3,2.8,1.6)+k.slotsY(7.8,3.8,.35,2.6,.9,6)+k.curve([3.5,2.7,1.4],[7.6,1.8,1.2],-1.2,'d')+k.curve([7.6,3.2,.6],[3.5,3.6,.7],.5,'d'),
   /* step after step at 90% each: what is left at the end of the chain */
   k=>k.plate(11,4.6)+[0,1,2,3,4,5,6,7].map(i=>{const x=.5+i*1.27,h=3.6*Math.pow(.9,i); return k.box(x,1.3,0,.85,1.2,3.6,'back d')+k.box(x,1.3,0,.85,1.2,h)+(i<7?k.line([[x+.85,3.1,.05],[x+1.27,3.1,.05]],'flow'):'');}).join('')]
};
const draw=fn=>{const k=kit(); const body=fn(k); return k.svg(body);};

/* What stands in the data centre, for the campus and the loop alike: the tiled
   floor, a cabinet with its lights, a database, and the model as a network on
   glass (s scales it). */
function floor(k,x,y,w,d,F){return k.box(x,y,0,w,d,F,'pl')+
  [...Array(Math.floor(w/2)-1)].map((_,i)=>k.line([[x+(i+1)*2,y,F],[x+(i+1)*2,y+d,F]],'l f')).join('')+
  [...Array(Math.ceil(d/2)-1)].map((_,i)=>k.line([[x,y+(i+1)*2,F],[x+w,y+(i+1)*2,F]],'l f')).join('');}
function cabinet(k,leds,x,y,z,h,n){return k.box(x,y,z,.8,.9,h)+k.rowsY(x,y+.9,z,.8,h,n||4)+leds(x,y+.9,z,h);}
function dbase(k,x,y,z,h,n){return k.lathe(x,y,[[z,.8],[z+h,.8]])+[...Array(n-1)].map((_,i)=>k.ellipse(x,y,z+h*(i+1)/n,.8,'l f')).join('');}
function model(k,x,y,z,s){s=s||1; const C=[[.8,[.8,1.8,2.8]],[2.4,[.5,1.4,2.3,3.1]],[4,[.5,1.4,2.3,3.1]],[5.3,[1.2,2.2]]], at=(c,h)=>[x+c*s,y,z+h*s];
  return k.panel(x,y,z,6*s,3.6*s,'y','s1 glass')+C.slice(1).map((c,i)=>C[i][1].map(a=>c[1].map(b=>k.line([at(C[i][0],a),at(c[0],b)],'w')).join('')).join('')).join('')+
    C.map((c,i)=>c[1].map(h=>k.vcircle(...at(c[0],h),.2*s,'y','t mv-node mv-n'+i)).join('')).join('');}
/* Moving parts the campus and the loop share. lights: dots on a rack's front
   that blink out of step with their neighbours. rings: radio leaving an antenna. */
function lights(k){let led=0; return (x,y,z,h)=>k.free(()=>[[.2,.8],[.55,.5]].map(q=>{const p=k.pt(x+q[0],y,z+h*q[1]); led++;
  return `<circle class="mv-led" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.6" style="animation-delay:-${((led*37)%23)/10}s"/>`;}).join(''));}
function rings(k,x,y,z){return k.free(()=>{const p=k.pt(x,y,z);
  return [0,1,2,3].map(i=>`<circle class="mv-wave" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="6" style="animation-delay:-${i*.6}s"/>`).join('');});}

/* ── the fab: one design, on the campus and on the production card. Returns
   parts as [layer, sort key, svg]: the tools are layer 3, the robots that tend
   them layer 10. leds (optional) puts blinking lights on the tools. ── */
/* a lithography scanner: the body with its stages, the light source beside it,
   the mask pod on top and the wafer port in front */
function scanner(k,x,y,z,s){s=s||1; const b=(a,c,e,w,d,h,q)=>k.box(x+a*s,y+c*s,z+e*s,w*s,d*s,h*s,q);
  return b(0,0,0,4.2,2.4,1.9)+b(.3,.3,1.9,2.4,1.7,.5)+k.cyl(x+1.1*s,y+1.1*s,z+2.4*s,.42*s,.35*s)+k.cyl(x+2.1*s,y+1.1*s,z+2.4*s,.3*s,.25*s)+b(3,.5,1.9,.9,1.1,.25)+
    b(4.2,.35,0,.5,1.7,1.1)+b(4.7,.1,0,1.7,2.2,1.5)+k.cyl(x+5.55*s,y+1.2*s,z+1.5*s,.6*s,.3*s)+
    k.panel(x+.25*s,y+2.4*s,z+.35*s,1.5*s,1.15*s,'y','glass-d')+k.slotsY(x+1.9*s,y+2.4*s,z+.3*s,2.1*s,1.25*s,3)+k.slotsY(x+4.8*s,y+2.3*s,z+.3*s,1.5*s,.7*s,3)+
    b(.5,2.4,.25,.9,.45,.1)+k.line([[x+.2*s,y+2.4*s,z+1.7*s],[x+4*s,y+2.4*s,z+1.7*s]],'lamp');}
/* a cluster tool: vacuum chambers round one hub, wafers going in at the front */
function cluster(k,x,y,z){const ch=a=>{const t=a*Math.PI/180,X=x+1.45*Math.cos(t),Y=y+1.45*Math.sin(t);
    return k.cyl(X,Y,z,.62,1.15)+k.ellipse(X,Y,z+.8,.62,'l f')+k.cyl(X,Y,z+1.15,.36,.3)+k.line([[X,Y,z+1.45],[X,Y,z+1.8]]);};
  return ch(225)+ch(285)+ch(165)+k.cyl(x,y,z,.95,.9)+k.ellipse(x,y,z+.92,.62,'s2')+k.line([[x-.5,y,z+.94],[x+.45,y+.2,z+.94]])+
    ch(345)+ch(105)+k.box(x+.55,y+.75,z,1.1,.8,.95)+k.slotsY(x+.6,y+1.55,z+.3,1,.4,2);}
/* a sealed wafer box, and the cart that drives it about */
function pod(k,x,y,z){return k.box(x,y,z,.75,.65,.6)+k.rowsY(x,y+.65,z,.75,.6,3)+k.box(x+.22,y+.2,z+.6,.3,.25,.1);}
function cart(k,x,y,z){return k.vcircle(x+.35,y+1,z+.16,.16,'y','s2')+k.vcircle(x+1.25,y+1,z+.16,.16,'y','s2')+k.box(x,y,z+.12,1.6,1,.42)+
  k.line([[x+.1,y+1,z+.4],[x+1.5,y+1,z+.4]],'lamp')+pod(k,x+.12,y+.18,z+.54)+k.line([[x+1.35,y+.5,z+.54],[x+1.35,y+.5,z+1.5]])+k.ball(x+1.35,y+.5,z+1.55,.13,'lit');}
function fab(k,leds){
  const F=.8, o=[], n1=v=>v.toFixed(1), put=(l,key,svg)=>o.push([l,key,svg]);
  const led=leds||(()=>''), go=(d,wait,svg)=>{const s=k.sc(); return `<g class="mv mv-truck" style="--mx:${n1(d*CS*U*s)}px;--my:${n1(d*.5*U*s)}px;animation-delay:-${wait}s">${svg}</g>`;};
  const bot=(key,x,y,s,reach,wait)=>{const b=k.pt(x,y,F+.3); put(10,key,`<g class="mv mv-arm" style="transform-origin:${n1(b[0])}px ${n1(b[1])}px;animation-delay:-${wait}s">${arm(k,x,y,F,s,reach)}</g>`);};
  /* the shell: pumps and pipes under a raised floor, two walls, and the roof's
     edge with the fans that push clean air down */
  put(3,0,k.box(.8,.8,0,17.4,14.4,F,'pl')+k.slotsY(1,15.2,.16,17,.46,16)+[...Array(12)].map((_,i)=>k.panel(18.2,1.2+i*1.17,.16,.75,.46,'x','s1')).join('')+
    [...Array(11)].map((_,i)=>k.line([[2.25+i*1.45,.8,F],[2.25+i*1.45,15.2,F]],'l f')).join('')+[...Array(9)].map((_,i)=>k.line([[.8,2.25+i*1.45,F],[18.2,2.25+i*1.45,F]],'l f')).join('')+
    k.panel(.8,.8,F,17.4,4.4,'y','s1 back')+k.panel(.8,.8,F,14.4,4.4,'x','s2 back')+
    [1,2,3,4,5].map(i=>k.line([[.8+i*2.9,.8,F],[.8+i*2.9,.8,F+4.4]],'l f')).join('')+[1,2,3,4].map(i=>k.line([[.8,.8+i*2.88,F],[.8,.8+i*2.88,F+4.4]],'l f')).join('')+
    k.line([[.8,15.2,F+3.6],[.8,.8,F+3.6],[18.2,.8,F+3.6]],'flow'));
  put(3,1,k.box(.8,.8,F+4.4,17.4,2,.15)+[0,1,2,3,4,5].map(i=>fan(k,1.1+i*2.85,1,F+4.55,2.5,1.5,2)).join(''));
  /* the yard on the right: exhaust stacks, the scrubber, gas tanks */
  put(3,2,k.cyl(19.1,1.7,0,.4,7.4)+k.arc(19.1,1.7,6.6,.4)+k.cyl(19.1,3,0,.4,6.6)+k.arc(19.1,3,5.8,.4)+k.box(18.5,4.2,0,1.2,2,1.6)+
    [8,9.4,10.8].map(y=>k.lathe(19.1,y,[[0,.52],[2.1,.52],[2.4,.3],[2.5,.05]])+k.arc(19.1,y,.7,.52)+k.arc(19.1,y,1.4,.52)).join(''));
  /* back row: the scanner, the furnaces, deposition */
  put(3,10,scanner(k,2,1.9,F,1.02)+led(2.1,4.35,F+.9,1));
  put(3,11,k.box(9.3,2,F,2.7,2,1.1)+[0,1,2].map(i=>k.cyl(9.8+i*.85,3,F+1.1,.36,1.5)+k.arc(9.8+i*.85,3,F+1.6,.36)+k.arc(9.8+i*.85,3,F+2.1,.36)).join('')+k.slotsY(9.4,4,F+.3,2.5,.5,4)+led(9.5,4,F+.5,.6));
  put(3,12,cluster(k,15,3.5,F));
  /* the first aisle */
  bot(20,4.6,6.4,.95,2,0); put(10,21,go(1.5,1.3,cart(k,8.2,6,F))); bot(22,11.4,6.6,.95,2,1.5); put(10,23,humanoid(k,2.2,6.6,F,.95));
  /* middle row: polishing, etching, inspection, the store of wafer boxes */
  put(3,30,k.box(1.9,8.2,F,3.4,2.3,.95)+[[2.8,9],[4.4,9],[3.6,9.9]].map(q=>k.cyl(q[0],q[1],F+.95,.58,.1)+k.cyl(q[0]+.15,q[1]-.1,F+1.05,.24,.4)).join('')+k.slotsY(2,10.5,F+.25,3.2,.45,5)+led(2.1,10.5,F+.4,.5));
  put(3,31,cluster(k,8.5,9.3,F));
  put(3,32,k.box(11.4,8.4,F,2.1,2,.85)+k.ellipse(12.2,9.5,F+.86,.62,'t')+k.box(12.8,8.6,F+.85,.5,.6,1.4)+k.box(12,8.7,F+1.85,1,.4,.4)+k.cyl(12.2,9.1,F+1.35,.18,.5)+k.panel(11.5,10.4,F+.2,.9,.5,'y','glass-d'));
  put(3,33,k.box(15,8.2,F,2.6,3.2,2.3)+[0,1,2].map(i=>k.slotsY(15.1,11.4,F+.2+i*.7,2.4,.48,3)+k.line([[17.6,8.5,F+.2+i*.7],[17.6,11.1,F+.2+i*.7]],'l f')).join('')+pod(k,15.4,8.8,F+2.3)+pod(k,16.4,9.9,F+2.3));
  /* the second aisle */
  put(10,40,go(1.5,.4,cart(k,3.2,11.2,F))); put(10,42,go(-1.5,2.2,cart(k,11.8,11.2,F)));
  /* front row: wet benches, wafers laid out for the arm, packing */
  put(3,50,k.box(1.8,13,F,5.4,1.5,.85)+k.panel(1.8,13,F+.85,5.4,.9,'y','s1 glass')+[0,1,2,3,4].map(i=>k.ellipse(2.4+i*1.05,13.75,F+.86,.4,'s2')).join('')+k.slotsY(1.9,14.5,F+.2,5.2,.4,7)+led(2,14.5,F+.3,.5));
  bot(51,8.9,13.6,.95,1.9,.8);
  put(3,52,k.box(10.5,12.9,F,2.8,1.6,.6)+[[11.1,13.5],[12.4,13.5]].map(q=>[0,.12,.24].map(z=>k.cyl(q[0],q[1],F+.6+z,.52,.05)).join('')).join('')+k.slotsY(10.6,14.5,F+.12,2.6,.3,4));
  put(10,53,humanoid(k,14.2,13.7,F,.95));
  put(3,54,k.box(15.3,12.7,F,2.2,1.7,1.2)+k.slotsY(15.4,14.4,F+.3,2,.6,3)+pod(k,15.5,13.1,F+1.2)+pod(k,16.5,13.1,F+1.2));
  /* the overhead rail that carries wafer boxes from tool to tool */
  const R=F+3.9, ride=(x,y,d,w)=>put(10,61,go(d,w,k.box(x-.1,y-.25,R-.3,.95,.5,.25)+k.line([[x+.35,y,R-.3],[x+.35,y,R-.75]])+pod(k,x,y-.3,R-1.45)));
  put(3,60,k.line([[1.8,5.5,R],[17.4,5.5,R],[17.4,11.9,R],[1.8,11.9,R],[1.8,5.5,R]])+k.line([[2,5.7,R],[17.2,5.7,R],[17.2,11.7,R],[2,11.7,R],[2,5.7,R]],'l f'));
  ride(5.6,5.6,2,0); ride(13.6,5.6,-2,1.7); ride(10.2,11.8,2,2.6);
  /* outside the front: the transformer that feeds it, and the loading door */
  put(3,70,k.box(9,15.2,0,2,.5,.7)+k.box(12,15.7,0,1.5,.9,.7)+k.box(13.8,15.7,0,1.5,.9,.7)+k.box(12.5,15.8,.7,1.5,.8,.6));
  return o;
}

/* ── the data centre campus, every layer in its place ─────────────────────
   One site cut open, like a cutaway drawing: the grid and the generators on
   the left, the cooling plant on the right, the hall in the middle, and what
   runs in it floating above. Each part is tagged with its layer so the page
   can light one layer and fade the rest. Parts are painted back to front by
   their sort key, x + y of the corner nearest the viewer; things in the air
   come last. */
function campus(k){
  const parts=[], put=(l,key,svg)=>parts.push([key,`<g data-l="${l}" style="--c:var(--l${l})">${svg}</g>`]);
  const rack=(x,y,z,h,n)=>cabinet(k,leds,x,y,z,h,n);
  const F=.15;                                   /* the hall's floor level */
  /* ── the moving parts. Every one is a CSS animation on a group (style.css,
     "the data centre, moving"), so reduced motion stops them all. vec is a
     move along the ground's axes in screen pixels; mv wraps what moves. ── */
  const n1=v=>v.toFixed(1);
  const vec=(dx,dy,dz)=>{const s=k.sc(); return [n1((dx-dy)*CS*U*s), n1(((dx+dy)*.5-(dz||0))*U*s)];};
  const mv=(cls,svg,style)=>`<g class="mv ${cls}"${style?` style="${style}"`:''}>${svg}</g>`;
  const leds=lights(k);
  /* puffs from a cooling tower's mouth */
  const steam=(x,y,z,r)=>k.free(()=>{const p=k.pt(x,y,z), R=r*U*k.sc();
    return [0,1,2,3,4].map(i=>`<circle class="mv-steam" cx="${n1(p[0]+(i%2?3:-3))}" cy="${n1(p[1])}" r="${n1(R)}" style="animation-delay:-${i*1.1}s"/>`).join('');});
  const waves=(x,y,z)=>rings(k,x,y,z);
  parts.push([-1,`<g class="dc-ground">${k.plate(44,34)}</g>`]);

  /* Off the site, drawn smaller and pulled in close: the power that feeds
     the grid along the left side, the mine and the fab right behind the
     campus. Lines bring each one in. */
  const far=(ox,oy,s,fn)=>{k.at(ox,oy,s); const o=fn(); k.at(0,0,1); return o;};
  const W=[-16,0],N=[-16,9],S=[-16,18],M=[-4,-23],B=[13,-26.8], FS=.85, E=.6, g=(o,x,y,z)=>[o[0]+x*E,o[1]+y*E,z*E];
  parts.push([-90,`<g class="dc-ground">${[W,N,S].map(o=>far(o[0],o[1],E,()=>k.plate(16,14))).join('')}${far(M[0],M[1],.75,()=>k.plate(16,14))}${far(B[0],B[1],FS,()=>k.plate(20,17))}</g>`]);
  /* Nuclear is one way to feed the grid, not the only one: a wind farm behind
     it and a solar field with battery containers in front, on the same line. */
  const fence=(w,d)=>k.line([[.3,.3,.45],[w-.3,.3,.45],[w-.3,d-.3,.45],[.3,d-.3,.45],[.3,.3,.45]],'l f')+
    [...Array(Math.round(w/2))].map((_,i)=>k.line([[.3+i*2,d-.3,0],[.3+i*2,d-.3,.45]],'l f')).join('');
  /* wind: five turbines on their pads, cables buried to a collector substation */
  put(1,-82,far(W[0],W[1],E,()=>{const T=[[13.6,1.6],[8.6,1.6],[3.6,1.6],[11.2,6.8],[6.2,6.8]];
    let o=T.map(q=>k.line([[q[0],q[1],.02],[12.6,10.6,.02]],'d')).join('')+k.line([[1,12.6,.02],[15,12.6,.02]],'l f');
    o+=T.map(q=>k.box(q[0]-.5,q[1]-.5,0,1,1,.12)+turbine(k,q[0],q[1],6.2,2.5)).join('');
    return o+k.box(11.6,10.6,0,2.4,1.6,1)+k.slotsY(11.8,12.2,.25,2,.5,4)+xfmr(k,14.2,10.8,.7)+fence(16,14);}));
  /* nuclear: two cooling towers, the containment dome, the turbine hall, the switchyard */
  put(1,-80,far(N[0],N[1],E,()=>{const ct=[[0,2.2],[1.8,1.75],[3.6,1.45],[4.8,1.5],[5.6,1.7]];
    let o=k.lathe(3.4,3.4,ct)+k.arc(3.4,3.4,.6,2.05)+steam(3.4,3.4,6,1.4)+k.lathe(8.4,2.8,ct)+k.arc(8.4,2.8,.6,2.05)+steam(8.4,2.8,6,1.4);
    o+=k.box(12.4,2,0,.7,.7,5.6)+k.box(12.3,1.9,5,.9,.9,.2);
    o+=k.box(8.2,6.6,0,4.6,3,2.4)+k.frustum(8.4,6.8,2.4,4.2,2.6,.35,.3)+k.slotsY(8.4,9.6,.6,4.2,1.2,6)+k.slotsY(8.4,9.6,1.6,4.2,.4,6);
    o+=k.lathe(4.4,9.8,[[0,1.9],[1.9,1.9],[2.6,1.7],[3.2,1.25],[3.55,.7],[3.7,.08]])+k.arc(4.4,9.8,.7,1.9)+k.arc(4.4,9.8,1.4,1.9);
    o+=k.box(6.6,10.6,0,1.4,1.6,1.4)+k.line([[6.3,10.6,1.2],[6.6,11,1.2]],'l f');
    o+=xfmr(k,9.6,10.8,.8)+xfmr(k,11.4,10.8,.8)+k.pylon(14,11.4,3.2);
    return o+fence(16,14);}));
  /* solar: six rows of panels in three blocks, inverters between them, batteries and a substation */
  put(1,-79.6,far(S[0],S[1],E,()=>{let o='';
    [.6,2.2,3.8,5.4,7,8.6].forEach(y=>{o+=solarRow(k,y)+solarRow(k,y,4.8)+solarRow(k,y,9.6);});
    [3,7.8].forEach(x=>{o+=k.box(x+2.2,10,0,.8,.6,.6);});
    o+=[0,1,2].map(i=>k.box(1+i*3,10.4,0,2.7,1.4,1.3)+k.slotsY(1.2+i*3,11.8,.35,2.3,.6,4)).join('');
    return o+xfmr(k,11.6,10.6,1)+k.box(13.8,10.6,0,1.2,1.2,1.4)+fence(16,14);}));
  /* 2 · the mine: a terraced pit with its haul ramp, trucks and a shovel,
     the headframe of the shaft, the concentrator fed by a conveyor, the
     smelter and its stacks, ore piles and cathode bundles waiting for rail */
  const truck=(x,y)=>k.box(x,y,0,1.3,.8,.45)+k.frustum(x+.05,y+.05,.45,1.1,.7,.4,.12)+k.box(x+1.3,y+.05,0,.45,.7,.75)+
    k.vcircle(x+.3,y+.8,.2,.2,'y','s2')+k.vcircle(x+1.5,y+.8,.2,.2,'y','s2');
  put(2,-79,far(M[0],M[1],.75,()=>{
    const c=[5.6,5.8], R=[[4.8,0],[4,-.55],[3.2,-1.1],[2.4,-1.65],[1.6,-2.2],[.8,-2.75]];
    let o=R.map((q,i)=>k.ellipse(c[0],c[1],q[1],q[0],i?'s1':'t')).join('');
    const ramp=[];for(let i=0;i<=40;i++){const t=i/40, a=(-20+t*300)*Math.PI/180, r=4.6-t*3.6; ramp.push([c[0]+r*Math.cos(a),c[1]+r*Math.sin(a),-t*2.6]);}
    o+=k.line(ramp,'l f');
    o+=k.box(5.2,5.5,-2.75,.8,.6,.4)+k.tube([5.6,5.8,-2.3],[6.5,5.2,-1.7],2.2)+k.frustum(6.3,4.9,-2.1,.5,.5,.35,.1);
    {const a=vec(1.4,0,0); o+=mv('mv-truck',truck(10.8,3.6),`--mx:${a[0]}px;--my:${a[1]}px`)+
      mv('mv-truck',truck(1.4,1.2),`--mx:${a[0]}px;--my:${a[1]}px;animation-delay:-2s`);}
    o+=[[12.8,2],[13.6,2],[12.8,2.8],[13.6,2.8]].map(q=>k.line([[q[0],q[1],0],[13.2,2.4,3.6]])).join('')+
      k.line([[12.95,2.15,1.6],[13.45,2.15,1.6],[13.45,2.65,1.6]],'l f')+k.vcircle(13.2,2.4,3.6,.35,'x','t')+
      k.box(14,3.3,0,1.3,1,.9)+k.line([[14,3.8,.8],[13.2,2.4,3.5]],'w');
    o+=k.box(11.8,5.4,0,2.6,2.2,1.6)+k.slotsY(12,7.6,.45,2.2,.6,4)+k.cyl(13.9,5.8,1.6,.22,2.4)+k.cyl(13,5.8,1.6,.22,1.9);
    o+=k.line([[10.5,9.25,0],[10.5,9.25,.95]],'l f')+
      k.line([[9.4,8.8,.05],[11.6,9.6,1.8]],'w')+k.line([[9.4,9.1,.05],[11.6,9.9,1.8]],'w');
    o+=k.box(11.6,9,0,2.8,2.4,1.8)+k.frustum(11.8,9.2,1.8,2.4,2,.6,.4)+k.slotsY(11.8,11.4,.45,2.4,.7,4);
    o+=k.pyramid(1.2,10.6,1.8,1.2)+k.pyramid(3.2,11.4,1.3,.9)+k.pyramid(.6,12.4,1,.6);
    o+=k.frustum(6.6,11.6,0,1.3,.8,.5,.15)+k.frustum(8.1,11.6,0,1.3,.8,.5,.15)+k.frustum(7.35,11.6,.5,1.3,.8,.5,.15);
    o+=k.line([[.4,13.3,.02],[15.6,13.3,.02]],'l f')+k.line([[.4,13.7,.02],[15.6,13.7,.02]],'l f')+
      [0,1].map(i=>k.box(10+i*2.2,12.9,.05,2,1.2,.8)).join('');
    return o;}));
  /* 3 · the fab, with the robots that run it as layer 10 */
  k.at(B[0],B[1],FS); fab(k,leds).forEach(q=>put(q[0],-78+q[1]*.01,q[2])); k.at(0,0,1);
  put(1,-77,far(B[0],B[1],FS,()=>xfmr(k,1.6,15.5,1)));
  /* 1 · the lines in: each source to a collecting pylon, then over one more to the site */
  {const lines=c=>k.curve(g(W,15,11.4,1.4),[-5,13.9,2.24],.3,c)+k.curve(g(N,14,11.4,3),[-5,16.1,2.24],.3,c)+k.curve(g(S,12.4,11.2,1.6),[-5,16.1,2.24],.4,c)+
    k.curve([-5,14.15,2.89],[-1.6,9.6,2.89],.3,c)+k.curve([-1.6,7.4,2.89],[2.6,3.5,3.7],.3,c);
  put(1,-70,k.pylon(-5,15,3.6)+k.pylon(-1.6,8.5,3.6)+lines('l')+lines('mv-power'));}
  put(2,-69,k.line([[2,-12.4,.02],[5,-.3,.02]],'d'));
  put(3,-68,k.line([[24,-12.4,.02],[24,-.3,.02]],'d'));

  /* the road along the front, part of the ground rather than a layer, and the
     drive up to the dock; the autonomous cars on it are layer 10 */
  parts.push([-.5,k.free(()=>`<g class="dc-ground dc-road">${k.box(-70,38,-.35,160,4.5,.35)}`+
    `${k.line([[-70,40.25,.01],[90,40.25,.01]],'d')}${k.line([[-70,38.35,.01],[90,38.35,.01]],'l f')}`+
    `${k.line([[-70,42.15,.01],[90,42.15,.01]],'l f')}</g>`)]);
  /* street lights along the verge, part of the ground like the road */
  for(let x=-42;x<=74;x+=9) parts.push([x+37,k.free(()=>`<g class="dc-ground">${k.line([[x,37.6,0],[x,37.6,2.6],[x,38.4,2.75]])}${k.box(x-.15,38.25,2.6,.3,.5,.12)}</g>`)]);
  for(let x=-37.5;x<=70;x+=4.5) parts.push([x+36,k.free(()=>`<g class="dc-ground">${k.cyl(x,36.2,0,.08,.5)}${k.lathe(x,36.2,[[.5,.55],[1.2,.4],[1.9,.05]])}</g>`)]);
  /* the site's fence: posts along the two near sides, a rail round all four */
  parts.push([-.8,`<g class="dc-ground">${k.line([[0,34,.5],[0,0,.5],[44,0,.5]],'l f')}</g>`]);
  parts.push([78.5,`<g class="dc-ground">${k.line([[0,34,.5],[44,34,.5],[44,0,.5]],'l f')}${[...Array(22)].map((_,i)=>k.line([[i*2,34,0],[i*2,34,.5]],'l f')).join('')}${[...Array(17)].map((_,i)=>k.line([[44,i*2,0],[44,i*2,.5]],'l f')).join('')}</g>`]);
  [[-12,38.3],[-1,40.5],[9,38.3],[20,40.5],[30,38.3],[39,40.5]].forEach((q,i)=>{const a=vec(14,0,0);
    put(10,90+i,mv('mv-car',k.free(()=>car(k,q[0],q[1],1.1)),`--mx:${a[0]}px;--my:${a[1]}px;animation-delay:-${(i*2.3)%9}s`));});

  /* 1 · a car park by the road with five chargers, three cars on charge (10).
     The cars run along y: drawn along x with x and y swapped, then mirrored. */
  {const X0=-12.4, Y0=30.8, bay=2.3;
    parts.push([12,`<g class="dc-ground">${k.face([[X0,Y0,.01],[X0+5*bay,Y0,.01],[X0+5*bay,Y0+4.6,.01],[X0,Y0+4.6,.01]],'t')}`+
      [...Array(6)].map((_,i)=>k.line([[X0+i*bay,Y0+.2,.02],[X0+i*bay,Y0+4.2,.02]],'l f')).join('')+'</g>']);
    for(let i=0;i<5;i++){const x=X0+i*bay+.9, y=Y0+.15;
      put(1,x+y,k.box(x,y,0,.5,.3,1.2)+k.panel(x+.08,y+.3,.6,.34,.4,'y','t')+k.box(x-.05,y-.05,1.2,.6,.4,.08));}
    [0,2,3].forEach((i,j)=>{const x=X0+i*bay+.48, y=Y0+.9, s=.9;
      put(1,x+y+.5,['w','mv-power'].map(c=>k.curve([x+.67,Y0+.45,.7],[x+.2,y+.3,.6],.3,c)).join(''));
      put(10,x+y+3,`<g transform="scale(-1,1)">${k.free(()=>car(k,y,x,s))}</g>`);});}
  /* 1 · more of the plant: battery containers by the substation, diesel for
     the generators, water stored for the cooling plant */
  [4.2,5.6].forEach(y=>put(1,y+3,k.box(.4,y,0,2.4,1.05,1)+k.slotsY(.6,y+1.05,.25,2,.5,4)));
  put(1,26.2,k.cyl(7.6,17.4,0,.7,1)+k.ellipse(7.6,17.4,.5,.7,'l f')+k.cyl(7.6,19.3,0,.7,1)+k.ellipse(7.6,19.3,.5,.7,'l f'));
  put(1,66,k.cyl(41.6,24.4,0,.9,2.4)+k.ellipse(41.6,24.4,1.2,.9,'l f')+k.cyl(41.6,26.6,0,.9,2.4)+k.ellipse(41.6,26.6,1.2,.9,'l f'));
  /* 5 · the operator's offices beside the dock */
  put(5,59,k.box(14,28.2,0,7,3.6,2.6)+k.slotsY(14.2,31.8,.35,6.6,.7,9,'glass')+k.slotsY(14.2,31.8,1.45,6.6,.7,9,'glass')+
    k.box(14.6,28.6,2.6,1.6,1.4,.45)+k.box(17.2,28.6,2.6,1,1,.3)+[0,1,2,3].map(i=>k.line([[21,28.6+i*.8,.4],[21,28.6+i*.8,2.2]],'l f')).join('')+
    k.line([[22.6,29.6,.02],[27.2,29.6,.02],[27.2,32.2,.02],[22.6,32.2,.02]],'l f')+[0,1,2,3].map(i=>k.line([[22.8+i*1.15,29.7,.05],[22.8+i*1.15,32.1,.05]],'l f')).join(''));

  /* 5 · the building: a floor laid in tiles and a low cut wall round it */
  put(5,0,floor(k,10,8,22,18,F));
  put(5,18,k.box(10,7.7,0,22.3,.3,.7)+k.box(9.7,7.7,0,.3,18.6,.7));

  /* 1 · the grid comes in over pylons to the substation */
  /* the second pylon stands out towards the fab and feeds it as well */
  put(1,5,k.pylon(2.6,2.4,5.6)); put(1,8,k.pylon(13.5,-5.5,5.6));
  put(1,11,['l','mv-power'].map(c=>k.curve([2.6,1.3,4],[2.2,7.2,1.5],.3,c)+k.curve([2.6,1.55,4.7],[13.5,-4.65,4.7],.5,c)+
    k.curve([13.5,-4.4,3.7],[4.6,7.2,1.5],.4,c)).join(''));
  put(1,-60,['l','mv-power'].map(c=>k.curve([13.5,-6.6,3.7],[B[0]+2.1*FS,B[1]+16*FS,1.6*FS],.4,c)).join(''));
  [[1.6,7.4],[4.0,7.4],[6.4,7.4]].forEach((q,i)=>put(1,q[0]+q[1]+1.5,
    k.box(q[0],q[1],0,1.7,1.5,1.3)+[0,1,2,3].map(i=>k.panel(q[0]+1.7,q[1]+.2+i*.32,.2,.22,.9,'x','s2')).join('')+k.cyl(q[0]+.45,q[1]+.4,1.3,.14,.45)+k.cyl(q[0]+.85,q[1]+.75,1.3,.14,.45)+k.cyl(q[0]+1.25,q[1]+1.1,1.3,.14,.45)));
  /* backup generators, each a container with its exhaust stack */
  [13,16.6,20.2].forEach(y=>put(1,y+6.5,k.box(1.4,y,0,4.6,2.3,1.8)+k.slotsY(1.6,y+2.3,.35,4.2,1,6)+k.cyl(4.9,y+.6,1.8,.22,.8)+
    k.box(1.7,y+.3,1.8,2,1.7,.22)+[0,1].map(j=>k.ellipse(2.2+j*1,y+1.15,2.03,.4,'s1')+k.ellipse(2.2+j*1,y+1.15,2.03,.1,'t')).join('')));
  /* feeds into the hall, drawn heavy on the ground */
  put(1,19,['flow','mv-power'].map(c=>k.line([[8.1,8.2,.05],[9.5,8.2,.05],[9.5,10.7,.05],[11,10.7,.05]],c)+
           k.line([[6,14.2,.05],[9.5,14.2,.05],[9.5,13,.05],[11,13,.05]],c)+
           k.line([[6,21.4,.05],[9.5,21.4,.05],[9.5,15,.05],[11,15,.05]],c)).join(''));
  /* inside: UPS cabinets and battery strings */
  [10,12.2,14.4].forEach(y=>put(1,11+y+1.5,k.box(11,y,F,1.1,1.5,1.9)+k.slotsY(11.1,y+1.5,F+.4,.9,1,2)));
  [11.2,12.4,13.6].forEach(x=>put(1,x+24,k.box(x,17.4,F,.8,6.4,1.1)+[0,1,2,3,4,5].map(j=>k.line([[x+.8,17.8+j*1,F+.25],[x+.8,17.8+j*1,F+.85]],'l f')).join('')));

  /* 9 · a cell tower and a ground station dish under its satellite, the shelter
     where they meet the fibre, and three strands from there to the network racks */
  put(9,40,mast(k,40.6,3.4,6.6,false)+waves(40.6,3.4,7.2));
  put(9,38,dish(k,35.4,2.8,0,1.25));
  put(9,1000,sat(k,46.6,-1.4,7.4,1.5)+['w','mv-power'].map(c=>k.curve([36,3.2,3.5],[46.8,-.6,7.6],-.8,c)).join(''));
  put(9,42.5,k.box(36,5.6,0,2.6,1.7,1.5)+k.slotsY(36.2,7.3,.35,1.4,.7,3)+k.panel(37.8,7.3,.05,.6,1.2,'y','s2')+k.box(36.3,5.9,1.5,.8,.8,.25));
  put(9,39.2,[0,.3,.6].map(d=>['flow','mv-power'].map(c=>k.line([[36,6+d,.05],[29.5-d,6+d,.05],[29.5-d,9.2,.05]],c)).join('')).join('')+
    k.line([[40.6,4.2,.05],[40.6,6.4,.05],[38.6,6.4,.05]],'flow')+k.line([[35.4,3.5,.05],[36.8,3.5,.05],[36.8,5.6,.05]],'flow'));
  [26.8,27.8,28.8].forEach(x=>put(9,x+10.1,rack(x,9.2,F,2.4,6)));
  put(9,1001,k.box(15.8,9.35,2.85,13.8,.3,.08)+[17,20,23,26].map(x=>k.line([[x,9.5,2.85],[x,9.5,2.55]],'l f')).join(''));

  /* 4 · the compute rows */
  [10.2,13.4,16.6].forEach(y=>{for(let i=0;i<10;i++){const x=15.9+i*1;put(4,x+y+1.7,rack(x,y,F,2.4));}});

  /* 1 · air handlers on the far wall, the cooling plant outside it, and one
     cold and one warm pipe between each pair. A pipe is drawn in two parts, so
     the pumps and the low wall cannot cover the end that goes indoors. */
  const loops=[11.3,15.7,20.1];
  loops.forEach(y=>put(1,31.4+y+1.3,k.box(30.4,y-.6,F,1,1.8,2)+k.rowsY(30.4,y+1.2,F,1,2,5)));
  const chiller=(x,y)=>{let o=k.box(x,y,0,5.6,2.6,.22)+k.box(x+.15,y+.15,.22,5.3,2.3,1.15);
    for(let i=0;i<=24;i++) o+=k.line([[x+.4+i*.2,y+2.45,.34],[x+.4+i*.2,y+2.45,1.26]],'l f');
    o+=k.box(x+5.45,y+.45,.3,.3,1.1,.85)+k.line([[x+5.75,y+.65,.95],[x+5.75,y+1.35,.95]],'l f');
    [0,1,2].forEach(j=>{const cx=x+1+j*1.8, cy=y+1.3, z=1.67, p=(r,t)=>[cx+r*Math.cos(t),cy+r*Math.sin(t),z];
      o+=k.cyl(cx,cy,1.37,.74,.3);
      /* the blades are drawn flat and laid on the fan's plane by one matrix, so
         they turn as a circle would and not as an oval */
      {const c0=k.pt(cx,cy,z), s=k.sc(), m=[CS*U*s,.5*U*s,-CS*U*s,.5*U*s].map(n=>n.toFixed(3)).join(' '), q=(r,t)=>(r*Math.cos(t)).toFixed(3)+' '+(r*Math.sin(t)).toFixed(3);
        let bl='';
        for(let b=0;b<5;b++){const a=b*1.2566+.3; bl+=`<path class="s1" vector-effect="non-scaling-stroke" d="M${q(.13,a-.45)} L${q(.64,a-.2)} L${q(.64,a+.24)} L${q(.13,a+.35)} Z"/>`;}
        o+=`<g transform="matrix(${m} ${n1(c0[0])} ${n1(c0[1])})"><g class="mv mv-fan" style="animation-delay:-${j*.3}s">${bl}</g></g>`;}
      o+=k.ellipse(cx,cy,z+.01,.14,'s2')+k.ellipse(cx,cy,z+.06,.68,'l f')+k.ellipse(cx,cy,z+.06,.42,'l f')+
        k.line([p(-.68,0),p(.68,0)].map(q=>[q[0],q[1],z+.06]),'l f')+k.line([[cx,cy-.68,z+.06],[cx,cy+.68,z+.06]],'l f');});
    return o;};
  loops.forEach(y=>put(1,44.6+y,chiller(37.4,y-1.3)));
  /* the chilled-water pumps on the loop */
  loops.forEach(y=>put(1,36+y,k.cyl(35.6,y,0,.32,.42)+k.box(35.25,y-.2,.42,.7,.4,.3)));
  loops.forEach(y=>[['mv-cold',y,1],['mv-hot',y+.6,0]].forEach(([c,Y,inward])=>{
    const pipe=a=>{const p=inward?a:a.slice().reverse(); return k.line(p,'flow')+k.line(p,c);};
    put(1,35+y,pipe([[37.4,Y,.55],[33,Y,.55]]));
    put(1,58.6,pipe([[33,Y,.55],[33,Y,1],[31.4,Y,1]])+k.vcircle(31.41,Y,1,.17,'x','t'));}));

  /* 6 · storage cabinets and the databases on them */
  for(let i=0;i<7;i++){const x=15.9+i*1;put(6,x+21.6,rack(x,20.7,F,2.1,7));}
  put(6,46.6,dbase(k,24.6,21,F,1.9,3));
  put(6,48.8,dbase(k,26.8,21,F,1.5,2));

  /* 5 · the hall's near walls, low, so the room stays open to view */
  put(5,57,k.box(10,26,0,22.3,.3,.7)); put(5,58.5,k.box(32,7.7,0,.3,18.6,.7));

  /* 2 · materials in the laydown yard: cable drums, steel, ingots */
  [[2.6,28.4],[4.6,28.6],[3.4,30.8]].forEach(q=>put(2,q[0]+q[1]+1,k.lathe(q[0],q[1],[[0,.95],[.9,.95]])+k.ellipse(q[0],q[1],.9,.35,'l')));
  put(2,36,[0,.35,.7].map(z=>k.box(5.8,27.4,z,.5,4.4,.3)+k.box(6.6,27.4,z,.5,4.4,.3)).join(''));
  put(2,38.5,k.frustum(7.9,28,0,1.2,.7,.5,.16)+k.frustum(7.9,29,0,1.2,.7,.5,.16)+k.frustum(7.9,28.5,.5,1.2,.7,.5,.16));

  /* 10 · a humanoid in the aisle, an arm and a car at the dock, a drone over it */
  put(10,46,humanoid(k,21,23.8,F,1.3));
  put(10,62,k.box(35.4,27.8,0,4,4,.14)+k.ellipse(37.4,29.8,.15,1.4,'l f')+k.line([[36.9,29.2,.15],[36.9,30.4,.15]],'l f')+
    k.line([[37.9,29.2,.15],[37.9,30.4,.15]],'l f')+k.line([[36.9,29.8,.15],[37.9,29.8,.15]],'l f'));
  put(10,1010,mv('mv-hover',drone(k,37.6,29.6,3.2,1.1)));

  /* in the air above the hall: 3 · a server tray lifted out of a rack,
     with its chips; 7 · the model the racks run; 8 · the agents on top */
  put(4,1029,k.line([[18.3,10.65,F+2.4],[18.3,10.65,5.6]],'d'));
  put(4,1030,k.box(16.6,9.6,5.6,3.6,2.6,.16)+[0,1,2,3,4].map(i=>k.line([[16.9+i*.7,12.2,5.6],[16.9+i*.7,12.5,5.6]])).join(''));
  put(3,1031,[[17,10],[18.5,10],[17,11.2],[18.5,11.2]].map(q=>k.box(q[0],q[1],5.76,.95,.9,.22)+k.box(q[0]+.2,q[1]+.2,5.98,.55,.5,.1)).join('')+
    [0,1,2].map(i=>k.box(19.75,10+i*.75,5.76,.55,.55,.5)).join(''));
  /* a glass deck in the air behind the hall: what runs on the hardware */
  parts.push([1010,`<g class="dc-deck">${k.box(13,.6,4.2,18.6,6.2,.08,'glass')}${k.line([[17,6.8,4.2],[17.3,10.2,F+2.4]],'d')}${k.line([[27,6.8,4.2],[27.2,10.2,F+2.4]],'d')}</g>`]);
  put(7,1020,model(k,14.2,3.4,4.3));
  const win=(x,y,z,w,h)=>k.panel(x,y,z,w,h,'y','s1')+k.panel(x,y,z+h-.4,w,.4,'y','t')+
    [1,2,3].map(i=>k.line([[x+.3,y,z+h-.4-i*.5],[x+w-(i===3?1:.3),y,z+h-.4-i*.5]],'l f')).join('');
  put(8,1030,win(22.4,2.2,4.3,3,2.3)); put(8,1032,win(25,3.8,4.3,3,2.3)); put(8,1034,win(27.6,5.4,4.3,3,2.3));

  parts.sort((a,b)=>a[0]-b[0]);
  const pins=[[1,-13.2,14.9,2.3],[2,.2,-18.65,.2],[3,17,-23.6,4],[4,25,16.6,2.7],[5,12,26.2,.9],
    [6,18,21.1,2.4],[7,17,3.4,7.9],[8,26.5,3.8,6.6],[9,36,3.2,3.6],[10,21,23.8,2.9]];
  return parts.map(p=>p[1]).join('')+pins.map(q=>k.pin(q[1],q[2],q[3],q[0])).join('');
}

/* ── the loop: robots on one plate, the data centre on the other, both built
   from the campus's own parts and as wide as the campus, so a cabinet is the
   same size in both. Over the top: robots, tower, satellite, dish, storage.
   Then training in the racks, the model on its glass deck, a small copy of it,
   and back along the lower arrow to the tower and every robot.
   data-s names the step, or steps, a part belongs to; nothing moves unless its
   step is on. Act, send and store are always on, the other three take turns. lp-only parts show only then, lp-late ones a moment later.
   tall stacks the two plates for a phone, the data centre above. ── */
function loop(k,tall){
  const RO=tall?[23.7,32]:[0,29], DC=tall?[0,0]:[29,0], P=16, F=.15, parts=[], n1=v=>v.toFixed(1), leds=lights(k);
  const g=(s,l,b,c)=>parts.push(`<g class="${s?'lp-part':'lp-ground'} ${c||''}"${s?` data-s="${s}"`:''} style="--c:var(--${l})">${b}</g>`);
  const poly=(a,c)=>`<path class="${c}" d="M${a.map(q=>n1(q[0])+' '+n1(q[1])).join(' L')} Z"/>`;
  /* a filled arrowhead on the screen, its tip at p, pointing along v */
  const head=(p,v,r)=>{const L=Math.hypot(...v), u=v[0]/L*r, w=v[1]/L*r;
    return poly([p,[p[0]-u*1.7-w*.8,p[1]-w*1.7+u*.8],[p[0]-u*1.7+w*.8,p[1]-w*1.7-u*.8]],'lp-head');};
  const arrow=(a,b,t,r)=>{const A=k.pt(...a), B=k.pt(...b), v=[B[0]-A[0],B[1]-A[1]]; return head([A[0]+v[0]*t,A[1]+v[1]*t],v,r||8);};
  const pulse=(...L)=>L.map(l=>k.line(l,'lp-pulse')).join('');
  const chev=(q,r)=>{const p=k.pt(...q); return `<g class="lp-rise">${[0,1].map(i=>`<path class="lp-chev" d="M${n1(p[0]-r)} ${n1(p[1]+i*r*.8)} l${r} ${-r*.8} l${r} ${r*.8}"/>`).join('')}</g>`;};
  /* one broad arrow along the curve A, C, B (screen points) from t0 to t1: thin
     where it starts, w wide at the head, with a row of chevrons inside that
     shows the direction even when nothing moves */
  const band=(A,C,B,t0,t1,w)=>{
    const at=t=>[0,1].map(i=>(1-t)*(1-t)*A[i]+2*t*(1-t)*C[i]+t*t*B[i]), dir=t=>{const v=[0,1].map(i=>2*(1-t)*(C[i]-A[i])+2*t*(B[i]-C[i])), L=Math.hypot(...v); return [v[0]/L,v[1]/L];};
    const off=(t,d)=>{const p=at(t), v=dir(t); return [p[0]-v[1]*d,p[1]+v[0]*d];};
    let len=0; for(let i=0,p=at(t0);i<40;i++){const q=at(t0+(t1-t0)*(i+1)/40); len+=Math.hypot(q[0]-p[0],q[1]-p[1]); p=q;}
    const te=t1-(t1-t0)*w*2.1/len, ts=[...Array(25)].map((_,i)=>t0+(te-t0)*i/24), half=t=>w*(.22+.28*(t-t0)/(te-t0));
    const n=Math.round(len/46), marks=[...Array(n)].map((_,i)=>{const t=t0+(te-t0)*(i+.6)/n, p=at(t), v=dir(t), r=half(t)*.62;
      return `<path class="lp-mark" style="animation-delay:${(i*.14).toFixed(2)}s" d="M${n1(p[0]-v[0]*r-v[1]*r)} ${n1(p[1]-v[1]*r+v[0]*r)} L${n1(p[0])} ${n1(p[1])} L${n1(p[0]-v[0]*r+v[1]*r)} ${n1(p[1]-v[1]*r-v[0]*r)}"/>`;}).join('');
    return poly([...ts.map(t=>off(t,half(t))),off(te,w*1.05),at(t1),off(te,-w*1.05),...ts.slice().reverse().map(t=>off(t,-half(t)))],'lp-band')+marks;};
  /* a road from a to b, bulging by h = [across, down], and what travels on it: a packet moves
     evenly along the straight line while a second group lifts it along the arc */
  const road=(s,a,b,h,t0,t1,l,cargo,wait)=>{
    const A=k.pt(...a), B=k.pt(...b), X=B[0]-A[0], Y=B[1]-A[1];
    /* the frame takes in the top of the arc */
    {const m=h.map(v=>v+Math.sign(v)*22), e=m[0]/(2*CS*U); k.pt((a[0]+b[0])/2+e,(a[1]+b[1])/2-e,(a[2]+b[2])/2-m[1]/U);}
    g(s,l,band(A,[(A[0]+B[0])/2+2*h[0],(A[1]+B[1])/2+2*h[1]],B,t0,t1,17));
    parts.push(`<g class="lp-part lp-only" data-s="${s}" style="--c:var(--${l});--mx:${n1(X)}px;--ey:${n1(Y)}px;--bx:${n1(h[0])}px;--my:${n1(h[1])}px">${cargo.map((c,i)=>{
      const d=`style="animation-delay:${(wait+i*.93).toFixed(2)}s"`; return `<g class="lp-x" ${d}><g class="lp-y" ${d}>${c}</g></g>`;}).join('')}</g>`);};

  /* 10 · the robots, all at work, in front of the 9 · cell tower. No link
     passes in front of another robot */
  const M=[2.2,2.2,11.4], a=[RO[0]+M[0],RO[1]+M[1],M[2]], to=[[5.6,13.2,2.9],[4.6,8.6,6.6],[13,9.6,5.2],[13.2,3.2,4.6]];
  k.at(...RO); g('','muted',k.plate(P,P));
  const wire=[[P,6.2,.05],[M[0],6.2,.05],[M[0],3.4,.05]], base=k.pt(13.2,3,.3);
  g('update','l9',k.line(wire,'flow'));
  g('send update','l9',mast(k,M[0],M[1],10.6,false)+rings(k,...M));
  g('act update','l10',`<g class="mv-arm" style="transform-origin:${n1(base[0])}px ${n1(base[1])}px">${arm(k,13.2,3,0,1.6,1.5)}</g>`+humanoid(k,4.6,8.6,0,2.4)+
    k.ellipse(13,9.6,.01,1.3,'l f')+`<g class="mv-hover">${drone(k,13,9.6,3.9,1.5)}</g>`+
    `<g class="mv-truck" style="--mx:${n1(1.1*CS*U)}px;--my:${n1(.55*U)}px">${car(k,2,12,1.75)}</g>`);
  /* the links never rest: up to the tower. An update comes down in a lane of
     its own, on the outer side of the way up */
  const out=q=>q[1]-q[0]>5?-1:1, lane=q=>[q[0]+.75*out(q),q[1]-.75*out(q),q[2]], top=q=>[M[0]+.3*out(q),M[1]-.3*out(q),M[2]];
  g('send','l10',to.map(q=>k.line([q,M],'lp-link')).join(''));
  g('send','l10',pulse(...to.map(q=>[q,M]))+to.map(q=>arrow(q,M,.5)).join(''),'lp-only');
  g('update','l7',to.map(q=>k.line([top(q),lane(q)],'lp-link')).join('')+pulse(...to.map(q=>[top(q),lane(q)]))+to.map(q=>arrow(top(q),lane(q),.98)).join(''),'lp-only lp-late');
  g('update','l7',pulse(wire),'lp-only lp-late');
  g('update','l10',[[2.6,14,3.4],[3.1,10.1,6.4],[15.4,8.4,4.4],[14.6,1.8,5.6]].map(q=>chev(q,8)).join(''),'lp-only lp-last');

  /* the data centre: 5 · its hall, as large as on the campus, with the 9 · dish outside */
  const H=6, W=22, Q=16.4;
  k.at(...DC); g('','muted',k.plate(H+W+.6,Q+.6));
  g('','l5',floor(k,H,.3,W,Q,F)+k.box(H,0,0,W+.3,.3,.7)+k.box(H-.3,0,0,.3,Q+.6,.7));
  g('','muted',k.box(H+.6,-4.4,4.2,16,5,.08,'glass'));
  /* 4 · the compute rows, spaced as on the campus */
  g('train','l4',[1.2,4.4,7.6].map(y=>[...Array(14)].map((_,i)=>cabinet(k,leds,H+1.8+i,y,F,2.4)).join('')).join(''));
  /* 7 · the model the racks run */
  const Z=4.3, G=2.25, mx=H+1.8, my=-2;
  g('train optimise','l7',model(k,mx,my,Z,G));
  {const L=[4,8.5,13].map(x=>[[H+x,1.6,F+2.4],[H+x,my,Z]]);
    g('train','l4',L.map(l=>k.line(l,'d')).join('')+pulse(...L)+L.map(l=>arrow(...l,.8,8)).join(''),'lp-only');}
  /* 6 · storage: the databases and the cabinets beside them */
  const S=14.2;
  g('store','l6',dbase(k,H+2.2,S+.4,F,2.2,3)+dbase(k,H+4.6,S+.4,F,1.7,2)+[...Array(7)].map((_,i)=>cabinet(k,leds,H+6.1+i,S,F,2.1,7)).join(''));
  g('store','l10',[[2.2,3],[4.6,2.5]].map((q,i)=>`<g class="lp-drop" style="animation-delay:${i*.5}s">${k.ball(H+q[0],S+.4,q[1],.4,'lit')}</g>`).join(''),'lp-only');
  /* the stored data goes to the racks: arrows laid flat on the floor */
  g('train','l6',[3.4,8.1,11.6].map(x=>k.face([[x-.4,12],[x-.4,10.6],[x-1,10.6],[x,9],[x+1,10.6],[x+.4,10.6],[x+.4,12]].map(q=>[H+q[0],q[1],F+.02]),'lp-band')+pulse([[H+x,11.9,F],[H+x,9.6,F]])).join(''),'lp-only');
  /* 7 · optimised: the same model, small enough to carry. The arrow to it goes
     round the end of the racks */
  const ox=H+15, oy=S+.4, small=.8;
  g('optimise','l7',model(k,ox,oy,F,small));
  {const A=k.pt(mx+6*G+.3,my,Z+3.2), B=k.pt(ox+6*small+.2,oy,F+1.5), C=k.pt(H+W+.6,7,1);
    g('optimise','l7',band(A,C,B,0,1,14),'lp-only');}
  /* 9 · the dish and its fibre into the hall */
  const dq=[2.8,7.4,0], line=[[2.8,9,.05],[2.8,S+.4,.05],[H+1.2,S+.4,.05]];
  g('send','l9',k.line(line,'flow')+dish(k,...dq,1.7));
  g('send','l10',pulse(line),'lp-only lp-late');
  k.at(0,0);
  const up=tall?[-215,0]:[0,-112], b=[DC[0]+3.5,DC[1]+7.9,4.6], c=[DC[0]+H+(tall?20:15),DC[1]+Q+1.2,0], d=[RO[0]+P+.3,RO[1]+6.2,0], e=up[0]/(2*CS*U);
  road('send',a,b,up,.05,.94,'l10',[0,1,2].map(()=>k.ball(...a,.46,'lit')),.5);
  g('send','l9',sat(k,(a[0]+b[0])/2+e-.6,(a[1]+b[1])/2-e-.6,(a[2]+b[2])/2-up[1]/U-.4,1.7));
  road('update',c,d,tall?[105,0]:[0,84],.03,1,'l7',[model(k,c[0]-1.8,c[1],-1,.62)],0);
  return parts.join('');
}

window.ISO={
  loop:tall=>draw(k=>loop(k,tall)).replace('class="iso"','class="iso lp-svg"'),
  layer:n=>LAYER[n]?draw(LAYER[n]):'',
  sub:(n,bi)=>SUB[n]&&SUB[n][bi]?draw(SUB[n][bi]):'',
  fig:key=>FIG[key]?draw(FIG[key]):'',
  how:(n,i)=>HOWFIG[n]&&HOWFIG[n][i]?draw(HOWFIG[n][i]):'',
  tech:(n,i)=>TECHFIG[n]&&TECHFIG[n][i]?draw(TECHFIG[n][i]):'',
  dc:()=>{const k=kit(); const body=campus(k); return k.svg(body,'',16).replace('class="iso"','class="iso dc-svg"');}
};
})();
