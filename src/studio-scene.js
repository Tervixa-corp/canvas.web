import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Shape, ExtrudeGeometry,
  PlaneGeometry, SphereGeometry, TorusGeometry, IcosahedronGeometry,
  MeshPhysicalMaterial, MeshBasicMaterial, CanvasTexture, HemisphereLight,
  DirectionalLight, PointLight, Color, SRGBColorSpace, ACESFilmicToneMapping
} from 'three';

const mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t);
const clamp=v=>Math.max(0,Math.min(1,v));
function interpolate(frames,p){
  const value=clamp(p)*3,index=Math.min(2,Math.floor(value)),t=smooth(value-index);
  return frames[index].map((number,i)=>mix(number,frames[index+1][i],t));
}
function roundedShape(width,height,radius){
  const x=-width/2,y=-height/2,shape=new Shape();
  shape.moveTo(x+radius,y);shape.lineTo(x+width-radius,y);
  shape.quadraticCurveTo(x+width,y,x+width,y+radius);
  shape.lineTo(x+width,y+height-radius);
  shape.quadraticCurveTo(x+width,y+height,x+width-radius,y+height);
  shape.lineTo(x+radius,y+height);
  shape.quadraticCurveTo(x,y+height,x,y+height-radius);
  shape.lineTo(x,y+radius);shape.quadraticCurveTo(x,y,x+radius,y);
  return shape;
}
function block(ctx,x,y,w,h,r,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
}
function text(ctx,value,x,y,size,color='#193b43',weight=600){
  ctx.font=`${weight} ${size}px Arial, sans-serif`;ctx.fillStyle=color;ctx.fillText(value,x,y);
}
export function screenTexture(kind){
  const canvas=document.createElement('canvas');
  canvas.width=kind==='phone'?640:kind==='site'?1536:768;
  canvas.height=kind==='phone'?1240:kind==='site'?960:540;
  const ctx=canvas.getContext('2d');
  if(!ctx)throw new Error('Canvas drawing unavailable');
  ctx.beginPath();ctx.roundRect(0,0,canvas.width,canvas.height,32);ctx.clip();
  const background=ctx.createLinearGradient(0,0,canvas.width,canvas.height);
  background.addColorStop(0,'#f4fffa');background.addColorStop(1,'#e3eff4');
  ctx.fillStyle=background;ctx.fillRect(0,0,canvas.width,canvas.height);
  if(kind==='site'){
    block(ctx,0,0,1536,82,0,'#d7e8ed');
    ['#ff998c','#f6d592','#a5f2cd'].forEach((color,i)=>block(ctx,34+i*32,32,15,15,8,color));
    block(ctx,454,23,628,35,12,'#eff7f7');text(ctx,'your-next-chapter.com',603,49,21,'#487474',400);
    text(ctx,'YOUR WORLD, ON THE WEB.',84,160,23,'#527b7d',500);
    text(ctx,'canvas.',84,291,76);
    text(ctx,'Made for',84,476,121);text(ctx,'you.',84,613,121,'#006b50');
    text(ctx,'A little thought. A lot of possibility.',90,700,29,'#52777f',400);
    block(ctx,84,748,326,69,34,'#bef9d8');text(ctx,'Explore your world  ↗',119,792,25,'#132c29');
    const glow=ctx.createRadialGradient(1165,475,10,1165,475,370);
    glow.addColorStop(0,'#5cebbc55');glow.addColorStop(1,'#5cebbc00');
    ctx.fillStyle=glow;ctx.fillRect(780,130,756,680);
    ctx.save();ctx.translate(1130,483);ctx.rotate(-.38);
    for(let i=0;i<3;i++){
      const x=-131+i*29,y=-141+i*30;
      const grad=ctx.createLinearGradient(x,y,x+234,y+250);
      grad.addColorStop(0,['#d5fff1','#69dcbb','#225b6a'][i]);grad.addColorStop(1,['#72cdb7','#287569','#0d253c'][i]);
      block(ctx,x,y,234,250,40,grad);
      ctx.strokeStyle='#e2fff266';ctx.lineWidth=2;ctx.stroke();
    }
    ctx.restore();text(ctx,'DESIGN  /  DETAIL  /  CARE',85,895,21,'#5d8185',400);
    text(ctx,'01 — ∞',1330,895,23,'#306d55');
  }else if(kind==='phone'){
    block(ctx,0,0,640,1240,32,'#eef8f1');
    block(ctx,246,20,148,26,20,'#14282d');
    text(ctx,'canvas.',43,129,47,'#132e29');text(ctx,'☰',546,122,32,'#132e29');
    text(ctx,'A world of',43,296,73,'#14322d');text(ctx,'possibility.',43,385,73,'#14322d');
    text(ctx,'Made to feel at home, everywhere.',45,450,23,'#566b62',400);
    const gradient=ctx.createLinearGradient(50,526,570,947);
    gradient.addColorStop(0,'#a4e7c9');gradient.addColorStop(1,'#376e74');
    block(ctx,43,518,554,449,29,gradient);
    ctx.save();ctx.translate(322,724);ctx.rotate(-.22);
    block(ctx,-131,-138,246,267,38,'#245467');
    block(ctx,-94,-114,246,267,38,'#4bbaa0');
    block(ctx,-57,-90,246,267,38,'#d8ffdd');ctx.restore();
    block(ctx,43,1010,554,82,41,'#132e29');text(ctx,'Let’s make something  ↗',101,1063,31,'#f0fff4');
    text(ctx,'YOUR IDEA. YOUR OWN SPACE.',83,1166,23,'#5c756b',500);
  }else{
    const account=kind==='accounts',accent=account?'#b9f8d8':'#b9cbff';
    block(ctx,39,37,78,78,22,accent);text(ctx,account?'◎':'↗',57,94,56,'#16302e');
    text(ctx,account?'Accounts':'Payments',151,88,40);text(ctx,'BUILT AROUND YOUR BRIEF',42,172,22,'#577780',500);
    text(ctx,account?'A personal welcome.':'A thoughtful checkout.',42,263,41,account?'#216650':'#46598c');
    for(let i=0;i<3;i++){
      block(ctx,43,310+i*53,36,30,8,account?'#3e7765':'#49587d');
      block(ctx,100,317+i*53,Math.min(570,360+i*65),13,7,'#365057');
    }
    text(ctx,'ADVANCED · WHEN INCLUDED IN YOUR QUOTE',42,500,18,'#627880',400);
  }
  const texture=new CanvasTexture(canvas);texture.colorSpace=SRGBColorSpace;
  return texture;
}

// WebGL is loaded only by the public introduction, never by a private workspace.
export function createStudioScene(canvas){
  const renderer=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setClearColor(0x000000,0);renderer.outputColorSpace=SRGBColorSpace;
  renderer.toneMapping=ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;
  const scene=new Scene(),camera=new PerspectiveCamera(37,1,.1,60),world=new Group();
  camera.position.set(0,0,10);scene.add(world);
  scene.add(new HemisphereLight(0xc6ffed,0x171d46,3.4));
  const key=new DirectionalLight(0xffffff,5.2);key.position.set(-3,6,7);scene.add(key);
  const fill=new DirectionalLight(0x84dcff,4);fill.position.set(6,-1,4);scene.add(fill);
  const rim=new PointLight(0x81ffc3,34,18);rim.position.set(-4,-1,3);scene.add(rim);
  const material=new MeshPhysicalMaterial({color:0x8bdcc1,metalness:.55,roughness:.27,clearcoat:1,clearcoatRoughness:.14});
  const ink=new MeshPhysicalMaterial({color:0x243947,metalness:.72,roughness:.25,clearcoat:1});
  const violet=new MeshPhysicalMaterial({color:0x94a0ee,metalness:.5,roughness:.25,clearcoat:1});
  function panel(kind,width,height,bodyMaterial){
    const group=new Group(),depth=kind==='phone'?.14:.1;
    const body=new Mesh(new ExtrudeGeometry(roundedShape(width,height,.14),{
      depth,bevelEnabled:true,bevelThickness:.035,bevelSize:.035,bevelSegments:3,steps:1,curveSegments:8
    }),bodyMaterial);
    body.position.z=-depth;
    const surface=new Mesh(new PlaneGeometry(width-.1,height-.1),new MeshBasicMaterial({map:screenTexture(kind),transparent:true,toneMapped:false}));
    surface.position.z=.042;group.add(body,surface);world.add(group);return group;
  }
  const website=panel('site',5.8,3.63,ink),phone=panel('phone',1.35,2.65,material);
  const accounts=panel('accounts',2.43,1.71,material),payments=panel('payments',2.43,1.71,violet);
  const sheets=[];
  for(let i=0;i<2;i++){
    const sheet=new Mesh(new ExtrudeGeometry(roundedShape(5.7,3.56,.16),{
      depth:.045,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:2,curveSegments:6
    }),i?material:violet);world.add(sheet);sheets.push(sheet);
  }
  const orbit=new Group();scene.add(orbit);
  const ring=new Mesh(new TorusGeometry(3.82,.026,8,100),material);orbit.add(ring);
  const ring2=new Mesh(new TorusGeometry(3.65,.013,6,90),violet);ring2.rotation.x=1.08;orbit.add(ring2);
  const sphere=new Mesh(new SphereGeometry(.58,32,24),material);orbit.add(sphere);
  const gemstone=new Mesh(new IcosahedronGeometry(.48,0),violet);orbit.add(gemstone);
  const beads=[];
  for(let i=0;i<9;i++){
    const bead=new Mesh(new SphereGeometry(.035+(i%3)*.014,10,8),new MeshBasicMaterial({color:i%2?0xc4fae3:0xabb9ff}));
    scene.add(bead);beads.push(bead);
  }
  let compact=false,lost=false,disposed=false;
  const lose=event=>{event.preventDefault();lost=true;};canvas.addEventListener('webglcontextlost',lose);
  function resize(width,height){
    if(disposed||!width||!height)return;
    compact=width<620;
    const ratio=Math.min(devicePixelRatio||1,compact?1.25:1.65,Math.sqrt((compact?800000:1600000)/(width*height)));
    renderer.setDrawingBufferSize(Math.floor(width),Math.floor(height),ratio);camera.aspect=width/height;
    camera.position.z=compact?11.5:10;camera.updateProjectionMatrix();
  }
  function render(progress,time=0,pointer={x:0,y:0}){
    if(disposed||lost)return false;
    const p=clamp(progress),breath=Math.sin(time*.0006)*.045;
    const rotation=interpolate([[.09,-.32,-.08],[.08,.15,.015],[-.06,-.13,-.03],[.02,.05,.025]],p);
    world.rotation.set(rotation[0]+pointer.y*.025,rotation[1]+pointer.x*.04,rotation[2]);
    world.position.y=breath;
    const position=interpolate([[0,0,0],[-.25,.3,-.2],[0,0,-.6],[-.24,.06,0]],p);
    website.position.set(...position);
    website.scale.setScalar(interpolate([[1],[.91],[.77],[.97]],p)[0]);
    const device=interpolate([[2,-1,-.7,.58],[2.15,-.8,.6,1],[2.4,-.84,.55,.8],[2.45,-.71,.8,1]],p);
    phone.position.set(device[0],device[1],device[2]);phone.scale.setScalar(device[3]);
    phone.rotation.set(-.04,-.22,.06);
    const accountPosition=interpolate([[-.4,.5,-1.3,.3],[-1.9,-1.1,-.45,.65],[-2.05,1.6,.6,1],[-2.04,1.15,-1.4,.55]],p);
    const paymentPosition=interpolate([[.5,-.3,-1.5,.3],[1.5,1.4,-.5,.6],[-1.88,-1.6,.4,1],[-1.9,-1,-1.4,.5]],p);
    [[accounts,accountPosition],[payments,paymentPosition]].forEach(([object,v],i)=>{
      object.position.set(v[0],v[1],v[2]);object.scale.setScalar(v[3]);object.rotation.set(.06,i?.17:-.12,i?-.045:.04);
    });
    sheets.forEach((sheet,i)=>{
      const spread=Math.sin(p*Math.PI)*.32;
      sheet.position.set((i+1)*(.16+spread),(i+1)*(.14+spread*.5),-.5-i*.35);
      sheet.rotation.z=(i+1)*(.03+spread*.13);
      sheet.scale.setScalar(1-p*.12);
    });
    orbit.rotation.set(.62+Math.sin(p*Math.PI)*.45,-.42+p*.4,-.45+p*.5);
    orbit.position.set(.15,.15,-1.25);orbit.scale.setScalar(compact?.88:1);
    sphere.position.set(Math.cos(p*3+.2)*3.25,Math.sin(p*3+.2)*2.8,.7);
    gemstone.position.set(Math.cos(p*2.8+3.3)*3.8,Math.sin(p*2.8+3.3)*2.9,.2);
    gemstone.rotation.set(p*2.1,time*.00006,p*.7);
    beads.forEach((bead,i)=>{
      const angle=i/9*Math.PI*2+p*.65;
      bead.position.set(Math.cos(angle)*(3.9+i*.045),Math.sin(angle)*(2.9+i*.065),-1.7+(i%3)*.8);
    });
    renderer.render(scene,camera);return true;
  }
  function dispose(){
    if(disposed)return;disposed=true;canvas.removeEventListener('webglcontextlost',lose);
    const geometries=new Set(),materials=new Set(),textures=new Set();
    scene.traverse(object=>{
      if(object.geometry)geometries.add(object.geometry);
      (Array.isArray(object.material)?object.material:[object.material]).filter(Boolean).forEach(m=>{materials.add(m);if(m.map)textures.add(m.map);});
    });
    textures.forEach(item=>item.dispose());materials.forEach(item=>item.dispose());geometries.forEach(item=>item.dispose());
    renderer.dispose();renderer.forceContextLoss();
  }
  return{resize,render,dispose};
}
