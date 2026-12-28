/* 兜某妖 作品 · Wildfire · 可直接以普通 <script> 引入。数据和函数均以全片帧号为基准。 */
(function (root) {
  'use strict';
  const FPS=60, BEAT=39, END=4368, CUT=Object.freeze([0,312,644,1872,3120,4368]);
  const clamp=x=>Math.max(0,Math.min(1,x));
  const Q=x=>{x=clamp(x);return x*x*x*(10+x*(-15+6*x));};
  const ramp=(a,b,x)=>Q((x-a)/(b-a));
  const mod=(x,y)=>((x%y)+y)%y;
  // HTML 内调用 frame(镜号 1..5, 镜内秒)。传负值或越界可验相邻镜的手柄帧。
  function frame(shot,t){
    if(!Number.isInteger(shot)||shot<1||shot>5||!Number.isFinite(t))throw new RangeError('shot / t');
    return mod(CUT[shot-1]+Math.round(t*FPS),END);
  }
  function clock(f){
    f=mod(Math.round(f),END);
    const i=CUT.findIndex(x=>x>f)-1;
    return {f,sec:f/FPS,sample:f*800,beat:f/BEAT,bar:1+Math.floor(f/156),shot:i+1,local:f-CUT[i]};
  }
  // n 以帧为单位，0 是峰，7 帧回弹，18 帧归零。D 是两峰间距。
  function K(n){
    if(n<0)return Q((n+2)*.5);
    if(n>=18)return 0;
    const w=Math.PI/7,L=.26;
    return Math.exp(-L*n)*(Math.cos(w*n)+L/w*Math.sin(w*n))*(1-Q((n-14)/4));
  }
  function prep(n){return n>-6&&n<-2?-.18*Math.sin(Math.PI*(n+6)/4)**2:0;}
  // 首尾共用。F4224 起只剩一轮微呼吸，title 只交给合片层。
  function home(f){
    const u=clamp((f-4224)/144),b=u>0&&u<1?Math.sin(Math.PI*u)**4:0;
    return {liftPx:2.4*b,magnify:1+.002*b,title:ramp(4230,4242,f)*(1-ramp(4338,4356,f))};
  }
  function heart(n,D=BEAT){
    const speed=Math.max(1,18/Math.max(D,1));
    return prep(n)+K(speed*n)+.62*K(speed*(n-D));
  }
  // 每个主重拍可单独指定 Clap 的帧差。绝对事件相加，不在拍边界截断预备动作。
  const pairs=[16,24,32,40].map(b=>[b*BEAT,BEAT]);
  function chest(f,events=pairs){return events.reduce((s,[start,d])=>s+heart(f-start,d),0);}
  function scale(h){const y=1+.082*h;return [1/Math.sqrt(y),y,1/Math.sqrt(y)];}
  // 一切接口按实际帧号取样。x、y 是左上为原点的 0..1 画幅坐标，遮挡对象可超框。
  function gate(f){
    let k;
    if(Math.abs(f-312)<=12){
      k=f-312;
      return {type:'board',k,x:.50+.118*k,y:.50-.006*k,w:1.62,h:1.42,angle:-4};
    }
    if(Math.abs(f-644)<=12){
      k=f-644;
      return {type:'wave',k,x:.50+.017*k,y:.50-.107*k,w:1.94,h:1.60,angle:-9};
    }
    if(Math.abs(f-1872)<=12){
      k=f-1872;
      return {type:'window',k,x:.50,y:.465,w:.78*Math.exp(.044*k),h:1.66*Math.exp(.044*k),angle:0};
    }
    if(Math.abs(f-3120)<=12){
      k=f-3120;
      return {type:'dragon',k,x:.54+.022*k,y:.42+.017*k,w:.325*Math.exp(.009*k),angle:24};
    }
    return null;
  }
  const ons=[34.125,34.775,35.425,36.075,44.525,45.175,45.825,46.475];
  function candle(f,row,marks=ons){
    let y=0;
    marks.forEach((t,j)=>{
      const lane=j<4?row:8-row,peak=60*t+2*(lane-4);
      y+=.14*K(f-peak);
    });
    return y;
  }
  function seeds(f){return f<606?1:f<612?2:f<618?5:10;}
  // 每镜的假想终点与后一镜首帧均可用同一全局函数求值。
  function state(shot,seconds){
    const f=frame(shot,seconds);
    return {...clock(f),camera:camera(f),gate:gate(f),home:home(f),pulse:chest(f),
      silent:f>=600&&f<624,seedCount:seeds(f)};
  }

  // [绝对帧，累计路程 m，入口/出口速度 m/s，垂直 FOV°，画面顺时针滚转°]
  const keys=[
    [0,0,0,36,0],[78,.57,.7,32,-2],[156,2.24,2.5,38,0],[273,10.2,6,54,5],
    [312,14.75,8,55,6],[351,19.15,5.5,52,4],[429,23.9,2.6,44,0],[546,26.9,.85,34,-4],
    [600,27.35,.2,30,0],[618,27.38,0,30,0],[624,27.38,0,30,0],
    [644,29.38,12,59,-6],[663,32.86,10,59,-6],[780,46.51,4,51,-3],[936,52,1.2,37,0],
    [1248,67.6,4.8,44,7],[1560,104,9.2,48,0],[1794,166.4,22.8,55,-2],
    [1872,198.12,26,58,0],[1950,221.52,10,56,0],[2184,244.92,2,41,-6],
    [2496,265.72,6,50,10],[2808,317.72,14,57,-8],[2964,364.52,22,60,12],[3042,394.42,24,60,14],
    [3120,423.02,20,55,12],[3276,469.82,16,51,0],[3432,506.22,12,44,-12],
    [3588,542.62,16,52,-6],[3744,576.42,10,45,0],[3900,590.72,1,36,0],[4056,593.32,1,36,0],
    [4134,603.72,15,55,-7],[4176,612.82,11,50,-3],
    [4224,617.22,0,36,0],[4368,617.22,0,36,0]
  ];
  function camera(f){
    f=Math.max(0,Math.min(END,f));
    let i=1;while(i<keys.length-1&&keys[i][0]<f)i++;
    const a=keys[i-1],b=keys[i],df=b[0]-a[0],u=(f-a[0])/df,T=df/FPS,d=b[1]-a[1];
    const p=T*a[2],q=T*b[2],A=3*d-2*p-q,B=p+q-2*d;
    return {s:a[1]+u*(p+u*(A+u*B)),v:(p+u*(2*A+3*u*B))/T,
      fov:a[3]+(b[3]-a[3])*Q(u),roll:a[4]+(b[4]-a[4])*Q(u)};
  }
  // 单位米，局部空间。粒子头和拖尾分别以 t、t-Δt 求值，禁止逐帧积分。
  function spark(i,count,t,speed=7,drag=1.7,g=3.2){
    const y=1-2*(i+.5)/count,a=i*2.399963229728653,r=Math.sqrt(1-y*y);
    const d=drag===0?t:-Math.expm1(-drag*t)/drag;
    const fall=drag===0?.5*g*t*t:g*(t-d)/drag;
    return [speed*r*Math.cos(a)*d,speed*y*d-fall,speed*r*Math.sin(a)*d];
  }

  const vert=/*glsl*/`
    varying vec3 wPos, eyeN, eyeP;
    varying vec2 st;
    void main(){
      vec4 w=modelMatrix*vec4(position,1.);
      wPos=w.xyz; st=uv; eyeN=normalMatrix*normal;
      vec4 v=viewMatrix*w; eyeP=v.xyz;
      gl_Position=projectionMatrix*v;
    }
  `;
  const frag=/*glsl*/`
    varying vec3 wPos, eyeN, eyeP;
    varying vec2 st;
    uniform vec3 uCenter, uBase, uLight;
    uniform float uReserve, uFog, uFloor;
    #ifdef FAUVE
      uniform vec3 uAccent;
      uniform float uStrike;
    #endif
    #ifdef GLYPH
      uniform sampler2D uStamp;
    #endif
    uniform vec2 uSpan;
    uniform float uR, uPanel, uGlow, uPitch, uEdge, uWood, uTilt, uBlack;
    float hash(vec2 p){
      vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
      p3+=dot(p3,p3.yzx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    float vn(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                 mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
    }
    // 相位在表面，宽度按屏幕像素计算。小于约 2px 的周期退至平均覆盖。
    float hatch(float phase,float width){
      float dp=max(1.e-5,length(vec2(dFdx(phase),dFdy(phase))));
      float w=min(.86,width*dp);
      float x=abs(fract(phase)-.5)/dp;
      float a=1.-smoothstep(-.52,.52,x-.5*w/dp);
      return mix(a,min(.34,w),smoothstep(.23,.54,dp));
    }
    // 方向相干、错排的刮刀痕，返回颜料高度、色差。笔头略干，笔腹厚。
    vec2 dab(vec2 p){
      float row=floor(p.y);p.x+=hash(vec2(row,13.))*.87;
      vec2 id=floor(p),q=fract(p)*2.-1.;
      float k=hash(id),n=vn(p*vec2(6.,22.));
      float d=dot(q,q*vec2(.88,1.12))+.38*(n-.5);
      float mask=1.-smoothstep(.52,1.04,d);
      float ridge=1.-smoothstep(.03,.28,abs(d-.69));
      float hairs=vn(p*vec2(2.,14.)+vec2(0.,q.x*q.x*.45));
      return vec2(mask*(.25+.47*k+.23*hairs)+.25*ridge,mask*(k-.5));
    }
    void main(){
      vec3 N=normalize(eyeN); if(!gl_FrontFacing)N=-N;
      vec3 V=normalize(-eyeP), L=normalize(mat3(viewMatrix)*uLight);
      float light=clamp(.42+.57*dot(N,L)+uGlow*.5,0.,1.);
      vec2 p=st*uSpan/max(uPitch,.001);
      float fiber=vn(p*vec2(.85,4.4)), fleck=vn(p*3.);
      float bends=vn(p*.17)-.5;
      float s=sin(uTilt), c=cos(uTilt);
      vec2 b=mat2(c,-s,s,c)*p;
      b.y+=bends*1.32+.11*sin(.63*b.x);
      float aa=1.-smoothstep(.36,1.35,max(length(dFdx(p)),length(dFdy(p))));
      float grain=(fiber-.5)*aa;
      float wood=sin(6.*p.y+3.*vn(vec2(p.x*.24,p.y*.47)))*uWood*aa;
      vec2 foot=(wPos.xz-vec2(.07,-7.18))/vec2(1.42,.51);
      float shadow=uFloor*(1.-smoothstep(.14,1.16,length(foot)+.1*grain));
      float shade=clamp(1.-light+.16*bends+.13*grain+.07*wood+uBlack+.62*shadow,0.,1.);
      float j=.27*bends+.055*grain;
      float A=hatch(dot(p,vec2(-.530,.848))+j,.86+.83*shade);
      float B=hatch(dot(p,vec2(.799,.602))*.78-j,.78+.62*shade);
      float C=hatch(dot(p,vec2(-.643,.766))*1.55+2.*j,.83);
      float h=A*smoothstep(.07,.42,shade);
      h=max(h,B*smoothstep(.39,.69,shade));
      h=max(h,C*smoothstep(.67,.94,shade));
      // 硬表面四边压墨。曲面轮廓同时按掠射角收笔。
      vec2 edgeD=min(st,1.-st)/max(fwidth(st),vec2(.000001));
      float weight=mix(.72,2.4,clamp(shade,0.,1.))+.52*grain;
      float outline=uPanel*(1.-smoothstep(weight-.6,weight+.6,min(edgeD.x,edgeD.y)));
      outline=max(outline,1.-smoothstep(.04,.17+.075*shade,abs(dot(N,V))));
      vec3 ink=vec3(.006);
      vec3 page=vec3(.89)*(.98-.31*shade+.095*grain+.052*wood)*(1.-.94*max(uBlack,0.));
      vec3 drawing=mix(page,ink,clamp(max(.95*h,outline),0.,1.));

      #ifdef FAUVE
        // 大笔沿石面回旋，短笔逆着长笔挑起。两层都锁在 UV 上。
        b.y+=1.65*sin(.21*b.x+.14*b.y+2.4*bends)+.42*sin(.57*b.x-.19*b.y);
      #endif
      vec2 m=dab(b*vec2(.15,.63))+ .53*dab(b*vec2(.32,1.46)+vec2(.71,.46));
      float top=(m.x+.2*grain+.1*wood)*aa;
      vec2 slope=vec2(dFdx(top),dFdy(top));
      vec3 raised=normalize(N+vec3(-1.97*slope,0.));
      float shine=pow(max(0.,dot(raised,normalize(L+V))),18.);
      float lit=clamp(.47+.55*dot(raised,L),0.,1.);
      float facets=.72*lit+.28*floor(lit*5.+.5)/5.;
      #ifdef FAUVE
        // 阴影仍有纯色。用整束笔锋换色，避免补色等量混成灰。
        float load=vn(b*vec2(.083,.47));
        float drag=vn(b*vec2(.35,2.1));
        float turn=smoothstep(.54,.71,load+.58*m.y*aa+.15*bends);
        vec3 dye=mix(uBase,uAccent,turn);
        float body=clamp(.5+.74*m.y*aa+.36*grain+.21*wood,.06,.98);
        vec3 pigment=dye*(.67+.53*facets+.68*body+uGlow);
        float ridge=smoothstep(.62,1.16,top)*(.28+.72*facets);
        vec3 butter=mix(vec3(1.,.62,.10),vec3(1.,.98,.74),facets);
        pigment+=butter*(.55*shine+.48*ridge+.34*max(0.,slope.y));
        pigment+=uStrike*(.19*dye+vec3(1.,.64,.24)*(.036+.25*ridge));
        pigment=mix(pigment,vec3(.053,.012,.093),.58*outline);

        // 成束的长飞白与离散漆点共用一个带符号距离，退潮时沿原路收回。
        float bristles=(drag-.5)*aa;
        float spit=smoothstep(.64,.89,load+.32*bristles+.21*m.y*aa);
        float err=1.04*bends+.56*bristles+.56*(top-.53*aa)+1.22*spit;
        float dist=length(wPos-uCenter);
        float reach=uEdge*mix(.048,1.,smoothstep(.35,3.6,dist));
        float field=uR-dist+reach*err;
        float w=max(.52*fwidth(field),.013*reach);
        float M=uR<0.?0.:smoothstep(-w,w,field);
        float lip=(1.-smoothstep(.025,.22,abs(field)/reach))*M;
        float heat=exp2(-3.6*abs(field)/reach)*M;
        vec3 edge=pigment+vec3(1.,.31,.028)*.68*heat;
        edge=mix(edge,vec3(1.,.95,.52),.84*lip);
      #else
      vec3 pigment=mix(uBase*vec3(.29,.38,.64)+vec3(.009,.012,.033),
                       uBase*vec3(1.28,1.12,.99),facets);
      pigment*=max(.35,1.+.48*m.y*aa+.19*grain+.17*wood);
      pigment+=vec3(1.,.79,.47)*(.25*shine+.065*max(top-.7,0.))+uBase*uGlow;
      pigment=mix(pigment,ink,.38*outline);

      // 同一波心，米制半径。粗轮廓靠表面噪声，窄边靠笔触高度越界，回吸走同一等值面。
      float err=.63*bends+.26*(vn(b*vec2(.60,2.25))-.5)*aa+.48*(top-.53*aa);
      float field=uR-length(wPos-uCenter)+uEdge*err;
      float w=max(fwidth(field)*.66,.019*uEdge);
      float M=smoothstep(-w,w,field);
      if(uR<0.) M=0.;
      float lip=(1.-smoothstep(.014,.145,abs(field)/max(.0001,uEdge)))*M;
      vec3 edge=mix(pigment,vec3(1.,.60,.17),.40*lip);
      #endif
      vec3 outCol=mix(drawing,edge,M);
      #ifdef GLYPH
        float imprint=texture2D(uStamp,st).r;
        outCol=mix(ink,outCol,imprint);
      #endif
      outCol*=1.-.47*shadow;
      float fog=smoothstep(5.,39.,-eyeP.z)*uFog;
      #ifdef FAUVE
      outCol=mix(outCol,mix(vec3(.91),vec3(.58,.92,1.),M),fog*(1.-.48*M));
      #else
      outCol=mix(outCol,mix(vec3(.91),vec3(.20,.33,.64),M),fog);
      #endif
      // 仅在共用首尾帧启用。1920×1080，屏幕坐标按 16:9 换算。
      vec2 screen=gl_FragCoord.xy/vec2(1920.,1080.);
      vec2 q=(screen-vec2(.50,.765))*vec2(2.21,3.93);
      float d=length(q)+.034*(vn(screen*vec2(18.,13.))-.5);
      float reserve=(1.-smoothstep(.48,1.01,d))*smoothstep(3.,6.,-eyeP.z);
      float fiber2=vn(screen*vec2(383.,920.));
      outCol=mix(outCol,vec3(.938+.032*(fiber2-.5)),reserve*uReserve);
      gl_FragColor=vec4(outCol,1.);
      #include <colorspace_fragment>
    }
  `;
  // 共享球面半径、中心、粗糙幅度、光向。各物体保留独立色相、UV 尺度及笔触走向。
  function field(T){
    return {uCenter:{value:new T.Vector3()},uR:{value:-1},uEdge:{value:.27},
      uReserve:{value:0},uFog:{value:0},
      uLight:{value:new T.Vector3(-.45,.76,.52).normalize()}};
  }
  function paint(T,shared,color,span=[1,1],opt={}){
    const uniforms={...shared,uBase:{value:new T.Color(color)},uSpan:{value:new T.Vector2(...span)},
      uPanel:{value:opt.panel??0},uPitch:{value:opt.pitch??.043},uWood:{value:opt.wood??0},
      uTilt:{value:opt.tilt??.28},uGlow:{value:opt.glow??0},uBlack:{value:opt.black??0},uFloor:{value:opt.floor??0}};
    const defines={};
    if(opt.stamp){uniforms.uStamp={value:opt.stamp};defines.GLYPH=1;}
    if(opt.accent!=null){
      uniforms.uAccent={value:new T.Color(opt.accent)};
      uniforms.uStrike=shared.uStrike??{value:0};
      defines.FAUVE=1;
    }
    return new T.ShaderMaterial({uniforms,vertexShader:vert,fragmentShader:frag,defines,
      side:opt.side??T.FrontSide,toneMapped:false});
  }
  // 平滑焊接法线的主体可加这层背壳。硬方体用 panel，避免棱角破口。
  function contour(T,shared,width=2.1,res=[1920,1080]){
    return new T.ShaderMaterial({uniforms:{...shared,uSize:{value:new T.Vector2(...res)},uPx:{value:width}},
      side:T.BackSide,depthWrite:false,toneMapped:false,vertexShader:`
        uniform vec2 uSize; uniform float uPx; uniform vec3 uLight;
        varying vec3 posW;
        void main(){
          vec3 n=normalize(normalMatrix*normal);
          vec4 w=modelMatrix*vec4(position,1.);posW=w.xyz;
          vec4 h=projectionMatrix*viewMatrix*w;
          vec2 dir=(projectionMatrix*vec4(n,0.)).xy*uSize;
          float shade=dot(n,normalize(mat3(viewMatrix)*uLight));
          float px=uPx*(1.-.42*shade+.08*sin(51.*position.y));
          h.xy+=dir/max(.00001,length(dir))*2.*px*h.w/uSize;
          gl_Position=h;
        }`,fragmentShader:`
        uniform vec3 uCenter; uniform float uR; varying vec3 posW;
        void main(){
          float k=smoothstep(-.07,.07,uR-distance(posW,uCenter));
          gl_FragColor=vec4(mix(vec3(.004),vec3(.023,.016,.053),k),1.);
          #include <colorspace_fragment>
        }`});
  }
  root.Wildfire=Object.freeze({FPS,BEAT,END,CUT,Q,ramp,K,prep,heart,chest,scale,frame,clock,camera,home,keys,
    gate,ons,candle,seeds,state,spark,field,paint,contour,vert,frag});
})(globalThis);
