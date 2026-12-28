/* 可在第 1、5 镜共用的空间。所有贴印均由本页生成，无外部图片、字体或音频。 */
(function(root){
'use strict';
function makeHall(canvas){
  const T=root.THREE, W=root.Wildfire;
  const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true,alpha:false});
  renderer.setPixelRatio(1); renderer.setSize(1920,1080,false);
  renderer.outputColorSpace=T.SRGBColorSpace;
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(36,16/9,.025,80);
  scene.background=new T.Color(0xf6f6f6);camera.position.set(0,2,0);
  const wave=W.field(T), scarlet=W.field(T);
  wave.uFog.value=.87;wave.uEdge.value=1.19;scarlet.uR.value=100;
  const mat=(color,size,opt={})=>W.paint(T,wave,color,size,opt);
  const prop=(color,size,opt={})=>W.paint(T,scarlet,color,size,opt);
  const attach=(p,o,x=0,y=0,z=0)=>{p.add(o);o.position.set(x,y,z);return o;};
  const group=(p,...q)=>attach(p,new T.Group(),...q);
  const mesh=(p,g,m,...q)=>attach(p,new T.Mesh(g,m),...q);
  const cube=new T.BoxGeometry(), plane=new T.PlaneGeometry(),sphere=new T.SphereGeometry(1,16,12);
  function box(p,m,x,y,z,w,h,d){const a=mesh(p,cube,m,x,y,z);a.scale.set(w,h,d);return a;}
  function plate(p,m,x,y,z,w,h){const a=mesh(p,plane,m,x,y,z);a.scale.set(w,h,1);return a;}
  function bead(p,m,x,y,z,r){const a=mesh(p,sphere,m,x,y,z);a.scale.setScalar(r);return a;}
  function cyl(p,m,x,y,z,r,h,n=24){return mesh(p,new T.CylinderGeometry(r,r,h,n,1),m,x,y,z);}
  function pipe(p,m,pts,r,segments=24,sides=6){
    const path=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)));
    return mesh(p,new T.TubeGeometry(path,segments,r,sides,false),m);
  }
  function stamp(w,h,draw){
    const b=document.createElement('canvas');b.width=w;b.height=h;
    const g=b.getContext('2d');g.fillStyle='white';g.fillRect(0,0,w,h);g.fillStyle=g.strokeStyle='#050505';
    g.textAlign='center';g.textBaseline='middle';draw(g,w,h);
    const tex=new T.CanvasTexture(b);tex.anisotropy=4;return tex;
  }
  function seal(g,x,y,r){
    g.save();g.translate(x,y);g.lineWidth=3;
    for(let i=0;i<16;i++){
      g.rotate(Math.PI/8);g.beginPath();g.moveTo(-r*.1,r*.62);g.lineTo(0,r*(i%2?.84:1));
      g.lineTo(r*.1,r*.62);g.fill();
    }
    g.beginPath();g.arc(0,0,r*.58,0,2*Math.PI);g.stroke();
    g.font='bold '+r*.86+'px Georgia,serif';g.fillText('§',0,r*.035);g.restore();
  }
  function decree(num){
    return stamp(640,920,(g,w,h)=>{
      for(const [d,k] of [[17,5],[27,1.7],[48,2]]){
        g.lineWidth=k;g.strokeRect(d,d,w-2*d,h-2*d);
      }
      for(const x of [48,592])for(const y of [48,872])seal(g,x,y,27);
      seal(g,320,127,75);
      for(let i=0;i<5;i++){
        g.fillRect(90,115+i*10,132-i*13,2.2);g.fillRect(418+i*13,115+i*10,132-i*13,2.2);
      }
      g.font='bold 49px Georgia,serif';g.fillText('EDUCATIONAL',320,240);
      g.font='bold 104px Georgia,serif';g.fillText('DECREE',320,319);
      g.fillRect(84,377,472,4);g.fillRect(84,385,472,2);
      g.font='bold 84px Georgia,serif';g.fillText('Nº '+num,320,446);
      g.fillRect(84,497,472,5);
      // 排版纹理，避免出现与情节无关的可读伪引文。
      for(let i=0;i<10;i++){
        if(i===4)continue;
        let x=88+(i===0||i===5?32:0);
        const stop=i===3?398:i===9?444:550;
        while(x<stop){const k=Math.min(13+((x*11+7*i+num*5)%54),stop-x);
          g.fillRect(x,537+i*21,k,5+(i%3));x+=k+8;}
      }
      g.beginPath();g.arc(462,727,8,0,2*Math.PI);g.fill();
      g.fillRect(95,800,265,2.5);seal(g,486,800,62);
      g.font='italic 24px Georgia,serif';g.fillText('Hogwarts',220,824);
    });
  }
  const wall=mat(0x264fad,[6,6],{black:.065,pitch:.069,panel:1});
  const stone=mat(0x5066af,[.4,6.3],{black:.14,pitch:.058,panel:1,tilt:1.26});
  const dark=mat(0x19245c,[.7,2.7],{black:.57,pitch:.054,panel:1});
  const rib=mat(0x19317d,[6.7,.6],{black:.34,pitch:.053});
  const brass=mat(0xffaf27,[1.55,.45],{black:-.06,panel:1,glow:.08,pitch:.037});
  const floorDark=mat(0x182976,[1.6,2.1],{black:.32,panel:1,pitch:.05,wood:.4,floor:1});
  const floorLight=mat(0x398fc7,[1.6,2.1],{black:-.09,panel:1,pitch:.071,floor:1});
  const outer=mat(0x471949,[1.41,2.06],{panel:1,black:.59,wood:1,pitch:.038});
  const inner=mat(0xd15730,[1.4,2],{panel:1,black:.19,wood:1,pitch:.041});
  const prints=[28,25,27,24,26,23].map(n=>mat(0xffda88,[1.31,1.88],{panel:1,black:-.33,stamp:decree(n),pitch:.045,glow:.06}));
  const gallery=group(scene),decrees=[];
  function framed(p,x,y,z,index,side,tilt){
    const a=group(p,x,y,z);a.rotation.order='YXZ';a.rotation.y=-side*1.278;
    a.rotation.z=tilt;
    box(a,outer,0,0,0,1.65,2.26,.116);
    box(a,brass,0,0,.066,1.555,2.165,.032);
    box(a,inner,0,0,.091,1.491,2.101,.05);
    box(a,dark,0,0,.12,1.396,2.006,.035);
    plate(a,prints[index%prints.length],0,0,.139,1.31,1.88);
    for(const i of [-1,1])for(const j of [-1,1])bead(a,brass,i*.77,j*1.073,.101,.038);
    decrees.push({a,side,x,z,index,tilt});
  }
  for(let j=0;j<15;j++) for(let k=0;k<4;k++){
    box(gallery,(j+k)%2?floorDark:floorLight,(k-1.5)*1.6,-.064,-6.12-j*2.1,1.596,.12,2.096);
  }
  for(const side of [-1,1]){
    box(gallery,wall,3.31*side,3.6,-20,.19,7.24,33);
    box(gallery,dark,3.16*side,.42,-20,.15,.84,33);
    box(gallery,brass,3.045*side,.81,-20,.075,.065,33);
    for(const x of [2.29,2.37])box(gallery,brass,x*side,.002,-20,.029,.005,33);
    for(let j=0;j<8;j++){
      const z=-5.07-j*4.23;
      const col=group(gallery,side*2.96,0,z);
      box(col,dark,0,3.15,0,.52,6.3,.52);
      for(let k=-1;k<=1;k++)cyl(col,stone,-side*(k===0?.267:.19),2.83,k*.22,.119,5.66,12);
      for(const y of [.17,.46,.56,3.79,3.9,4.1]){
        const w=y===.17||y===4.1?.88:.78;
        box(col,y===.56||y===3.9?brass:dark,-side*.03,y,0,w,y===.17?.33:.1,w);
      }
      const pts=[[2.7,3.82],[2.60,4.84],[2.19,5.85],[1.44,6.82],[0,7.82]].map(([x,y])=>[x*side,y,z]);
      pipe(gallery,rib,pts,.153);
      pipe(gallery,brass,pts.map(([x,y,z])=>[x-.115*side,y-.04,z+.073]),.032);
      if(j<6)for(let k=0;k<2;k++){
        const idx=j*2+k+(side===1?2:0);
        framed(gallery,side*2.9,2.15+(idx%3-1)*.115,z-1.18-k*1.88,idx,side,Math.sin(idx*63+30)*.045);
        if(j<4)framed(gallery,side*2.91,4.57+(k-.5)*.22,z-1.18-k*1.88,idx+3,side,Math.cos(idx*13)*.067);
      }
    }
  }
  // 远端尖拱窗。窗口与两条透视线把视线引回爆筒。
  const glass=mat(0x168aff,[6.4,7.7],{glow:.58,black:-.15});
  plate(gallery,glass,0,4.35,-38,7.62,9.1);
  const vault=mat(0x2f56bc,[8,32],{pitch:.11,black:-.38,glow:.41,tilt:.9});
  box(gallery,vault,0,8.17,-21,8,.3,36);
  for(const side of [-1,1])box(gallery,vault,side*2.33,7.07,-21,4.1,.14,36).rotation.z=-side*.65;
  for(let j=-3;j<=3;j++)box(gallery,dark,j*.914,3,-37,.11,6,.23);
  for(const d of [1.1,2.21,3.33,4.44])box(gallery,stone,0,d,-37.03,6.4,.1,.15);
  for(let j=0;j<7;j++){
    const z=-5.07-j*4.23;
    const rosette=mesh(gallery,new T.TorusGeometry(.448,.083,8,32),brass,0,7.27,z);
    rosette.rotation.y=Math.PI*.02;
    for(let k=0;k<8;k++){
      const a=k*Math.PI/4;
      box(gallery,rib,.28*Math.sin(a),7.27+.28*Math.cos(a),z,.051,.54,.06).rotation.z=-a;
    }
  }
  // 只有红纸常驻彩色。盖、引信、金属圈与走廊共用波场，回到黑白时不留金边。
  const fire=group(scene,.07,1.745,-2.21);
  fire.rotation.order='ZXY';fire.rotation.z=1.087;fire.rotation.x=.31;
  const label=stamp(1024,1280,(g,w,h)=>{
    g.translate(w/2,h/2);g.rotate(Math.PI*.5);
    for(let i=0;i<2;i++){
      g.lineWidth=i?3:10;g.strokeRect(-580+18*i,-405+18*i,1160-36*i,810-36*i);
    }
    for(let j=0;j<2;j++){
      g.save();if(j)g.rotate(Math.PI);
      for(let i=-2;i<=2;i++){
        const x=i*114;g.beginPath();g.moveTo(x,-330);g.lineTo(x+16,-276);
        g.lineTo(x,-215);g.lineTo(x-16,-276);g.fill();
      }
      for(const x of [-382,382]){
        g.beginPath();g.moveTo(x-78,-274);g.lineTo(x,-283);g.lineTo(x+78,-274);g.lineTo(x,-265);g.fill();
      }
      g.restore();
    }
    g.font='bold 365px Georgia,serif';g.fillText('WWW',0,22,1060);
    for(const x of [-540,540])for(const y of [-365,365]){
      g.beginPath();g.arc(x,y,13,0,2*Math.PI);g.fill();
    }
  });
  const skin=prop(0xa20b20,[1.044,.791],{pitch:.017,tilt:.58,wood:.58});
  const foil=prop(0xc90d26,[.474,.529],{pitch:.015,tilt:-.23,stamp:label,glow:.035});
  const tin=mat(0xffb027,[1.02,.11],{pitch:.015,panel:1,black:.2});
  const iron=mat(0x451838,[1.08,.04],{pitch:.015,panel:1,black:.69});
  const ash=mat(0xffe1a3,[.35,.32],{pitch:.012,panel:0,black:.025,wood:.43});
  const cord=mat(0xff7221,[.54,.064],{pitch:.012,black:.48});
  const body=cyl(fire,skin,0,0,0,.166,.792,80);
  const hull=new T.Mesh(body.geometry,W.contour(T,scarlet,2.55));fire.add(hull);
  mesh(fire,new T.CylinderGeometry(.1668,.1668,.528,76,1,true,-1.42,2.84),foil);
  for(const dir of [-1,1]){
    cyl(fire,iron,0,.368*dir,0,.174,.078,72);
    cyl(fire,tin,0,.369*dir,0,.175,.043,72);
    cyl(fire,ash,0,.408*dir,0,.159,.01,72);
    for(const [i,r] of [[.27,.0026],[.289,.0047],[.32,.0025],[.343,.0042],[.395,.0072]]){
      const ring=mesh(fire,new T.TorusGeometry(i<.33?.167:.174,r,8,72),i<.33?iron:ash,0,i*dir,0);
      ring.rotation.x=Math.PI/2;
    }
    for(let i=0;i<19;i++){
      const th=i*2*Math.PI/19;
      bead(fire,iron,Math.sin(th)*.176,.37*dir,Math.cos(th)*.176,.0074);
    }
  }
  for(const r of [.065,.13,.148]){
    mesh(fire,new T.TorusGeometry(r,.0035,7,64),iron,0,.415,0).rotation.x=Math.PI/2;
  }
  cyl(fire,iron,0,.422,0,.047,.027,40);
  cyl(fire,ash,0,.437,0,.032,.016,40);
  // 绳股沿曲线法截面缠绕，末端保留没有烧过的散纤维。
  const fuse=new T.CatmullRomCurve3([[0,.44,0],[-.011,.539,.023],[-.078,.619,.069],
    [-.086,.716,.06],[-.013,.83,.03],[-.008,.924,.028]].map(a=>new T.Vector3(...a)));
  mesh(fire,new T.TubeGeometry(fuse,72,.0144,10,false),cord);
  const basis=fuse.computeFrenetFrames(128,false);
  for(let j=0;j<3;j++){
    const strand=[];
    for(let i=0;i<=128;i++){
      const a=i/128*Math.PI*25+j*2.0944;
      const P=fuse.getPointAt(i/128);
      P.addScaledVector(basis.normals[i],.0116*Math.cos(a));
      P.addScaledVector(basis.binormals[i],.0116*Math.sin(a));strand.push(P.toArray());
    }
    pipe(fire,j===0?ash:iron,strand,.0054,152,5);
  }
  for(let j=0;j<6;j++)pipe(fire,iron,[[-.008,.914,.028],[-.009,.926,.028],[-.026+.008*j,.94+.006*Math.sin(2*j),.023+j*.002]],.0018,6,4);
  const tip=new T.Vector3(-.008,.932,.028);
  const center=fire.localToWorld(tip.clone());
  wave.uCenter.value.copy(center);
  // 球壳上每条射线用一串带方向的短笔代替圆形贴图。拖尾取同一轨迹的历史时刻。
  const blooms=[];
  function bloom(f0,P,v,g,n,span,tail,colorA,colorB,width){
    const geom=new T.BufferGeometry(),vel=[],attrs=[];
    for(let k=0;k<n;k++){
      const seed=(k*.61803398875+.23)%1;
      const angle=k*2.39996323,y=1-2*(k+.5)/n,r=Math.sqrt(1-y*y),s=v*(.59+.41*seed);
      for(let j=0;j<28;j++){
        vel.push(s*Math.cos(angle)*r,s*y,s*Math.sin(angle)*r);
        attrs.push(j/27,seed,(k*.32785)%1);
      }
    }
    geom.setAttribute('position',new T.BufferAttribute(new Float32Array(vel),3));
    geom.setAttribute('track',new T.BufferAttribute(new Float32Array(attrs),3));
    const uniforms={age:{value:0},life:{value:span},tail:{value:tail},gravity:{value:g},
      thick:{value:width},hot:{value:new T.Color(colorA)},cool:{value:new T.Color(colorB)}};
    const material=new T.ShaderMaterial({uniforms,depthWrite:false,transparent:true,toneMapped:false,
      vertexShader:`
        attribute vec3 track;
        uniform float age,life,tail,gravity,thick;
        uniform vec3 hot,cool;
        varying vec4 brush;
        varying vec2 orient;
        vec3 at(float t){
          float d=(1.-exp(-1.7*t))/1.7;
          return position*d-vec3(0.,gravity*(t-d)/1.7,0.);
        }
        void main(){
          float f=track.x,seed=track.y;
          float t=age-.035*seed-f*tail;
          vec4 p=modelViewMatrix*vec4(at(max(0.,t)),1.);
          vec2 tangent=(mat3(modelViewMatrix)*(at(max(0.,t)+.012)-at(max(0.,t)))).xy;
          orient=normalize(tangent+vec2(.00001));
          float a=(1.-smoothstep(.43+.29*seed,1.,age/life))*(1.-f*f);
          if(t<0.)a=0.;
          vec3 base=mix(hot,cool,track.z);
          float flare=(1.-smoothstep(.0,.17,f))*(.67+.33*sin(seed*39.+age*31.));
          brush=vec4(mix(base,vec3(1.,.97,.70),flare),a);
          gl_Position=projectionMatrix*p;
          gl_PointSize=clamp(thick*16./max(-p.z,.2)*(.59+.52*seed)*(1.-.58*f),1.,33.);
        }`,
      fragmentShader:`
        varying vec4 brush; varying vec2 orient;
        void main(){
          vec2 q=gl_PointCoord*2.-1.;q.y=-q.y;
          vec2 uv=vec2(dot(q,orient),dot(q,vec2(-orient.y,orient.x)));
          float r=length(uv*vec2(1.,2.7));
          float a=brush.a*(1.-smoothstep(.38,1.,r));
          if(a<.025)discard;
          gl_FragColor=vec4(brush.rgb,a);
          #include <colorspace_fragment>
        }`});
    const obj=attach(scene,new T.Points(geom,material),...P);
    obj.frustumCulled=false;obj.visible=false;
    blooms.push({obj,uniforms,f0,span});
  }
  bloom(15,center.toArray(),.66,1.2,39,.54,.16,0xff420e,0xffc12b,1.12);
  bloom(52,[-1.19,4.16,-10.8],5.9,3.5,106,1.12,.39,0xff1845,0xffcd25,7.2);
  bloom(64,[1.32,4.59,-12.4],6.3,3.5,113,1.14,.34,0xfa176b,0xffae27,8.8);
  bloom(77,[.02,3.91,-15.1],5.4,3.3,83,.99,.33,0x1dd0ff,0xfff3c3,7.8);
  bloom(95,[-.89,3.17,-6.7],2.2,2.5,56,.82,.25,0xff7a17,0xffcd25,4.2);


  // 右下署名直接进入底片。点题句始终属于合片层。
  const overlay=new T.Scene(),ortho=new T.OrthographicCamera(-960,960,540,-540,.01,10);
  ortho.position.z=1;
  const logo=document.createElement('canvas');logo.width=512;logo.height=112;
  const lg=logo.getContext('2d');lg.font='500 54px "Microsoft YaHei","Noto Sans CJK SC",sans-serif';
  lg.textAlign='right';lg.textBaseline='middle';lg.lineJoin='round';lg.lineWidth=4;
  lg.strokeStyle='rgba(0,0,0,.86)';lg.fillStyle='#fff';lg.strokeText('兜某妖 作品',505,56);lg.fillText('兜某妖 作品',505,56);
  const brand=new T.CanvasTexture(logo);brand.colorSpace=T.SRGBColorSpace;
  plate(overlay,new T.MeshBasicMaterial({map:brand,transparent:true,opacity:.57,depthTest:false,depthWrite:false}),760,-456,0,256,56);
  renderer.autoClear=false;
  function draw(){
    renderer.clear();renderer.render(scene,camera);renderer.clearDepth();renderer.render(overlay,ortho);
  }
  function pose(f){
    const h=W.home(f);
    fire.position.set(.07,1.745+h.liftPx*2.21/(540/Math.tan(Math.PI/10)),-2.21);
    fire.rotation.set(.31,0,1.087,'ZXY');fire.scale.setScalar(h.magnify);
    camera.position.set(0,2,0);camera.rotation.set(0,0,0);
    camera.fov=36;camera.updateProjectionMatrix();
    for(const q of decrees){q.a.position.x=q.x;q.a.rotation.z=q.tilt;}
    wave.uReserve.value=1;wave.uR.value=-1;
    for(const b of blooms)b.obj.visible=false;
    return h;
  }
  // 前 168 帧只用于展示同一空间的扩散、回吸和机械响应。尾 144 帧为合片底片。
  function study(i){
    const f=4056+i,h=pose(f);
    if(i<168){
      for(const b of blooms){
        const age=(i-b.f0)/60;
        b.obj.visible=age>0&&age<b.span;b.uniforms.age.value=age;
      }
      const a=W.ramp(0,16,i)*(1-W.ramp(142,168,i));
      const H=W.heart(i-15)+.66*W.heart(i-93);
      const p=W.ramp(0,83,i)*(1-W.ramp(87,168,i));
      wave.uReserve.value=1-W.ramp(0,52,i)*(1-W.ramp(116,168,i));
      wave.uR.value=i===0?-1:Math.pow(p,2.95)*44+2.48*p-.46;
      camera.position.z=-.16*p;camera.rotation.z=.023*Math.sin(Math.PI*2*i/168)*a;
      fire.position.y+=.029*H+.039*p;
      fire.rotation.z+=.057*H-.19*p;fire.rotation.x+=.12*p;
      fire.scale.set(...W.scale(.68*H));
      for(const q of decrees){
        const delay=q.index*2;
        const k=W.K(i-15-delay)+.64*W.K(i-54-delay)+W.K(i-93-delay);
        q.a.position.x=q.x-q.side*.096*k;
        q.a.rotation.z=q.tilt+.051*q.side*k;
      }
    }
    draw();return h;
  }
  return {renderer,scene,camera,wave,fire,decrees,tip,draw,pose,study};
}
root.makeHall=makeHall;
})(globalThis);
