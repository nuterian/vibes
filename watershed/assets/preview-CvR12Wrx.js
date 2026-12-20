import{t as e}from"./horizon-By45f8rL.js";import{a as t,n,r}from"./approach-DCGl0Acx.js";function i(i,a,o,{heights:s,depth:c}){let{key:l,basin:u,bearing:d,pitch:f}=o,p=i.getContext(`webgl2`,{alpha:!1,antialias:!1});if(!p)return;let m=p,h=m.createProgram();function g(e,t){let n=m.createShader(e);m.shaderSource(n,`#version 300 es
`+t),m.compileShader(n),m.attachShader(h,n),m.deleteShader(n)}g(m.VERTEX_SHADER,`
    uniform sampler2D terrain, ranges;
    uniform vec2 frame, aim;
    uniform float lens;
    uniform vec3 eye;
    out vec3 world;
    void main() {
      // A single strip, doubling back on itself at the end of each row.
      int n = textureSize(terrain, 0).x + 72;
      int row = gl_VertexID / (2*n);
      int col = (gl_VertexID/2) % n;
      ivec2 p = ivec2(row%2 == 0 ? col : n-1-col, row + gl_VertexID%2);
      vec2 base=vec2(p)-float(n-1)*.5;
      float scale=256./float(n-72);
      vec2 rim=max(abs(base)*scale-127.5,0.);
      // Widen the mesh beyond the playable grid toward the same
      // headwaters as the live camera, preserving the near seam.
      vec2 xz=base*scale+sign(base)*rim*rim*max(.43,frame.x*.37);
      float edge=max(abs(xz.x),abs(xz.y))-127.5;
      float roll=smoothstep(0.,38.,edge);
      vec2 uv=base*scale/256.+.5-sign(base)*rim*.009;
      float altitude=textureLod(terrain,uv,0.).r*60.;
      float foot=textureLod(ranges,xz/1024.+.5,0.).r*170.;
      world=vec3(xz.x,mix(altitude,foot,roll),xz.y);
      vec3 d = world - eye;
      vec3 f = normalize(vec3(aim.x,12.,aim.y) - eye);
      vec3 right = normalize(cross(f, vec3(0.,1.,0.)));
      float z = dot(d, f);
      vec2 xy = vec2(dot(d,right) / frame.x, dot(d, cross(right,f)));
      gl_Position = vec4(xy * lens + vec2(0.,frame.y*z), z - 2., z);
    }`),g(m.FRAGMENT_SHADER,`
    precision highp float;
    uniform sampler2D terrain, ranges;
    uniform vec3 eye, sun;
    uniform float age;
    in vec3 world;
    out vec4 color;

    float grain(vec2 p) { return texture(terrain, p * (112. / float(textureSize(terrain, 0).x))).a - .5; }
    float bank(vec2 p) {
      vec2 q = mat2(.78,.62,-.62,.78)*p;
      return grain(p)*.54 + grain(q*2.13)*.26 + grain(p*5.7)*.13 + grain(q*15.3)*.07;
    }
    void main() {
      vec2 p = world.xz / 256.;
      // Continue the foothills under the outer cloud banks. A warped
      // reflection of the boundary keeps long shelves from stretching.
      vec2 excess = max(abs(p)-.476,0.);
      float margin = max(excess.x,excess.y);
      vec2 uv = p+.5 - sign(p)*excess*(1.67 + .45*bank(p*.17));
      uv = clamp(uv, .012,.988);
      vec4 soil = texture(terrain, uv);
      float fleck = bank(p*.58+soil.r*.015+bank(p*.11)*.026);
      vec2 fine = uv + .002*vec2(fleck,bank(p*.94));
      soil = texture(terrain, fine);
      float height = soil.r + fleck*.09;
      float detail = grain(uv*2.7 + fleck*.014) + .52*grain(uv*6.8);
      float ridge = abs(bank(p*.74+fleck*.08));
      float gullies = smoothstep(.14,.43,height) * (ridge - .16);
      vec3 grass = ${u?`vec3(.54,.392,.285)`:`vec3(.289,.421,.211)`};
      vec3 rock = ${u?`vec3(.48,.26,.17)`:`vec3(.24,.33,.34)`};
      vec3 peaks = ${u?`vec3(.84,.51,.28)`:`vec3(.52,.58,.62)`};
      vec3 stone = mix(grass, rock, smoothstep(.08,.39,height));
      stone = mix(stone, peaks, smoothstep(.55,.87,height));
      // Recover small breaks in the slope without enlarging the height mesh.
      float relief = soil.b - .5*(textureOffset(terrain,fine,ivec2(0,-1)).b
                               + textureOffset(terrain,fine,ivec2(0, 1)).b);
      // The plain is much quieter than the headwall. Break up the
      // lighting of long rows of cells with patches of sand and meadow.
      float patchLight = bank(p*.063 + .019*fleck);
      float steep = smoothstep(.027,.19,height + patchLight*.077);
      float face = mix(.54 + patchLight*.45,soil.b + .44*relief,steep);
      float shine = smoothstep(.13,.97,face + gullies*.46 + fleck*.11);
      // Keep the alpine shoulders bright and shelter the river bends.
      float sunbreak = 1. - smoothstep(.08,.51,length(p*vec2(1.4,.8))+.18*fleck);
      vec3 ground = stone * (vec3(.3,.44,.62) + shine*vec3(1.1,.84,.52) + fleck*.29 + detail*.158);
      ground += shine*sunbreak*vec3(.19,.132,.046);
      // Cool the folds, leaving a warm ridge above each sunlit reach.
      ground *= mix(vec3(.73,.85,.97),vec3(1.16,1.09,.95),shine);
      ground += vec3(.085,.061,.027)*steep*shine*shine;
      vec3 water = ${u?`vec3(.227,.398,.412)`:`vec3(.108,.286,.302)`};
      float shore = soil.g + .053*detail;
      float channel = smoothstep(.12,.58,shore)*(1.-smoothstep(0.,.09,margin));
      ground += vec3(.13,.09,.05)*smoothstep(.25,.59,shore)*shine;
      float riffle = smoothstep(.1,.47,detail + fleck) * smoothstep(.16,.5,shore);
      vec3 stream = water + shine*.105 + fleck*.075 + detail*.046 + riffle*shine*.21;
      vec3 sight=normalize(eye-world);
      float flash=pow(max(dot(sight,normalize(vec3(-sun.x,sun.y,-sun.z))),0.),24.);
      float glint=grain(vec2(p.x*4.,p.y*13.-.14*age));
      stream+=vec3(.92,.79,.56)*flash*smoothstep(.06,.33,glint+fleck*.5)*(.25+shine);
      stream+=vec3(.12,.14,.16)*smoothstep(.29,.72,1.-sight.y);
      ground = mix(ground,stream,channel*.94);

      // The lower haze stays in the folds of the relief. Nearer clouds
      // are independent composited layers above this one draw.
      vec2 shadow = (world.xz + sun.xz*((169.-world.y)/sun.y))*.00026;
      float veil = smoothstep(-.04,.33,bank(shadow+vec2(.00061,.00019)*age) - height*.18);
      ground *= mix(vec3(1.03,.98,.95),vec3(.58,.72,.86),veil);
      vec3 haze = ${u?`vec3(.65,.49,.43)`:`vec3(.57,.69,.79)`};
      // Filter the distant normals over two samples to soften the
      // coarse survey mesh. Keep the live sun direction across the seam.
      vec2 q = world.xz/1024.+.5;
      float dx = textureOffset(ranges,q,ivec2(-1,0)).r-textureOffset(ranges,q,ivec2(1,0)).r;
      float dz = textureOffset(ranges,q,ivec2(0,-1)).r-textureOffset(ranges,q,ivec2(0,1)).r;
      vec3 normal = normalize(vec3(dx,12.8/170.,dz));
      float lit = smoothstep(-.06,.95,dot(normal,normalize(sun))+.35*fleck+.22*patchLight);
      vec3 farStone = mix(grass,rock,smoothstep(4.,47.,world.y+fleck*19.));
      farStone = mix(farStone,peaks,smoothstep(48.,98.,world.y+patchLight*32.));
      farStone *= vec3(.36,.49,.68) + lit*vec3(1.07,.81,.54) + fleck*.34 + detail*.11;
      farStone *= 1.-.23*veil;
      float surround = smoothstep(.015,.19,margin+.043*patchLight);
      ground = mix(ground,farStone,surround);
      float air = smoothstep(210.,640.,distance(world,eye));
      float mist = (.12+.23*veil+.16*patchLight)*surround;
      float fog = .027 + .08*veil + .32*air + mist;
      color = vec4(mix(ground,haze,mix(fog,1.,smoothstep(1.,1.55,margin))),1.);
    }`),m.linkProgram(h);let _=Math.sqrt(s.length),v=new Uint8ClampedArray(4*_*_),y=t(l^274632);for(let e=0;e<s.length;e++){let t=e%_,n=t>=3&&t<_-3?(s[e-1]-s[e+1]+s[e-3]-s[e+3])*_/2048:0,r=e>=3*_&&e<s.length-3*_?(s[e-_]-s[e+_]+s[e-3*_]-s[e+3*_])*_/2048:0,i=(d*n+f-r)/Math.sqrt(1+n*n+r*r);for(let n=1;n*_<=e&&n<=24;n++){let r=t+Math.round(n*d);if(r<0||r>=_)break;if(s[e-t-n*_+r]>s[e]+f*256*n/_){i*=.12;break}}v[4*e]=(s[e]+(c?.[e]??0))*255/60,v[4*e+1]=(c?.[e]??0)*530,v[4*e+2]=48+i*201,v[4*e+3]=y()*255}let{ridgeHeight:b}=e(o,s,_),x=new Uint8ClampedArray(25600);for(let e=0;e<x.length;e++){let t=(e%160+.5-80)*1024/160,n=(Math.floor(e/160)+.5-80)*1024/160,r=Math.max(Math.abs(t),Math.abs(n))-127.5;r>0&&(x[e]=b(t,n,r)*255/170)}if(!m.getProgramParameter(h,m.LINK_STATUS)){console.warn(`Opening shader failed`,m.getProgramInfoLog(h));return}m.bindFramebuffer(m.FRAMEBUFFER,null),m.activeTexture(m.TEXTURE0),m.useProgram(h),m.enable(m.DEPTH_TEST),m.bindTexture(m.TEXTURE_2D,m.createTexture()),m.texImage2D(m.TEXTURE_2D,0,m.RGBA,_,_,0,m.RGBA,m.UNSIGNED_BYTE,new Uint8Array(v.buffer)),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MIN_FILTER,m.LINEAR);let S=e=>m.getUniformLocation(h,e);m.activeTexture(m.TEXTURE1),m.bindTexture(m.TEXTURE_2D,m.createTexture()),m.texImage2D(m.TEXTURE_2D,0,m.R8,160,160,0,m.RED,m.UNSIGNED_BYTE,new Uint8Array(x.buffer)),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MIN_FILTER,m.LINEAR),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_S,m.CLAMP_TO_EDGE),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_T,m.CLAMP_TO_EDGE),m.uniform1i(S(`ranges`),1),m.activeTexture(m.TEXTURE0);let C=S(`eye`),w=S(`aim`),T=S(`age`),E=_+72,D,O=a.start;function k(){let e=D?performance.timeOrigin+performance.now()-O:0,t=n(e,D);m.uniform1f(T,e/1e3),m.uniform3f(C,t.x+t.cx,t.y,t.z+t.cz),m.uniform2f(w,t.cx,t.cz),m.clear(m.COLOR_BUFFER_BIT|m.DEPTH_BUFFER_BIT),m.drawArrays(m.TRIANGLE_STRIP,0,2*E*(E-1))}m.uniform3f(S(`sun`),d,f,-1);function A({width:e,height:t,inset:n},a=D){D=a,i.width!==e&&(i.width=e),i.height!==t&&(i.height=t),m.viewport(0,0,e,t),m.uniform2f(S(`frame`),e/t,n),m.uniform1f(S(`lens`),1.9626/(D?1:r)),k()}return A(a),{resize:A,wet:function({heights:e,depth:t,frame:n},r){if(D=r,t){for(let n=0;n<e.length;n++)v[4*n]=(e[n]+t[n])*255/60,v[4*n+1]=t[n]*530;m.texSubImage2D(m.TEXTURE_2D,0,0,0,_,_,m.RGBA,m.UNSIGNED_BYTE,new Uint8Array(v.buffer)),A(n)}},draw:k,stop:()=>m.getExtension(`WEBGL_lose_context`)?.loseContext()}}export{i as approach};