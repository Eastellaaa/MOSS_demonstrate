/* 原生 WebGL 3D 手机样机 —— 圆角挤出几何体，无拼接穿模 */
(function(){
  var canvas=document.getElementById('phone3d');
  if(!canvas)return;
  var gl=canvas.getContext('webgl',{antialias:true,alpha:true});
  if(!gl){canvas.parentNode.innerHTML='<p style="color:#fff">浏览器不支持 WebGL</p>';return;}

  /* ---- 矩阵工具 ---- */
  function I(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);}
  function MUL(a,b){var o=new Float32Array(16);for(var i=0;i<4;i++)for(var j=0;j<4;j++){var s=0;for(var k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s;}return o;}
  function PERSP(fov,asp,n,f){var t=1/Math.tan(fov/2);return new Float32Array([t/asp,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]);}
  function RX(a){var c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]);}
  function RY(a){var c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]);}
  function RZ(a){var c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]);}
  function TRANS(x,y,z){var m=I();m[12]=x;m[13]=y;m[14]=z;return m;}

  /* ---- 着色器：程序化棚拍环境反射 + 黑色钛金属 ---- */
  var VS='attribute vec3 aPos;attribute vec3 aNor;uniform mat4 uMVP;uniform mat4 uModel;varying vec3 vN;varying vec3 vP;varying vec3 vLocal;'+
    'void main(){vLocal=aPos;vN=mat3(uModel)*aNor;vP=(uModel*vec4(aPos,1.0)).xyz;gl_Position=uMVP*vec4(aPos,1.0);}';
  var FS='precision highp float;varying vec3 vN;varying vec3 vP;varying vec3 vLocal;'+
    'uniform vec3 uColor;uniform float uMetal;uniform float uRough;uniform float uGrad;uniform samplerCube uEnv;uniform sampler2D uTex;uniform sampler2D uTexNext;uniform float uUseTex;uniform float uCoverScale;uniform float uCoverAxis;uniform float uCoverScaleNext;uniform float uCoverAxisNext;uniform float uMix;'+
    'vec3 env(vec3 r){return textureCube(uEnv,r).rgb;}'+
    'vec3 studio(vec3 n,vec3 v,vec3 base,float rough){'+
    '  vec3 r=reflect(-v,n);'+
    '  vec3 F0=mix(vec3(0.045),base,uMetal);'+
    '  float nv=max(dot(n,v),0.0);'+
    '  vec3 F=F0+(1.0-F0)*pow(1.0-nv,5.0);'+
    '  vec3 c=env(r)*F*(1.15-rough*0.55);'+
    '  vec3 l1=normalize(vec3(-0.45,0.85,0.95));'+
    '  vec3 l2=normalize(vec3(0.75,-0.25,0.65));'+
    '  vec3 h1=normalize(l1+v);vec3 h2=normalize(l2+v);'+
    '  float p1=mix(18.0,220.0,1.0-rough);'+
    '  float p2=mix(8.0,90.0,1.0-rough);'+
    '  c+=vec3(0.85,0.88,1.00)*pow(max(dot(n,h1),0.0),p1)*0.55;'+
    '  c+=vec3(0.60,0.62,0.72)*pow(max(dot(n,h2),0.0),p2)*0.22;'+
    '  float ndl=max(dot(n,l1),0.0)*0.72+max(dot(n,l2),0.0)*0.28;'+
    '  c+=base*(1.0-uMetal)*ndl*0.32;'+
    '  return c;}'+
    'void main(){'+
    '  vec3 n=normalize(vN);vec3 v=normalize(vec3(0.0,0.0,4.05)-vP);'+
    '  vec3 base=uColor;'+
    '  if(uUseTex>0.5){'+
    '    vec2 uv=vec2((vLocal.x+0.415)/0.83,(vLocal.y+0.935)/1.87);'+
    '    vec2 uvA=uv;vec2 uvB=uv;'+
    '    if(uCoverAxis>0.5)uvA.x=(uvA.x-0.5)*uCoverScale+0.5;else uvA.y=(uvA.y-0.5)*uCoverScale+0.5;'+
    '    if(uCoverAxisNext>0.5)uvB.x=(uvB.x-0.5)*uCoverScaleNext+0.5;else uvB.y=(uvB.y-0.5)*uCoverScaleNext+0.5;'+
    '    vec3 texA=texture2D(uTex,uvA).rgb;vec3 texB=texture2D(uTexNext,uvB).rgb;'+
    '    base=mix(texA,texB,clamp(uMix,0.0,1.0))*1.08;'+
    '  }else if(uGrad>0.5){'+
    '    float g=clamp((vP.y+0.98)/1.96,0.0,1.0);'+
    '    float sweep=clamp(g*0.78+(vP.x+0.5)*0.22,0.0,1.0);'+
    '    base=mix(vec3(0.006,0.007,0.010),vec3(0.40,0.42,0.47),pow(sweep,1.7));'+
    '  }'+
    '  vec3 c=studio(n,v,base,uRough);'+
    '  float fres=pow(1.0-max(dot(n,v),0.0),5.0);'+
    '  if(uUseTex>0.5){'+
    '    c=base*1.08+env(reflect(-v,n))*fres*0.12;'+
    '  }else{'+
    '    c+=vec3(0.18,0.20,0.26)*fres*mix(0.12,0.55,uMetal);'+
    '  }'+
    '  vec2 gp=vP.xy*vec2(157.0,113.0)+vec2(vP.z*71.0,vP.z*37.0);'+
    '  float grain=fract(sin(dot(gp,vec2(12.9898,78.233)))*43758.5453);'+
    '  c+=vec3((grain-0.5)*0.018*uMetal);'+
    '  c=pow(max(c,0.0),vec3(0.92));'+
    '  gl_FragColor=vec4(c,1.0);'+
    '}';
  function mkShader(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));return s;}
  var prog=gl.createProgram();
  gl.attachShader(prog,mkShader(gl.VERTEX_SHADER,VS));
  gl.attachShader(prog,mkShader(gl.FRAGMENT_SHADER,FS));
  gl.linkProgram(prog);gl.useProgram(prog);
  var aPos=gl.getAttribLocation(prog,'aPos'),aNor=gl.getAttribLocation(prog,'aNor');
  var uMVP=gl.getUniformLocation(prog,'uMVP'),uModel=gl.getUniformLocation(prog,'uModel');
  var uColor=gl.getUniformLocation(prog,'uColor'),uMetal=gl.getUniformLocation(prog,'uMetal'),uRough=gl.getUniformLocation(prog,'uRough'),uGrad=gl.getUniformLocation(prog,'uGrad'),uEnv=gl.getUniformLocation(prog,'uEnv'),uTex=gl.getUniformLocation(prog,'uTex'),uTexNext=gl.getUniformLocation(prog,'uTexNext'),uUseTex=gl.getUniformLocation(prog,'uUseTex'),uCoverScale=gl.getUniformLocation(prog,'uCoverScale'),uCoverAxis=gl.getUniformLocation(prog,'uCoverAxis'),uCoverScaleNext=gl.getUniformLocation(prog,'uCoverScaleNext'),uCoverAxisNext=gl.getUniformLocation(prog,'uCoverAxisNext'),uMix=gl.getUniformLocation(prog,'uMix');
  function envFace(face,size){
    var c=document.createElement('canvas');c.width=c.height=size;
    var x=c.getContext('2d');
    var bg=x.createLinearGradient(0,0,size,size);
    bg.addColorStop(0,'#171a20');bg.addColorStop(0.45,'#06070a');bg.addColorStop(1,'#101216');
    x.fillStyle=bg;x.fillRect(0,0,size,size);
    function glow(cx,cy,r,color){var g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,color);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,size,size);}
    if(face===0||face===1){
      var side=x.createLinearGradient(0,0,size,0);
      side.addColorStop(0,'rgba(3,4,6,.95)');side.addColorStop(0.18,'rgba(35,39,46,.95)');side.addColorStop(0.27,'rgba(220,232,255,.92)');side.addColorStop(0.34,'rgba(45,49,58,.95)');side.addColorStop(0.58,'rgba(4,5,7,.95)');side.addColorStop(0.73,'rgba(110,122,140,.88)');side.addColorStop(0.80,'rgba(8,9,12,.95)');side.addColorStop(1,'rgba(2,2,4,.95)');
      x.globalAlpha=face===0?0.95:0.62;x.fillStyle=side;x.fillRect(0,0,size,size);x.globalAlpha=1;
      glow(size*0.29,size*0.52,size*0.55,'rgba(255,255,255,.34)');
      glow(size*0.76,size*0.50,size*0.40,'rgba(180,200,235,.18)');
    }else if(face===2){
      var top=x.createLinearGradient(0,0,0,size);
      top.addColorStop(0,'#050608');top.addColorStop(0.38,'#343944');top.addColorStop(0.52,'#e8edf7');top.addColorStop(0.67,'#252930');top.addColorStop(1,'#030406');
      x.fillStyle=top;x.fillRect(0,0,size,size);
      glow(size*0.50,size*0.45,size*0.78,'rgba(255,255,255,.92)');
    }else if(face===3){
      x.fillStyle='#020305';x.fillRect(0,0,size,size);
      glow(size*0.50,size*0.55,size*0.50,'rgba(60,70,90,.18)');
    }else{
      var front=x.createLinearGradient(0,0,size,0);
      front.addColorStop(0,'rgba(2,3,5,.98)');front.addColorStop(0.12,'rgba(32,36,44,.95)');front.addColorStop(0.20,'rgba(210,225,255,.78)');front.addColorStop(0.26,'rgba(30,33,40,.95)');front.addColorStop(0.58,'rgba(4,5,8,.98)');front.addColorStop(0.82,'rgba(95,108,128,.70)');front.addColorStop(0.89,'rgba(6,7,10,.98)');front.addColorStop(1,'rgba(2,3,5,.98)');
      x.fillStyle=front;x.fillRect(0,0,size,size);
      glow(size*0.18,size*0.48,size*0.48,'rgba(255,255,255,.50)');
      glow(size*0.83,size*0.53,size*0.35,'rgba(160,185,230,.24)');
    }
    return c;
  }
  function makeEnvTexture(){
    var tex=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_CUBE_MAP,tex);
    for(var i=0;i<6;i++)gl.texImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,envFace(i,256));
    gl.texParameteri(gl.TEXTURE_CUBE_MAP,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_CUBE_MAP,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_CUBE_MAP,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_CUBE_MAP,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_CUBE_MAP,gl.TEXTURE_WRAP_R,gl.CLAMP_TO_EDGE);
    gl.generateMipmap(gl.TEXTURE_CUBE_MAP);
    return tex;
  }
  var envTex=makeEnvTexture();
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_CUBE_MAP,envTex);gl.uniform1i(uEnv,0);

  /* ---- 几何体 ---- */
  function roundRect(w,h,r,seg){
    var pts=[],hw=w/2,hh=h/2;
    var cs=[[hw-r,hh-r,0],[-hw+r,hh-r,90],[-hw+r,-hh+r,180],[hw-r,-hh+r,270]];
    for(var ci=0;ci<cs.length;ci++)for(var i=0;i<=seg;i++){
      var a=(cs[ci][2]+i*90/seg)*Math.PI/180;
      pts.push([cs[ci][0]+r*Math.cos(a),cs[ci][1]+r*Math.sin(a)]);
    }
    return pts;
  }
  function contourNormals(pts){
    var arr=[],N=pts.length,i;
    for(i=0;i<N;i++){
      var x1=pts[i][0],y1=pts[i][1],x2=pts[(i+1)%N][0],y2=pts[(i+1)%N][1];
      var nx=y2-y1,ny=-(x2-x1),len=Math.sqrt(nx*nx+ny*ny)||1;
      arr.push([nx/len,ny/len]);
    }
    return arr;
  }
  function bevelBox(w,h,d,r,cx,cy,b){
    cx=cx||0;cy=cy||0;b=b||0.018;
    var outer=roundRect(w,h,r,24),inner=roundRect(w-2*b,h-2*b,Math.max(0.008,r-b),24);
    var on=contourNormals(outer),inn=contourNormals(inner),N=outer.length,pos=[],nor=[],idx=[],i;
    function addRing(pts,z,type,normals){
      var base=pos.length/3;
      for(var k=0;k<N;k++){
        var nx=normals[k][0],ny=normals[k][1],nz=0,l;
        if(type===0){nx=0;ny=0;nz=1;}
        else if(type===1){l=Math.sqrt(nx*nx*0.56+ny*ny*0.56+0.72*0.72);nx=nx*0.75/l;ny=ny*0.75/l;nz=0.72/l;}
        else if(type===2){nz=0;}
        else if(type===3){l=Math.sqrt(nx*nx*0.56+ny*ny*0.56+0.72*0.72);nx=nx*0.75/l;ny=ny*0.75/l;nz=-0.72/l;}
        else {nx=0;ny=0;nz=-1;}
        pos.push(cx+pts[k][0],cy+pts[k][1],z);nor.push(nx,ny,nz);
      }
      return base;
    }
    var fc=pos.length/3;pos.push(cx,cy,d/2);nor.push(0,0,1);
    var r0=addRing(inner,d/2,0,inn);
    for(i=0;i<N;i++)idx.push(fc,r0+i,r0+(i+1)%N);
    var r1=addRing(outer,d/2-b,1,on);
    for(i=0;i<N;i++){var n1=(i+1)%N;idx.push(r0+i,r1+i,r1+n1,r0+i,r1+n1,r0+n1);}
    var r2=addRing(outer,-d/2+b,2,on);
    for(i=0;i<N;i++){var n2=(i+1)%N;idx.push(r1+i,r1+n2,r2+n2,r1+i,r2+n2,r2+i);}
    var r3=addRing(inner,-d/2,4,inn);
    for(i=0;i<N;i++){var n3=(i+1)%N;idx.push(r2+i,r2+n3,r3+n3,r2+i,r3+n3,r3+i);}
    var bc=pos.length/3;pos.push(cx,cy,-d/2);nor.push(0,0,-1);
    for(i=0;i<N;i++)idx.push(bc,r3+(i+1)%N,r3+i);
    return {pos:pos,nor:nor,idx:idx};
  }
  function plate(w,h,r,z,cx,cy){
    cx=cx||0;cy=cy||0;
    var pos=[],nor=[],idx=[];
    var pts=roundRect(w,h,r,24),N=pts.length,i;
    pos.push(cx,cy,z);nor.push(0,0,1);
    for(i=0;i<N;i++){pos.push(cx+pts[i][0],cy+pts[i][1],z);nor.push(0,0,1);}
    for(i=0;i<N;i++)idx.push(0,1+i,1+(i+1)%N);
    return {pos:pos,nor:nor,idx:idx};
  }
  function disc(cx,cy,z,r){
    var pos=[],nor=[],idx=[],N=28,i;
    pos.push(cx,cy,z);nor.push(0,0,1);
    for(i=0;i<N;i++){var a=i*2*Math.PI/N;pos.push(cx+r*Math.cos(a),cy+r*Math.sin(a),z);nor.push(0,0,1);}
    for(i=0;i<N;i++)idx.push(0,1+i,1+(i+1)%N);
    return {pos:pos,nor:nor,idx:idx};
  }
  function sidePlate(x,y,z,w,h,r){
    var pts=roundRect(w,h,r,24),N=pts.length,pos=[],nor=[],idx=[],i;
    pos.push(x,y,z);nor.push(-1,0,0);
    for(i=0;i<N;i++){pos.push(x,y+pts[i][1],z+pts[i][0]);nor.push(-1,0,0);}
    for(i=0;i<N;i++)idx.push(0,1+(i+1)%N,1+i);
    return {pos:pos,nor:nor,idx:idx};
  }
  function upload(g){
    var vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(g.pos),gl.STATIC_DRAW);
    var nb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,nb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(g.nor),gl.STATIC_DRAW);
    var ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(g.idx),gl.STATIC_DRAW);
    return {vb:vb,nb:nb,ib:ib,n:g.idx.length};
  }

  var W=0.92,H=1.96,D=0.14,R=0.16,Z=D/2;
  var gBody=upload(bevelBox(W,H,D,R,0,0,0.022));
  var gGlassEdge=upload(plate(W-0.055,H-0.055,R-0.018,Z+0.003));
  var gScreen=upload(plate(W-0.09,H-0.09,R-0.035,Z+0.004));
  /* 灵动岛：屏幕顶部居中（y 靠近上边缘） */
  var gIsland=upload(plate(0.30,0.075,0.037,Z+0.008,0,(H-0.09)/2-0.105));
  /* 背面元素：建在正面，再用 Ry(PI) 翻到背面；平台在左上角 */
  var CCX=-W/2+0.28, CCY=H/2-0.28;
  var gCam=upload(plate(0.44,0.44,0.13,Z+0.004,CCX,CCY));
  /* 镜头：外圈 + 镜片 + 镜内反光点 */
  var lensCenters=[[CCX-0.10,CCY+0.10],[CCX+0.10,CCY+0.10],[CCX-0.10,CCY-0.10]];
  var gRing=lensCenters.map(function(c){return upload(disc(c[0],c[1],Z+0.009,0.086));});
  var gGlass=lensCenters.map(function(c){return upload(disc(c[0],c[1],Z+0.011,0.068));});
  var gSpark=lensCenters.map(function(c){return upload(disc(c[0]-0.022,c[1]+0.022,Z+0.013,0.018));});
  var gFlash=upload(disc(CCX+0.10,CCY-0.10,Z+0.008,0.038));
  /* 侧边细节：中框分缝 + 凹槽按键 */
  var SX=-W/2-0.006;
  var gSeam=upload(sidePlate(SX-0.001,H/2-0.32,0,D-0.045,0.011,0.004));
  var btnDefs=[[0.50,0.095,0.052],[0.29,0.150,0.052],[0.08,0.150,0.052]];
  var gBtnShadow=btnDefs.map(function(b){return upload(sidePlate(SX+0.001,b[0],0,b[2]+0.032,b[1]+0.030,0.040));});
  var gBtnRim=btnDefs.map(function(b){return upload(sidePlate(SX,b[0],0,b[2]+0.018,b[1]+0.018,0.032));});
  var gBtnIn=btnDefs.map(function(b){return upload(sidePlate(SX-0.002,b[0],0,b[2],b[1],0.025));});

  var screenSources=(window.PHONE_SCREEN_DATA&&window.PHONE_SCREEN_DATA.length===4)?window.PHONE_SCREEN_DATA:['assets/phone_screen_1.png','assets/phone_screen_2.png','assets/phone_screen_3.png','assets/phone_screen_4.png'];
  var screenTextures=[null,null,null,null],screenAspects=[1,1,1,1];
  var screenAspect=(W-0.09)/(H-0.09);
  function coverParams(aspect){
    if(aspect>screenAspect)return [screenAspect/aspect,1];
    return [aspect/screenAspect,0];
  }
  screenSources.forEach(function(src,i){
    var img=new Image();
    img.onload=function(){
      var tex=gl.createTexture();
      gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      screenTextures[i]=tex;screenAspects[i]=img.width/img.height;
    };
    img.onerror=function(){console.warn('屏幕图片加载失败:',src);};
    img.src=src;
  });
  gl.uniform1i(uTex,1);gl.uniform1i(uTexNext,2);

  function draw(g,color,metal,rough,grad,model,proj,view,useTex,coverScale,coverAxis,coverScaleNext,coverAxisNext,mixValue){
    gl.bindBuffer(gl.ARRAY_BUFFER,g.vb);gl.vertexAttribPointer(aPos,3,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(aPos);
    gl.bindBuffer(gl.ARRAY_BUFFER,g.nb);gl.vertexAttribPointer(aNor,3,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(aNor);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.ib);
    gl.uniformMatrix4fv(uModel,false,model);
    gl.uniformMatrix4fv(uMVP,false,MUL(proj,MUL(view,model)));
    gl.uniform3fv(uColor,color);gl.uniform1f(uMetal,metal);gl.uniform1f(uRough,rough);gl.uniform1f(uGrad,grad||0);
    gl.uniform1f(uUseTex,useTex||0);
    if(useTex){gl.uniform1f(uCoverScale,coverScale||1);gl.uniform1f(uCoverAxis,coverAxis||0);gl.uniform1f(uCoverScaleNext,coverScaleNext||1);gl.uniform1f(uCoverAxisNext,coverAxisNext||0);gl.uniform1f(uMix,mixValue||0);}
    gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_SHORT,0);
  }

  /* ---- 动画 + 拖动 ---- */
  var rx=0.36,ry=-0.34,rz=-0.24,dragging=false,lx=0,ly=0,resumeAt=0,startT=performance.now();
  function ease(t){return t<0.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}
  function frame(ts){
    var now=Date.now();
    if(!dragging&&now>resumeAt){
      var p=((ts-startT)/1000%16)/16;
      if(p<0.12){rx=0.36;ry=-0.34;rz=-0.24;}
      else if(p<0.28){var k=ease((p-0.12)/0.16);rx=0.36*(1-k);ry=-0.34*(1-k);rz=-0.24*(1-k);}
      else if(p<0.72){var s=Math.sin((p-0.28)/0.44*Math.PI);rx=0.025*s;ry=0.10*s;rz=-0.018*s;}
      else if(p<0.88){var k2=ease((p-0.72)/0.16);rx=k2*0.36;ry=-k2*0.34;rz=-k2*0.24;}
      else {rx=0.36;ry=-0.34;rz=-0.24;}
    }
    var dpr=window.devicePixelRatio||1;
    var w=canvas.clientWidth,h=canvas.clientHeight;
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
    var proj=PERSP(0.55,w/h,0.1,20),view=TRANS(0,0,-4.05);
    var model=MUL(RZ(rz),MUL(RY(ry),RX(rx)));
    /* 黑色钛金属机身 */
    draw(gBody,[0.035,0.038,0.045],0.98,0.20,0,model,proj,view);
    /* 屏幕：四张截图自动轮播，裁剪适配 */
    draw(gGlassEdge,[0.003,0.004,0.006],0.18,0.035,1,model,proj,view);
    var timeline=(ts-startT)/4000;
    var screenIndex=Math.floor(timeline)%screenSources.length;
    var nextIndex=(screenIndex+1)%screenSources.length;
    var local=timeline-Math.floor(timeline);
    var fadeT=local<0.78?0:(local-0.78)/0.22;
    var screenMix=ease(Math.max(0,Math.min(1,fadeT)));
    var screenTex=screenTextures[screenIndex],nextTex=screenTextures[nextIndex];
    var cpA=coverParams(screenAspects[screenIndex]||1),cpB=coverParams(screenAspects[nextIndex]||1);
    var hasTex=screenTex||nextTex;
    if(screenTex){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,screenTex);}
    else if(nextTex){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,nextTex);cpA=cpB;}
    if(nextTex){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,nextTex);}
    else if(screenTex){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,screenTex);}
    draw(gScreen,[0.008,0.009,0.012],0.10,0.055,1,model,proj,view,hasTex?1:0,cpA[0],cpA[1],cpB[0],cpB[1],screenTex&&nextTex?screenMix:0);
    draw(gIsland,[0.002,0.002,0.004],0.18,0.04,0,model,proj,view);
    /* 背面摄像头 */
    var bm=MUL(model,RY(Math.PI));
    draw(gCam,[0.048,0.052,0.060],0.95,0.22,0,bm,proj,view);
    for(var li=0;li<3;li++){
      draw(gRing[li],[0.080,0.085,0.095],0.98,0.16,0,bm,proj,view);
      draw(gGlass[li],[0.003,0.005,0.010],0.62,0.025,0,bm,proj,view);
      draw(gSpark[li],[0.14,0.18,0.26],0.25,0.020,0,bm,proj,view);
    }
    draw(gFlash,[0.62,0.58,0.46],0.28,0.16,0,bm,proj,view);
    /* 侧边分缝与凹槽按键 */
    draw(gSeam,[0.006,0.007,0.009],0.35,0.32,0,model,proj,view);
    for(var bi=0;bi<gBtnRim.length;bi++){
      draw(gBtnShadow[bi],[0.001,0.002,0.003],0.15,0.45,0,model,proj,view);
      draw(gBtnRim[bi],[0.105,0.110,0.120],0.96,0.18,0,model,proj,view);
      draw(gBtnIn[bi],[0.012,0.013,0.018],0.62,0.30,0,model,proj,view);
    }
    requestAnimationFrame(frame);
  }
  canvas.addEventListener('mousedown',function(e){dragging=true;lx=e.clientX;ly=e.clientY;resumeAt=Date.now()+4000;e.preventDefault();});
  window.addEventListener('mousemove',function(e){if(!dragging)return;ry+=(e.clientX-lx)*0.012;rx+=(e.clientY-ly)*0.012;rx=Math.max(-1.5,Math.min(1.5,rx));lx=e.clientX;ly=e.clientY;});
  window.addEventListener('mouseup',function(){dragging=false;});
  requestAnimationFrame(frame);
})();
