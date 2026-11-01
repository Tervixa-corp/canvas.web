import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,Shape,ExtrudeGeometry,PlaneGeometry,SphereGeometry,MeshPhysicalMaterial,MeshStandardMaterial,MeshBasicMaterial,HemisphereLight,DirectionalLight,CanvasTexture,CubeTexture,SRGBColorSpace,ACESFilmicToneMapping,TextureLoader,Raycaster,Vector2,Vector3,BufferGeometry,Float32BufferAttribute,ShaderMaterial,DoubleSide} from 'three';
const clamp=n=>Math.max(0,Math.min(1,n)),mix=(a,b,t)=>a+(b-a)*t,smooth=n=>{const t=clamp(n);return t*t*(3-2*t);};
function rounded(w,h,r){const s=new Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;}
function texture(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(!x)throw new Error('Drawing unavailable');draw(x,w,h);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t;}
function environment(){const faces=Array.from({length:6},(_,i)=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,256,256);g.addColorStop(0,i===2?'#ffffff':'#cbd5c8');g.addColorStop(.55,'#e8eee0');g.addColorStop(1,'#8c9b8d');x.fillStyle=g;x.fillRect(0,0,256,256);x.fillStyle='#ffffff';x.fillRect(24,18,38,180);x.fillRect(100,28,110,20);return c;});const t=new CubeTexture(faces);t.colorSpace=SRGBColorSpace;t.needsUpdate=true;return t;}

/** Original browser folios travel on a cylindrical rail. One state controls
 * their opening, selection, camera, pointer light and ribbon deformation. */
export function createProjectTheatre(canvas,projects,onAsset=()=>{}){
  const renderer=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});renderer.setClearColor(0,0);renderer.outputColorSpace=SRGBColorSpace;renderer.toneMapping=ACESFilmicToneMapping;renderer.toneMappingExposure=1;
  const scene=new Scene(),camera=new PerspectiveCamera(32,1,.1,90),rig=new Group(),ray=new Raycaster(),mouse=new Vector2();scene.add(rig);scene.environment=environment();
  scene.add(new HemisphereLight('#fbfff6','#6f8173',2.5));const key=new DirectionalLight('#ffffff',3.2);key.position.set(-4,8,10);scene.add(key);const edge=new DirectionalLight('#eac9aa',1.8);edge.position.set(7,1,2);scene.add(edge);
  const cards=[],faces=[],ownedTextures=new Set(),loader=new TextureLoader(),geometry=new ExtrudeGeometry(rounded(5.45,3.65,.13),{depth:.09,bevelEnabled:true,bevelSegments:3,bevelSize:.035,bevelThickness:.03,steps:1,curveSegments:7});
  let dead=false,lost=false,compact=false;
  projects.forEach((project,i)=>{
    const group=new Group(),body=new Mesh(geometry,new MeshPhysicalMaterial({color:'#d4dfd0',metalness:.42,roughness:.28,clearcoat:.65}));group.add(body);
    const inner=new Mesh(new PlaneGeometry(5.28,3.48),new MeshBasicMaterial({color:'#f5f4ed'}));inner.position.z=.135;group.add(inner);
    const screenshot=new Mesh(new PlaneGeometry(5.22,2.94),new MeshBasicMaterial({color:project.color,toneMapped:false}));screenshot.position.set(0,-.005,.15);screenshot.userData.project=i;group.add(screenshot);faces.push(screenshot);
    const title=texture(1024,64,(x,w,h)=>{x.fillStyle='#f5f4ed';x.fillRect(0,0,w,h);x.fillStyle='#234735';x.font='500 23px Arial';x.fillText(project.name,28,43);x.font='17px Arial';x.fillText(project.kind,w-260,40);});ownedTextures.add(title);
    const label=new Mesh(new PlaneGeometry(5.22,.33),new MeshBasicMaterial({map:title,toneMapped:false}));label.position.set(0,-1.6,.154);group.add(label);
    for(let j=0;j<3;j++){const dot=new Mesh(new SphereGeometry(.025,8,6),new MeshBasicMaterial({color:j===0?'#dc8057':'#93a891'}));dot.position.set(-2.45+j*.105,1.61,.17);group.add(dot);}
    const chrome=new Mesh(new PlaneGeometry(2.5,.08),new MeshBasicMaterial({color:'#cdd6c8'}));chrome.position.set(.15,1.61,.151);group.add(chrome);rig.add(group);cards.push({group,body,index:i});
    // The first folio can render immediately; each resolved image invalidates
    // the same demand-rendered stage, including during the early warmup.
    loader.load(project.image,t=>{if(dead){t.dispose();return;}t.colorSpace=SRGBColorSpace;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());ownedTextures.add(t);screenshot.material.map=t;screenshot.material.color.set('#ffffff');screenshot.material.needsUpdate=true;onAsset();},undefined,()=>{});
  });
  const shadow=texture(256,128,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,2,w/2,h/2,w/2);g.addColorStop(0,'#425c3850');g.addColorStop(.5,'#425c381a');g.addColorStop(1,'#425c3800');x.fillStyle=g;x.fillRect(0,0,w,h);});ownedTextures.add(shadow);
  const ground=new Mesh(new PlaneGeometry(22,9),new MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}));ground.rotation.x=-Math.PI/2;ground.position.set(0,-2.4,0);scene.add(ground);
  const count=160,positions=[],uvs=[],indices=[];
  for(let i=0;i<=count;i++){const t=i/count*Math.PI*2;for(let side=0;side<2;side++){const r=7+(side-.5)*.14;positions.push(Math.sin(t)*r,Math.cos(t)*2.65,-2.4+Math.cos(t)*.8);uvs.push(i/count,side);}if(i<count){const a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2);}}
  const ribbonGeometry=new BufferGeometry();ribbonGeometry.setAttribute('position',new Float32BufferAttribute(positions,3));ribbonGeometry.setAttribute('uv',new Float32BufferAttribute(uvs,2));ribbonGeometry.setIndex(indices);
  const ribbonMaterial=new ShaderMaterial({side:DoubleSide,transparent:true,depthWrite:false,uniforms:{uJourney:{value:0},uPointer:{value:new Vector2()}},vertexShader:'uniform float uJourney;uniform vec2 uPointer;varying vec2 vUv;void main(){vUv=uv;vec3 p=position;p.z+=sin(uv.x*18.85+uJourney*5.)*.38;p.y+=sin(uv.x*12.56+uJourney*4.)*.2;p.xy+=uPointer*.13;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:'varying vec2 vUv;void main(){vec3 green=vec3(.24,.41,.29),orange=vec3(.79,.42,.25);float stripe=smoothstep(.76,.82,vUv.x)*(1.-smoothstep(.9,.96,vUv.x));gl_FragColor=vec4(mix(green,orange,stripe),.32);#include <colorspace_fragment>\n}'});
  // Put preprocessor chunks on their own line for all WebGL shader compilers.
  ribbonMaterial.fragmentShader=ribbonMaterial.fragmentShader.replace(';#include',';\n#include');
  const ribbon=new Mesh(ribbonGeometry,ribbonMaterial);scene.add(ribbon);
  const look=new Vector3();
  function resize(width,height){if(dead||width<1||height<1)return;compact=width<700;const ratio=Math.min(devicePixelRatio||1,compact?1.2:1.5,Math.sqrt((compact?750000:1500000)/(width*height)));renderer.setDrawingBufferSize(Math.floor(width),Math.floor(height),ratio);camera.aspect=width/height;camera.updateProjectionMatrix();}
  function render({progress=0,focus=0,x=0,y=0,hover=-1,still=false}={}){
    if(dead||lost)return false;
    const open=still?1:smooth(progress/.24),breathe=Math.sin(progress*Math.PI),gap=compact?1.05:.78;
    cards.forEach(({group,body,index})=>{
      const d=index-focus,a=d*gap,arcX=Math.sin(a)*7.3,arcZ=Math.cos(a)*7.3-7.3;
      group.position.set(mix((index-2)*.24,arcX,open),mix((index-2)*.08,-Math.abs(d)*.1,open),mix(-index*.27,arcZ,open));
      group.rotation.set(mix(-.1,-.035,open)+y*.018,mix(-.3,a*.7,open),mix((index-2)*.105,-d*.015,open));
      const s=mix(1,Math.max(.7,1-Math.abs(d)*.055),open);group.scale.setScalar(s);body.material.emissive.set(hover===index?'#49653d':'#000000');body.material.emissiveIntensity=hover===index?.1:0;
    });
    rig.rotation.set(y*.025,x*.035,0);rig.position.y=.15+breathe*.12;
    const cameraZ=compact?22.4:11.4;camera.position.set(x*.28,.8-y*.15,cameraZ+Math.sin(progress*Math.PI)*.8);look.set(0,.05,0);camera.lookAt(look);
    ribbonMaterial.uniforms.uJourney.value=progress;ribbonMaterial.uniforms.uPointer.value.set(x,y);ribbon.rotation.z=progress*.3-.14;
    renderer.render(scene,camera);return true;
  }
  function hit(x,y){if(dead)return-1;mouse.set(x,-y);ray.setFromCamera(mouse,camera);return ray.intersectObjects(faces,false)[0]?.object.userData.project??-1;}
  const contextLost=event=>{event.preventDefault();lost=true;};canvas.addEventListener('webglcontextlost',contextLost);
  function dispose(){if(dead)return;dead=true;canvas.removeEventListener('webglcontextlost',contextLost);const gs=new Set(),ms=new Set();scene.traverse(o=>{if(o.geometry)gs.add(o.geometry);(Array.isArray(o.material)?o.material:[o.material]).filter(Boolean).forEach(m=>ms.add(m));});ownedTextures.forEach(t=>t.dispose());scene.environment?.dispose();gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());renderer.dispose();renderer.forceContextLoss();}
  return{resize,render,hit,dispose};
}
