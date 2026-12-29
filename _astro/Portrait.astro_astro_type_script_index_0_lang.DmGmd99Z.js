var e=[`avatar-base`,`eye-mask`,`pupil-left`,`pupil-right`,`blink`,`glasses`],t={x:0,y:0,yaw:0,pitch:0,roll:0,blink:0};function n(e,t){let n=e.createProgram();function r(t,r){let i=e.createShader(t);if(e.shaderSource(i,r),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(i)||`Shader error`);e.attachShader(n,i),e.deleteShader(i)}if(r(e.VERTEX_SHADER,`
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
  }`),r(e.FRAGMENT_SHADER,`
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
  }`),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw Error(e.getProgramInfoLog(n)||`WebGL link error`);e.useProgram(n);let{points:i,indices:a}=function(){let e=[],t=[];for(let n=0;n<=456;n+=6)for(let r=0;r<=480;r+=6){let i=r-244,a=Math.max(0,1-(i/238)**2-((n-227)/251)**2),o=Math.exp(-((i/34)**2+((n-317)/49)**2)),s=Math.exp(-(((Math.abs(i)-74)/51)**2+((n-302)/60)**2)),c=Math.exp(-((n-112)**2)/7500),l=141*a**.72+o*28+s*14+c*18,u=e.length/3;e.push(r,n,l),r&&n&&t.push(u-81-1,u-81,u,u-81-1,u,u-1)}return{points:new Float32Array(e),indices:new Uint16Array(t)}}();e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,i,e.STATIC_DRAW);let o=e.getAttribLocation(n,`point`);e.enableVertexAttribArray(o),e.vertexAttribPointer(o,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,a,e.STATIC_DRAW),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let s=[`base`,`white`,`leftIris`,`rightIris`,`lid`,`glasses`];t.forEach((t,r)=>{e.activeTexture(e.TEXTURE0+r),e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t);for(let t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,t,e.CLAMP_TO_EDGE);e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.uniform1i(e.getUniformLocation(n,s[r]),r)});let c=e.getUniformLocation(n,`angle`),l=e.getUniformLocation(n,`gaze`),u=e.getUniformLocation(n,`blink`);return t=>{e.clear(e.COLOR_BUFFER_BIT),e.uniform3f(c,t.yaw,t.pitch,t.roll),e.uniform2f(l,t.x,t.y),e.uniform1f(u,t.blink),e.drawElements(e.TRIANGLES,a.length,e.UNSIGNED_SHORT,0)}}function r(e,[t,n,r,i,a,o]){let s=e.getContext(`2d`);return e=>{s.clearRect(0,0,600,560),s.save(),s.translate(304+e.yaw*90,427+e.pitch*108),s.rotate(e.roll),s.translate(-244,-375),s.drawImage(n,0,0),s.globalCompositeOperation=`source-atop`,s.drawImage(r,166+e.x,243+e.y),s.drawImage(i,289+e.x,239+e.y),s.globalCompositeOperation=`destination-over`,s.drawImage(t,0,0),s.globalCompositeOperation=`source-over`,s.globalAlpha=e.blink,s.drawImage(a,0,0),s.globalAlpha=1,s.drawImage(o,0,0),s.restore()}}var i=document.querySelector(`#campus`),a=i.querySelector(`.head`),o=i.querySelector(`.bear`),s=0;o.addEventListener(`click`,()=>{clearTimeout(s),o.classList.add(`happy`),s=window.setTimeout(()=>o.classList.remove(`happy`),1050)}),async function(i){let a=await Promise.all(e.map(async e=>{let t=new Image;return t.src=`/avatar/`+e+`.png`,await t.decode(),t}));function o(){let e=document.createElement(`canvas`);return e.width=600,e.height=560,e}let s=o(),c;try{let e=s.getContext(`webgl`,{antialias:!1,alpha:!0,powerPreference:`low-power`});if(!e)throw Error(`WebGL unavailable`);c=n(e,a),s.dataset.renderer=`webgl`,s.addEventListener(`webglcontextlost`,()=>{s=o(),s.dataset.renderer=`2d`,c=r(s,a),c(t),i.replaceChildren(s)},{once:!0})}catch{s=o(),s.dataset.renderer=`2d`,c=r(s,a)}return c(t),i.replaceChildren(s),e=>c(e)}(a).then(e=>{let n=!0,r=!1,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0;function b(t){if(!r||(s=requestAnimationFrame(b),t-c<1e3/48))return;let n=Math.min(60,t-c);c=t;let i=e=>1-Math.exp(-n/e),a=Math.max(0,Math.min(1,(t-_-1400)/1600)),o=Math.sin(t*.0016),v=Math.max(0,(y-t)/950),x=v?.76:l,S=v?.73:u;d+=(x-d)*i(52),f+=(S-f)*i(52),p+=(d-p)*i(200),m+=(f-m)*i(245),h+=(p-h)*i(125);let C=t-g,w=C<0?0:Math.max(0,Math.min(1,C/50,(165-C)/75));C>=165&&(g=t+2600+Math.random()*4e3),e({x:12*d-3*p,y:6*f-1.8*m,blink:w,yaw:p*.19+a*.023*Math.sin(t*.0012),pitch:m*.125+a*.017*o+Math.sin(v*Math.PI*2)*v*.095,roll:h*.047+a*.014*Math.sin(t*.0011)+v*.04})}function x(e){if(!r)return;let t=a.getBoundingClientRect(),n=e.clientX-(t.left+t.width*.505),i=e.clientY-(t.top+t.height*.555),o=Math.max(76,t.width*.5);l=n/Math.hypot(n,o),u=i/Math.hypot(i,o),_=performance.now(),clearTimeout(v),e.pointerType!==`mouse`&&(v=window.setTimeout(S,1600))}function S(){l=u=0}function C(){let i=n&&!document.hidden&&!document.documentElement.classList.contains(`quiet`);r!==i&&((r=i)?(c=performance.now(),g=c+2e3+Math.random()*1800,s=requestAnimationFrame(b)):(cancelAnimationFrame(s),d=f=p=m=h=y=0,S(),e(t)))}window.addEventListener(`pointermove`,x,{passive:!0}),window.addEventListener(`pointerdown`,x,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,S),window.addEventListener(`blur`,S),o.addEventListener(`click`,()=>{r&&(y=performance.now()+950)}),document.addEventListener(`campusmotion`,C),document.addEventListener(`visibilitychange`,C),new IntersectionObserver(([e])=>{n=e.isIntersecting,C()}).observe(i),C()}).catch(()=>{});