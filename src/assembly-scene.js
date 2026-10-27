import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,Shape,ExtrudeGeometry,PlaneGeometry,MeshStandardMaterial,MeshBasicMaterial,HemisphereLight,DirectionalLight,CanvasTexture,SRGBColorSpace,ACESFilmicToneMapping,BufferGeometry,Float32BufferAttribute,ShaderMaterial,Points,Vector2} from 'three';
import {screenTexture} from './studio-scene';

const clamp=n=>Math.max(0,Math.min(1,n));
const ease=n=>{const t=clamp(n);return t*t*(3-2*t);};
const lerp=(a,b,t)=>a+(b-a)*t;
function round(w,h,r=.12){const s=new Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;}
function tileTexture(title,subtitle,color,dark=false){
  const c=document.createElement('canvas');c.width=768;c.height=384;const x=c.getContext('2d');if(!x)throw new Error('Drawing unavailable');
  x.fillStyle=color;x.fillRect(0,0,c.width,c.height);x.fillStyle=dark?'#e9f4ea':'#153c32';x.font='500 20px Arial';x.fillText('CANVAS / THE WEBSITE STUDY',40,48);x.font='600 53px Arial';x.fillText(title,40,156);x.font='24px Arial';x.fillText(subtitle,40,208);
  x.strokeStyle=dark?'#d0e8db50':'#1a50312d';x.beginPath();x.moveTo(40,286);x.lineTo(728,286);x.stroke();x.font='18px Arial';x.fillText('DESIGN  /  STRUCTURE  /  POSSIBILITY',40,335);x.fillText('↗',690,335);
  const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t;
}

/** A purpose-built website assembly: physical layers, a moving camera and
 * responsive recomposition. Render calls belong to the public home's scheduler. */
export function createAssemblyScene(canvas){
  const renderer=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});renderer.setClearColor(0,0);renderer.outputColorSpace=SRGBColorSpace;renderer.toneMapping=ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
  const scene=new Scene(),camera=new PerspectiveCamera(34,1,.1,70),rig=new Group();scene.add(rig);
  scene.add(new HemisphereLight('#edfff2','#46564d',3.8));const key=new DirectionalLight('#ffffff',5);key.position.set(-4,7,9);scene.add(key);const rim=new DirectionalLight('#b6c7ff',3);rim.position.set(5,-2,1);scene.add(rim);
  const ink=new MeshStandardMaterial({color:'#25483d',metalness:.55,roughness:.3}),paper=new MeshStandardMaterial({color:'#eceee0',metalness:.18,roughness:.45}),mint=new MeshStandardMaterial({color:'#a9c9a0',metalness:.3,roughness:.32}),orange=new MeshStandardMaterial({color:'#db734b',metalness:.28,roughness:.32});
  const cards=[];
  function panel(w,h,material,texture){const g=new Group();g.add(new Mesh(new ExtrudeGeometry(round(w,h),{depth:.08,bevelEnabled:true,bevelSize:.02,bevelThickness:.018,bevelSegments:2,steps:1,curveSegments:5}),material));if(texture){const face=new Mesh(new PlaneGeometry(w-.06,h-.06),new MeshBasicMaterial({map:texture,toneMapped:false}));face.position.z=.105;g.add(face);}rig.add(g);return g;}
  const back=panel(5.9,4.15,ink,screenTexture('site')),rear=panel(5.7,4.0,mint),phoneBack=panel(1.6,3.25,ink);phoneBack.position.z=-1;
  const specs=[
    [5.38,.55,0,1.53,paper,'Your next chapter.','A website of your own.','#ebeee1',false],
    [5.38,1.48,0,.4,mint,'A little more you.','Your character, in every detail.','#b8d0ad',false],
    [1.62,1.04,-1.88,-1.05,paper,'Design.','Your own point of view.','#e8ecdb',false],
    [1.62,1.04,0,-1.05,orange,'Connect.','Useful inside and out.','#e4b68e',false],
    [1.62,1.04,1.88,-1.05,ink,'Belong.','Made for every screen.','#244a3a',true]
  ];
  specs.forEach(([w,h,x,y,m,title,sub,color,dark],i)=>{const node=panel(w,h,m,tileTexture(title,sub,color,dark));cards.push({node,x,y,i});});
  const connectors=[];for(let i=0;i<8;i++){const line=new Mesh(new ExtrudeGeometry(round(.035,.7,.015),{depth:.025,bevelEnabled:false,curveSegments:3}),i%2?mint:orange);rig.add(line);connectors.push(line);}
  const count=2000,positions=new Float32Array(count*3),seeds=new Float32Array(count);
  for(let i=0;i<count;i++){const a=i*2.39996323,r=3.4+((i*73)%997)/997*4.8;positions[i*3]=Math.cos(a)*r;positions[i*3+1]=Math.sin(a)*r*.76;positions[i*3+2]=-3.2-((i*31)%251)/251*3.2;seeds[i]=(i*47%997)/997;}
  const fieldGeometry=new BufferGeometry();fieldGeometry.setAttribute('position',new Float32BufferAttribute(positions,3));fieldGeometry.setAttribute('aSeed',new Float32BufferAttribute(seeds,1));
  const fieldMaterial=new ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uProgress:{value:0},uPointer:{value:new Vector2()}},vertexShader:`
    attribute float aSeed; uniform float uProgress; uniform vec2 uPointer; varying float vSeed;
    void main(){vSeed=aSeed;vec3 p=position;float wave=sin(p.x*.7+uProgress*7.)*cos(p.y*.8-uProgress*4.);p.z+=wave*.85;p.xy+=uPointer*.16*(.4+aSeed);p.x+=sin(aSeed*6.28+uProgress*5.)*.4;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(43./-mv.z,1.,2.8);}
  `,fragmentShader:`
    varying float vSeed; void main(){float d=length(gl_PointCoord-.5);float alpha=smoothstep(.5,.08,d)*.34;vec3 ink=mix(vec3(.22,.43,.31),vec3(.7,.43,.25),step(.93,vSeed));gl_FragColor=vec4(ink,alpha);}
  `});
  const field=new Points(fieldGeometry,fieldMaterial);field.frustumCulled=false;scene.add(field);
  let compact=false,disposed=false,lost=false;
  const onLost=e=>{e.preventDefault();lost=true;};canvas.addEventListener('webglcontextlost',onLost);
  function resize(width,height){if(disposed||width<1||height<1)return;compact=width<650;const dpr=Math.min(devicePixelRatio||1,compact?1.2:1.5,Math.sqrt((compact?750000:1500000)/(width*height)));renderer.setDrawingBufferSize(Math.floor(width),Math.floor(height),dpr);camera.aspect=width/height;camera.updateProjectionMatrix();}
  function render(progress,pointer={x:0,y:0}){
    if(disposed||lost)return false;
    const p=clamp(progress),gather=ease(p/.3),explode=Math.sin(clamp((p-.25)/.45)*Math.PI),adapt=ease((p-.63)/.3);
    rig.rotation.set(lerp(.28,-.06,gather)+pointer.y*.03,lerp(-.48,.25,gather)+Math.sin(p*Math.PI)*.22+pointer.x*.05,lerp(-.1,.04,gather));
    rig.position.set(lerp(0,-.6,adapt),Math.sin(p*Math.PI)*.15,0);
    back.position.set(0,0,-.42-explode*.6);back.scale.set(1-adapt*.16,1-adapt*.12,1);rear.position.set(.15+explode*.4,.12+explode*.2,-.74-explode*.8);rear.rotation.z=.04+explode*.06;
    cards.forEach(({node,x,y,i})=>{
      const scatteredX=x+(i%2?-1:1)*(1-gather)*(2.4+i*.2),scatteredY=y+(1-gather)*Math.sin(i*1.7)*2;
      const mobileX=2.8,mobileY=1.05-i*.52;
      node.position.set(lerp(scatteredX,mobileX,adapt),lerp(scatteredY,mobileY,adapt),.02+explode*(.48+i*.28)+adapt*.8);
      node.rotation.set((1-gather)*(i%2?.4:-.25),explode*(i%2?.14:-.1)+(1-gather)*.3,(1-gather)*(i-2)*.15);
      node.scale.set(lerp(1,i<2?.25:.8,adapt),lerp(1,i<2?.33:.43,adapt),1);
    });
    phoneBack.position.set(2.8,0,lerp(-1.9,.65,adapt));phoneBack.scale.setScalar(.6+adapt*.4);phoneBack.rotation.set(0,-.06,0);
    connectors.forEach((line,i)=>{const a=i/8*Math.PI*2+p*.5;line.position.set(Math.cos(a)*(3.8-explode*.6),Math.sin(a)*2.6,-.7+explode*.8);line.rotation.z=a;line.scale.y=.5+explode*.8;});
    fieldMaterial.uniforms.uProgress.value=p;fieldMaterial.uniforms.uPointer.value.set(pointer.x,pointer.y);
    const angle=(p-.5)*.26;camera.position.set(Math.sin(angle)*4.2,.4+Math.sin(p*Math.PI)*1.1,compact?16.5:14.5);camera.lookAt(0,0,0);renderer.render(scene,camera);return true;
  }
  function dispose(){if(disposed)return;disposed=true;canvas.removeEventListener('webglcontextlost',onLost);const gs=new Set(),ms=new Set(),ts=new Set();scene.traverse(o=>{if(o.geometry)gs.add(o.geometry);(Array.isArray(o.material)?o.material:[o.material]).filter(Boolean).forEach(m=>{ms.add(m);if(m.map)ts.add(m.map);});});ts.forEach(t=>t.dispose());ms.forEach(m=>m.dispose());gs.forEach(g=>g.dispose());renderer.dispose();renderer.forceContextLoss();}
  return{resize,render,dispose};
}
