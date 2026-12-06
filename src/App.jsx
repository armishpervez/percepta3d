import React,{useMemo,useState} from "react";
import {Canvas} from "@react-three/fiber";
import {OrbitControls,Text,ContactShadows,Environment} from "@react-three/drei";
import {Boxes,ScanEye,Sparkles,ChartNoAxesCombined,LayoutDashboard,Settings,Store,Search,Bell,RotateCcw,ZoomIn,ZoomOut,Maximize2,CheckCircle2,AlertTriangle,RefreshCw,Info,Upload,ChevronDown,ArrowRight,Eye,EyeOff,X} from "lucide-react";

const products=[
 {id:"A1",name:"Oat Crunch 500g",sku:"SKU-OC500",color:"#d9ad63",status:"correct",x:-2.35,z:0},
 {id:"A2",name:"Corn Flakes 375g",sku:"SKU-CF375",color:"#e4c34e",status:"correct",x:-1.42,z:0},
 {id:"A3",name:"Choco Rings 400g",sku:"SKU-CR400",color:"#94664b",status:"correct",x:-.48,z:0},
 {id:"A4",name:"Honey Oats 500g",sku:"SKU-HO500",color:"#d9a45b",status:"missing",x:.48,z:0},
 {id:"A5",name:"Berry Granola 450g",sku:"SKU-BG450",color:"#a85c79",status:"correct",x:1.42,z:0},
 {id:"A6",name:"Wheat Biscuits 300g",sku:"SKU-WB300",color:"#b99f7a",status:"misplaced",x:2.35,z:0},
 {id:"B1",name:"Classic Tea 200g",sku:"SKU-CT200",color:"#9cad72",status:"correct",x:-2.35,z:1},
 {id:"B2",name:"Green Tea 100g",sku:"SKU-GT100",color:"#6e9a72",status:"correct",x:-1.42,z:1},
 {id:"B3",name:"Instant Coffee 100g",sku:"SKU-IC100",color:"#87614e",status:"correct",x:-.48,z:1},
 {id:"B4",name:"Cocoa Mix 250g",sku:"SKU-CM250",color:"#95634f",status:"correct",x:.48,z:1},
 {id:"B5",name:"Milk Powder 400g",sku:"SKU-MP400",color:"#d7d0bd",status:"missing",x:1.42,z:1},
 {id:"B6",name:"Lemon Tea 100g",sku:"SKU-LT100",color:"#c6ad54",status:"correct",x:2.35,z:1},
 {id:"C1",name:"Pasta Penne 500g",sku:"SKU-PP500",color:"#d7bd83",status:"correct",x:-2.35,z:2},
 {id:"C2",name:"Pasta Fusilli 500g",sku:"SKU-PF500",color:"#cba66d",status:"correct",x:-1.42,z:2},
 {id:"C3",name:"Tomato Sauce 400g",sku:"SKU-TS400",color:"#b85f4d",status:"correct",x:-.48,z:2},
 {id:"C4",name:"White Sauce 400g",sku:"SKU-WS400",color:"#d8c9a6",status:"correct",x:.48,z:2},
 {id:"C5",name:"Olive Oil 500ml",sku:"SKU-OO500",color:"#8b9b56",status:"correct",x:1.42,z:2},
 {id:"C6",name:"Spaghetti 500g",sku:"SKU-SP500",color:"#d8b875",status:"correct",x:2.35,z:2}
];
const statusColor={correct:"#39c995",missing:"#f08c78",misplaced:"#e9b35e"};
function ShelfProduct({p,selected,onSelect,showStatus}) {
 const y=2.8-p.z*1.05;
 if(p.status==="missing") return <group position={[p.x,y,0]} onClick={()=>onSelect(p)}>
  <mesh><boxGeometry args={[.66,.82,.55]}/><meshStandardMaterial color="#f08c78" transparent opacity={.12}/></mesh>
  <mesh position={[0,0,.29]}><boxGeometry args={[.62,.78,.025]}/><meshBasicMaterial color="#f08c78" wireframe/></mesh>
  {showStatus&&<Text position={[0,0,.34]} fontSize={.12} color="#f08c78" anchorX="center">EMPTY</Text>}
  <mesh position={[0,-.53,.1]}><boxGeometry args={[.55,.025,.03]}/><meshBasicMaterial color="#8290a6"/></mesh>
 </group>;
 return <group position={[p.x,y,0]} onClick={()=>onSelect(p)}>
  <mesh castShadow position={[0,0,0]}><boxGeometry args={[.62,.82,.56]}/><meshStandardMaterial color={p.color} roughness={.62}/></mesh>
  <mesh position={[0,.13,.286]}><boxGeometry args={[.43,.27,.012]}/><meshStandardMaterial color="#f6edda" roughness={.8}/></mesh>
  <mesh position={[0,.13,.296]}><boxGeometry args={[.36,.19,.008]}/><meshBasicMaterial color={p.color}/></mesh>
  <mesh position={[0,-.24,.29]}><boxGeometry args={[.45,.11,.012]}/><meshBasicMaterial color="#252b35"/></mesh>
  <mesh position={[0,-.24,.3]}><boxGeometry args={[.4,.055,.008]}/><meshBasicMaterial color="#f3ead8"/></mesh>
  {selected&&<mesh><boxGeometry args={[.7,.9,.64]}/><meshBasicMaterial color="#a99cff" wireframe/></mesh>}
  {showStatus&&<mesh position={[.27,.34,.3]}><circleGeometry args={[.075,20]}/><meshBasicMaterial color={statusColor[p.status]}/></mesh>}
 </group>
}
function ShelfScene({selected,setSelected,showStatus,rotation}) {
 return <Canvas camera={{position:[5.8,4.3,8],fov:37}} shadows>
  <color attach="background" args={["#111c2d"]}/><ambientLight intensity={1.2}/><directionalLight position={[4,7,5]} intensity={2.2} castShadow/>
  <group rotation={[0,rotation,0]}>
   <mesh position={[0,1.72,-.43]}><boxGeometry args={[5.8,4.05,.12]}/><meshStandardMaterial color="#27364b"/></mesh>
   {[-.95,.1,1.15,2.2].map((y,i)=><mesh key={i} position={[0,y,0]} receiveShadow castShadow><boxGeometry args={[6,.09,1.1]}/><meshStandardMaterial color="#71839b" metalness={0.45} roughness={0.4}/></mesh>)}
   {[-2.92,2.92].map(x=><mesh key={x} position={[x,1.72,-.02]}><boxGeometry args={[.12,4.1,1.15]}/><meshStandardMaterial color="#53657c" metalness={0.35}/></mesh>)}
   {products.map(p=><ShelfProduct key={p.id} p={p} selected={selected?.id===p.id} onSelect={setSelected} showStatus={showStatus}/>)}
   <Text position={[0,3.92,.02]} fontSize={.16} color="#b9c6d8" anchorX="center">VIRTUAL SHELF · BAY 01</Text>
  </group>
  <ContactShadows position={[0,-.42,0]} opacity={.35} scale={9} blur={2}/>
  <OrbitControls makeDefault enablePan enableZoom minDistance={5} maxDistance={14} target={[0,1.6,0]}/>
 </Canvas>
}
export default function App(){
 const [page,setPage]=useState("twin"),
[selected,setSelected]=useState(products[3]),
[showStatus,setShowStatus]=useState(true),
[rotation,setRotation]=useState(0),
[store,setStore]=useState("Store 01 · Blue Area"),
[query,setQuery]=useState(""),
[toast,setToast]=useState(""),
[chatInput,setChatInput]=useState(""),
[chatMessages,setChatMessages]=useState([
  {
    role:"assistant",
    text:"Hello! I am Percepta Shelf Assistant. Ask me about missing products, misplaced products or planogram compliance."
  }
]);
 const counts=useMemo(()=>products.reduce((a,p)=>(a[p.status]++,a),{correct:0,missing:0,misplaced:0}),[]);
 const exceptions=products.filter(p=>p.status!=="correct"&&`${p.name} ${p.id}`.toLowerCase().includes(query.toLowerCase()));
 const compliance=Math.round(counts.correct/products.length*100);
 const nav=[["twin","Digital Twin",Boxes],["monitor","Shelf Monitoring",ScanEye],["agent","AI Agent",Sparkles],["analytics","Analytics",ChartNoAxesCombined]];
 const note=(s)=>{setToast(s);setTimeout(()=>setToast(""),3000)};
 const askAgent=(raw)=>{const q=raw.trim();if(!q)return;let answer="I can help with the current shelf's planogram status, missing products, misplaced products and product positions. Try asking: “What is missing?” or “How compliant is this shelf?”";const lower=q.toLowerCase();if(lower.includes("missing")){const list=products.filter(p=>p.status==="missing");answer=list.length?`There ${list.length===1?"is":"are"} ${list.length} missing product position${list.length===1?"":"s"}: ${list.map(p=>`${p.name} (${p.id})`).join(", ")}. These products are expected in the planogram but are not currently detected in the sample twin.`:"There are no missing products in the current twin.";}else if(lower.includes("misplac")||lower.includes("wrong")||lower.includes("incorrect")){const list=products.filter(p=>p.status==="misplaced");answer=list.length?`${list.length} misplaced position${list.length===1?"":"s"} found: ${list.map(p=>`${p.name} (${p.id})`).join(", ")}. Check the detected product against the expected SKU for each slot.`:"No misplaced products are currently shown.";}else if(lower.includes("compliance")||lower.includes("percentage")||lower.includes("score")){answer=`The current illustrative shelf has ${counts.correct} correctly placed positions out of ${products.length}, giving ${compliance}% planogram compliance. This is calculated from the sample twin data, not a live computer-vision result.`;}else if(lower.includes("total")||lower.includes("how many")||lower.includes("products")){answer=`The twin contains ${products.length} planogram positions: ${counts.correct} correct, ${counts.missing} missing and ${counts.misplaced} misplaced.`;}else if(lower.includes("a4")||lower.includes("honey")){answer="Slot A4 is assigned to Honey Oats 500g. It is currently marked as missing in the illustrative twin, meaning no product is shown as detected in that position.";}else if(lower.includes("a6")||lower.includes("wheat")){answer="Slot A6 is assigned to Wheat Biscuits 300g. It is currently marked as misplaced in the illustrative twin, indicating a product-position mismatch.";}setChatMessages(m=>[...m,{role:"user",text:q},{role:"assistant",text:answer}]);setChatInput("");};
 return <div className="shell">
  <aside className="sidebar"><div className="brand"><div className="logo"><Boxes/></div><div><b>Percepta<span>3D</span></b><small>SHELF INTELLIGENCE</small></div></div><div className="workspace"><Store size={16}/><div><b>Retail Operations</b><small>Workspace</small></div><ChevronDown size={14}/></div><div className="nav-caption">PROJECT MODULES</div>{nav.map(([id,label,Icon])=><button key={id} className={`nav ${page===id?"active":""}`} onClick={()=>setPage(id)}><Icon size={18}/>{label}{id==="twin"&&<small>CORE</small>}</button>)}<div className="side-bottom"><span className="online"/> Prototype environment<button className="nav" onClick={()=>note("Settings will be added with project configuration.")}><Settings size={17}/>Settings</button><div className="user"><div>AM</div><span><b>Armish Mughal</b><small>Administrator</small></span></div></div></aside>
  <main><header><div className="crumb">Workspace <span>/</span> {nav.find(n=>n[0]===page)?.[1]}</div><div className="topright"><div className="search"><Search size={15}/><input placeholder="Search product or SKU" value={query} onChange={e=>setQuery(e.target.value)}/></div><Bell size={18}/><div className="userdot">AM</div></div></header>
  <div className="content">
   {page==="twin"&&<>
    <div className="heading"><div><label><i/> DIGITAL TWIN WORKSPACE</label><h1>Interactive Shelf Twin</h1><p>Inspect the virtual shelf and compare product positions against the predefined planogram.</p></div><button className="purple" onClick={()=>setPage("monitor")}><ScanEye size={16}/> Analyze shelf image</button></div>
    <div className="toolbar"><Store size={16}/><select value={store} onChange={e=>setStore(e.target.value)}><option>Store 01 · Blue Area</option><option>Store 02 · F-10 Markaz</option><option>Store 03 · G-9 Markaz</option></select><span className="sep"/><span className="muted">3D VIEW</span><button className="tool active">Virtual shelf</button><button className="tool" onClick={()=>setShowStatus(!showStatus)}>{showStatus?<Eye size={14}/>:<EyeOff size={14}/>} Status overlay</button><span className="grow"/><button className="tool" onClick={()=>setRotation(v=>v+.25)}><RefreshCw size={14}/> Rotate view</button><button className="tool" onClick={()=>setRotation(0)}><RotateCcw size={14}/> Reset</button></div>
    <div className="workspace-grid"><section className="panel twin"><div className="panel-head"><div><h2>3D virtual shelf</h2><p>Drag to orbit · Scroll to zoom · Select a product to inspect</p></div><span className="tag">INTERACTIVE 3D</span></div><div className="canvas"><ShelfScene selected={selected} setSelected={setSelected} showStatus={showStatus} rotation={rotation}/></div><div className="legend"><span><i className="green"/> Correct placement</span><span><i className="red"/> Missing position</span><span><i className="amber"/> Misplaced product</span><small>Illustrative sample twin · not yet connected to live CV</small></div></section>
     <aside className="right"><section className="panel summary"><div className="panel-head"><div><h2>Planogram compliance</h2><p>Observed vs expected shelf positions</p></div></div><div className="percent">{compliance}<small>%</small></div><div className="progress"><i style={{width:compliance+"%"}}/></div><div className="summary-caption"><span>Correct positions</span><b>{counts.correct} / {products.length}</b></div><div className="stats"><div><b>{counts.correct}</b><small>Correct</small></div><div><b>{counts.missing}</b><small>Missing</small></div><div><b>{counts.misplaced}</b><small>Misplaced</small></div></div></section>
     <section className="panel inspector"><div className="panel-head"><div><h2>Product inspector</h2><p>Selected planogram position · {selected.id}</p></div></div><div className="product-title"><div className="swatch" style={{background:selected.color}}/><div><b>{selected.name}</b><small>{selected.sku}</small><span className={`status ${selected.status}`}>{selected.status==="correct"?"Correct placement":selected.status==="missing"?"Missing product":"Misplaced product"}</span></div></div><div className="fields"><div><span>Expected product</span><b>{selected.name}</b></div><div><span>Detected state</span><b>{selected.status==="missing"?"Not detected":selected.status==="misplaced"?"Different product detected":"Product recognized"}</b></div><div><span>Planogram slot</span><b>{selected.id}</b></div><div><span>Detection confidence</span><b>— <small>Awaiting model</small></b></div></div><div className="disclaimer">Sample values only. Confidence will be populated from the connected detection model.</div></section>
     <section className="agent"><Sparkles/><div><b>AI Agent</b><p>{counts.missing+counts.misplaced} sample exceptions need review. The agent will explain model findings when connected.</p><button onClick={()=>setPage("agent")}>Open assistant <ArrowRight size={13}/></button></div></section></aside></div>
    <section className="panel exceptions"><div className="panel-head"><div><h2>Planogram exceptions</h2><p>Expected positions that differ from the current observed state</p></div><span className="tag warn">{exceptions.length} exceptions</span></div>{exceptions.map(p=><button className="exception" key={p.id} onClick={()=>setSelected(p)}><span className={`ex-icon ${p.status}`}>{p.status==="missing"?"!":"↔"}</span><span><b>{p.name}</b><small>Slot {p.id} · {p.status==="missing"?"No product detected":"Unexpected product in position"}</small></span><strong>{p.status}</strong></button>)}</section>
   </>}
   {page==="monitor"&&<section className="module"><label>COMPUTER VISION</label><h1>Shelf Monitoring</h1><p>Upload a shelf image for product detection and segmentation.</p><div className="panel upload"><Upload size={32}/><h2>Upload shelf photograph</h2><p>Image analysis will use the connected YOLO / 3D CNN and SAM pipeline.</p><label className="purple">Choose image<input type="file" accept="image/*" onChange={e=>e.target.files?.[0]&&note(`Selected ${e.target.files[0].name}. Inference API is not connected yet.`)}/></label><small>Prototype upload control · backend integration pending</small></div></section>}
   {page==="agent"&&<section className="module agent-module"><label>DECISION SUPPORT</label><h1>AI Agent</h1><p>Ask questions about shelf placement, planogram compliance and detected exceptions.</p><div className="panel chat-panel"><div className="chat-head"><div className="chat-avatar"><Sparkles/></div><div><h2>Percepta Shelf Assistant</h2><small><i className="chat-online"/> Shelf context available · Prototype assistant</small></div><span className="chat-context">{counts.missing+counts.misplaced} open exceptions</span></div><div className="chat-context-strip">Current context: {counts.correct} correct · {counts.missing} missing · {counts.misplaced} misplaced</div><div className="chat-messages">{chatMessages.map((m,i)=><div key={i} className={`chat-row ${m.role}`}><div className="chat-bubble"><small>{m.role==="assistant"?"PERCEPTA3D ASSISTANT":"YOU"}</small><p>{m.text}</p></div></div>)}</div><div className="suggested-questions"><span>Try asking</span><button onClick={()=>askAgent("What products are missing?")}>What is missing?</button><button onClick={()=>askAgent("What is the planogram compliance?")}>Compliance score</button><button onClick={()=>askAgent("Which products are misplaced?")}>Misplaced products</button></div><form className="chat-compose" onSubmit={e=>{e.preventDefault();askAgent(chatInput)}}><input value={chatInput} onChange={e=>setChatInput(e.target.value)} placeholder="Ask about this shelf..." aria-label="Ask the Percepta3D assistant"/><button type="submit" disabled={!chatInput.trim()}><ArrowRight size={17}/> Send</button></form><div className="chat-disclaimer">Prototype interaction uses the current sample shelf data. Connect an AI model/API to enable open-ended AI responses.</div></div></section>}
   {page==="analytics"&&<section className="module analytics-module"><label>SHELF PERFORMANCE</label><h1>Analytics</h1><p>Live calculations from the current twin state. Model evaluation metrics will appear after real inference runs.</p><div className="analytics-kpis"><div className="panel metric"><small>Planogram compliance</small><b>{compliance}%</b><span>Current sample twin</span></div><div className="panel metric"><small>Correct positions</small><b>{counts.correct}</b><span>Of {products.length} total slots</span></div><div className="panel metric"><small>Missing products</small><b>{counts.missing}</b><span>Require replenishment</span></div><div className="panel metric"><small>Misplaced products</small><b>{counts.misplaced}</b><span>Require correction</span></div></div><div className="analytics-charts"><div className="panel chart-panel"><div className="chart-title"><div><h2>Placement status by shelf level</h2><p>Correct, missing and misplaced positions</p></div><span className="chart-tag">CURRENT TWIN</span></div><div className="bar-legend"><span><i className="green"/> Correct</span><span><i className="red"/> Missing</span><span><i className="amber"/> Misplaced</span></div><div className="level-bars">{["A","B","C"].map((level,i)=>{const row=products.filter(p=>p.id.startsWith(level));const c=row.filter(p=>p.status==="correct").length,m=row.filter(p=>p.status==="missing").length,w=row.filter(p=>p.status==="misplaced").length;return <div className="level-bar" key={level}><div className="bar-values"><b>{c}</b><span>{m+w} issue{m+w===1?"":"s"}</span></div><div className="stacked-bar"><i className="green-bar" style={{width:`${c/6*100}%`}}/><i className="red-bar" style={{width:`${m/6*100}%`}}/><i className="amber-bar" style={{width:`${w/6*100}%`}}/></div><small>{["Top shelf","Middle shelf","Bottom shelf"][i]}</small></div>})}</div></div><div className="panel chart-panel breakdown-panel"><div className="chart-title"><div><h2>Overall placement breakdown</h2><p>Share of all planogram positions</p></div></div><div className="donut-wrap"><div className="donut" style={{background:`conic-gradient(#39c995 0 ${counts.correct/products.length*100}%, #f08c78 ${counts.correct/products.length*100}% ${(counts.correct+counts.missing)/products.length*100}%, #e9b35e ${(counts.correct+counts.missing)/products.length*100}% 100%)`}}><div><b>{compliance}%</b><small>compliant</small></div></div><div className="donut-legend"><div><i className="green"/><span>Correct</span><b>{counts.correct}</b></div><div><i className="red"/><span>Missing</span><b>{counts.missing}</b></div><div><i className="amber"/><span>Misplaced</span><b>{counts.misplaced}</b></div></div></div></div></div><div className="panel evaluation-note"><Info/><div><b>Model evaluation metrics</b><p>Precision, recall, F1-score and mAP are intentionally not displayed yet. They will be populated from actual YOLO / 3D CNN evaluation results, not sample values.</p></div></div></section>}
  </div></main>{toast&&<div className="toast"><CheckCircle2 size={16}/>{toast}</div>}
 </div>
}
