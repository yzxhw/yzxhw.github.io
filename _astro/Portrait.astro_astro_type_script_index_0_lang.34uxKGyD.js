import{t as e}from"./page.CjziscWN.js";var t=[`avatar-base`,`eye-mask`,`pupil-left`,`pupil-right`,`blink`,`glasses`],n={x:0,y:0,yaw:0,pitch:0,roll:0,blink:0},r=`
  attribute vec3 point;
  uniform vec3 angle;
  varying vec2 uv;
  void main(){
    uv = point.xy / vec2(480.,456.);
    // Pose a relief mesh about the neck. Positive pitch looks down in image coordinates.
    vec3 p = point - vec3(244.,375.,0.);
    vec3 c = cos(angle), s = sin(angle);
    p.xz = mat2(c.x,-s.x,s.x,c.x)*p.xz;
    p.yz = mat2(c.y,-s.y,s.y,c.y)*p.yz;
    p.xy = mat2(c.z,s.z,-s.z,c.z)*p.xy;
    vec2 projected = p.xy + vec2(244.,375.) + vec2(60.,52.);
    gl_Position = vec4(projected / vec2(300.,280.) * vec2(1.,-1.) + vec2(-1.,1.),0.,1.);
  }`,i=`
  precision highp float;
  varying vec2 uv;
  uniform sampler2D base, white, leftIris, rightIris, lid, glasses;
  uniform vec2 gaze;
  uniform float blink;
  vec4 over(vec4 top, vec4 bottom){return top + (1.0-top.a)*bottom;}
  vec4 pupil(sampler2D eye, vec2 pos){
    vec2 t=(uv*vec2(480.,456.) - pos - gaze)/vec2(32.,36.);
    if(t.x<0. || t.y<0. || t.x>1. || t.y>1.) return vec4(0.);
    return texture2D(eye,t);
  }
  void main(){
    vec4 color = texture2D(base,uv);
    vec4 irises = pupil(leftIris,vec2(166.,243.)) + pupil(rightIris,vec2(289.,239.));
    color = over(irises*texture2D(white,uv).a, color);
    // Close from the upper eyelid. The last few pixels form a curved lash.
    float center=uv.x<.5 ? 182. : 305.;
    float edge=uv.x<.5 ? 239. : 235.;
    float line=edge+blink*44.+3.*cos((uv.x*480.-center)*.08);
    float cover=1.-smoothstep(line-1.,line+1.,uv.y*456.);
    color = over(texture2D(lid,uv)*cover*min(1.,blink*5.),color);
    gl_FragColor = over(texture2D(glasses,uv),color);
  }`;function a(e,t){let n=e.createProgram();function a(t,r){let i=e.createShader(t);if(e.shaderSource(i,r),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(i)||`Shader error`);e.attachShader(n,i),e.deleteShader(i)}if(a(e.VERTEX_SHADER,r),a(e.FRAGMENT_SHADER,i),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw Error(e.getProgramInfoLog(n)||`WebGL link error`);e.useProgram(n);let{points:o,indices:s}=function(){let e=[],t=[];for(let n=0;n<=456;n+=6)for(let r=0;r<=480;r+=6){let i=r-244,a=Math.max(0,1-(i/238)**2-((n-227)/251)**2),o=Math.exp(-((i/34)**2+((n-317)/49)**2)),s=Math.exp(-(((Math.abs(i)-74)/51)**2+((n-302)/60)**2)),c=Math.exp(-((n-112)**2)/7500),l=141*a**.72+o*28+s*14+c*18,u=e.length/3;e.push(r,n,l),r&&n&&t.push(u-81-1,u-81,u,u-81-1,u,u-1)}return{points:new Float32Array(e),indices:new Uint16Array(t)}}();e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,o,e.STATIC_DRAW);let c=e.getAttribLocation(n,`point`);e.enableVertexAttribArray(c),e.vertexAttribPointer(c,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,s,e.STATIC_DRAW),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let l=[`base`,`white`,`leftIris`,`rightIris`,`lid`,`glasses`];t.forEach((t,r)=>{e.activeTexture(e.TEXTURE0+r),e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t);for(let t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,t,e.CLAMP_TO_EDGE);e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.uniform1i(e.getUniformLocation(n,l[r]),r)});let u=e.getUniformLocation(n,`angle`),d=e.getUniformLocation(n,`gaze`),f=e.getUniformLocation(n,`blink`);return t=>{e.clear(e.COLOR_BUFFER_BIT),e.uniform3f(u,t.yaw,t.pitch,t.roll),e.uniform2f(d,t.x,t.y),e.uniform1f(f,t.blink),e.drawElements(e.TRIANGLES,s.length,e.UNSIGNED_SHORT,0)}}function o(e,[t,n,r,i,a,o]){let s=e.getContext(`2d`);return e=>{s.clearRect(0,0,600,560),s.save(),s.translate(304+e.yaw*90,427+e.pitch*108),s.rotate(e.roll),s.translate(-244,-375),s.drawImage(n,0,0),s.globalCompositeOperation=`source-atop`,s.drawImage(r,166+e.x,243+e.y),s.drawImage(i,289+e.x,239+e.y),s.globalCompositeOperation=`destination-over`,s.drawImage(t,0,0),s.globalCompositeOperation=`source-over`,s.globalAlpha=e.blink,s.drawImage(a,0,0),s.globalAlpha=1,s.drawImage(o,0,0),s.restore()}}async function s(e){let r=await Promise.all(t.map(async e=>{let t=new Image;return t.src=`/avatar/`+e+`.png`,await t.decode(),t}));function i(){let e=document.createElement(`canvas`);return e.width=600,e.height=560,e}let s=i(),c;try{let t=s.getContext(`webgl`,{antialias:!1,alpha:!0,powerPreference:`low-power`});if(!t)throw Error(`WebGL unavailable`);c=a(t,r),s.dataset.renderer=`webgl`,s.addEventListener(`webglcontextlost`,()=>{s=i(),s.dataset.renderer=`2d`,c=o(s,r),c(n),e.replaceChildren(s)},{once:!0})}catch{s=i(),s.dataset.renderer=`2d`,c=o(s,r)}return c(n),e.replaceChildren(s),e=>c(e)}e(`#campus`,e=>{let t=document.querySelector(`#campus`),r=t.querySelector(`.head`),i=t.querySelector(`.bear`),a=0;i.addEventListener(`click`,()=>{clearTimeout(a),i.classList.add(`happy`),a=window.setTimeout(()=>i.classList.remove(`happy`),1050)}),s(r).then(o=>{if(e.aborted)return;let s=!0,c=!1,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;function S(e){if(!c||(l=requestAnimationFrame(S),e-u<1e3/48))return;let t=Math.min(60,e-u);u=e;let n=e=>1-Math.exp(-t/e),r=Math.max(0,Math.min(1,(e-y-1400)/1600)),i=Math.sin(e*.0016),a=Math.max(0,(x-e)/950),s=a?.76:d,b=a?.73:f;p+=(s-p)*n(52),m+=(b-m)*n(52),h+=(p-h)*n(200),g+=(m-g)*n(245),_+=(h-_)*n(125);let C=e-v,w=C<0?0:Math.max(0,Math.min(1,C/50,(165-C)/75));C>=165&&(v=e+2600+Math.random()*4e3),o({x:12*p-3*h,y:6*m-1.8*g,blink:w,yaw:h*.19+r*.023*Math.sin(e*.0012),pitch:g*.125+r*.017*i+Math.sin(a*Math.PI*2)*a*.095,roll:_*.047+r*.014*Math.sin(e*.0011)+a*.04})}function C(e){if(!c)return;let t=r.getBoundingClientRect(),n=e.clientX-(t.left+t.width*.505),i=e.clientY-(t.top+t.height*.555),a=Math.max(76,t.width*.5);d=n/Math.hypot(n,a),f=i/Math.hypot(i,a),y=performance.now(),clearTimeout(b),e.pointerType!==`mouse`&&(b=window.setTimeout(w,1600))}function w(){d=f=0}function T(){let t=!e.aborted&&s&&!document.hidden&&!document.documentElement.classList.contains(`quiet`);c!==t&&((c=t)?(u=performance.now(),v=u+2e3+Math.random()*1800,l=requestAnimationFrame(S)):(cancelAnimationFrame(l),p=m=h=g=_=x=0,w(),o(n)))}window.addEventListener(`pointermove`,C,{passive:!0,signal:e}),window.addEventListener(`pointerdown`,C,{passive:!0,signal:e}),document.documentElement.addEventListener(`pointerleave`,w,{signal:e}),window.addEventListener(`blur`,w,{signal:e}),i.addEventListener(`click`,()=>{c&&(x=performance.now()+950)}),document.addEventListener(`campusmotion`,T,{signal:e}),document.addEventListener(`visibilitychange`,T,{signal:e});let E=new IntersectionObserver(([e])=>{s=e.isIntersecting,T()});E.observe(t),e.addEventListener(`abort`,()=>{c=!1,E.disconnect(),cancelAnimationFrame(l),clearTimeout(a),clearTimeout(b)}),T()}).catch(()=>{})});