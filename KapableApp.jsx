import { useState, useEffect, useMemo, useCallback } from "react";

const _fl = document.createElement("link");
_fl.rel = "stylesheet";
_fl.href = "https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap";
document.head.appendChild(_fl);

const C = {
  navy:"#1B2B4B",navyD:"#111D33",amber:"#D97706",amberL:"#FEF3C7",
  teal:"#0D7377",tealL:"#CCFBF1",sage:"#2E7D52",sageL:"#DCFCE7",
  rose:"#C0392B",roseL:"#FEE2E2",purple:"#6D28D9",purpleL:"#EDE9FE",
  bg:"#F5F2ED",surface:"#FFFFFF",border:"#E2DAD0",ink:"#1C1C1C",muted:"#7A726A",chip:"#EDE8E0",
};
const MODULE = {
  dashboard:{label:"Dashboard",icon:"⬛",color:C.navy},
  crm:{label:"CRM / Leads",icon:"👥",color:C.amber},
  orders:{label:"Orders",icon:"📋",color:C.teal},
  people:{label:"People",icon:"👤",color:C.purple},
  effort:{label:"Effort Log",icon:"⏱️",color:C.rose},
  payout:{label:"Payouts",icon:"💳",color:C.sage},
};

// ── SEED DATA ─────────────────────────────────────────────────────────────────
const SEED_PEOPLE=[
  {id:"P001",name:"Aditya (Adi)",type:"Employee",role:"Co-Founder · Design & Client Relations",hourlyRate:18,pieceRate:1.5,rateBasis:"Both",email:"adityauday88@gmail.com",startDate:"2025-01-01",status:"Active",payMethod:"Zelle"},
  {id:"P002",name:"Eddie",type:"Employee",role:"Co-Founder · Production & Printing",hourlyRate:18,pieceRate:1.5,rateBasis:"Both",email:"",startDate:"2025-01-01",status:"Active",payMethod:"Zelle"},
  {id:"P003",name:"Narane",type:"Employee",role:"Production & Fulfilment",hourlyRate:14,pieceRate:1.0,rateBasis:"Both",email:"",startDate:"2025-01-01",status:"Active",payMethod:"Zelle"},
  {id:"P004",name:"Pankaj",type:"Employee",role:"Operations & Sales Lead",hourlyRate:0,pieceRate:0,rateBasis:"Fixed Monthly",email:"pkpoddar@gmail.com",startDate:"2025-01-01",status:"Active",payMethod:"Bank Transfer"},
  {id:"P005",name:"Sujatha",type:"Volunteer",role:"Outreach & Business Development",hourlyRate:0,pieceRate:0,rateBasis:"Volunteer",email:"asujatha2000@gmail.com",startDate:"2025-01-01",status:"Active",payMethod:"Volunteer (No Pay)"},
];
const SEED_CRM=[
  {id:"C001",org:"Little Disciples Ministry",name:"Shelia Williams",title:"Ministry Leader",status:"Active",temp:"Customer",segment:"Church/Ministry",email:"mrs.williams24@yahoo.com",phone:"",source:"Inbound",firstContact:"2026-02-13",nextAction:"Confirm payment; explore repeat order",nextActionDate:"2026-03-20",notes:"20 grey T-shirts, Invoice 10001 sent. Zelle/check."},
  {id:"C002",org:"GANCC",name:"Jacey Smith",title:"Executive Director",status:"Hot Lead",temp:"Hot",segment:"Nonprofit",email:"jacey@gancc.org",phone:"",source:"Outbound",firstContact:"2026-03-05",nextAction:"Facility tour Mar 17 10:30am",nextActionDate:"2026-03-17",notes:"Very enthusiastic. Tour confirmed."},
  {id:"C003",org:"GANCC",name:"Julie Carter",title:"Staff",status:"Hot Lead",temp:"Hot",segment:"Nonprofit",email:"julie@gancc.org",phone:"",source:"Outbound",firstContact:"2026-03-05",nextAction:"CC on all GANCC comms",nextActionDate:"",notes:"Secondary GANCC contact."},
  {id:"C004",org:"Spectrum Autism Support Group",name:"Michelle",title:"Director",status:"Hot Lead",temp:"Hot",segment:"Nonprofit",email:"michelle@spectrumautism.org",phone:"",source:"Summer Camp Fair",firstContact:"2026-03-07",nextAction:"Send summer merch quote",nextActionDate:"2026-03-12",notes:"Warm intro via Claire Dees."},
  {id:"C005",org:"We Rock the Spectrum",name:"Barbara",title:"Owner",status:"Hot Lead",temp:"Hot",segment:"Nonprofit",email:"barbeslp@gmail.com",phone:"",source:"Summer Camp Fair",firstContact:"2026-03-07",nextAction:"Send sweatshirt quote",nextActionDate:"2026-03-10",notes:"Wants sweatshirts + partnership."},
  {id:"C006",org:"Forsyth County Lions Club",name:"Karen",title:"",status:"Hot Lead",temp:"Hot",segment:"Gov/Community",email:"",phone:"",source:"Summer Camp Fair",firstContact:"2026-03-07",nextAction:"Source vendor + send quote",nextActionDate:"2026-03-12",notes:"100 card-sized magnifying glasses w/ logo."},
  {id:"C007",org:"Thrive at Home Solutions",name:"Michael / Adrienne",title:"",status:"Hot Lead",temp:"Hot",segment:"Healthcare",email:"adrienne@thriveathomesolutions.com",phone:"",source:"Summer Camp Fair",firstContact:"2026-03-07",nextAction:"Send catalog",nextActionDate:"2026-03-10",notes:"Very interested per Pankaj."},
  {id:"C008",org:"PPF Athletics (Kids Gym)",name:"Rebecca Camp",title:"Owner",status:"Warm Lead",temp:"Warm",segment:"Healthcare",email:"rebecca@ppfathletics.com",phone:"",source:"Referral (Sujatha)",firstContact:"2026-02-14",nextAction:"Send sweatshirt quote",nextActionDate:"2026-03-12",notes:"Partnership angle important."},
  {id:"C009",org:"Fulton County Schools — AHS",name:"Tina Johnson",title:"EC Coordinator",status:"Warm Lead",temp:"Warm",segment:"School/District",email:"JohnsonT6@fultonschools.org",phone:"",source:"Outbound",firstContact:"2026-02-25",nextAction:"Confirm EC Week order details",nextActionDate:"2026-03-12",notes:"Exceptional Children's Week shirts."},
  {id:"C010",org:"Tech Alpharetta",name:"Karen Cashion",title:"Director",status:"Cold",temp:"Cold",segment:"Corp/SMB",email:"kcashion@techalpharetta.com",phone:"",source:"Outbound",firstContact:"2026-02-27",nextAction:"Follow up Mar 20",nextActionDate:"2026-03-20",notes:"Two emails sent."},
];
const SEED_ORDERS=[
  {id:"ORD-001",crmId:"C001",org:"Little Disciples Ministry",contact:"Shelia Williams",product:"Custom grey T-shirts — front design 'Little Disciples'",qty:20,status:"In Production",orderDate:"2026-02-13",deadline:"2026-04-05",invoiceAmt:300,materials:130,payStatus:"Pending",invoiceNum:"10001",designStatus:"Brief Sent",notes:"Youth: XS×3,S×5,M×1,XL×1 | Adult: S×3,M×3,L×2,XL×2"},
  {id:"ORD-002",crmId:"C004",org:"Spectrum Autism Support Group",contact:"Michelle",product:"T-shirts for summer programs (spec TBD)",qty:"TBD",status:"Quote Sent",orderDate:"2026-03-08",deadline:"",invoiceAmt:0,materials:0,payStatus:"Pending",invoiceNum:"",designStatus:"Not Started",notes:""},
  {id:"ORD-003",crmId:"C005",org:"We Rock the Spectrum",contact:"Barbara",product:"Custom sweatshirts + partnership program (spec TBD)",qty:"TBD",status:"Quote Sent",orderDate:"2026-03-08",deadline:"",invoiceAmt:0,materials:0,payStatus:"Pending",invoiceNum:"",designStatus:"Not Started",notes:""},
  {id:"ORD-004",crmId:"C006",org:"Forsyth County Lions Club",contact:"Karen",product:"Card-sized magnifying glass with Lions Club logo",qty:100,status:"Quote Sent",orderDate:"2026-03-08",deadline:"",invoiceAmt:0,materials:0,payStatus:"Pending",invoiceNum:"",designStatus:"Not Started",notes:"Need to source promo vendor first."},
  {id:"ORD-005",crmId:"C008",org:"PPF Athletics (Kids Gym)",contact:"Rebecca Camp",product:"Custom sweatshirts + merch partnership (spec TBD)",qty:"TBD",status:"Quote Sent",orderDate:"2026-02-14",deadline:"",invoiceAmt:0,materials:0,payStatus:"Pending",invoiceNum:"",designStatus:"Not Started",notes:""},
  {id:"ORD-006",crmId:"C009",org:"Fulton County Schools — AHS",contact:"Tina Johnson",product:"Exceptional Children's Week T-shirts (spec TBD)",qty:"TBD",status:"Quote Sent",orderDate:"2026-02-25",deadline:"2026-03-31",invoiceAmt:0,materials:0,payStatus:"Pending",invoiceNum:"",designStatus:"Not Started",notes:""},
];
const SEED_EFFORT=[
  {id:"EL001",date:"2026-03-10",personId:"P001",orderId:"ORD-001",task:"Design layout — Little Disciples logo",effortType:"Hourly",hours:2.0,pieces:0},
  {id:"EL002",date:"2026-03-11",personId:"P002",orderId:"ORD-001",task:"Screen printing setup & test print",effortType:"Hourly",hours:1.5,pieces:0},
  {id:"EL003",date:"2026-03-12",personId:"P002",orderId:"ORD-001",task:"Print all 20 shirts",effortType:"Per-Piece",hours:0,pieces:20},
  {id:"EL004",date:"2026-03-12",personId:"P003",orderId:"ORD-001",task:"QC check, fold & pack shirts",effortType:"Per-Piece",hours:0,pieces:20},
  {id:"EL005",date:"2026-03-13",personId:"P001",orderId:"ORD-001",task:"Client comms & delivery coordination",effortType:"Hourly",hours:0.5,pieces:0},
];

// ── DB ────────────────────────────────────────────────────────────────────────
const DB_KEYS=["people","crm","orders","effort"];
const SEEDS={people:SEED_PEOPLE,crm:SEED_CRM,orders:SEED_ORDERS,effort:SEED_EFFORT};

function useDB(){
  const [db,setDb]=useState(null);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{
    (async()=>{
      const loaded={};
      for(const k of DB_KEYS){
        try{const r=await window.storage.get("kk2_"+k);loaded[k]=r?JSON.parse(r.value):SEEDS[k];}
        catch{loaded[k]=SEEDS[k];}
      }
      setDb(loaded);setLoading(false);
    })();
  },[]);
  const save=useCallback(async(key,data)=>{
    try{await window.storage.set("kk2_"+key,JSON.stringify(data));}catch{}
    setDb(p=>({...p,[key]:data}));
  },[]);
  const upsert=useCallback((key,rec)=>{
    setDb(prev=>{
      const list=prev[key]||[];
      const idx=list.findIndex(r=>r.id===rec.id);
      const next=idx>=0?list.map((r,i)=>i===idx?rec:r):[...list,rec];
      save(key,next);return{...prev,[key]:next};
    });
  },[save]);
  const remove=useCallback((key,id)=>{
    setDb(prev=>{
      const next=(prev[key]||[]).filter(r=>r.id!==id);
      save(key,next);return{...prev,[key]:next};
    });
  },[save]);
  const reset=useCallback(async()=>{for(const k of DB_KEYS)await save(k,SEEDS[k]);},[save]);
  return{db,loading,upsert,remove,reset};
}

// ── UTILS ────────────────────────────────────────────────────────────────────
function uid(p){return p+Date.now().toString(36).toUpperCase().slice(-5);}
function fmt$(n){return(n==null||n===""||isNaN(n))?"—":"$"+Number(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});}
function fmtPct(n){return n==null||n===""?"—":(Number(n)*100).toFixed(1)+"%";}
function today(){return new Date().toISOString().split("T")[0];}
function labourCost(type,hrs,pcs,hr,pr){
  const h=Number(hrs||0),p=Number(pcs||0),r1=Number(hr||0),r2=Number(pr||0);
  if(type==="Hourly"||type==="Admin (Hourly)")return h*r1;
  if(type==="Per-Piece")return p*r2;
  if(type==="Both")return h*r1+p*r2;
  return 0;
}

// ── UI PRIMITIVES ────────────────────────────────────────────────────────────
const inp={width:"100%",background:"#FAFAF8",border:`1.5px solid ${C.border}`,borderRadius:8,
  padding:"9px 12px",fontSize:13,color:C.ink,outline:"none",fontFamily:"'DM Sans',sans-serif",
  boxSizing:"border-box",transition:"border-color .15s"};
const lbl={fontSize:11,fontWeight:600,color:C.muted,letterSpacing:.6,marginBottom:4,display:"block"};
const card={background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:20};

function F({label,children}){return <div style={{marginBottom:14}}><label style={lbl}>{label?.toUpperCase()}</label>{children}</div>;}
function Input({label,value,onChange,type="text",placeholder=""}){
  return <F label={label}><input type={type} value={value??""} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
    style={inp} onFocus={e=>e.target.style.borderColor=C.navy} onBlur={e=>e.target.style.borderColor=C.border}/></F>;
}
function Sel({label,value,onChange,options}){
  return <F label={label}><select value={value??""} onChange={e=>onChange(e.target.value)} style={{...inp,cursor:"pointer"}}>
    <option value="">— select —</option>
    {options.map(o=>{const v=typeof o==="object"?o.value:o,l=typeof o==="object"?o.label:o;return <option key={v} value={v}>{l}</option>;})}</select></F>;
}
function Textarea({label,value,onChange,rows=3}){
  return <F label={label}><textarea value={value??""} onChange={e=>onChange(e.target.value)} rows={rows} style={{...inp,resize:"vertical"}}/></F>;
}
function Btn({children,onClick,variant="primary",color,small,disabled}){
  const base={padding:small?"5px 12px":"9px 20px",borderRadius:8,fontWeight:600,fontSize:small?11:13,
    cursor:disabled?"not-allowed":"pointer",border:"none",fontFamily:"'DM Sans',sans-serif",opacity:disabled?.5:1,transition:"opacity .15s"};
  const vs={primary:{background:color||C.navy,color:"#fff"},outline:{background:"transparent",border:`1.5px solid ${C.border}`,color:C.ink},
    danger:{background:C.roseL,color:C.rose,border:`1px solid #FCA5A5`},ghost:{background:"transparent",color:C.muted,border:"none"}};
  return <button onClick={disabled?null:onClick} style={{...base,...vs[variant]}}>{children}</button>;
}
function Badge({label,color="#64748B",bg}){
  return <span style={{background:bg||color+"18",color,border:`1px solid ${color}30`,padding:"2px 9px",borderRadius:99,fontSize:11,fontWeight:600,whiteSpace:"nowrap"}}>{label}</span>;
}
const TEMP_CFG={Customer:{color:C.sage,bg:C.sageL,icon:"★"},Hot:{color:C.amber,bg:C.amberL,icon:"🔥"},Warm:{color:C.purple,bg:C.purpleL,icon:"◑"},Cold:{color:C.muted,bg:C.chip,icon:"❄"}};
const STS_CFG={"In Production":{color:C.amber,bg:C.amberL},"Quote Sent":{color:C.teal,bg:C.tealL},Confirmed:{color:C.purple,bg:C.purpleL},Delivered:{color:C.sage,bg:C.sageL},Cancelled:{color:C.rose,bg:C.roseL},Paid:{color:C.sage,bg:C.sageL},Pending:{color:C.amber,bg:C.amberL},Active:{color:C.sage,bg:C.sageL},Inactive:{color:C.muted,bg:C.chip},Employee:{color:C.navy,bg:"#DBEAFE"},Volunteer:{color:C.purple,bg:C.purpleL}};
function Chip({text}){const c=STS_CFG[text]||{color:C.muted,bg:C.chip};return <span style={{background:c.bg,color:c.color,padding:"3px 10px",borderRadius:99,fontSize:11,fontWeight:600}}>{text}</span>;}
function Modal({title,onClose,children,wide}){
  return <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.45)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(4px)"}}>
    <div style={{background:C.surface,borderRadius:18,padding:32,width:wide?700:500,maxHeight:"92vh",overflowY:"auto",boxShadow:"0 32px 80px rgba(0,0,0,.25)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:19,color:C.navy}}>{title}</div>
        <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:22,color:C.muted}}>✕</button>
      </div>
      {children}
    </div>
  </div>;
}
function KPI({label,value,sub,color=C.navy,icon}){
  return <div style={{...card,textAlign:"center",padding:"18px 14px"}}>
    {icon&&<div style={{fontSize:22,marginBottom:4}}>{icon}</div>}
    <div style={{fontSize:24,fontWeight:800,color,fontFamily:"'Syne',sans-serif"}}>{value}</div>
    <div style={{fontWeight:600,fontSize:12,color:C.navy,marginTop:2}}>{label}</div>
    {sub&&<div style={{fontSize:11,color:C.muted,marginTop:2}}>{sub}</div>}
  </div>;
}
function Row({children,cols}){return <div style={{display:"grid",gridTemplateColumns:cols||`repeat(${Array.isArray(children)?children.filter(Boolean).length:1},1fr)`,gap:12}}>{children}</div>;}
function SHdr({title,count,accent,onAdd,addLabel,sub}){
  return <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:24}}>
    <div>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:22,color:C.navy,margin:0}}>{title}</h2>
        {count!=null&&<span style={{background:accent+"20",color:accent,fontWeight:700,fontSize:13,padding:"2px 10px",borderRadius:99}}>{count}</span>}
      </div>
      {sub&&<p style={{margin:"4px 0 0",color:C.muted,fontSize:13}}>{sub}</p>}
    </div>
    {onAdd&&<Btn onClick={onAdd} color={accent}>{addLabel||"+ New"}</Btn>}
  </div>;
}
function TH({cols}){return <tr style={{background:C.bg}}>{cols.map(h=><th key={h} style={{padding:"9px 14px",textAlign:"left",color:C.muted,fontWeight:600,fontSize:11,letterSpacing:.5,borderBottom:`1px solid ${C.border}`}}>{h}</th>)}</tr>;}
function TD({children,bold,color,center,small}){return <td style={{padding:"9px 14px",fontWeight:bold?700:400,color:color||C.ink,textAlign:center?"center":"left",fontSize:small?11:13}}>{children}</td>;}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App(){
  const [tab,setTab]=useState("dashboard");
  const {db,loading,upsert,remove,reset}=useDB();
  if(loading)return <div style={{height:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:C.bg,fontFamily:"'DM Sans',sans-serif"}}><div style={{textAlign:"center"}}><div style={{fontSize:36,marginBottom:12}}>⚙️</div><div style={{color:C.muted}}>Loading…</div></div></div>;
  const p={db,upsert,remove};
  return <div style={{minHeight:"100vh",background:C.bg,fontFamily:"'DM Sans',sans-serif",color:C.ink}}>
    <header style={{background:C.navyD,position:"sticky",top:0,zIndex:200,boxShadow:"0 2px 24px rgba(0,0,0,.2)"}}>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"0 24px",display:"flex",alignItems:"center",height:58}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginRight:28,flexShrink:0}}>
          <div style={{width:34,height:34,background:`linear-gradient(135deg,${C.amber},#F59E0B)`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:16,color:"#fff"}}>K</div>
          <div><div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:13,color:"#fff",letterSpacing:.5}}>KAPABLE KREATION</div><div style={{fontSize:9,color:"#64748B",letterSpacing:1}}>OPS PLATFORM</div></div>
        </div>
        <nav style={{display:"flex",gap:2,flex:1,overflowX:"auto"}}>
          {Object.entries(MODULE).map(([id,m])=><button key={id} onClick={()=>setTab(id)} style={{background:tab===id?m.color:"transparent",border:"none",borderRadius:8,padding:"6px 14px",color:tab===id?"#fff":"#94A3B8",fontWeight:600,fontSize:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",whiteSpace:"nowrap",transition:"all .15s"}}>{m.icon} {m.label}</button>)}
        </nav>
        <button onClick={()=>{if(confirm("Reset all data to seed defaults?"))reset();}} style={{background:"none",border:"1px solid #334155",borderRadius:8,padding:"5px 10px",color:"#64748B",fontSize:11,cursor:"pointer",marginLeft:12,flexShrink:0}}>↺ Reset</button>
      </div>
    </header>
    <main style={{maxWidth:1400,margin:"0 auto",padding:"28px 24px"}}>
      {tab==="dashboard"&&<Dashboard {...p}/>}
      {tab==="crm"&&<CRMModule {...p}/>}
      {tab==="orders"&&<OrdersModule {...p}/>}
      {tab==="people"&&<PeopleModule {...p}/>}
      {tab==="effort"&&<EffortModule {...p}/>}
      {tab==="payout"&&<PayoutModule {...p}/>}
    </main>
  </div>;
}

// ══════════════════════════════════════════════════════════════════════════════
// DASHBOARD
// ══════════════════════════════════════════════════════════════════════════════
function Dashboard({db}){
  const orders=db.orders||[],crm=db.crm||[],effort=db.effort||[],people=db.people||[];
  const totalRev=orders.reduce((s,o)=>s+Number(o.invoiceAmt||0),0);
  const totalMat=orders.reduce((s,o)=>s+Number(o.materials||0),0);
  const totalLab=useMemo(()=>effort.reduce((s,e)=>{const p=people.find(x=>x.id===e.personId)||{};return s+labourCost(e.effortType,e.hours,e.pieces,p.hourlyRate,p.pieceRate);},0),[effort,people]);
  const profit=totalRev-totalMat-totalLab;
  const margin=totalRev>0?profit/totalRev:0;
  const pending=orders.filter(o=>o.payStatus==="Pending").reduce((s,o)=>s+Number(o.invoiceAmt||0),0);
  const recentEff=[...effort].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,6);
  return <div>
    <div style={{marginBottom:28}}>
      <h1 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:28,color:C.navy,margin:"0 0 4px"}}>Good day, Kapable Kreation 👋</h1>
      <p style={{color:C.muted,margin:0,fontSize:14}}>Here's your business at a glance.</p>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:14,marginBottom:28}}>
      <KPI icon="💰" label="Total Revenue" value={fmt$(totalRev)} color={C.teal} sub="all orders"/>
      <KPI icon="📦" label="Materials Cost" value={fmt$(totalMat)} color={C.amber} sub="entered"/>
      <KPI icon="⏱️" label="Labour Cost" value={fmt$(totalLab)} color={C.purple} sub="from effort log"/>
      <KPI icon="📈" label="Real Profit" value={fmt$(profit)} color={profit>=0?C.sage:C.rose} sub={fmtPct(margin)+" margin"}/>
      <KPI icon="⏳" label="Pending Payment" value={fmt$(pending)} color={C.rose} sub={`${orders.filter(o=>o.payStatus==="Pending").length} orders`}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:20}}>
      <div style={card}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,color:C.navy,marginBottom:16}}>Sales Pipeline</div>
        {[{l:"Total Leads",n:crm.length,c:C.muted},{l:"Hot Leads",n:crm.filter(x=>x.temp==="Hot").length,c:C.amber},{l:"Active Orders",n:orders.filter(o=>!["Delivered","Cancelled"].includes(o.status)).length,c:C.teal},{l:"Delivered",n:orders.filter(o=>o.status==="Delivered").length,c:C.sage}].map(({l,n,c})=>(
          <div key={l} style={{marginBottom:12}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:5}}><span>{l}</span><span style={{fontWeight:700,color:c}}>{n}</span></div>
            <div style={{height:6,background:C.border,borderRadius:99,overflow:"hidden"}}><div style={{width:`${crm.length?Math.min((n/crm.length)*100,100):0}%`,height:"100%",background:c,borderRadius:99,transition:"width .5s"}}/></div>
          </div>
        ))}
      </div>
      <div style={card}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,color:C.navy,marginBottom:16}}>Recent Effort Logged</div>
        {recentEff.length===0&&<div style={{color:C.muted,fontSize:13}}>No effort logged yet.</div>}
        {recentEff.map(e=>{const p=(db.people||[]).find(x=>x.id===e.personId)||{};const cost=labourCost(e.effortType,e.hours,e.pieces,p.hourlyRate,p.pieceRate);
          return <div key={e.id} style={{display:"flex",alignItems:"center",gap:12,padding:"8px 0",borderBottom:`1px solid ${C.border}`}}>
            <div style={{width:32,height:32,borderRadius:8,background:C.purpleL,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:C.purple,flexShrink:0}}>{(p.name||"?")[0]}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontWeight:600,fontSize:12,color:C.navy,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{e.task}</div>
              <div style={{fontSize:11,color:C.muted}}>{p.name} · {e.orderId||"—"} · {e.date}</div>
            </div>
            <div style={{fontWeight:700,color:C.sage,fontSize:13,flexShrink:0}}>{fmt$(cost)}</div>
          </div>;
        })}
      </div>
    </div>
    <div style={card}>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,color:C.navy,marginBottom:16}}>All Orders — P&L View</div>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
        <thead><TH cols={["Order","Customer","Revenue","Materials","Labour","Real Profit","Margin","Status","Payment"]}/></thead>
        <tbody>{orders.map((o,i)=>{
          const lab=effort.filter(e=>e.orderId===o.id).reduce((s,e)=>{const p=(db.people||[]).find(x=>x.id===e.personId)||{};return s+labourCost(e.effortType,e.hours,e.pieces,p.hourlyRate,p.pieceRate);},0);
          const pr=Number(o.invoiceAmt||0)-Number(o.materials||0)-lab;
          const mg=Number(o.invoiceAmt||0)>0?pr/Number(o.invoiceAmt):null;
          return <tr key={o.id} style={{borderBottom:`1px solid ${C.border}`,background:i%2===0?C.surface:"#FAFAF8"}}>
            <TD bold color={C.teal}>{o.id}</TD><TD bold color={C.navy}>{o.org}</TD>
            <TD bold color={C.teal}>{fmt$(o.invoiceAmt)}</TD><TD color={C.amber}>{fmt$(o.materials)}</TD>
            <TD color={C.purple}>{fmt$(lab)}</TD>
            <TD bold color={pr>=0?C.sage:C.rose}>{fmt$(pr)}</TD>
            <TD bold color={mg!=null?(mg>=.3?C.sage:mg>=.1?C.amber:C.rose):C.muted}>{mg!=null?fmtPct(mg):"—"}</TD>
            <td style={{padding:"9px 14px"}}><Chip text={o.status}/></td>
            <td style={{padding:"9px 14px"}}><Chip text={o.payStatus}/></td>
          </tr>;})}
        </tbody>
      </table>
    </div>
  </div>;
}

// ══════════════════════════════════════════════════════════════════════════════
// CRM MODULE
// ══════════════════════════════════════════════════════════════════════════════
function CRMModule({db,upsert,remove}){
  const [modal,setModal]=useState(null);
  const [sel,setSel]=useState(null);
  const [search,setSearch]=useState("");
  const [ft,setFt]=useState("All");
  const acc=C.amber;
  const crm=db.crm||[];
  const SEGS=["Nonprofit","School/District","University","Corp/SMB","Healthcare","Gov/Community","Church/Ministry","Other"];
  const filtered=crm.filter(c=>(ft==="All"||c.temp===ft)&&(!search||c.org.toLowerCase().includes(search.toLowerCase())||c.name.toLowerCase().includes(search.toLowerCase())));
  const blank={id:"",org:"",name:"",title:"",status:"Hot Lead",temp:"Warm",segment:"Nonprofit",email:"",phone:"",source:"",firstContact:today(),nextAction:"",nextActionDate:"",notes:""};
  const [form,setForm]=useState(blank);
  const sf=(k,v)=>setForm(p=>({...p,[k]:v}));
  const openNew=()=>{setForm({...blank,id:uid("C")});setModal("new");};
  const openEdit=(r)=>{setForm({...r});setModal("edit");};
  const save=()=>{if(!form.org)return;upsert("crm",form);setModal(null);if(sel?.id===form.id)setSel(form);};
  const del=(id)=>{if(confirm("Delete contact?"))remove("crm",id);setSel(null);};
  return <div>
    <SHdr title="CRM / Leads" accent={acc} count={crm.filter(c=>c.temp==="Hot").length}
      sub={`${crm.length} contacts · ${crm.filter(c=>c.temp==="Hot").length} hot`} onAdd={openNew} addLabel="+ New Contact"/>
    <div style={{display:"flex",gap:8,marginBottom:18,flexWrap:"wrap",alignItems:"center"}}>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search…" style={{...inp,width:220,padding:"7px 12px"}}/>
      {["All","Customer","Hot","Warm","Cold"].map(t=><button key={t} onClick={()=>setFt(t)} style={{background:ft===t?acc:C.surface,border:`1.5px solid ${ft===t?acc:C.border}`,borderRadius:8,padding:"6px 12px",color:ft===t?"#fff":C.muted,fontSize:12,fontWeight:600,cursor:"pointer"}}>{t==="Hot"?"🔥 Hot":t==="Warm"?"◑ Warm":t==="Cold"?"❄ Cold":t==="Customer"?"★ Customer":t}</button>)}
    </div>
    <div style={{display:"grid",gridTemplateColumns:sel?"1fr 340px":"1fr",gap:16}}>
      <div style={{...card,padding:0,overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
          <thead><TH cols={["Org","Contact","Segment","Temp","Next Action",""]}/></thead>
          <tbody>{filtered.map((c,i)=>{const tc=TEMP_CFG[c.temp]||TEMP_CFG.Cold;
            return <tr key={c.id} onClick={()=>setSel(sel?.id===c.id?null:c)} style={{borderBottom:`1px solid ${C.border}`,cursor:"pointer",background:sel?.id===c.id?"#FEF9F0":i%2===0?C.surface:"#FAFAF8"}}>
              <td style={{padding:"10px 14px"}}><div style={{fontWeight:600,color:C.navy}}>{c.org}</div><div style={{fontSize:11,color:C.muted}}>{c.id}</div></td>
              <TD>{c.name}</TD>
              <td style={{padding:"10px 14px"}}><Badge label={c.segment} color="#64748B"/></td>
              <td style={{padding:"10px 14px"}}><span style={{background:tc.bg,color:tc.color,padding:"2px 8px",borderRadius:99,fontSize:11,fontWeight:600}}>{tc.icon} {c.temp}</span></td>
              <td style={{padding:"10px 14px",color:acc,fontSize:12,fontWeight:500}}>{c.nextAction}</td>
              <td style={{padding:"10px 14px"}}><Btn small variant="outline" onClick={e=>{e.stopPropagation();openEdit(c);}}>Edit</Btn></td>
            </tr>;})}
            {filtered.length===0&&<tr><td colSpan={6} style={{padding:32,textAlign:"center",color:C.muted}}>No contacts found.</td></tr>}
          </tbody>
        </table>
      </div>
      {sel&&<div style={card}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
          <div><div style={{fontSize:11,color:C.muted}}>{sel.id}</div><div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:17,color:C.navy}}>{sel.org}</div><div style={{color:C.muted,fontSize:13}}>{sel.name}{sel.title?` · ${sel.title}`:""}</div></div>
          <button onClick={()=>setSel(null)} style={{background:"none",border:"none",cursor:"pointer",color:C.muted,fontSize:20}}>✕</button>
        </div>
        <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>
          {(()=>{const tc=TEMP_CFG[sel.temp]||TEMP_CFG.Cold;return <span style={{background:tc.bg,color:tc.color,padding:"3px 10px",borderRadius:99,fontSize:11,fontWeight:600}}>{tc.icon} {sel.temp}</span>;})()}
          <Badge label={sel.segment} color="#64748B"/>
          {sel.source&&<Badge label={sel.source} color={acc}/>}
        </div>
        {[["Email",sel.email],["Phone",sel.phone],["Source",sel.source],["First Contact",sel.firstContact],["Next Action",sel.nextAction],["Due",sel.nextActionDate]].map(([l,v])=>v?<div key={l} style={{marginBottom:8}}><div style={{fontSize:10,color:C.muted,fontWeight:600,letterSpacing:.5}}>{l.toUpperCase()}</div><div style={{fontSize:13,marginTop:2}}>{v}</div></div>:null)}
        {sel.notes&&<div style={{background:C.bg,borderRadius:8,padding:"10px 12px",fontSize:12,lineHeight:1.6,marginTop:8}}>{sel.notes}</div>}
        <div style={{display:"flex",gap:8,marginTop:16}}><Btn variant="outline" onClick={()=>openEdit(sel)}>Edit</Btn><Btn variant="danger" onClick={()=>del(sel.id)}>Delete</Btn></div>
      </div>}
    </div>
    {modal&&<Modal title={modal==="edit"?"Edit Contact":"New Contact"} onClose={()=>setModal(null)}>
      <Input label="Organization *" value={form.org} onChange={v=>sf("org",v)}/>
      <Row><Input label="Contact Name" value={form.name} onChange={v=>sf("name",v)}/><Input label="Title / Role" value={form.title} onChange={v=>sf("title",v)}/></Row>
      <Row><Sel label="Temperature" value={form.temp} onChange={v=>sf("temp",v)} options={["Customer","Hot","Warm","Cold"]}/><Sel label="Segment" value={form.segment} onChange={v=>sf("segment",v)} options={SEGS}/></Row>
      <Row><Input label="Email" value={form.email} onChange={v=>sf("email",v)}/><Input label="Phone" value={form.phone} onChange={v=>sf("phone",v)}/></Row>
      <Row><Input label="Source" value={form.source} onChange={v=>sf("source",v)} placeholder="Outbound, Fair, Referral…"/><Input label="First Contact" type="date" value={form.firstContact} onChange={v=>sf("firstContact",v)}/></Row>
      <Row><Input label="Next Action" value={form.nextAction} onChange={v=>sf("nextAction",v)}/><Input label="Due Date" type="date" value={form.nextActionDate} onChange={v=>sf("nextActionDate",v)}/></Row>
      <Textarea label="Notes" value={form.notes} onChange={v=>sf("notes",v)}/>
      <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}><Btn variant="outline" onClick={()=>setModal(null)}>Cancel</Btn><Btn onClick={save} color={acc}>{modal==="edit"?"Save Changes":"Add Contact"}</Btn></div>
    </Modal>}
  </div>;
}

// ══════════════════════════════════════════════════════════════════════════════
// ORDERS MODULE
// ══════════════════════════════════════════════════════════════════════════════
function OrdersModule({db,upsert,remove}){
  const [modal,setModal]=useState(null);
  const [search,setSearch]=useState("");
  const acc=C.teal;
  const orders=db.orders||[],crm=db.crm||[],effort=db.effort||[],people=db.people||[];
  const OSTATUS=["Quote Sent","Confirmed","In Production","Quality Check","Shipped","Delivered","Cancelled"];
  const DSTATUS=["Not Started","Brief Sent","In Design","Approved","Printing","Done"];
  const blank={id:"",crmId:"",org:"",contact:"",product:"",qty:"",status:"Quote Sent",orderDate:today(),deadline:"",invoiceAmt:"",materials:"",payStatus:"Pending",invoiceNum:"",designStatus:"Not Started",notes:""};
  const [form,setForm]=useState(blank);
  const sf=(k,v)=>setForm(p=>({...p,[k]:v}));
  const onCRM=(id)=>{const c=crm.find(x=>x.id===id);sf("crmId",id);if(c){sf("org",c.org);sf("contact",c.name);}};
  const openNew=()=>{setForm({...blank,id:uid("ORD-")});setModal("new");};
  const openEdit=(r)=>{setForm({...r});setModal("edit");};
  const save=()=>{if(!form.org)return;upsert("orders",form);setModal(null);};
  const del=(id)=>{if(confirm("Delete order?"))remove("orders",id);};
  const filtered=orders.filter(o=>!search||o.org.toLowerCase().includes(search.toLowerCase())||o.id.toLowerCase().includes(search.toLowerCase()));
  return <div>
    <SHdr title="Order Book" accent={acc} sub={`${orders.length} orders · ${orders.filter(o=>o.status==="In Production").length} in production`} onAdd={openNew} addLabel="+ New Order"/>
    <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search orders…" style={{...inp,width:260,marginBottom:20,padding:"7px 12px"}}/>
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      {filtered.map(o=>{
        const lab=effort.filter(e=>e.orderId===o.id).reduce((s,e)=>{const p=people.find(x=>x.id===e.personId)||{};return s+labourCost(e.effortType,e.hours,e.pieces,p.hourlyRate,p.pieceRate);},0);
        const pr=Number(o.invoiceAmt||0)-Number(o.materials||0)-lab;
        const mg=Number(o.invoiceAmt||0)>0?pr/Number(o.invoiceAmt):null;
        const step=OSTATUS.indexOf(o.status);
        return <div key={o.id} style={{...card,borderLeft:`4px solid ${acc}`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:16}}>
            <div style={{flex:1}}>
              <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginBottom:6}}>
                <span style={{fontSize:12,fontWeight:700,color:acc}}>{o.id}</span>
                <Chip text={o.status}/><Chip text={o.payStatus}/>
                {o.invoiceNum&&<Badge label={`INV #${o.invoiceNum}`} color={acc}/>}
              </div>
              <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:17,color:C.navy}}>{o.org}</div>
              <div style={{color:C.muted,fontSize:13,marginBottom:4}}>{o.contact}</div>
              <div style={{fontSize:13,color:C.ink}}>{o.product}</div>
              {o.notes&&<div style={{fontSize:12,color:C.muted,marginTop:6,background:C.bg,borderRadius:6,padding:"6px 10px"}}>{o.notes}</div>}
            </div>
            <div style={{textAlign:"right",flexShrink:0,minWidth:160}}>
              <div style={{fontSize:26,fontWeight:800,color:acc,fontFamily:"'Syne',sans-serif"}}>{fmt$(o.invoiceAmt)}</div>
              <div style={{fontSize:11,color:C.muted}}>Revenue · Qty: {o.qty}</div>
              <div style={{marginTop:8,display:"flex",flexDirection:"column",gap:3}}>
                <div style={{fontSize:12,color:C.amber}}>Materials: {fmt$(o.materials)}</div>
                <div style={{fontSize:12,color:C.purple}}>Labour: {fmt$(lab)}</div>
                <div style={{fontSize:14,fontWeight:700,color:pr>=0?C.sage:C.rose}}>Profit: {fmt$(pr)}</div>
                {mg!=null&&<div style={{fontSize:11,color:mg>=.3?C.sage:mg>=.1?C.amber:C.rose}}>Margin: {fmtPct(mg)}</div>}
              </div>
              <div style={{fontSize:11,color:C.muted,marginTop:6}}>Deadline: {o.deadline||"—"}</div>
            </div>
          </div>
          <div style={{margin:"14px 0 10px"}}>
            <div style={{display:"flex",gap:0}}>{OSTATUS.slice(0,-1).map((st,i)=><div key={st} style={{flex:1}}>
              <div style={{height:4,background:i<=step?acc:C.border,borderRadius:i===0?"4px 0 0 4px":i===OSTATUS.length-2?"0 4px 4px 0":"0"}}/>
              <div style={{fontSize:9,color:i<=step?acc:C.muted,marginTop:3,fontWeight:600,textAlign:"center"}}>{st}</div>
            </div>)}</div>
          </div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <Btn small variant="outline" onClick={()=>openEdit(o)}>Edit</Btn>
            {step<OSTATUS.length-2&&<Btn small color={acc} onClick={()=>upsert("orders",{...o,status:OSTATUS[step+1]})}>→ {OSTATUS[step+1]}</Btn>}
            {o.payStatus==="Pending"&&<Btn small variant="ghost" onClick={()=>upsert("orders",{...o,payStatus:"Paid"})}>✓ Mark Paid</Btn>}
            <Btn small variant="danger" onClick={()=>del(o.id)}>Delete</Btn>
          </div>
        </div>;
      })}
      {filtered.length===0&&<div style={{...card,textAlign:"center",color:C.muted,padding:40}}>No orders yet.</div>}
    </div>
    {modal&&<Modal title={modal==="edit"?"Edit Order":"New Order"} onClose={()=>setModal(null)} wide>
      <Row><div><label style={lbl}>LINK TO CRM</label><select value={form.crmId||""} onChange={e=>onCRM(e.target.value)} style={{...inp,cursor:"pointer"}}><option value="">— pick from CRM —</option>{crm.map(c=><option key={c.id} value={c.id}>{c.org} — {c.name}</option>)}</select></div><Input label="Org Name" value={form.org} onChange={v=>sf("org",v)}/></Row>
      <Row><Input label="Contact" value={form.contact} onChange={v=>sf("contact",v)}/><Sel label="Status" value={form.status} onChange={v=>sf("status",v)} options={OSTATUS}/></Row>
      <Textarea label="Product / Description" value={form.product} onChange={v=>sf("product",v)} rows={2}/>
      <Row><Input label="Qty" value={form.qty} onChange={v=>sf("qty",v)}/><Input label="Order Date" type="date" value={form.orderDate} onChange={v=>sf("orderDate",v)}/><Input label="Deadline" type="date" value={form.deadline} onChange={v=>sf("deadline",v)}/></Row>
      <Row><Input label="Invoice Amount ($)" type="number" value={form.invoiceAmt} onChange={v=>sf("invoiceAmt",v)}/><Input label="Cost of Materials ($)" type="number" value={form.materials} onChange={v=>sf("materials",v)}/></Row>
      <Row><Sel label="Payment Status" value={form.payStatus} onChange={v=>sf("payStatus",v)} options={["Pending","Partial","Paid","Refunded"]}/><Input label="Invoice #" value={form.invoiceNum} onChange={v=>sf("invoiceNum",v)}/><Sel label="Design Status" value={form.designStatus} onChange={v=>sf("designStatus",v)} options={DSTATUS}/></Row>
      <Textarea label="Production Notes" value={form.notes} onChange={v=>sf("notes",v)} rows={2}/>
      <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}><Btn variant="outline" onClick={()=>setModal(null)}>Cancel</Btn><Btn onClick={save} color={acc}>{modal==="edit"?"Save":"Create Order"}</Btn></div>
    </Modal>}
  </div>;
}

// ══════════════════════════════════════════════════════════════════════════════
// PEOPLE MODULE
// ══════════════════════════════════════════════════════════════════════════════
function PeopleModule({db,upsert,remove}){
  const [modal,setModal]=useState(null);
  const acc=C.purple;
  const people=db.people||[];
  const blank={id:"",name:"",type:"Employee",role:"",hourlyRate:0,pieceRate:0,rateBasis:"Both",email:"",startDate:today(),status:"Active",payMethod:"Zelle"};
  const [form,setForm]=useState(blank);
  const sf=(k,v)=>setForm(p=>({...p,[k]:v}));
  const openNew=()=>{setForm({...blank,id:uid("P")});setModal("new");};
  const openEdit=(r)=>{setForm({...r});setModal("edit");};
  const save=()=>{if(!form.name)return;upsert("people",form);setModal(null);};
  const del=(id)=>{if(confirm("Delete person?"))remove("people",id);};
  return <div>
    <SHdr title="People" accent={acc} sub={`${people.filter(p=>p.type==="Employee").length} employees · ${people.filter(p=>p.type==="Volunteer").length} volunteers`} onAdd={openNew} addLabel="+ Add Person"/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:16}}>
      {people.map(p=><div key={p.id} style={{...card,borderTop:`3px solid ${acc}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
          <div style={{display:"flex",gap:12,alignItems:"center"}}>
            <div style={{width:44,height:44,borderRadius:12,background:acc+"20",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:18,color:acc}}>{p.name[0]}</div>
            <div><div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16,color:C.navy}}>{p.name}</div><div style={{fontSize:12,color:C.muted}}>{p.role}</div></div>
          </div>
          <Chip text={p.type}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:12}}>
          {[{l:"Hourly",v:`$${p.hourlyRate}/hr`},{l:"Piece Rate",v:`$${p.pieceRate}/pc`},{l:"Basis",v:p.rateBasis}].map(({l,v})=><div key={l} style={{background:C.bg,borderRadius:8,padding:"8px 10px",textAlign:"center"}}><div style={{fontSize:11,color:C.muted}}>{l}</div><div style={{fontWeight:700,color:acc,fontSize:13}}>{v}</div></div>)}
        </div>
        <div style={{fontSize:12,color:C.muted,marginBottom:12}}>{p.email||"—"}</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",gap:6}}><Chip text={p.status}/><Badge label={p.payMethod} color={C.sage}/></div>
          <div style={{display:"flex",gap:6}}><Btn small variant="outline" onClick={()=>openEdit(p)}>Edit</Btn><Btn small variant="danger" onClick={()=>del(p.id)}>✕</Btn></div>
        </div>
      </div>)}
    </div>
    {modal&&<Modal title={modal==="edit"?"Edit Person":"Add Person"} onClose={()=>setModal(null)}>
      <Row><Input label="Full Name *" value={form.name} onChange={v=>sf("name",v)}/><Sel label="Type" value={form.type} onChange={v=>sf("type",v)} options={["Employee","Volunteer"]}/></Row>
      <Input label="Role / Skills" value={form.role} onChange={v=>sf("role",v)}/>
      <Row><Input label="Hourly Rate ($)" type="number" value={form.hourlyRate} onChange={v=>sf("hourlyRate",Number(v))}/><Input label="Per-Piece Rate ($)" type="number" value={form.pieceRate} onChange={v=>sf("pieceRate",Number(v))}/><Sel label="Rate Basis" value={form.rateBasis} onChange={v=>sf("rateBasis",v)} options={["Hourly","Per-Piece","Both","Fixed Monthly","Volunteer"]}/></Row>
      <Row><Input label="Email" value={form.email} onChange={v=>sf("email",v)}/><Input label="Start Date" type="date" value={form.startDate} onChange={v=>sf("startDate",v)}/></Row>
      <Row><Sel label="Status" value={form.status} onChange={v=>sf("status",v)} options={["Active","Inactive","On Leave"]}/><Sel label="Payment Method" value={form.payMethod} onChange={v=>sf("payMethod",v)} options={["Zelle","Check","Cash","Bank Transfer","Volunteer (No Pay)"]}/></Row>
      <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}><Btn variant="outline" onClick={()=>setModal(null)}>Cancel</Btn><Btn onClick={save} color={acc}>{modal==="edit"?"Save":"Add Person"}</Btn></div>
    </Modal>}
  </div>;
}

// ══════════════════════════════════════════════════════════════════════════════
// EFFORT LOG
// ══════════════════════════════════════════════════════════════════════════════
function EffortModule({db,upsert,remove}){
  const [modal,setModal]=useState(null);
  const [fo,setFo]=useState("All");
  const [fp,setFp]=useState("All");
  const acc=C.rose;
  const effort=db.effort||[],people=db.people||[],orders=db.orders||[];
  const blank={id:"",date:today(),personId:"",orderId:"",task:"",effortType:"Hourly",hours:0,pieces:0};
  const [form,setForm]=useState(blank);
  const sf=(k,v)=>setForm(p=>({...p,[k]:v}));
  const openNew=()=>{setForm({...blank,id:uid("EL")});setModal("new");};
  const openEdit=(r)=>{setForm({...r});setModal("edit");};
  const save=()=>{if(!form.personId||!form.task)return;upsert("effort",form);setModal(null);};
  const del=(id)=>{if(confirm("Delete entry?"))remove("effort",id);};
  const filtered=effort.filter(e=>(fo==="All"||e.orderId===fo)&&(fp==="All"||e.personId===fp)).sort((a,b)=>b.date.localeCompare(a.date));
  const totLab=filtered.reduce((s,e)=>{const p=people.find(x=>x.id===e.personId)||{};return s+labourCost(e.effortType,e.hours,e.pieces,p.hourlyRate,p.pieceRate);},0);
  const totHrs=filtered.reduce((s,e)=>s+Number(e.hours||0),0);
  const livePreview=form.personId?(()=>{const p=people.find(x=>x.id===form.personId)||{};return labourCost(form.effortType,form.hours,form.pieces,p.hourlyRate,p.pieceRate);})():null;
  return <div>
    <SHdr title="Effort Log" accent={acc} sub={`${effort.length} entries · ${totHrs.toFixed(1)}h total`} onAdd={openNew} addLabel="+ Log Effort"/>
    <div style={{display:"flex",gap:10,marginBottom:20,alignItems:"center",flexWrap:"wrap"}}>
      <select value={fp} onChange={e=>setFp(e.target.value)} style={{...inp,width:180,padding:"7px 12px"}}><option value="All">All People</option>{people.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select>
      <select value={fo} onChange={e=>setFo(e.target.value)} style={{...inp,width:200,padding:"7px 12px"}}><option value="All">All Orders</option>{orders.map(o=><option key={o.id} value={o.id}>{o.id} — {o.org}</option>)}</select>
      <div style={{marginLeft:"auto",background:C.roseL,border:`1px solid ${acc}30`,borderRadius:10,padding:"8px 16px",display:"flex",gap:20}}>
        <div><div style={{fontSize:11,color:C.muted}}>Hours</div><div style={{fontWeight:700,color:acc}}>{totHrs.toFixed(1)}h</div></div>
        <div><div style={{fontSize:11,color:C.muted}}>Labour Cost</div><div style={{fontWeight:700,color:acc}}>{fmt$(totLab)}</div></div>
      </div>
    </div>
    <div style={{...card,padding:0,overflow:"hidden"}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
        <thead><TH cols={["Date","Person","Order","Task","Type","Hours","Pieces","Labour Cost",""]}/></thead>
        <tbody>
          {filtered.map((e,i)=>{const p=people.find(x=>x.id===e.personId)||{};const cost=labourCost(e.effortType,e.hours,e.pieces,p.hourlyRate,p.pieceRate);
            return <tr key={e.id} style={{borderBottom:`1px solid ${C.border}`,background:i%2===0?C.surface:"#FAFAF8"}}>
              <TD small color={C.muted}>{e.date}</TD>
              <td style={{padding:"9px 14px"}}><div style={{fontWeight:600,color:C.navy}}>{p.name||e.personId}</div><div style={{fontSize:11,color:C.muted}}>{e.personId}</div></td>
              <td style={{padding:"9px 14px"}}><Badge label={e.orderId||"—"} color={C.teal}/></td>
              <td style={{padding:"9px 14px",maxWidth:220,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{e.task}</td>
              <td style={{padding:"9px 14px"}}><Chip text={e.effortType}/></td>
              <TD center>{e.hours||"—"}</TD><TD center>{e.pieces||"—"}</TD>
              <TD bold color={acc}>{fmt$(cost)}</TD>
              <td style={{padding:"9px 14px"}}><div style={{display:"flex",gap:6}}><Btn small variant="outline" onClick={()=>openEdit(e)}>Edit</Btn><Btn small variant="danger" onClick={()=>del(e.id)}>✕</Btn></div></td>
            </tr>;})}
          {filtered.length===0&&<tr><td colSpan={9} style={{padding:32,textAlign:"center",color:C.muted}}>No effort logged yet.</td></tr>}
        </tbody>
      </table>
    </div>
    {modal&&<Modal title={modal==="edit"?"Edit Entry":"Log Effort"} onClose={()=>setModal(null)}>
      <Row><Input label="Date *" type="date" value={form.date} onChange={v=>sf("date",v)}/><Sel label="Person *" value={form.personId} onChange={v=>sf("personId",v)} options={people.map(p=>({value:p.id,label:p.name}))}/></Row>
      <Row><Sel label="Order" value={form.orderId} onChange={v=>sf("orderId",v)} options={[{value:"",label:"— no order —"},...orders.map(o=>({value:o.id,label:`${o.id} — ${o.org}`}))]}/><Sel label="Effort Type" value={form.effortType} onChange={v=>sf("effortType",v)} options={["Hourly","Per-Piece","Both","Admin (Hourly)"]}/></Row>
      <Input label="Task Description *" value={form.task} onChange={v=>sf("task",v)} placeholder="What did you work on?"/>
      <Row><Input label="Hours Worked" type="number" value={form.hours} onChange={v=>sf("hours",Number(v))}/><Input label="Pieces Done" type="number" value={form.pieces} onChange={v=>sf("pieces",Number(v))}/></Row>
      {livePreview!=null&&<div style={{background:C.roseL,borderRadius:8,padding:"10px 14px",fontSize:13,marginBottom:12,display:"flex",justifyContent:"space-between"}}><span style={{color:C.muted}}>Labour cost for this entry:</span><span style={{fontWeight:700,color:acc}}>{fmt$(livePreview)}</span></div>}
      <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}><Btn variant="outline" onClick={()=>setModal(null)}>Cancel</Btn><Btn onClick={save} color={acc}>{modal==="edit"?"Save":"Log Entry"}</Btn></div>
    </Modal>}
  </div>;
}

// ══════════════════════════════════════════════════════════════════════════════
// MONTHLY PAYOUT
// ══════════════════════════════════════════════════════════════════════════════
function PayoutModule({db}){
  const acc=C.sage;
  const people=db.people||[],effort=db.effort||[],orders=db.orders||[];
  const [month,setMonth]=useState(new Date().toISOString().slice(0,7));
  const [approved,setApproved]=useState({});
  const [paid,setPaid]=useState({});
  const monthEff=effort.filter(e=>e.date&&e.date.startsWith(month));
  const personSummary=people.map(p=>{
    const me=monthEff.filter(e=>e.personId===p.id);
    const hours=me.reduce((s,e)=>s+Number(e.hours||0),0);
    const pieces=me.reduce((s,e)=>s+Number(e.pieces||0),0);
    const cost=me.reduce((s,e)=>s+labourCost(e.effortType,e.hours,e.pieces,p.hourlyRate,p.pieceRate),0);
    const hrEarn=me.filter(e=>e.effortType==="Hourly"||e.effortType==="Admin (Hourly)").reduce((s,e)=>s+Number(e.hours||0)*p.hourlyRate,0);
    const pcEarn=me.filter(e=>e.effortType==="Per-Piece").reduce((s,e)=>s+Number(e.pieces||0)*p.pieceRate,0);
    return{...p,hours,pieces,cost,hrEarn,pcEarn,entries:me.length};
  });
  const totalPayout=personSummary.reduce((s,p)=>s+p.cost,0);
  const orderSummary=orders.map(o=>{
    const lab=monthEff.filter(e=>e.orderId===o.id).reduce((s,e)=>{const p=people.find(x=>x.id===e.personId)||{};return s+labourCost(e.effortType,e.hours,e.pieces,p.hourlyRate,p.pieceRate);},0);
    const rev=Number(o.invoiceAmt||0),mat=Number(o.materials||0),profit=rev-mat-lab,mgn=rev>0?profit/rev:null;
    return{...o,lab,profit,mgn};
  }).filter(o=>o.lab>0||Number(o.invoiceAmt||0)>0);
  const months=[];for(let i=0;i<12;i++){const d=new Date();d.setMonth(d.getMonth()-i);months.push(d.toISOString().slice(0,7));}
  return <div>
    <SHdr title="Monthly Payouts" accent={acc} sub="Labour by person + real P&L by order for any month"/>
    <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:24,...card,padding:"14px 18px"}}>
      <span style={{fontWeight:600,color:C.navy,fontSize:14}}>📅 Month:</span>
      <select value={month} onChange={e=>setMonth(e.target.value)} style={{...inp,width:160,fontWeight:700,fontSize:14,color:C.navy,padding:"7px 12px"}}>
        {months.map(m=><option key={m} value={m}>{m}</option>)}
      </select>
      <div style={{marginLeft:"auto",fontWeight:700,color:acc,fontSize:16}}>Total Payout: {fmt$(totalPayout)}</div>
    </div>
    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16,color:C.navy,marginBottom:14}}>Section A — Labour by Person</div>
    <div style={{...card,padding:0,overflow:"hidden",marginBottom:28}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
        <thead><TH cols={["Person","Type","Hours","Pieces","Hourly Earn.","Piece Earn.","Total Payout","Entries","Approved","Paid"]}/></thead>
        <tbody>
          {personSummary.map((p,i)=><tr key={p.id} style={{borderBottom:`1px solid ${C.border}`,background:i%2===0?C.surface:"#FAFAF8"}}>
            <td style={{padding:"10px 14px"}}><div style={{fontWeight:600,color:C.navy}}>{p.name}</div><div style={{fontSize:11,color:C.muted}}>{p.id}</div></td>
            <td style={{padding:"10px 14px"}}><Chip text={p.type}/></td>
            <TD bold>{p.hours.toFixed(1)}h</TD><TD center>{p.pieces}</TD>
            <TD color={C.teal}>{fmt$(p.hrEarn)}</TD><TD color={C.purple}>{fmt$(p.pcEarn)}</TD>
            <TD bold color={acc}>{fmt$(p.cost)}</TD>
            <TD center color={C.muted}>{p.entries}</TD>
            <td style={{padding:"9px 14px"}}><select value={approved[p.id]||"Pending"} onChange={e=>setApproved(prev=>({...prev,[p.id]:e.target.value}))} style={{...inp,width:110,padding:"4px 8px",fontSize:11}}>{["Pending","Approved","Rejected"].map(o=><option key={o}>{o}</option>)}</select></td>
            <td style={{padding:"9px 14px"}}><select value={paid[p.id]||"Pending"} onChange={e=>setPaid(prev=>({...prev,[p.id]:e.target.value}))} style={{...inp,width:130,padding:"4px 8px",fontSize:11}}>{["Pending","Paid","Volunteer (N/A)"].map(o=><option key={o}>{o}</option>)}</select></td>
          </tr>)}
          <tr style={{background:acc+"15",fontWeight:700}}>
            <td colSpan={2} style={{padding:"10px 14px",color:C.navy,fontWeight:700}}>TOTAL</td>
            <TD bold>{personSummary.reduce((s,p)=>s+p.hours,0).toFixed(1)}h</TD>
            <TD bold center>{personSummary.reduce((s,p)=>s+p.pieces,0)}</TD>
            <TD bold color={C.teal}>{fmt$(personSummary.reduce((s,p)=>s+p.hrEarn,0))}</TD>
            <TD bold color={C.purple}>{fmt$(personSummary.reduce((s,p)=>s+p.pcEarn,0))}</TD>
            <TD bold color={acc}>{fmt$(totalPayout)}</TD>
            <td colSpan={3}/>
          </tr>
        </tbody>
      </table>
      {monthEff.length===0&&<div style={{padding:24,textAlign:"center",color:C.muted,fontSize:13}}>No effort logged for {month}. Switch months or add entries in Effort Log.</div>}
    </div>
    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16,color:C.navy,marginBottom:14}}>Section B — Real P&L by Order</div>
    <div style={{...card,padding:0,overflow:"hidden"}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
        <thead><TH cols={["Order","Customer","Revenue","Materials","Labour","Total Cost","Real Profit","Margin"]}/></thead>
        <tbody>
          {orderSummary.map((o,i)=><tr key={o.id} style={{borderBottom:`1px solid ${C.border}`,background:i%2===0?C.surface:"#FAFAF8"}}>
            <TD bold color={C.teal}>{o.id}</TD><TD bold color={C.navy}>{o.org}</TD>
            <TD bold color={C.teal}>{fmt$(o.invoiceAmt)}</TD>
            <TD color={C.amber}>{fmt$(o.materials)}</TD>
            <TD color={C.rose}>{fmt$(o.lab)}</TD>
            <TD bold>{fmt$(Number(o.materials||0)+o.lab)}</TD>
            <TD bold color={o.profit>=0?C.sage:C.rose}>{fmt$(o.profit)}</TD>
            <TD bold color={o.mgn!=null?(o.mgn>=.3?C.sage:o.mgn>=.1?C.amber:C.rose):C.muted}>{o.mgn!=null?fmtPct(o.mgn):"—"}</TD>
          </tr>)}
          {orderSummary.length===0&&<tr><td colSpan={8} style={{padding:24,textAlign:"center",color:C.muted}}>No order data for this month.</td></tr>}
        </tbody>
      </table>
    </div>
  </div>;
}
