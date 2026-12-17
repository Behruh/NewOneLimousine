import * as T from 'three'
import {locations,scenes} from './data.mjs'
import {feature} from 'topojson-client'
import topo from 'world-atlas/land-110m.json'
function setup(node,cam){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(1.6,devicePixelRatio))
 const scene=new T.Scene()
 node.append(renderer.domElement)
 function resize(){
  const {clientWidth:w,clientHeight:h}=node
  renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()
 }
 resize()
 return {renderer,scene,resize,draw:()=>renderer.render(scene,cam)}
}
// Two perspective planes travel past the camera on each slide change.
export function carousel(node,current){
 const cam=new T.PerspectiveCamera(42,1,.1,60)
 cam.position.z=5
 const {scene,draw,resize,renderer}=setup(node,cam)
 const loader=new T.TextureLoader()
 const layers=scenes.map((src,i)=>{
  const tex=loader.load(src+'.webp',()=>{if(current===i)animate()})
  tex.colorSpace=T.SRGBColorSpace
  const mesh=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}))
  mesh.visible=false
  scene.add(mesh);return mesh
 })
 let previous=current,started=0,direction=1,raf,x=0,y=0,tx=0,ty=0
 function animate(){if(!raf)raf=requestAnimationFrame(frame)}
 function frame(now){
  raf=0
  const p=Math.min(1,(now-started)/1000),u=started===0?1:p*p*(3-2*p)
  x+=(tx-x)*.075;y+=(ty-y)*.075
  const h=10*Math.tan(21*Math.PI/180),w=h*cam.aspect
  layers.forEach((l,i)=>{
   const img=l.material.map.image
   l.visible=!!img&&(i===current||i===previous&&u<1)
   if(!l.visible)return
   const ar=img.width/img.height
   const width=Math.max(w,h*ar),height=width/ar
   const k=i===current?1-u:-u
   l.scale.set(width*1.024,height*1.024,1)
   l.position.set((w-width)*(innerWidth<=720?.46:.4)+x*w*.009+k*w*direction*.12,y*h*.009,-.32*Math.abs(k))
   l.rotation.y=k*direction*.16+x*.004
   l.renderOrder=i===current?2:1
   l.material.opacity=i===current?u:1-u*u
  })
  draw()
  if(u<1||Math.abs(tx-x)+Math.abs(ty-y)>.002)animate()
 }
 new ResizeObserver(()=>{resize();animate()}).observe(node)
 node.parentElement.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch')return
  tx=e.clientX/innerWidth*2-1;ty=1-e.clientY/innerHeight*2;animate()
 })
 renderer.domElement.addEventListener('webglcontextlost',()=>renderer.domElement.remove())
 animate()
 return (i,dir)=>{previous=current;current=i;direction=dir;started=performance.now();animate()}
}
function point(lat,lon,r=1){
 const a=lat*Math.PI/180,b=lon*Math.PI/180
 return new T.Vector3(r*Math.cos(a)*Math.sin(b),r*Math.sin(a),r*Math.cos(a)*Math.cos(b))
}
function texture(){
 const c=document.createElement('canvas');c.width=4096;c.height=2048
 const ctx=c.getContext('2d')
 ctx.fillStyle='#132237';ctx.fillRect(0,0,c.width,c.height)
 ctx.fillStyle='#50647b';ctx.strokeStyle='#8794a2';ctx.lineWidth=1.5
 for(const poly of feature(topo,topo.objects.land).features){
  for(const rings of poly.geometry.type==='Polygon'?[poly.geometry.coordinates]:poly.geometry.coordinates){
   ctx.beginPath()
   for(const ring of rings){
    ring.forEach(([lon,lat],i)=>ctx[i?'lineTo':'moveTo']((lon+180)/360*c.width,(90-lat)/180*c.height))
    ctx.closePath()
   }
   ctx.fill('evenodd');ctx.stroke()
  }
 }
 ctx.strokeStyle='#d3e2f12a';ctx.lineWidth=1
 for(let i=0;i<36;i++){ctx.beginPath();ctx.moveTo(i*4096/36,0);ctx.lineTo(i*4096/36,2048);ctx.moveTo(0,i*4096/36);ctx.lineTo(4096,i*4096/36);ctx.stroke()}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
export function planet(node,city,reduced){
 const cam=new T.PerspectiveCamera(46,1,.01,20)
 cam.position.z=2.66
 const {scene,draw,resize}=setup(node,cam)
 const holder=new T.Group(),earth=new T.Group()
 scene.add(holder);holder.add(earth)
 const mesh=new T.Mesh(new T.SphereGeometry(1,128,96),new T.MeshPhongMaterial({map:texture(),shininess:8,specular:0x151d27}))
 mesh.rotation.y=-Math.PI/2
 earth.add(mesh)
 const light=new T.DirectionalLight(0xfff6ee,2.65);light.position.set(-2,3,3)
 scene.add(light,new T.AmbientLight(0xb9c6eb,.9))
 const pins=locations.map(l=>point(l[2],l[3],1.006))
 const routes=pins.map((to,i)=>{
  const pin=new T.Mesh(new T.SphereGeometry(.008,18,14),new T.MeshBasicMaterial())
  pin.position.copy(to);earth.add(pin)
  if(!i)return {pin}
  const mid=pins[0].clone().lerp(to,.5).normalize().multiplyScalar(1.04+to.distanceTo(pins[0])*.25)
  const curve=new T.QuadraticBezierCurve3(pins[0],mid,to)
  const arc=new T.Mesh(new T.TubeGeometry(curve,48,.0019,8,false),new T.MeshBasicMaterial({transparent:true}))
  earth.add(arc);return {pin,arc,curve}
 })
 const dot=new T.Mesh(new T.SphereGeometry(.006,14,10),new T.MeshBasicMaterial({color:0xffffff}))
 earth.add(dot)
 let yaw=-.16,pitch=.8,drag,active=false,loop
 function render(time=0){
  earth.rotation.y+=(yaw-earth.rotation.y)*(reduced?1:.1)
  holder.rotation.x+=(pitch-holder.rotation.x)*(reduced?1:.1)
  dot.position.copy(routes[city].curve.getPoint(reduced?.55:time%3200/3200))
  draw()
  if(active&&!reduced)loop=requestAnimationFrame(render)
 }
 function update(i){
  city=i
  routes.forEach(({pin,arc},j)=>{
   pin.material.color.set(!j||i===j?0xffdda5:0xced8e2)
   if(arc){arc.material.color.set(i===j?0xffce8f:0xe0c2ae);arc.material.opacity=i===j?1:.44}
  })
  yaw=-(locations[i][3]+9.19)*Math.PI/360
  pitch=(locations[i][2]+45.46)*Math.PI/360
  if(reduced)render()
 }
 update(city)
 holder.rotation.x=pitch;earth.rotation.y=yaw
 new ResizeObserver(()=>{resize();draw()}).observe(node)
 new IntersectionObserver(([entry])=>{active=entry.isIntersecting;cancelAnimationFrame(loop);if(active)render()}).observe(node)
 node.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch];node.setPointerCapture(e.pointerId)}
 node.onpointermove=e=>{if(drag){yaw=drag[2]+(e.clientX-drag[0])*.006;pitch=Math.max(-1.5,Math.min(1.5,drag[3]+(e.clientY-drag[1])*.006));if(reduced)render()}}
 node.onlostpointercapture=()=>drag=null
 return update
}

// CPU projection for devices without WebGL2. Use the same geographic coordinates and route geometry.
export function canvasPlanet(node,city,reduced){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 node.replaceChildren(canvas)
 const polygons=feature(topo,topo.objects.land).features.flatMap(p=>p.geometry.type==='Polygon'?[p.geometry.coordinates]:p.geometry.coordinates)
 const rings=polygons.flat().map(ring=>ring.map(([lon,lat])=>point(lat,lon)))
 const points=locations.map(l=>point(l[2],l[3],1.002))
 const paths=points.slice(1).map(target=>new T.QuadraticBezierCurve3(points[0],points[0].clone().lerp(target,.5).normalize().multiplyScalar(1.09),target).getPoints(32))
 let yaw,pitch,drag
 const q=new T.Quaternion(),tmp=new T.Vector3()
 function draw(){
  const {width:w,height:h}=canvas,r=h*.465
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h)
  ctx.translate(w/2,h/2);ctx.scale(r,-r)
  q.setFromEuler(new T.Euler(pitch,yaw,0,'XYZ'))
  const fill=ctx.createRadialGradient(-.36,.52,.06,0,0,1)
  fill.addColorStop(0,'#283d5b');fill.addColorStop(1,'#0d1624')
  ctx.beginPath();ctx.arc(0,0,1,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle='#76859b';ctx.lineWidth=.004;ctx.stroke()
  function line(vertices,color,width){
   ctx.beginPath();let last=false
   for(const v of vertices){
    const p=tmp.copy(v).applyQuaternion(q)
    if(p.z>0){if(last)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y)}
    last=p.z>0
   }
   ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()
  }
  rings.forEach(ring=>line(ring,'#91a7c7',.003))
  for(let i=-80;i<=80;i+=20)line(Array.from({length:121},(_,j)=>point(i,j*3)), '#ffffff23',.002)
  for(let i=0;i<360;i+=20)line(Array.from({length:61},(_,j)=>point(j*3-90,i)), '#ffffff23',.002)
  paths.forEach((v,i)=>line(v,i+1===city?'#ffcd93':'#f8e9de73',i+1===city?.009:.004))
  points.forEach((v,i)=>{
   const p=tmp.copy(v).applyQuaternion(q)
   if(p.z<0)return
   ctx.beginPath();ctx.arc(p.x,p.y,i===city||!i?.018:.009,0,Math.PI*2);ctx.fillStyle=i===city||!i?'#ffdda5':'white';ctx.fill()
  })
 }
 function update(i){
  city=i;yaw=-(locations[i][3]+9.19)*Math.PI/360;pitch=(locations[i][2]+45.46)*Math.PI/360;draw()
 }
 update(city)
 new ResizeObserver(()=>{canvas.width=node.clientWidth*2;canvas.height=node.clientHeight*2;draw()}).observe(node)
 node.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch];node.setPointerCapture(e.pointerId)}
 node.onpointermove=e=>{if(drag){yaw=drag[2]+(e.clientX-drag[0])*.006;pitch=Math.max(-1.5,Math.min(1.5,drag[3]+(e.clientY-drag[1])*.006));draw()}}
 node.onlostpointercapture=()=>drag=null
 return update
}
