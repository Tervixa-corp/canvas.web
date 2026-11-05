import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const lerp=THREE.MathUtils.lerp;
function panel(width,height,depth=.12){
  const r=.14,s=new THREE.Shape(),x=-width/2,y=-height/2;
  s.moveTo(x+r,y);s.lineTo(x+width-r,y);s.quadraticCurveTo(x+width,y,x+width,y+r);
  s.lineTo(x+width,y+height-r);s.quadraticCurveTo(x+width,y+height,x+width-r,y+height);
  s.lineTo(x+r,y+height);s.quadraticCurveTo(x,y+height,x,y+height-r);
  s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
  return new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:3,steps:1,curveSegments:7});
}
export function mountCanvasEntry(canvas,root,getProgress){
  let renderer;
  try{renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})}catch{return()=>{}}
  renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.25:1.6));
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,1,.1,60);
  camera.position.set(0,.5,13);
  const pmrem=new THREE.PMREMGenerator(renderer),room=new RoomEnvironment(),environment=pmrem.fromScene(room,.04);
  room.dispose();pmrem.dispose();
  scene.environment=environment.texture;
  scene.add(new THREE.HemisphereLight(0xffffff,0xc7ded3,2.2));
  const key=new THREE.DirectionalLight(0xffffff,4);key.position.set(-3,5,5);scene.add(key);
  const rim=new THREE.DirectionalLight(0xffa278,3);rim.position.set(5,-1,1);scene.add(rim);
  const world=new THREE.Group();scene.add(world);
  const bodyMaterial=new THREE.MeshPhysicalMaterial({color:0xf4f8f0,metalness:.24,roughness:.18,clearcoat:1,clearcoatRoughness:.13});
  const frame=new THREE.Group();world.add(frame);
  frame.add(new THREE.Mesh(panel(6.5,4.05),bodyMaterial));
  const screenMaterial=new THREE.MeshBasicMaterial({color:0xc9ded4,toneMapped:false});
  const screen=new THREE.Mesh(new THREE.PlaneGeometry(6.15,3.45),screenMaterial);screen.position.set(0,-.12,.17);frame.add(screen);
  const loader=new THREE.TextureLoader();let dead=false,loaded=false,contextLost=false;
  loader.load('/price-demos/previews/8-watch.jpg',texture=>{
    if(dead){texture.dispose();return}
    texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
    screenMaterial.map=texture;screenMaterial.color.set(0xffffff);screenMaterial.needsUpdate=true;loaded=true;
  },undefined,()=>{loaded=true});
  [0xf27850,0xe9c46a,0x63a18a].forEach((color,index)=>{
    const dot=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),new THREE.MeshBasicMaterial({color}));
    dot.position.set(-2.92+index*.16,1.82,.18);frame.add(dot);
  });
  const satellites=[];
  for(let i=0;i<3;i++){
    const group=new THREE.Group(),material=bodyMaterial.clone();material.color.set([0xf6b18d,0x8fbeb0,0xe9dec3][i]);
    const mesh=new THREE.Mesh(panel(1.45,1.7,.16),material);group.add(mesh);
    const inset=new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.25),new THREE.MeshBasicMaterial({color:[0xfbe1cb,0x315b4b,0xfffcf4][i]}));inset.position.z=.22;group.add(inset);
    const line=new THREE.Mesh(new THREE.BoxGeometry(.7,.035,.02),new THREE.MeshBasicMaterial({color:0x1b4f40}));line.position.set(-.12,.1,.25);group.add(line);
    const line2=line.clone();line2.scale.x=.65;line2.position.y=-.12;group.add(line2);
    world.add(group);satellites.push(group);
  }
  const mark=new THREE.Shape();
  mark.moveTo(.62,.74);mark.lineTo(-.3,1.03);mark.quadraticCurveTo(-.77,1.12,-.87,.63);
  mark.lineTo(-.87,-.52);mark.quadraticCurveTo(-.86,-1.01,-.43,-1.03);mark.lineTo(.62,-.74);mark.lineTo(.62,-.3);
  mark.lineTo(-.18,-.52);mark.quadraticCurveTo(-.38,-.53,-.38,-.27);mark.lineTo(-.38,.25);
  mark.quadraticCurveTo(-.38,.53,-.16,.5);mark.lineTo(.62,.28);mark.closePath();
  const markGeometry=new THREE.ExtrudeGeometry(mark,{depth:.18,steps:1,bevelEnabled:true,bevelSize:.055,bevelThickness:.05,bevelSegments:3,curveSegments:10});
  const logo=new THREE.Group();
  const face=new THREE.Mesh(markGeometry,new THREE.MeshPhysicalMaterial({color:0xf26c3a,metalness:.25,roughness:.23,clearcoat:1}));
  const backing=new THREE.Mesh(markGeometry,new THREE.MeshStandardMaterial({color:0x195949,metalness:.35,roughness:.27}));
  backing.position.set(-.16,.1,-.24);logo.add(backing,face);world.add(logo);
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(3.8,48),new THREE.MeshBasicMaterial({color:0xb6c9bd,transparent:true,opacity:.15,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;shadow.position.set(0,-3,-1);world.add(shadow);
  let pointer={x:0,y:0},smooth={x:0,y:0},p=0,frameId=0,visible=false,last=0;
  const move=e=>{const b=canvas.getBoundingClientRect();pointer.x=(e.clientX-b.left)/b.width*2-1;pointer.y=(e.clientY-b.top)/b.height*2-1};
  root.addEventListener('pointermove',move,{passive:true});
  const resize=()=>{const b=canvas.getBoundingClientRect();renderer.setSize(b.width,b.height,false);camera.aspect=b.width/Math.max(1,b.height);camera.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(canvas);resize();
  const render=time=>{
    frameId=0;if(dead||contextLost||!visible||document.hidden)return;
    const dt=Math.min((time-last)/1000||.016,.05);last=time;
    const gain=1-Math.exp(-dt*8);
    p=lerp(p,getProgress(),gain);smooth.x=lerp(smooth.x,pointer.x,gain);smooth.y=lerp(smooth.y,pointer.y,gain);
    const mobile=camera.aspect<.85;
    world.scale.setScalar(mobile?.67:1);
    world.position.set(0,lerp(mobile?-2.1:-2.18,-.45,Math.min(1,p*2.4)),0);
    frame.rotation.set(lerp(-.12,.12,p)+smooth.y*.045,lerp(.34,-.35,p)+smooth.x*.09,lerp(-.06,.055,p));
    frame.position.z=lerp(-1.7,.55,Math.min(1,p*1.8));
    logo.position.set(lerp(-3.7,-3.3,p),lerp(.45,1.75,p),.2);logo.rotation.set(p*.35,time*.00012+p*2,Math.sin(time*.00018)*.15);
    satellites.forEach((group,i)=>{
      const sign=i===1?-1:1;
      group.position.set(sign*(3.8+Math.sin(p*Math.PI+i)*.5),lerp(-1.35+i*.85,.3+(i-1)*1.5,p),-.5-i*.5+Math.sin(time*.00035+i)*.2);
      group.rotation.set(.06+smooth.y*.04,sign*-.25+smooth.x*.08,(i-1)*.1+Math.sin(time*.00025+i)*.035);
    });
    renderer.render(scene,camera);
    if(loaded&&root.dataset.scene!=='ready')root.dataset.scene='ready';
    frameId=requestAnimationFrame(render);
  };
  const sync=()=>{if(visible&&!contextLost&&!document.hidden&&!frameId){last=performance.now();frameId=requestAnimationFrame(render)}};
  const io=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);if(visible)sync();else{cancelAnimationFrame(frameId);frameId=0}},{rootMargin:'50px'});
  const lost=event=>{event.preventDefault();contextLost=true;root.dataset.scene='poster';cancelAnimationFrame(frameId);frameId=0};
  const restored=()=>{contextLost=false;sync()};
  canvas.addEventListener('webglcontextlost',lost);canvas.addEventListener('webglcontextrestored',restored);
  io.observe(canvas);document.addEventListener('visibilitychange',sync);
  return()=>{
    dead=true;cancelAnimationFrame(frameId);io.disconnect();ro.disconnect();root.removeEventListener('pointermove',move);document.removeEventListener('visibilitychange',sync);
    canvas.removeEventListener('webglcontextlost',lost);canvas.removeEventListener('webglcontextrestored',restored);
    scene.traverse(obj=>{obj.geometry?.dispose();const materials=Array.isArray(obj.material)?obj.material:[obj.material];materials.forEach(m=>{m?.map?.dispose();m?.dispose()})});
    environment.dispose();renderer.dispose();delete root.dataset.scene;
  };
}
