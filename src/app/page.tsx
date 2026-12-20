"use client";
import { useEffect, useRef, useState } from "react";
import { Engine, Scene, ArcRotateCamera, Vector3, HemisphericLight, DirectionalLight, MeshBuilder, StandardMaterial, Color3, TransformNode } from "@babylonjs/core";
type GameApi={scene:Scene;player:TransformNode;car:TransformNode;camera:ArcRotateCamera};
export default function Home(){
 const canvasRef=useRef<HTMLCanvasElement>(null); const apiRef=useRef<GameApi|null>(null);
 const [started,setStarted]=useState(false),[inCar,setInCar]=useState(false),[notice,setNotice]=useState("Witaj w Kartuzach. Wsiądź do auta i poznaj okolicę."),[place,setPlace]=useState("RYNEK • KARTUZY"),[speed,setSpeed]=useState(0),[tools,setTools]=useState<string[]>([]),[mission,setMission]=useState("Pierwsze spotkanie: poznaj Mirkę i Harolda przy Szkolnej 6."),[inside,setInside]=useState(false);
 useEffect(()=>{const canvas=canvasRef.current;if(!canvas)return;const engine=new Engine(canvas,true,{preserveDrawingBuffer:true,stencil:true});const scene=new Scene(engine);scene.clearColor=new Color3(.48,.65,.69).toColor4();
 const camera=new ArcRotateCamera("camera",Math.PI/2,1.12,15,new Vector3(0,1,0),scene);camera.attachControl(canvas,true);camera.lowerRadiusLimit=7;camera.upperRadiusLimit=24;camera.wheelPrecision=50;
 const hemi=new HemisphericLight("hemi",new Vector3(0,1,0),scene);hemi.intensity=.85;const sun=new DirectionalLight("sun",new Vector3(-.4,-1,.3),scene);sun.intensity=.7;
 const mat=(name:string,color:Color3)=>{const m=new StandardMaterial(name,scene);m.diffuseColor=color;return m};
 const grass=mat("grass",new Color3(.22,.34,.22)),road=mat("road",new Color3(.12,.14,.15)),side=mat("sidewalk",new Color3(.48,.48,.43)),brick=mat("brick",new Color3(.55,.35,.25)),cream=mat("cream",new Color3(.72,.67,.53)),red=mat("red",new Color3(.72,.08,.06)),blue=mat("blue",new Color3(.12,.3,.58)),dark=mat("dark",new Color3(.06,.07,.08)),white=mat("white",new Color3(.88,.87,.79)),green=mat("green",new Color3(.13,.4,.19));
 const ground=MeshBuilder.CreateGround("terrain",{width:420,height:420},scene);ground.material=grass;
 const box=(name:string,x:number,z:number,w:number,d:number,h:number,m:StandardMaterial)=>{const b=MeshBuilder.CreateBox(name,{width:w,depth:d,height:h},scene);b.position.set(x,h/2,z);b.material=m;return b};
 const roadX=box("main road",0,.0,18,420,.12,road);const roadZ=box("cross road",0,0,420,12,.13,road);box("sidewalk north",0,-9,420,2,.16,side);box("sidewalk south",0,9,420,2,.16,side);
 for(let z=-190;z<210;z+=12)box("road marking",0,z,0.28,5,.02,white);
 const sign=(label:string,x:number,z:number,color=blue)=>{const post=MeshBuilder.CreateCylinder("sign post",{height:3,diameter:.14},scene);post.position.set(x,1.5,z);post.material=dark;const s=MeshBuilder.CreateBox(label,{width:5,height:1.35,depth:.18},scene);s.position.set(x,3,z);s.material=color;};
 const building=(label:string,x:number,z:number,w:number,d:number,h:number,m:StandardMaterial)=>{box(label,x,z,w,d,h,m);const roof=box(label+" roof",x,z,w+.3,d+.3,.25,dark);roof.position.y=h+.1;const marker=MeshBuilder.CreateBox(label+" sign",{width:Math.min(w-1,7),height:.8,depth:.16},scene);marker.position.set(x,h*.7,z-d/2-.12);marker.material=white;};
 // Compact playable town centre and recognizable destination districts.
 building("RYNEK kamienica", -17,-18,12,9,9,cream);building("RYNEK kamienica",17,-18,12,9,11,brick);building("RYNEK kamienica", -17,18,12,9,8,white);building("RYNEK kamienica",17,18,12,9,10,cream);
 box("market square",0,0,20,20,.12,side);const fountain=MeshBuilder.CreateCylinder("fountain",{height:1.2,diameter:4},scene);fountain.position.set(0,.65,0);fountain.material=blue;sign("RYNEK • KARTUZY",0,-15,red);
 // Shops and pizzeria.
 building("PIZZERIA ITALIANE",35,-20,15,12,6,brick);sign("PIZZERIA ITALIANE",35,-28,red);
 building("BIEDRONKA 1",-40,-35,20,15,7,white);sign("BIEDRONKA", -40,-44,red);
 building("BIEDRONKA 2",42,42,20,15,7,white);sign("BIEDRONKA",42,33,red);
 // cemetery district, marked respectfully as public locations.
 for(let i=0;i<3;i++){const x=-65+i*15,z=55;box("cemetery wall",x,z,12,12,.45,side);for(let n=0;n<5;n++){const c=MeshBuilder.CreateBox("grave",{width:.65,height:.8,depth:.22},scene);c.position.set(x-4+(n%3)*3,.8,z-3+Math.floor(n/3)*4);c.material=white;}sign("CMENTARZ",x,z-10,dark);}
 // Roads out to village locations.
 const roadTo=(x:number,z:number)=>box("connecting road",x/2,z/2,10,Math.sqrt(x*x+z*z),.12,road);
 roadTo(-115,120);roadTo(120,105);roadTo(0,-155);
 building("GORECZYNO • WIES", -115,120,18,14,6,cream);sign("GORECZYNO",-115,109,green);
 building("SOMONINO",120,105,22,18,7,cream);sign("SOMONINO • STACJA",120,94,blue);
 building("BERNARDYNO",0,-155,18,14,6,cream);sign("BERNARDYNO • PRZYSTANEK",0,-166,blue);
 // Railway corridor: autonomous shuttle trains on both directions.
 const railMat=mat("rail",new Color3(.12,.12,.13));for(let x of [-3,3]){const r=MeshBuilder.CreateBox("rail",{width:.18,height:.12,depth:390},scene);r.position.set(x,.12,-30);r.material=railMat;}for(let z=-220;z<170;z+=4){const tie=MeshBuilder.CreateBox("sleeper",{width:8,height:.12,depth:.35},scene);tie.position.set(0,.08,z);tie.material=brick;}
 const trainMat=mat("train",new Color3(.78,.78,.72));const trains:TransformNode[]=[];for(let i=0;i<2;i++){const t=new TransformNode("train "+i,scene);const body=MeshBuilder.CreateBox("train body",{width:4.5,height:2.5,depth:12},scene);body.parent=t;body.position.y=1.6;body.material=trainMat;const nose=MeshBuilder.CreateBox("train front",{width:4.5,height:1.5,depth:1},scene);nose.parent=t;nose.position.set(0,1.4,6);nose.material=blue;t.position.set(0,0,-160+i*210);trains.push(t);}
 const player=new TransformNode("player",scene);const torso=MeshBuilder.CreateCapsule("player body",{height:1.8,radius:.42},scene);torso.parent=player;torso.position.y=.95;torso.material=blue;const head=MeshBuilder.CreateSphere("player head",{diameter:.55},scene);head.parent=player;head.position.y=2;head.material=cream;
 const car=new TransformNode("player car",scene);const chassis=MeshBuilder.CreateBox("car body",{width:2.5,height:1,depth:4.4},scene);chassis.parent=car;chassis.position.y=.8;chassis.material=red;const cabin=MeshBuilder.CreateBox("car cabin",{width:1.9,height:.85,depth:2.1},scene);cabin.parent=car;cabin.position.set(0,1.65,-.25);cabin.material=blue;for(const x of [-1.25,1.25])for(const z of [-1.4,1.4]){const wheel=MeshBuilder.CreateCylinder("wheel",{diameter:.8,height:.3},scene);wheel.parent=car;wheel.position.set(x,.45,z);wheel.rotation.z=Math.PI/2;wheel.material=dark;}car.position.set(6,0,8);

// Residential district: a fictionalized "Szkolna 6" safehouse for Mirka and Harold.
 const houseX=72,houseZ=-72;
 building("SZKOLNA 6 • DOM MIRKI I HAROLDA",houseX,houseZ,22,18,7,cream);
 sign("SZKOLNA 6",houseX,houseZ-11,green);
 // Interior shell and furnished rooms are built as a compact walk-in scene.
 const interiorFloor=box("Szkolna 6 interior floor",houseX,houseZ,18,14,.18,side);
 const roomWall=(x:number,z:number,w:number,d:number,h:number)=>box("interior wall",x,z,w,d,h,white);
 roomWall(houseX-9,houseZ,0.3,14,3);roomWall(houseX+9,houseZ,0.3,14,3);roomWall(houseX,houseZ-7,18,.3,3);roomWall(houseX-4,houseZ+1,0.25,8,3);
 const furniture=(name:string,x:number,z:number,w:number,d:number,h:number,m:StandardMaterial)=>box(name,x,z,w,d,h,m);
 furniture("sofa",houseX-4,houseZ+4,4,1.5,1,blue);furniture("kitchen counter",houseX+5,houseZ-4,5,1,1.1,brick);furniture("dining table",houseX+3,houseZ+1,3,2,.8,dark);furniture("bed",houseX-5,houseZ-4,3,4,.65,white);
 // Several optional residential interiors, with varied upkeep and style.
 const homeSpots=[[-88,-42],[92,28],[-92,8],[82,86]] as const;
 homeSpots.forEach(([x,z],i)=>{building(i%2?"DOM ZADBANY":"DOM ZWYKŁY",x,z,14,12,5.5,i%2?cream:brick);});
 // Parking lots and a varied, deliberately sparse premium-car population.
 const parkedCar=(name:string,x:number,z:number,color:StandardMaterial,angle=0)=>{const v=new TransformNode(name,scene);const body=MeshBuilder.CreateBox(name+" body",{width:2.2,height:.8,depth:4.2},scene);body.parent=v;body.position.y=.75;body.material=color;const roof=MeshBuilder.CreateBox(name+" roof",{width:1.75,height:.75,depth:2.1},scene);roof.parent=v;roof.position.set(0,1.45,-.2);roof.material=blue;for(const wx of [-1.12,1.12])for(const wz of [-1.35,1.35]){const wh=MeshBuilder.CreateCylinder("tyre",{diameter:.72,height:.25},scene);wh.parent=v;wh.position.set(wx,.4,wz);wh.rotation.z=Math.PI/2;wh.material=dark;}v.position.set(x,0,z);v.rotation.y=angle;return v;};
 // Audi models are the most common premium cars; BMWs and Mercedes are less common.
 for(let i=0;i<5;i++)parkedCar("Audi • parking", -30+i*5,72, i%2?dark:white,Math.PI/2);
 parkedCar("Audi • parking",58,-42,dark);
 parkedCar("BMW • parking",-58,-15,blue,Math.PI/2);parkedCar("BMW • parking",52,62,dark);
 parkedCar("Mercedes • parking",-45,82,white);parkedCar("Mercedes • parking",95,-28,dark);
 // Only a handful of Teslas appear in the whole town.
 parkedCar("Tesla • parking",28,78,white);parkedCar("Tesla • parking",-100,-12,dark);
 // Six abandoned BMWs in roadside ditches, clearly visible landmarks.
 for(let i=0;i<6;i++){const wreck=parkedCar("BMW • wrak w rowie", -125+i*12, -5+(i%2)*4, dark, .35+(i%3)*.2);wreck.rotation.z=(i%2?-.12:.12);wreck.position.y=-.12;}
 // Story-gated equipment: lockpicks and a fictional key-cloner gadget are not available at game start.
 const storyTools=[{name:"Wytrychy",description:"Odblokowane po misji „Pierwsza robota”."},{name:"Key Cloner",description:"Odblokowany później w fabule. Urządzenie fikcyjne, działające wyłącznie w grze."}];
 let storyStage=0;

 sign("KARTUZY",0,80,green);sign("SOMONINO",100,110,blue);sign("GDAŃSK →",0,-205,blue);
 player.position.set(0,0,6);camera.lockedTarget=player;
 apiRef.current={scene,player,car,camera};const keys=new Set<string>();let carMode=false,velocity=0,isInside=false,lastSpeed=-1,lastPlace="";
 const down=(e:KeyboardEvent)=>{const key=e.key.toLowerCase();keys.add(key);if(e.key===" "||e.key.startsWith("Arrow")||["e","f","t"].includes(key))e.preventDefault();const actions=(window as any).__gtaActions;if(key==="e")actions?.toggleCar?.();if(key==="f")actions?.interact?.();if(key==="t")actions?.boardTrain?.();};const up=(e:KeyboardEvent)=>keys.delete(e.key.toLowerCase());window.addEventListener("keydown",down);window.addEventListener("keyup",up);
 scene.onBeforeRenderObservable.add(()=>{const dt=Math.min(engine.getDeltaTime()/1000,.05);const target=carMode?car:player;let forward=(keys.has("w")||keys.has("arrowup")?1:0)-(keys.has("s")||keys.has("arrowdown")?1:0);let turn=(keys.has("a")||keys.has("arrowleft")?1:0)-(keys.has("d")||keys.has("arrowright")?1:0);
 if(carMode){velocity+=(forward*20-velocity*2.5)*dt;car.rotation.y+=turn*dt*(1+Math.abs(velocity)*.08);car.position.x+=Math.sin(car.rotation.y)*velocity*dt;car.position.z+=Math.cos(car.rotation.y)*velocity*dt;player.position.copyFrom(car.position);const nextSpeed=Math.round(Math.abs(velocity)*3.6);if(nextSpeed!==lastSpeed){lastSpeed=nextSpeed;setSpeed(nextSpeed);}}
 else{const dir=new Vector3(Math.sin(player.rotation.y),0,Math.cos(player.rotation.y));player.rotation.y+=turn*2.2*dt;if(forward){player.position.addInPlace(dir.scale(forward*7*dt));}if(lastSpeed!==0){lastSpeed=0;setSpeed(0);}}
 camera.setTarget(target.position.add(new Vector3(0,1,0)));const nearest=Vector3.Distance(target.position,new Vector3(0,0,0));const nextPlace=nearest<35?"RYNEK • KARTUZY":Vector3.Distance(target.position,new Vector3(-115,0,120))<28?"GORĘCZYNO":Vector3.Distance(target.position,new Vector3(120,0,105))<28?"SOMONINO":Vector3.Distance(target.position,new Vector3(0,0,-155))<28?"BERNARDYNO":"KASZUBY • OKOLICE";if(nextPlace!==lastPlace){lastPlace=nextPlace;setPlace(nextPlace);}
 trains.forEach((t,i)=>{t.position.z+=dt*(i===0?22:-22);if(t.position.z>180)t.position.z=-210;if(t.position.z< -210)t.position.z=180;});
 });
 engine.runRenderLoop(()=>scene.render());const resize=()=>engine.resize();window.addEventListener("resize",resize);
 (window as any).__gtaActions={move:(key:string,active:boolean)=>{if(active)keys.add(key);else keys.delete(key);},toggleCar:()=>{const d=Vector3.Distance(player.position,car.position);if(carMode){carMode=false;player.position.x+=3;setInCar(false);setNotice("Wysiadłeś z samochodu.");}else if(d<6){carMode=true;setInCar(true);setNotice("Prowadzisz samochód. WASD / strzałki.");}else setNotice("Podejdź bliżej czerwonego samochodu.");},boardTrain:()=>{const d=Vector3.Distance(player.position,new Vector3(120,0,105));if(d<20){setNotice("Wsiadasz w Somoninie. Podróż pasażerska: Somonino → Kartuzy.");player.position.set(0,0,6);setPlace("KARTUZY • STACJA");}else setNotice("Do pociągu pasażerskiego można wsiąść tylko na stacji Somonino.");},interact:()=>{const d=Vector3.Distance(player.position,new Vector3(houseX,0,houseZ));if(d<18&&!isInside){isInside=true;player.position.set(houseX,0,houseZ);setInside(true);setNotice("Szkolna 6: dom Mirki i Harolda. Rozejrzyj się po wnętrzu.");}else if(isInside){isInside=false;player.position.set(houseX,0,houseZ+13);setInside(false);setNotice("Wyszedłeś przed Szkolną 6.");}else{storyStage++;if(storyStage===1){setTools(["Wytrychy"]);setMission("Nowy sprzęt: wytrychy. Key Cloner zostanie odblokowany w dalszej części fabuły.");setNotice("Po misji fabularnej zdobywasz wytrychy. Key Cloner jeszcze niedostępny.");}else if(storyStage>=3){setTools(["Wytrychy","Key Cloner"]);setMission("Sprzęt fabularny odblokowany: Wytrychy i Key Cloner.");setNotice("Odblokowano Key Cloner!");}else{setMission("Misja "+(storyStage+1)+": kontynuuj historię Mirki i Harolda.");setNotice("Misja ukończona. Nowe wydarzenia fabularne odblokowane.");}}}};
 return()=>{window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);window.removeEventListener("resize",resize);engine.dispose();};},[]);
 const action=(name:string)=>{const a=(window as any).__gtaActions;if(a?.[name])a[name]();}; const move=(key:string,active:boolean)=>{const a=(window as any).__gtaActions;a?.move?.(key,active);};
 return <main className="relative h-screen w-screen overflow-hidden bg-[#101817]"><canvas ref={canvasRef} className="absolute inset-0 h-full w-full outline-none"/>
 {!started&&<div className="absolute inset-0 z-10 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"><div className="w-full max-w-xl border border-white/15 bg-[#111817]/95 p-8 shadow-2xl"><div className="text-xs font-bold tracking-[.35em] text-red-400">KASZUBY • POLSKA</div><h1 className="mt-3 text-5xl font-black uppercase leading-none" style={{fontFamily:"'Barlow Condensed',sans-serif"}}>Grand Theft<br/><span className="text-red-500">Kartuzy</span></h1><p className="mt-4 max-w-md text-sm leading-6 text-zinc-300">Otwarty świat inspirowany Kartuzami. Wskakuj do auta, odkrywaj okolicę i sprawdź pierwszą wersję miasta.</p><button onClick={()=>setStarted(true)} className="mt-7 bg-red-600 px-8 py-4 text-sm font-black tracking-widest hover:bg-red-500">ROZPOCZNIJ GRĘ ▶</button><p className="mt-5 text-xs text-zinc-500">Prototyp 0.1 • Świat w budowie</p></div></div>}
 {started&&<><div className="pointer-events-none absolute left-5 top-5 rounded-xl border border-white/10 bg-black/55 px-4 py-3 backdrop-blur"><div className="text-[10px] font-bold tracking-[.25em] text-red-400">GRAND THEFT AUTO</div><div className="text-xl font-black tracking-wide">KARTUZY</div><div className="mt-1 text-[10px] text-zinc-300">{place}</div></div><div className="pointer-events-none absolute right-5 top-5 rounded-xl border border-white/10 bg-black/55 px-4 py-3 text-right backdrop-blur"><div className="text-[10px] tracking-widest text-zinc-400">PRĘDKOŚĆ</div><div className="text-3xl font-black tabular-nums">{speed}<span className="ml-1 text-xs text-zinc-400">KM/H</span></div></div><div className="absolute bottom-5 left-5 max-w-sm rounded-xl border border-white/10 bg-black/65 px-4 py-3 text-sm text-zinc-200 backdrop-blur">{notice}<div className="mt-1 text-[10px] text-zinc-400">WASD / STRZAŁKI • E: AUTO • F: INTERAKCJA • T: POCIĄG</div></div><div className="absolute left-5 top-28 max-w-xs rounded-xl border border-white/10 bg-black/60 p-3 text-xs backdrop-blur"><div className="font-bold text-red-300">FABUŁA</div><div className="mt-1 text-zinc-200">{mission}</div><div className="mt-2 font-bold text-red-300">EKWIPUNEK</div><div className="text-zinc-300">{tools.length?tools.join(" • "):"Brak specjalnego sprzętu"}</div><div className="mt-2 text-[10px] text-zinc-500">F • INTERAKCJA / POSTĘP FABUŁY</div></div><div className="absolute bottom-24 left-5 grid grid-cols-3 gap-1 select-none sm:hidden" aria-label="Sterowanie dotykowe">
<button onPointerDown={()=>move("w",true)} onPointerUp={()=>move("w",false)} onPointerLeave={()=>move("w",false)} onPointerCancel={()=>move("w",false)} className="col-start-2 rounded-lg bg-black/70 px-4 py-3 text-white">▲</button>
<button onPointerDown={()=>move("a",true)} onPointerUp={()=>move("a",false)} onPointerLeave={()=>move("a",false)} onPointerCancel={()=>move("a",false)} className="rounded-lg bg-black/70 px-4 py-3 text-white">◀</button>
<button onPointerDown={()=>move("s",true)} onPointerUp={()=>move("s",false)} onPointerLeave={()=>move("s",false)} onPointerCancel={()=>move("s",false)} className="rounded-lg bg-black/70 px-4 py-3 text-white">▼</button>
<button onPointerDown={()=>move("d",true)} onPointerUp={()=>move("d",false)} onPointerLeave={()=>move("d",false)} onPointerCancel={()=>move("d",false)} className="rounded-lg bg-black/70 px-4 py-3 text-white">▶</button>
</div><div className="absolute bottom-5 right-5 flex gap-2"><button onClick={()=>action("interact")} className="rounded-lg bg-emerald-700 px-4 py-3 text-xs font-bold">F • {inside?"WYJDŹ":"INTERAKCJA"}</button><button onClick={()=>action("toggleCar")} className="rounded-lg bg-red-600 px-4 py-3 text-xs font-bold">E • {inCar?"WYSIĄDŹ":"AUTO"}</button><button onClick={()=>action("boardTrain")} className="rounded-lg bg-sky-700 px-4 py-3 text-xs font-bold">T • POCIĄG</button><button onClick={()=>setStarted(false)} className="rounded-lg bg-black/70 px-4 py-3 text-xs font-bold">MENU</button></div></>}
 </main>;
}
