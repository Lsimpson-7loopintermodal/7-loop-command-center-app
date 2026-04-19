import React from "react";
import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

// ── Theme ─────────────────────────────────────────────────────────────────────
const C = {
  bg:"#060C14", s1:"#08111C", s2:"#0B1724", card:"#0D1A28",
  border:"#152233", text:"#DDE9F5", muted:"#406080", faint:"#0F1E30",
  accent:"#0E7FC4", green:"#17A86A", gold:"#CC8F28", red:"#C03535",
  amber:"#CC8F28",
  shannon:"#0E9E8A", branden:"#1A7FD4", larry:"#C47E1A",
  aaralyn:"#8B5CF6", jonathan:"#E05C2A", kelsey:"#D4396A",
};

// ── Data ──────────────────────────────────────────────────────────────────────
const revenueData = [
  {w:"Wk 1",dfw:38200,kc:14800,socal:9400},{w:"Wk 2",dfw:41500,kc:17200,socal:11800},
  {w:"Wk 3",dfw:36900,kc:19400,socal:14200},{w:"Wk 4",dfw:44100,kc:21000,socal:12600},
  {w:"Wk 5",dfw:47300,kc:22800,socal:16400},{w:"Wk 6",dfw:43700,kc:24100,socal:18900},
  {w:"Wk 7",dfw:51200,kc:26400,socal:21300},{w:"Wk 8",dfw:53800,kc:28700,socal:23100},
];
const loadsData = [
  {w:"Wk 1",completed:22,pending:4,cancelled:1},{w:"Wk 2",completed:26,pending:3,cancelled:2},
  {w:"Wk 3",completed:24,pending:5,cancelled:1},{w:"Wk 4",completed:29,pending:4,cancelled:0},
  {w:"Wk 5",completed:31,pending:6,cancelled:1},{w:"Wk 6",completed:28,pending:3,cancelled:2},
  {w:"Wk 7",completed:34,pending:5,cancelled:1},{w:"Wk 8",completed:37,pending:4,cancelled:0},
];
const fuelData = [
  {w:"Wk 1",spend:4820},{w:"Wk 2",spend:5140},{w:"Wk 3",spend:4960},{w:"Wk 4",spend:5380},
  {w:"Wk 5",spend:5210},{w:"Wk 6",spend:5640},{w:"Wk 7",spend:5480},{w:"Wk 8",spend:5720},
];
const outreachData = [
  {w:"Wk 1",sent:42,opened:18,replied:4},{w:"Wk 2",sent:56,opened:24,replied:6},
  {w:"Wk 3",sent:48,opened:21,replied:5},{w:"Wk 4",sent:67,opened:31,replied:8},
  {w:"Wk 5",sent:71,opened:34,replied:9},{w:"Wk 6",sent:63,opened:29,replied:7},
  {w:"Wk 7",sent:82,opened:40,replied:11},{w:"Wk 8",sent:94,opened:48,replied:14},
];
const brokerVsDirect = [
  {w:"Wk 1",broker:71,direct:29},{w:"Wk 2",broker:68,direct:32},{w:"Wk 3",broker:70,direct:30},
  {w:"Wk 4",broker:65,direct:35},{w:"Wk 5",broker:63,direct:37},{w:"Wk 6",broker:60,direct:40},
  {w:"Wk 7",broker:57,direct:43},{w:"Wk 8",broker:54,direct:46},
];
const servicesMix = [
  {name:"Intermodal Drayage",value:42,color:C.accent},{name:"Regional TL",value:24,color:C.green},
  {name:"OTR Flatbed/DV",value:18,color:C.gold},{name:"Power-Only",value:10,color:"#7B5FCC"},
  {name:"Oversize/Open Deck",value:6,color:C.red},
];
const driverRows = [
  {name:"Carl J.",market:"Houston",onTime:94,miles:2840,loads:9,hos:88,status:"active"},
  {name:"Mike R.",market:"DFW",onTime:98,miles:3120,loads:11,hos:92,status:"active"},
  {name:"Devon T.",market:"KC",onTime:91,miles:2680,loads:8,hos:95,status:"active"},
  {name:"Priya S.",market:"SoCal",onTime:96,miles:3340,loads:12,hos:89,status:"active"},
  {name:"James W.",market:"DFW",onTime:82,miles:1920,loads:6,hos:78,status:"warning"},
];
const arData = [
  {name:"FedEx Freight",amount:84200,days:97,status:"critical"},
  {name:"KLLM Transport",amount:31000,days:45,status:"warning"},
  {name:"DLG Petroleum",amount:18500,days:14,status:"ok"},
  {name:"Echo Global",amount:12400,days:28,status:"ok"},
  {name:"Coyote Logistics",amount:5200,days:21,status:"ok"},
];
const pipelineData = [
  {name:"KLLM Transport",type:"Direct",lane:"DFW Triangle",stage:"cold",value:67000,owner:"Larry"},
  {name:"Pepsi Logistics",type:"Direct",lane:"DFW → KC",stage:"prospect",value:42000,owner:"JJ"},
  {name:"Home Depot Supply",type:"Direct",lane:"DFW → KC",stage:"prospect",value:54000,owner:"Larry"},
  {name:"Amazon Logistics",type:"Direct",lane:"SoCal → DFW",stage:"cold",value:89000,owner:"JJ"},
  {name:"Echo Global",type:"Broker",lane:"SoCal Drayage",stage:"negotiating",value:9800,owner:"Larry"},
  {name:"DLG Petroleum",type:"Direct",lane:"Alvin TX → FL",stage:"active",value:18500,owner:"JJ"},
  {name:"Coyote Logistics",type:"Broker",lane:"KC → SoCal",stage:"prospect",value:5200,owner:"Larry"},
  {name:"Schneider National",type:"Broker",lane:"Midwest OTR",stage:"cold",value:12000,owner:"Branden"},
];
const complianceItems = [
  {label:"DOT Inspections Current",status:"pass",pct:100},
  {label:"Driver Med Certs",status:"pass",pct:100},
  {label:"ELD Compliance",status:"pass",pct:96},
  {label:"HOS Violations (30d)",status:"warning",pct:82},
  {label:"IFTA Q1 Filing",status:"warning",pct:60},
  {label:"SAM.gov Registration",status:"active",pct:75},
];
const govRequirements = [
  {category:"Registration", item:"SAM.gov Active Registration",        status:"in-progress",pct:75, owner:"Larry / JJ"},
  {category:"Registration", item:"DUNS / UEI Number",                  status:"complete",   pct:100,owner:"JJ"},
  {category:"Financial",    item:"Surety Bond",                        status:"in-progress",pct:60, owner:"JJ / Kelsey"},
  {category:"Safety",       item:"FMCSA Safety Rating — Satisfactory", status:"complete",   pct:100,owner:"MJ"},
  {category:"Safety",       item:"DOT Number Active & Clean",          status:"complete",   pct:100,owner:"MJ"},
  {category:"Insurance",    item:"Commercial Auto $1M+",               status:"complete",   pct:100,owner:"JJ"},
  {category:"Insurance",    item:"General Liability $1M",              status:"review",     pct:80, owner:"JJ"},
  {category:"Certifications",item:"SBA Small Business Cert",          status:"not-started",pct:0,  owner:"JJ"},
  {category:"Past Perf.",   item:"Capability Statement",               status:"in-progress",pct:70, owner:"Larry"},
  {category:"Systems",      item:"NAICS Codes in SAM",                 status:"in-progress",pct:65, owner:"Larry"},
];
const govBids = [
  {agency:"USPS",    title:"Last-Mile Drayage — DFW",    value:280000,stage:"researching"},
  {agency:"DoD/DLA", title:"Surface Transport — KC Hub", value:520000,stage:"monitoring"},
  {agency:"FEMA",    title:"Emergency Freight — South",  value:190000,stage:"researching"},
  {agency:"GSA",     title:"Vehicle Transport — Flatbed",value:145000,stage:"not-started"},
  {agency:"Army Corps",title:"Heavy Haul — Oversize",   value:340000,stage:"monitoring"},
];
const fleetData = [
  {unit:"Truck 101",type:"Semi",   status:"available",    pm:"2026-05-10",issue:"None",            priority:"low"},
  {unit:"Truck 102",type:"Semi",   status:"in-shop",      pm:"2026-04-18",issue:"Brake inspection", priority:"high"},
  {unit:"Truck 103",type:"Semi",   status:"available",    pm:"2026-06-01",issue:"None",            priority:"low"},
  {unit:"Truck 104",type:"Semi",   status:"available",    pm:"2026-04-22",issue:"PM due this week", priority:"medium"},
  {unit:"Trailer 01",type:"Trailer",status:"available",   pm:"2026-05-15",issue:"None",            priority:"low"},
  {unit:"Trailer 02",type:"Trailer",status:"available",   pm:"2026-05-15",issue:"None",            priority:"low"},
  {unit:"Trailer 03",type:"Trailer",status:"out-of-service",pm:"2026-04-01",issue:"Tire blowout — awaiting parts",priority:"high"},
];
const hrRoster = [
  {name:"Shannon",    role:"Operations Manager",          docs:"Complete",   since:"Tenured"},
  {name:"Branden S.", role:"Operations Lead",             docs:"Complete",   since:"Active"},
  {name:"Larry S.",   role:"Remote Ops Specialist",       docs:"In Progress",since:"Apr 2026"},
  {name:"Aaralyn",    role:"Trainee — Future Director",   docs:"In Progress",since:"Apr 2026"},
  {name:"Erica",      role:"Operations Support",          docs:"Complete",   since:"Active"},
  {name:"MJ",         role:"Safety & Compliance",         docs:"Complete",   since:"Active"},
  {name:"Jonathan",   role:"Fleet Maintenance",           docs:"Complete",   since:"Active"},
  {name:"Kelsey",     role:"Accounting & HR",             docs:"Complete",   since:"Active"},
  {name:"Carl J.",    role:"Driver — Houston",            docs:"In Progress",since:"Apr 2026"},
  {name:"Manny",      role:"Local DFW Ops",               docs:"Complete",   since:"Active"},
];
const teamMembers = [
  {
    id:"shannon", name:"Shannon", title:"Operations Manager", color:C.shannon, avatar:"SH",
    reports:"→ JJ Jones", manages:"Branden, Larry",
    kpis:[
      {label:"On-Time %",value:"96%",target:"98%",ok:false},
      {label:"EOD Reports",value:"94%",target:"100%",ok:false},
      {label:"AR Follow-Up",value:"88%",target:"100%",ok:false},
      {label:"Driver Check-In",value:"100%",target:"100%",ok:true},
    ],
    radar:[{s:"Dispatch",v:92},{s:"Driver Mgmt",v:88},{s:"Customer",v:85},{s:"Compliance",v:80},{s:"Reporting",v:78},{s:"Sales",v:70}],
    goals:[{l:"Reduce broker to 50%",p:54},{l:"AR rate >95%",p:88},{l:"Zero missed EODs",p:94},{l:"On-time >98%",p:96}],
  },
  {
    id:"branden", name:"Branden Smith", title:"Operations Lead", color:C.branden, avatar:"BS",
    reports:"→ Shannon", manages:"Erica",
    kpis:[
      {label:"Loads/Week",value:"37",target:"35+",ok:true},
      {label:"8AM Report",value:"100%",target:"100%",ok:true},
      {label:"Empty Miles",value:"8.3%",target:"<10%",ok:true},
      {label:"9AM Breakdown",value:"96%",target:"100%",ok:false},
    ],
    radar:[{s:"Dispatch",v:95},{s:"Driver Mgmt",v:92},{s:"Load Plan",v:88},{s:"KPI Track",v:82},{s:"Reporting",v:85},{s:"Coaching",v:72}],
    goals:[{l:"Zero missed 8AM reports",p:100},{l:"Dispatch 35+ loads/wk",p:94},{l:"Empty miles <10%",p:83},{l:"Erica trained on dispatch",p:55}],
  },
  {
    id:"larry", name:"Larry Simpson", title:"Remote Ops Specialist", color:C.larry, avatar:"LS",
    reports:"→ JJ (liaison: Branden)", manages:"Driver Support",
    kpis:[
      {label:"Driver Contacts/Day",value:"14",target:"10+",ok:true},
      {label:"Prospects Added/Wk",value:"6",target:"5+",ok:true},
      {label:"EOD Summaries",value:"90%",target:"100%",ok:false},
      {label:"Gov Tasks Done",value:"75%",target:"100%",ok:false},
    ],
    radar:[{s:"Driver Mgmt",v:90},{s:"Dispatch",v:85},{s:"Sales",v:80},{s:"Compliance",v:75},{s:"Customer",v:82},{s:"Gov",v:60}],
    goals:[{l:"SAM.gov complete",p:75},{l:"5+ prospects/day",p:80},{l:"100% EOD reports",p:90},{l:"Capability statement",p:70}],
  },
  {
    id:"aaralyn", name:"Aaralyn", title:"Trainee — Future Director", color:C.aaralyn, avatar:"AR",
    reports:"→ JJ Jones", manages:"Learning All Depts",
    kpis:[
      {label:"Depts Introduced",value:"3/7",target:"All 7",ok:false},
      {label:"SOPs Reviewed",value:"4",target:"12",ok:false},
      {label:"Weekly 1:1 w/ JJ",value:"100%",target:"100%",ok:true},
      {label:"Shadow Sessions",value:"6",target:"20",ok:false},
    ],
    radar:[{s:"Operations",v:35},{s:"Finance",v:25},{s:"Sales",v:40},{s:"Compliance",v:20},{s:"Driver Mgmt",v:30},{s:"Leadership",v:55}],
    goals:[{l:"Complete Phase 1",p:40},{l:"Shadow all team members",p:50},{l:"Learn Alvys TMS",p:30},{l:"Weekly 1:1 attendance",p:100}],
    isTrainee:true,
  },
  {
    id:"jonathan", name:"Jonathan", title:"Fleet Maintenance Manager", color:C.jonathan, avatar:"JN",
    reports:"→ JJ Jones", manages:"All Equipment",
    kpis:[
      {label:"Fleet Availability",value:"94%",target:"98%",ok:false},
      {label:"Pre-Trip Done",value:"100%",target:"100%",ok:true},
      {label:"Open Work Orders",value:"3",target:"<5",ok:true},
      {label:"PMs Overdue",value:"1",target:"0",ok:false},
    ],
    radar:[{s:"Prev. Maint.",v:90},{s:"Breakdown",v:88},{s:"Inspections",v:95},{s:"Parts",v:75},{s:"Fleetrock",v:80},{s:"Coaching",v:65}],
    goals:[{l:"Zero overdue PMs",p:85},{l:"Fleet availability >98%",p:94},{l:"Fleetrock 100% current",p:96},{l:"DOT records audit-ready",p:90}],
  },
  {
    id:"kelsey", name:"Kelsey", title:"Accounting & HR Manager", color:C.kelsey, avatar:"KL",
    reports:"→ JJ Jones", manages:"Finance + HR",
    kpis:[
      {label:"Payroll On-Time",value:"100%",target:"100%",ok:true},
      {label:"AR Collection Rate",value:"82%",target:"95%+",ok:false},
      {label:"Invoices <24hrs",value:"96%",target:"100%",ok:false},
      {label:"HR Docs Current",value:"91%",target:"100%",ok:false},
    ],
    radar:[{s:"AR/Billing",v:90},{s:"Payroll",v:95},{s:"HR Docs",v:82},{s:"Collections",v:72},{s:"Reporting",v:85},{s:"Compliance",v:78}],
    goals:[{l:"AR collection >95%",p:82},{l:"All invoices <24hrs",p:96},{l:"HR docs 100% current",p:91},{l:"FedEx AR resolved",p:20}],
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
const fmt$  = v => `$${Number(v).toLocaleString()}`;
const fmtK  = v => v>=1000?`$${(v/1000).toFixed(0)}k`:`$${v}`;
const scAR  = s => s==="critical"?C.red:s==="warning"?C.gold:C.green;
const scSt  = s => s==="complete"?C.green:s==="in-progress"?C.accent:s==="review"?C.gold:C.muted;
const scPipeline = s => ({cold:C.muted,prospect:C.accent,negotiating:C.gold,active:C.green})[s]||C.muted;
const scBid = s => ({researching:C.accent,monitoring:C.gold,"not-started":C.muted})[s]||C.muted;
const totalRev = revenueData.reduce((s,d)=>s+d.dfw+d.kc+d.socal,0);
const totalLoads = loadsData.reduce((s,d)=>s+d.completed,0);
const totalFuel = fuelData.reduce((s,d)=>s+d.spend,0);
const arTotal = arData.reduce((s,d)=>s+d.amount,0);
const arCritical = arData.filter(d=>d.status==="critical").reduce((s,d)=>s+d.amount,0);
const govPct = Math.round(govRequirements.reduce((s,r)=>s+r.pct,0)/govRequirements.length);
const pipTotal = pipelineData.reduce((s,d)=>s+d.value,0);

// ── Micro-components ──────────────────────────────────────────────────────────
const Tip = ({active,payload,label,pre="$"}) => !active||!payload?.length ? null : (
  <div style={{background:C.s2,border:`1px solid ${C.border}`,borderRadius:7,padding:"9px 13px",fontSize:11}}>
    <div style={{color:C.muted,marginBottom:5,fontWeight:700}}>{label}</div>
    {payload.map((p,i)=><div key={i} style={{color:p.color,marginBottom:2}}>{p.name}: <b>{pre}{Number(p.value).toLocaleString()}</b></div>)}
  </div>
);

function KCard({label,value,sub,trend,color=C.accent,icon,delay=0}) {
  const up = trend>0;
  return (
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:9,padding:"14px 16px",borderTop:`2px solid ${color}`,animation:`fu 0.4s ease both`,animationDelay:`${delay}ms`}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:7}}>
        <span style={{color:C.muted,fontSize:10,fontWeight:700,letterSpacing:1.1,textTransform:"uppercase"}}>{label}</span>
        {icon&&<span style={{fontSize:15,opacity:0.55}}>{icon}</span>}
      </div>
      <div style={{color:C.text,fontSize:22,fontWeight:800,letterSpacing:-0.5,lineHeight:1}}>{value}</div>
      <div style={{marginTop:7,display:"flex",alignItems:"center",gap:7}}>
        {trend!==undefined&&<span style={{color:up?C.green:C.red,fontSize:10,fontWeight:700}}>{up?"▲":"▼"}{Math.abs(trend)}%</span>}
        {sub&&<span style={{color:C.muted,fontSize:10}}>{sub}</span>}
      </div>
    </div>
  );
}

function SHead({title,sub}) {
  return (
    <div style={{marginBottom:12}}>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <div style={{width:3,height:16,background:C.accent,borderRadius:2}}/>
        <span style={{color:C.text,fontWeight:800,fontSize:13,letterSpacing:-0.2}}>{title}</span>
      </div>
      {sub&&<div style={{color:C.muted,fontSize:10,marginTop:2,marginLeft:11}}>{sub}</div>}
    </div>
  );
}

function ProgressBar({pct,color,height=5}) {
  return (
    <div style={{background:C.border,borderRadius:3,height}}>
      <div style={{width:`${pct}%`,background:color,height,borderRadius:3,transition:"width 0.7s ease"}}/>
    </div>
  );
}

function Pill({label,color}) {
  return <span style={{background:color+"20",color,border:`1px solid ${color}40`,borderRadius:4,fontSize:9,fontWeight:700,padding:"2px 7px",textTransform:"uppercase",letterSpacing:0.5}}>{label}</span>;
}

// ── Team Card ─────────────────────────────────────────────────────────────────
function TeamCard({member,onExpand}) {
  const c = member.color;
  const passing = member.kpis.filter(k=>k.ok).length;
  return (
    <div onClick={()=>onExpand(member)} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden",cursor:"pointer",transition:"border-color 0.15s"}}
      onMouseEnter={e=>e.currentTarget.style.borderColor=c}
      onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
      <div style={{background:`linear-gradient(135deg,${c}18,${c}05)`,borderBottom:`1px solid ${c}30`,padding:"14px 16px",display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:42,height:42,borderRadius:9,background:`linear-gradient(135deg,${c},${c}88)`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:13,color:"#fff",flexShrink:0,boxShadow:`0 3px 14px ${c}40`}}>{member.avatar}</div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
            <span style={{color:C.text,fontWeight:800,fontSize:14}}>{member.name}</span>
            {member.isTrainee&&<Pill label="Future Director" color={c}/>}
          </div>
          <div style={{color:c,fontSize:11,fontWeight:700,marginTop:1}}>{member.title}</div>
          <div style={{color:C.muted,fontSize:10,marginTop:1}}>{member.reports}</div>
        </div>
        <div style={{textAlign:"right",flexShrink:0}}>
          <div style={{color:C.muted,fontSize:10}}>KPIs passing</div>
          <div style={{color:passing===member.kpis.length?C.green:C.gold,fontSize:18,fontWeight:800,lineHeight:1.2}}>{passing}/{member.kpis.length}</div>
        </div>
      </div>
      <div style={{padding:"12px 16px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
        {member.kpis.map((k,i)=>(
          <div key={i} style={{background:C.s2,borderRadius:6,padding:"8px 10px",borderLeft:`2px solid ${k.ok?C.green:C.gold}`}}>
            <div style={{color:C.muted,fontSize:9,fontWeight:700,letterSpacing:0.8,textTransform:"uppercase",marginBottom:3}}>{k.label}</div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
              <span style={{color:C.text,fontSize:16,fontWeight:800,lineHeight:1}}>{k.value}</span>
              <span style={{color:k.ok?C.green:C.gold,fontSize:9,fontWeight:700}}>↗ {k.target}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{padding:"0 16px 14px"}}>
        {member.goals.map((g,i)=>(
          <div key={i} style={{marginBottom:7}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
              <span style={{color:C.muted,fontSize:10}}>{g.l}</span>
              <span style={{color:c,fontSize:10,fontWeight:700}}>{g.p}%</span>
            </div>
            <ProgressBar pct={g.p} color={c}/>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Team Modal ────────────────────────────────────────────────────────────────
function TeamModal({member,onClose}) {
  const c = member.color;
  const radarData = member.radar.map(r=>({subject:r.s,val:r.v}));
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.8)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,backdropFilter:"blur(6px)"}}>
      <div style={{background:C.card,border:`1px solid ${c}44`,borderRadius:14,width:"min(580px,95vw)",maxHeight:"88vh",overflow:"auto",boxShadow:`0 0 80px ${c}20`}}>
        <div style={{background:`linear-gradient(135deg,${c}22,${c}05)`,borderBottom:`1px solid ${c}33`,padding:"20px 22px",display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:52,height:52,borderRadius:12,background:`linear-gradient(135deg,${c},${c}80)`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:16,color:"#fff",boxShadow:`0 4px 20px ${c}50`,flexShrink:0}}>{member.avatar}</div>
          <div style={{flex:1}}>
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
              <span style={{color:C.text,fontWeight:800,fontSize:18}}>{member.name}</span>
              {member.isTrainee&&<Pill label="Future Director" color={c}/>}
            </div>
            <div style={{color:c,fontSize:12,fontWeight:700,marginTop:2}}>{member.title}</div>
            <div style={{color:C.muted,fontSize:11,marginTop:2}}>{member.reports} · Manages: {member.manages}</div>
          </div>
          <button onClick={onClose} style={{background:"none",border:"none",color:C.muted,fontSize:22,cursor:"pointer",flexShrink:0}}>✕</button>
        </div>
        <div style={{padding:"20px 22px",display:"flex",flexDirection:"column",gap:18}}>
          <div>
            <SHead title="KPI Scorecard"/>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              {member.kpis.map((k,i)=>(
                <div key={i} style={{background:C.s2,borderRadius:7,padding:"10px 12px",borderLeft:`3px solid ${k.ok?C.green:C.gold}`}}>
                  <div style={{color:C.muted,fontSize:9,fontWeight:700,letterSpacing:0.9,textTransform:"uppercase",marginBottom:5}}>{k.label}</div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
                    <span style={{color:C.text,fontSize:20,fontWeight:800,lineHeight:1}}>{k.value}</span>
                    <span style={{color:k.ok?C.green:C.gold,fontSize:10,fontWeight:700}}>target: {k.target}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SHead title="Goals & Progress"/>
            {member.goals.map((g,i)=>(
              <div key={i} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{color:C.text,fontSize:12}}>{g.l}</span>
                  <span style={{color:c,fontSize:12,fontWeight:700}}>{g.p}%</span>
                </div>
                <ProgressBar pct={g.p} color={c} height={6}/>
              </div>
            ))}
          </div>
          <div>
            <SHead title="Skill Radar"/>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={radarData}>
                <PolarGrid stroke={C.border}/>
                <PolarAngleAxis dataKey="subject" tick={{fill:C.muted,fontSize:10}}/>
                <Radar dataKey="val" stroke={c} fill={c} fillOpacity={0.18} strokeWidth={2}/>
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
const TABS = [
  {id:"overview",    label:"Overview"},
  {id:"operations",  label:"Operations"},
  {id:"drivers",     label:"Drivers"},
  {id:"finance",     label:"Finance"},
  {id:"sales",       label:"Sales & BD"},
  {id:"gov",         label:"Gov Ready"},
  {id:"fleet",       label:"Fleet"},
  {id:"team",        label:"Team"},
  {id:"hr",          label:"HR"},
  {id:"compliance",  label:"Compliance"},
];

export default function MasterDashboard() {
  const [tab, setTab] = useState("overview");
  const [expandedMember, setExpandedMember] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // ── Editable State ──────────────────────────────────────────────────────────
  const [fleet,    setFleet]    = useState(fleetData);
  const [pipeline, setPipeline] = useState(pipelineData);
  const [roster,   setRoster]   = useState(hrRoster);
  const [visibleTabs, setVisibleTabs] = useState(TABS.map(t=>t.id));
  const [members,  setMembers]  = useState(teamMembers);

  // Settings sub-section
  const [settingsSection, setSettingsSection] = useState("tabs");

  // Editing buffers
  const [editFleetIdx,    setEditFleetIdx]    = useState(null);
  const [editFleetBuf,    setEditFleetBuf]    = useState({});
  const [editPipeIdx,     setEditPipeIdx]     = useState(null);
  const [editPipeBuf,     setEditPipeBuf]     = useState({});
  const [editRosterIdx,   setEditRosterIdx]   = useState(null);
  const [editRosterBuf,   setEditRosterBuf]   = useState({});
  const [editMemberIdx,   setEditMemberIdx]   = useState(null);
  const [editKpiIdx,      setEditKpiIdx]      = useState(null);
  const [editKpiBuf,      setEditKpiBuf]      = useState({});

  // New row buffers
  const [newFleet,   setNewFleet]   = useState(null);
  const [newPipe,    setNewPipe]    = useState(null);
  const [newRoster,  setNewRoster]  = useState(null);

  const saveFleet  = () => { setFleet(f=>f.map((r,i)=>i===editFleetIdx?{...r,...editFleetBuf}:r)); setEditFleetIdx(null); };
  const savePipe   = () => { setPipeline(p=>p.map((r,i)=>i===editPipeIdx?{...r,...editPipeBuf}:r)); setEditPipeIdx(null); };
  const saveRoster = () => { setRoster(r=>r.map((row,i)=>i===editRosterIdx?{...row,...editRosterBuf}:row)); setEditRosterIdx(null); };
  const saveKpi    = () => {
    setMembers(ms=>ms.map((m,mi)=>mi===editMemberIdx?{...m,kpis:m.kpis.map((k,ki)=>ki===editKpiIdx?{...k,...editKpiBuf}:k)}:m));
    setEditMemberIdx(null); setEditKpiIdx(null);
  };

  const addFleet   = () => { if(newFleet?.unit) { setFleet(f=>[...f,{priority:"low",status:"available",...newFleet}]); setNewFleet(null); } };
  const addPipe    = () => { if(newPipe?.name)  { setPipeline(p=>[...p,{type:"Direct",stage:"cold",...newPipe,value:Number(newPipe.value)||0}]); setNewPipe(null); } };
  const addRoster  = () => { if(newRoster?.name){ setRoster(r=>[...r,{docs:"In Progress",since:"New",...newRoster}]); setNewRoster(null); } };

  // Helpers
  const inStyle  = (extra={}) => ({background:C.s2,border:`1px solid ${C.border}`,borderRadius:5,color:C.text,padding:"6px 10px",fontSize:12,fontFamily:"inherit",outline:"none",...extra});
  const btnSave  = (onClick) => <button onClick={onClick} style={{background:C.green,border:"none",color:"#fff",borderRadius:5,padding:"5px 12px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Save</button>;
  const btnCancel= (onClick) => <button onClick={onClick} style={{background:"none",border:`1px solid ${C.border}`,color:C.muted,borderRadius:5,padding:"5px 12px",fontSize:11,cursor:"pointer",fontFamily:"inherit"}}>Cancel</button>;
  const btnEdit  = (onClick) => <button onClick={onClick} style={{background:C.accent+"22",border:`1px solid ${C.accent}44`,color:C.accent,borderRadius:5,padding:"4px 10px",fontSize:10,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Edit</button>;
  const btnDel   = (onClick) => <button onClick={onClick} style={{background:C.red+"22",border:`1px solid ${C.red}33`,color:C.red,borderRadius:5,padding:"4px 8px",fontSize:10,cursor:"pointer",fontFamily:"inherit"}}>✕</button>;
  const btnAdd   = (onClick,label="+ Add") => <button onClick={onClick} style={{background:C.accent,border:"none",color:"#fff",borderRadius:6,padding:"7px 16px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{label}</button>;

  const secBtn = s => ({
    background:settingsSection===s?C.accent:"none",
    border:`1px solid ${settingsSection===s?C.accent:C.border}`,
    color:settingsSection===s?"#fff":C.muted,
    borderRadius:5,padding:"6px 16px",cursor:"pointer",
    fontSize:11,fontWeight:700,letterSpacing:0.4,textTransform:"uppercase",
    transition:"all 0.12s",fontFamily:"inherit",
  });

  const PIPELINE_STAGES = ["cold","prospect","negotiating","active","inactive"];
  const FLEET_STATUSES  = ["available","in-shop","out-of-service"];
  const FLEET_PRIORITIES= ["low","medium","high"];
  const DOC_STATUSES    = ["Complete","In Progress","Pending"];

  // ── Settings Tab ────────────────────────────────────────────────────────────
  const SettingsTab = () => (
    <div style={{display:"flex",flexDirection:"column",gap:16}}>

      {/* ── Tab Visibility ── */}
      {settingsSection==="tabs"&&(
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"18px 20px"}}>
          <SHead title="Tab Visibility" sub="Toggle which tabs appear in the navigation bar"/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:10,marginTop:4}}>
            {TABS.filter(t=>t.id!=="settings").map(t=>{
              const on = visibleTabs.includes(t.id);
              return (
                <div key={t.id} onClick={()=>setVisibleTabs(v=>on?v.filter(x=>x!==t.id):[...v,t.id])}
                  style={{display:"flex",alignItems:"center",gap:10,padding:"11px 14px",background:on?C.accent+"15":C.s2,border:`1px solid ${on?C.accent+"44":C.border}`,borderRadius:7,cursor:"pointer",transition:"all 0.15s"}}>
                  <div style={{width:20,height:20,borderRadius:5,background:on?C.accent:C.border,display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.15s",flexShrink:0}}>
                    {on&&<span style={{color:"#fff",fontSize:11,fontWeight:900}}>✓</span>}
                  </div>
                  <span style={{color:on?C.text:C.muted,fontSize:13,fontWeight:on?700:400}}>{t.label}</span>
                </div>
              );
            })}
          </div>
          <div style={{marginTop:12,color:C.muted,fontSize:11}}>Settings tab is always visible. Changes apply immediately to the nav bar.</div>
        </div>
      )}

      {/* ── KPI Targets ── */}
      {settingsSection==="kpis"&&(
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          {members.map((m,mi)=>(
            <div key={m.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
              <div style={{background:`linear-gradient(135deg,${m.color}18,${m.color}05)`,borderBottom:`1px solid ${m.color}30`,padding:"12px 18px",display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:34,height:34,borderRadius:8,background:`linear-gradient(135deg,${m.color},${m.color}88)`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:12,color:"#fff"}}>{m.avatar}</div>
                <div>
                  <div style={{color:C.text,fontWeight:800,fontSize:14}}>{m.name}</div>
                  <div style={{color:m.color,fontSize:11}}>{m.title}</div>
                </div>
              </div>
              <div style={{padding:"14px 18px",display:"flex",flexDirection:"column",gap:8}}>
                {m.kpis.map((k,ki)=>(
                  <div key={ki} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",background:C.s2,borderRadius:7,border:`1px solid ${C.border}`,flexWrap:"wrap"}}>
                    {editMemberIdx===mi&&editKpiIdx===ki ? (
                      <>
                        <span style={{color:C.text,fontSize:12,flex:1,minWidth:120}}>{k.label}</span>
                        <input style={inStyle({width:80})} value={editKpiBuf.value??k.value} onChange={e=>setEditKpiBuf(b=>({...b,value:e.target.value}))} placeholder="Value"/>
                        <input style={inStyle({width:80})} value={editKpiBuf.target??k.target} onChange={e=>setEditKpiBuf(b=>({...b,target:e.target.value}))} placeholder="Target"/>
                        <select style={inStyle()} value={editKpiBuf.ok??k.ok} onChange={e=>setEditKpiBuf(b=>({...b,ok:e.target.value==="true"}))}>
                          <option value="true">On Target ✓</option><option value="false">Needs Work ◐</option>
                        </select>
                        <div style={{display:"flex",gap:6}}>{btnSave(saveKpi)}{btnCancel(()=>{setEditMemberIdx(null);setEditKpiIdx(null);})}</div>
                      </>
                    ) : (
                      <>
                        <span style={{color:C.text,fontSize:12,flex:1,minWidth:120}}>{k.label}</span>
                        <span style={{color:k.ok?C.green:C.gold,fontWeight:700,fontSize:13,fontFamily:"monospace",minWidth:60}}>{k.value}</span>
                        <span style={{color:C.muted,fontSize:11}}>target: {k.target}</span>
                        <Pill label={k.ok?"on target":"watch"} color={k.ok?C.green:C.gold}/>
                        {btnEdit(()=>{setEditMemberIdx(mi);setEditKpiIdx(ki);setEditKpiBuf({});})}
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Fleet Units ── */}
      {settingsSection==="fleet"&&(
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
          <div style={{padding:"14px 18px 10px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <SHead title="Fleet Units" sub="Add, edit, or remove units"/>
            {btnAdd(()=>setNewFleet({unit:"",type:"Semi",pm:"",issue:"None",status:"available",priority:"low"}))}
          </div>
          <div style={{padding:"14px 18px",display:"flex",flexDirection:"column",gap:8}}>
            {/* New row */}
            {newFleet!==null&&(
              <div style={{display:"flex",gap:8,flexWrap:"wrap",padding:"12px 14px",background:C.accent+"10",border:`1px solid ${C.accent}33`,borderRadius:8}}>
                {[["unit","Unit Name"],["type","Type"],["pm","Next PM"],["issue","Issue"]].map(([k,ph])=>(
                  <input key={k} style={inStyle({flex:1,minWidth:100})} placeholder={ph} value={newFleet[k]||""} onChange={e=>setNewFleet(f=>({...f,[k]:e.target.value}))}/>
                ))}
                <select style={inStyle()} value={newFleet.status} onChange={e=>setNewFleet(f=>({...f,status:e.target.value}))}>
                  {FLEET_STATUSES.map(s=><option key={s} value={s}>{s}</option>)}
                </select>
                <select style={inStyle()} value={newFleet.priority} onChange={e=>setNewFleet(f=>({...f,priority:e.target.value}))}>
                  {FLEET_PRIORITIES.map(s=><option key={s} value={s}>{s}</option>)}
                </select>
                <div style={{display:"flex",gap:6}}>{btnSave(addFleet)}{btnCancel(()=>setNewFleet(null))}</div>
              </div>
            )}
            {fleet.map((u,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",background:C.s2,border:`1px solid ${C.border}`,borderRadius:7,flexWrap:"wrap"}}>
                {editFleetIdx===i ? (
                  <>
                    {[["unit","Unit"],["type","Type"],["pm","Next PM"],["issue","Issue"]].map(([k,ph])=>(
                      <input key={k} style={inStyle({flex:1,minWidth:90})} placeholder={ph} value={editFleetBuf[k]??u[k]??""} onChange={e=>setEditFleetBuf(b=>({...b,[k]:e.target.value}))}/>
                    ))}
                    <select style={inStyle()} value={editFleetBuf.status??u.status} onChange={e=>setEditFleetBuf(b=>({...b,status:e.target.value}))}>
                      {FLEET_STATUSES.map(s=><option key={s} value={s}>{s}</option>)}
                    </select>
                    <select style={inStyle()} value={editFleetBuf.priority??u.priority} onChange={e=>setEditFleetBuf(b=>({...b,priority:e.target.value}))}>
                      {FLEET_PRIORITIES.map(s=><option key={s} value={s}>{s}</option>)}
                    </select>
                    <div style={{display:"flex",gap:6}}>{btnSave(saveFleet)}{btnCancel(()=>setEditFleetIdx(null))}</div>
                  </>
                ) : (
                  <>
                    <span style={{fontSize:18}}>{u.type==="Semi"?"🚛":"🚚"}</span>
                    <span style={{color:C.text,fontWeight:700,fontSize:13,flex:1,minWidth:80}}>{u.unit}</span>
                    <span style={{color:C.muted,fontSize:11,flex:1}}>{u.issue}</span>
                    <span style={{color:C.muted,fontSize:11}}>{u.pm}</span>
                    <Pill label={u.status} color={u.status==="available"?C.green:u.status==="in-shop"?C.gold:C.red}/>
                    <Pill label={u.priority} color={u.priority==="high"?C.red:u.priority==="medium"?C.gold:C.muted}/>
                    <div style={{display:"flex",gap:5}}>
                      {btnEdit(()=>{setEditFleetIdx(i);setEditFleetBuf({});})}
                      {btnDel(()=>setFleet(f=>f.filter((_,j)=>j!==i)))}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Pipeline Deals ── */}
      {settingsSection==="pipeline"&&(
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
          <div style={{padding:"14px 18px 10px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <SHead title="Pipeline Deals" sub="Add, edit, or remove opportunities"/>
            {btnAdd(()=>setNewPipe({name:"",type:"Direct",lane:"",stage:"cold",value:"",owner:""}))}
          </div>
          <div style={{padding:"14px 18px",display:"flex",flexDirection:"column",gap:8}}>
            {newPipe!==null&&(
              <div style={{display:"flex",gap:8,flexWrap:"wrap",padding:"12px 14px",background:C.accent+"10",border:`1px solid ${C.accent}33`,borderRadius:8}}>
                {[["name","Company"],["lane","Lane"],["value","Est. Value $"],["owner","Owner"]].map(([k,ph])=>(
                  <input key={k} style={inStyle({flex:1,minWidth:100})} placeholder={ph} value={newPipe[k]||""} onChange={e=>setNewPipe(p=>({...p,[k]:e.target.value}))}/>
                ))}
                <select style={inStyle()} value={newPipe.type} onChange={e=>setNewPipe(p=>({...p,type:e.target.value}))}>
                  <option>Direct</option><option>Broker</option>
                </select>
                <select style={inStyle()} value={newPipe.stage} onChange={e=>setNewPipe(p=>({...p,stage:e.target.value}))}>
                  {PIPELINE_STAGES.map(s=><option key={s} value={s}>{s}</option>)}
                </select>
                <div style={{display:"flex",gap:6}}>{btnSave(addPipe)}{btnCancel(()=>setNewPipe(null))}</div>
              </div>
            )}
            {pipeline.map((d,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",background:C.s2,border:`1px solid ${C.border}`,borderRadius:7,flexWrap:"wrap"}}>
                {editPipeIdx===i ? (
                  <>
                    {[["name","Company"],["lane","Lane"],["owner","Owner"]].map(([k,ph])=>(
                      <input key={k} style={inStyle({flex:1,minWidth:90})} placeholder={ph} value={editPipeBuf[k]??d[k]??""} onChange={e=>setEditPipeBuf(b=>({...b,[k]:e.target.value}))}/>
                    ))}
                    <input style={inStyle({width:100})} type="number" placeholder="Value $" value={editPipeBuf.value??d.value??""} onChange={e=>setEditPipeBuf(b=>({...b,value:Number(e.target.value)}))}/>
                    <select style={inStyle()} value={editPipeBuf.type??d.type} onChange={e=>setEditPipeBuf(b=>({...b,type:e.target.value}))}>
                      <option>Direct</option><option>Broker</option>
                    </select>
                    <select style={inStyle()} value={editPipeBuf.stage??d.stage} onChange={e=>setEditPipeBuf(b=>({...b,stage:e.target.value}))}>
                      {PIPELINE_STAGES.map(s=><option key={s} value={s}>{s}</option>)}
                    </select>
                    <div style={{display:"flex",gap:6}}>{btnSave(savePipe)}{btnCancel(()=>setEditPipeIdx(null))}</div>
                  </>
                ) : (
                  <>
                    <span style={{color:C.text,fontWeight:700,fontSize:13,flex:1,minWidth:120}}>{d.name}</span>
                    <span style={{color:C.muted,fontSize:11,flex:1,minWidth:100}}>{d.lane}</span>
                    <span style={{color:C.gold,fontWeight:700,fontSize:12,fontFamily:"monospace"}}>{fmt$(d.value)}</span>
                    <span style={{color:C.muted,fontSize:11}}>{d.owner}</span>
                    <Pill label={d.stage} color={scPipeline(d.stage)}/>
                    <Pill label={d.type} color={d.type==="Direct"?C.green:C.accent}/>
                    <div style={{display:"flex",gap:5}}>
                      {btnEdit(()=>{setEditPipeIdx(i);setEditPipeBuf({});})}
                      {btnDel(()=>setPipeline(p=>p.filter((_,j)=>j!==i)))}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── HR Roster ── */}
      {settingsSection==="roster"&&(
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
          <div style={{padding:"14px 18px 10px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <SHead title="HR Roster" sub="Manage headcount and document status"/>
            {btnAdd(()=>setNewRoster({name:"",role:"",docs:"In Progress",since:"New"}))}
          </div>
          <div style={{padding:"14px 18px",display:"flex",flexDirection:"column",gap:8}}>
            {newRoster!==null&&(
              <div style={{display:"flex",gap:8,flexWrap:"wrap",padding:"12px 14px",background:C.accent+"10",border:`1px solid ${C.accent}33`,borderRadius:8}}>
                {[["name","Full Name"],["role","Role / Title"],["since","Start Date"]].map(([k,ph])=>(
                  <input key={k} style={inStyle({flex:1,minWidth:110})} placeholder={ph} value={newRoster[k]||""} onChange={e=>setNewRoster(r=>({...r,[k]:e.target.value}))}/>
                ))}
                <select style={inStyle()} value={newRoster.docs} onChange={e=>setNewRoster(r=>({...r,docs:e.target.value}))}>
                  {DOC_STATUSES.map(s=><option key={s} value={s}>{s}</option>)}
                </select>
                <div style={{display:"flex",gap:6}}>{btnSave(addRoster)}{btnCancel(()=>setNewRoster(null))}</div>
              </div>
            )}
            {roster.map((p,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",background:C.s2,border:`1px solid ${C.border}`,borderRadius:7,flexWrap:"wrap"}}>
                {editRosterIdx===i ? (
                  <>
                    {[["name","Name"],["role","Role"],["since","Since"]].map(([k,ph])=>(
                      <input key={k} style={inStyle({flex:1,minWidth:100})} placeholder={ph} value={editRosterBuf[k]??p[k]??""} onChange={e=>setEditRosterBuf(b=>({...b,[k]:e.target.value}))}/>
                    ))}
                    <select style={inStyle()} value={editRosterBuf.docs??p.docs} onChange={e=>setEditRosterBuf(b=>({...b,docs:e.target.value}))}>
                      {DOC_STATUSES.map(s=><option key={s} value={s}>{s}</option>)}
                    </select>
                    <div style={{display:"flex",gap:6}}>{btnSave(saveRoster)}{btnCancel(()=>setEditRosterIdx(null))}</div>
                  </>
                ) : (
                  <>
                    <div style={{width:32,height:32,borderRadius:7,background:C.kelsey+"22",display:"flex",alignItems:"center",justifyContent:"center",color:C.kelsey,fontWeight:800,fontSize:11,flexShrink:0}}>
                      {p.name.split(" ")[0].slice(0,2).toUpperCase()}
                    </div>
                    <span style={{color:C.text,fontWeight:700,fontSize:13,flex:1,minWidth:100}}>{p.name}</span>
                    <span style={{color:C.muted,fontSize:11,flex:2,minWidth:140}}>{p.role}</span>
                    <span style={{color:C.muted,fontSize:11,minWidth:70}}>{p.since}</span>
                    <Pill label={p.docs} color={p.docs==="Complete"?C.green:C.gold}/>
                    <div style={{display:"flex",gap:5}}>
                      {btnEdit(()=>{setEditRosterIdx(i);setEditRosterBuf({});})}
                      {btnDel(()=>setRoster(r=>r.filter((_,j)=>j!==i)))}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div style={{background:C.bg,minHeight:"100vh",color:C.text,fontFamily:"'DM Sans','Segoe UI',sans-serif"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:4px;height:4px;}
        ::-webkit-scrollbar-track{background:${C.bg};}
        ::-webkit-scrollbar-thumb{background:${C.border};border-radius:3px;}
        @keyframes fu{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.35}}
        table{border-collapse:collapse;width:100%;}
        th,td{text-align:left;}
      `}</style>

      {/* ── Header ── */}
      <div style={{background:C.s1,borderBottom:`1px solid ${C.border}`,padding:"0 20px"}}>
        <div style={{maxWidth:1400,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",height:52}}>
          <div style={{display:"flex",alignItems:"center",gap:11}}>
            <div style={{width:30,height:30,background:C.accent,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:12}}>7L</div>
            <div>
              <div style={{fontWeight:800,fontSize:14,letterSpacing:-0.3}}>7Loop Command Center</div>
              <div style={{color:C.muted,fontSize:9,letterSpacing:1}}>INTERMODAL · IRONGATE · APRIL 2026</div>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{display:"flex",alignItems:"center",gap:7}}>
              <div style={{width:6,height:6,borderRadius:"50%",background:C.green,animation:"pulse 2s infinite"}}/>
              <span style={{color:C.muted,fontSize:11}}>Live Dashboard</span>
            </div>
            <button onClick={()=>setSettingsOpen(s=>!s)} style={{
              width:34,height:34,borderRadius:8,
              background:settingsOpen?C.accent:C.s2,
              border:`1px solid ${settingsOpen?C.accent:C.border}`,
              color:settingsOpen?"#fff":C.muted,
              display:"flex",alignItems:"center",justifyContent:"center",
              cursor:"pointer",fontSize:17,transition:"all 0.15s",
              fontFamily:"inherit",
            }} title="Settings">⚙</button>
          </div>
        </div>
      </div>

      {/* ── Settings Slide-In Panel ── */}
      {settingsOpen&&(
        <div style={{position:"fixed",top:0,right:0,width:"min(560px,100vw)",height:"100vh",background:C.card,borderLeft:`1px solid ${C.border}`,zIndex:300,display:"flex",flexDirection:"column",boxShadow:`-8px 0 40px #000a`,animation:"slideIn 0.2s ease"}}>
          <style>{`@keyframes slideIn{from{transform:translateX(100%)}to{transform:none}}`}</style>
          {/* Panel Header */}
          <div style={{background:C.s1,borderBottom:`1px solid ${C.border}`,padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",height:52,flexShrink:0}}>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontSize:16}}>⚙</span>
              <div>
                <div style={{fontWeight:800,fontSize:13}}>Command Center Settings</div>
                <div style={{color:C.muted,fontSize:9,letterSpacing:1}}>EDIT · CONFIGURE · MANAGE</div>
              </div>
            </div>
            <button onClick={()=>setSettingsOpen(false)} style={{background:"none",border:"none",color:C.muted,fontSize:22,cursor:"pointer",fontFamily:"inherit"}}>✕</button>
          </div>
          {/* Section Nav */}
          <div style={{padding:"12px 16px",borderBottom:`1px solid ${C.border}`,display:"flex",gap:5,flexWrap:"wrap",flexShrink:0}}>
            {[["tabs","Tabs"],["kpis","KPI Targets"],["fleet","Fleet"],["pipeline","Pipeline"],["roster","HR Roster"]].map(([id,label])=>(
              <button key={id} style={{
                background:settingsSection===id?C.accent:"none",
                border:`1px solid ${settingsSection===id?C.accent:C.border}`,
                color:settingsSection===id?"#fff":C.muted,
                borderRadius:5,padding:"5px 12px",cursor:"pointer",
                fontSize:11,fontWeight:700,letterSpacing:0.4,textTransform:"uppercase",
                transition:"all 0.12s",fontFamily:"inherit",
              }} onClick={()=>setSettingsSection(id)}>{label}</button>
            ))}
          </div>
          {/* Panel Content */}
          <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
            <SettingsTab/>
          </div>
        </div>
      )}

      {/* ── Tab Bar ── */}
      <div style={{background:C.s1,borderBottom:`1px solid ${C.border}`,padding:"0 20px",overflowX:"auto"}}>
        <div style={{maxWidth:1400,margin:"0 auto",display:"flex",gap:2,padding:"8px 0"}}>
          {TABS.filter(t=>t.id==="settings"||visibleTabs.includes(t.id)).map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{
              background:tab===t.id?C.accent:"none",
              border:`1px solid ${tab===t.id?C.accent:C.border}`,
              color:tab===t.id?"#fff":C.muted,
              borderRadius:5,padding:"5px 14px",cursor:"pointer",
              fontSize:11,fontWeight:700,letterSpacing:0.4,
              textTransform:"uppercase",transition:"all 0.12s",
              fontFamily:"inherit",whiteSpace:"nowrap",
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      <div style={{maxWidth:1400,margin:"0 auto",padding:"18px 20px"}}>

        {/* ════ OVERVIEW ════ */}
        {tab==="overview"&&(
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10}}>
              <KCard label="Revenue 8W" value={fmt$(totalRev)} trend={12.4} icon="💰" color={C.accent} delay={0}/>
              <KCard label="Loads Completed" value={totalLoads} trend={8.1} icon="📦" color={C.green} delay={50}/>
              <KCard label="On-Time Delivery" value="96%" trend={2.3} icon="⏱" color={C.green} delay={100}/>
              <KCard label="Fuel Spend 8W" value={fmt$(totalFuel)} trend={-3.1} icon="⛽" color={C.gold} delay={150}/>
              <KCard label="AR Outstanding" value={fmt$(arTotal)} sub="$84K critical" color={C.red} delay={200}/>
              <KCard label="Sales Pipeline" value={fmt$(pipTotal)} trend={18.2} icon="🎯" color={C.accent} delay={250}/>
              <KCard label="Gov Readiness" value={`${govPct}%`} sub="SAM.gov in progress" color={C.gold} delay={300}/>
              <KCard label="Active Drivers" value="5" sub="+ 1 office" color={C.accent} delay={350}/>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:14}}>
              <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 18px"}}>
                <SHead title="Revenue by Market — 8 Week" sub="DFW · KC · SoCal"/>
                <ResponsiveContainer width="100%" height={190}>
                  <AreaChart data={revenueData} margin={{top:4,right:4,left:0,bottom:0}}>
                    <defs>
                      {[["dfw",C.accent],["kc",C.gold],["socal",C.green]].map(([k,col])=>(
                        <linearGradient key={k} id={`g${k}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={col} stopOpacity={0.25}/><stop offset="95%" stopColor={col} stopOpacity={0}/>
                        </linearGradient>
                      ))}
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
                    <XAxis dataKey="w" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/>
                    <YAxis tick={{fill:C.muted,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={fmtK}/>
                    <Tooltip content={<Tip/>}/>
                    <Area type="monotone" dataKey="dfw" name="DFW" stroke={C.accent} fill="url(#gdfw)" strokeWidth={2}/>
                    <Area type="monotone" dataKey="kc"  name="KC"  stroke={C.gold}  fill="url(#gkc)"  strokeWidth={2}/>
                    <Area type="monotone" dataKey="socal" name="SoCal" stroke={C.green} fill="url(#gsocal)" strokeWidth={2}/>
                  </AreaChart>
                </ResponsiveContainer>
                <div style={{display:"flex",gap:14,marginTop:8}}>
                  {[["DFW",C.accent],["KC",C.gold],["SoCal",C.green]].map(([l,col])=>(
                    <div key={l} style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:10,height:3,background:col,borderRadius:2}}/><span style={{color:C.muted,fontSize:10}}>{l}</span></div>
                  ))}
                </div>
              </div>
              <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 18px"}}>
                <SHead title="Service Mix"/>
                <ResponsiveContainer width="100%" height={150}>
                  <PieChart><Pie data={servicesMix} cx="50%" cy="50%" innerRadius={42} outerRadius={65} dataKey="value" paddingAngle={3}>
                    {servicesMix.map((s,i)=><Cell key={i} fill={s.color}/>)}
                  </Pie><Tooltip formatter={v=>`${v}%`} contentStyle={{background:C.s2,border:`1px solid ${C.border}`,borderRadius:6,fontSize:11}}/></PieChart>
                </ResponsiveContainer>
                {servicesMix.map(s=>(
                  <div key={s.name} style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                    <div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:7,height:7,borderRadius:2,background:s.color}}/><span style={{color:C.muted,fontSize:10}}>{s.name}</span></div>
                    <span style={{color:s.color,fontSize:10,fontWeight:700}}>{s.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alert strip */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              <div style={{background:C.red+"12",border:`1px solid ${C.red}33`,borderRadius:8,padding:"12px 14px",fontSize:12}}>
                <span style={{color:C.red,fontWeight:700}}>⚠ FedEx Freight AR — </span>
                <span style={{color:C.muted}}>{fmt$(arCritical)} outstanding at 97 days. Escalate immediately — contact Kelsey.</span>
              </div>
              <div style={{background:C.gold+"12",border:`1px solid ${C.gold}33`,borderRadius:8,padding:"12px 14px",fontSize:12}}>
                <span style={{color:C.gold,fontWeight:700}}>◉ IFTA Q1 Filing — </span>
                <span style={{color:C.muted}}>Zero paid gallons on record. Potential liability. Kelsey to review Comdata records now.</span>
              </div>
            </div>
          </div>
        )}

        {/* ════ OPERATIONS ════ */}
        {tab==="operations"&&(
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10}}>
              {[
                {label:"Loads This Week",value:"37",sub:"↑4 vs last week",color:C.accent},
                {label:"On-Time Rate",value:"96.2%",sub:"4 late this week",color:C.green},
                {label:"Avg Load Value",value:"$2,847",sub:"intermodal mix",color:C.gold},
                {label:"Empty Miles %",value:"8.3%",sub:"target <10%",color:C.green},
                {label:"Pending",value:"4",sub:"in transit",color:C.muted},
                {label:"Cancel Rate",value:"1.8%",sub:"below threshold",color:C.green},
              ].map((k,i)=><KCard key={k.label} {...k} delay={i*50}/>)}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 18px"}}>
                <SHead title="Load Volume — 8 Weeks"/>
                <ResponsiveContainer width="100%" height={190}>
                  <BarChart data={loadsData} margin={{top:4,right:4,left:0,bottom:0}} barSize={12} barGap={3}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
                    <XAxis dataKey="w" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/>
                    <YAxis tick={{fill:C.muted,fontSize:9}} axisLine={false} tickLine={false}/>
                    <Tooltip content={<Tip pre=""/>}/>
                    <Bar dataKey="completed" name="Completed" fill={C.green} radius={[3,3,0,0]}/>
                    <Bar dataKey="pending" name="Pending" fill={C.accent} radius={[3,3,0,0]}/>
                    <Bar dataKey="cancelled" name="Cancelled" fill={C.red} radius={[3,3,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 18px"}}>
                <SHead title="Revenue by Market"/>
                <ResponsiveContainer width="100%" height={190}>
                  <BarChart data={revenueData} margin={{top:4,right:4,left:0,bottom:0}} barSize={12} barGap={3}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
                    <XAxis dataKey="w" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/>
                    <YAxis tick={{fill:C.muted,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={fmtK}/>
                    <Tooltip content={<Tip/>}/>
                    <Bar dataKey="dfw" name="DFW" fill={C.accent} radius={[3,3,0,0]}/>
                    <Bar dataKey="kc" name="KC" fill={C.gold} radius={[3,3,0,0]}/>
                    <Bar dataKey="socal" name="SoCal" fill={C.green} radius={[3,3,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ════ DRIVERS ════ */}
        {tab==="drivers"&&(
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10}}>
              {[
                {label:"Active Drivers",value:"5",sub:"+ Larry in office",color:C.accent},
                {label:"Fleet On-Time",value:"92%",sub:"30-day avg",color:C.green},
                {label:"Total Miles 8W",value:"16,900",sub:"revenue miles",color:C.gold},
                {label:"HOS Compliance",value:"89%",sub:"fleet avg",color:C.amber},
                {label:"Loads/Driver/Wk",value:"4.6",sub:"avg",color:C.accent},
                {label:"New Drivers",value:"1",sub:"Carl — Houston",color:C.green},
              ].map((k,i)=><KCard key={k.label} {...k} delay={i*50}/>)}
            </div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
              <div style={{padding:"14px 18px 10px",borderBottom:`1px solid ${C.border}`}}><SHead title="Driver Performance" sub="Current period"/></div>
              <div style={{overflowX:"auto"}}>
                <table>
                  <thead><tr style={{background:C.s2}}>
                    {["Driver","Market","On-Time","Miles","Loads","HOS","Status"].map(h=>(
                      <th key={h} style={{padding:"9px 14px",color:C.muted,fontSize:9,fontWeight:700,letterSpacing:0.9,textTransform:"uppercase",whiteSpace:"nowrap"}}>{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {driverRows.map((d,i)=>{
                      const otc = d.onTime>=95?C.green:d.onTime>=88?C.gold:C.red;
                      const sc = d.status==="active"?C.green:C.amber;
                      return (
                        <tr key={d.name} style={{borderBottom:`1px solid ${C.border}`,background:i%2===0?C.card:C.s1}}>
                          <td style={{padding:"11px 14px",fontWeight:700,color:C.text}}>{d.name}</td>
                          <td style={{padding:"11px 14px",color:C.muted}}>{d.market}</td>
                          <td style={{padding:"11px 14px"}}>
                            <div style={{display:"flex",alignItems:"center",gap:7}}>
                              <div style={{width:55,background:C.border,borderRadius:3,height:4}}><div style={{width:`${d.onTime}%`,background:otc,height:4,borderRadius:3}}/></div>
                              <span style={{color:otc,fontWeight:700,fontSize:12,fontFamily:"monospace"}}>{d.onTime}%</span>
                            </div>
                          </td>
                          <td style={{padding:"11px 14px",color:C.text,fontFamily:"monospace",fontSize:12}}>{d.miles.toLocaleString()}</td>
                          <td style={{padding:"11px 14px",color:C.text,fontFamily:"monospace",fontSize:12}}>{d.loads}</td>
                          <td style={{padding:"11px 14px"}}><span style={{color:d.hos>=90?C.green:d.hos>=80?C.gold:C.red,fontWeight:700,fontSize:12,fontFamily:"monospace"}}>{d.hos}%</span></td>
                          <td style={{padding:"11px 14px"}}><Pill label={d.status} color={sc}/></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {driverRows.find(d=>d.status==="warning")&&(
                <div style={{padding:"10px 14px",background:C.red+"10",borderTop:`1px solid ${C.red}22`,fontSize:12,color:C.red}}>⚠ James W. — 3 HOS violations in 30 days. Issue written warning before next dispatch.</div>
              )}
            </div>
          </div>
        )}

        {/* ════ FINANCE ════ */}
        {tab==="finance"&&(
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10}}>
              {[
                {label:"Revenue 8W",value:fmt$(totalRev),trend:12.4,color:C.accent},
                {label:"Fuel Spend 8W",value:fmt$(totalFuel),trend:-3.1,color:C.gold},
                {label:"AR Outstanding",value:fmt$(arTotal),sub:"all accounts",color:C.red},
                {label:"Critical AR",value:fmt$(arCritical),sub:"FedEx 97+ days",color:C.red},
                {label:"Rev/Mile Est.",value:"$3.12",sub:"blended",color:C.green},
                {label:"Avg Fuel $/Gal",value:"$3.84",trend:1.2,color:C.gold},
              ].map((k,i)=><KCard key={k.label} {...k} delay={i*50}/>)}
            </div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 18px"}}>
              <SHead title="Fuel Spend — 8 Weeks"/>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={fuelData} margin={{top:4,right:4,left:0,bottom:0}} barSize={22}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
                  <XAxis dataKey="w" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/>
                  <YAxis tick={{fill:C.muted,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={fmtK}/>
                  <Tooltip content={<Tip/>}/>
                  <Bar dataKey="spend" name="Fuel Spend" fill={C.gold} radius={[4,4,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
              <div style={{padding:"14px 18px 10px",borderBottom:`1px solid ${C.border}`}}><SHead title="AR Aging"/></div>
              <table>
                <thead><tr style={{background:C.s2}}>
                  {["Customer","Amount","Days","Status"].map(h=><th key={h} style={{padding:"9px 14px",color:C.muted,fontSize:9,fontWeight:700,letterSpacing:0.9,textTransform:"uppercase"}}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {arData.map((r,i)=>{
                    const sc=scAR(r.status);
                    return (
                      <tr key={r.name} style={{borderBottom:`1px solid ${C.border}`,background:i%2===0?C.card:C.s1}}>
                        <td style={{padding:"11px 14px",fontWeight:700,color:C.text}}>{r.name}</td>
                        <td style={{padding:"11px 14px",color:C.gold,fontWeight:700,fontFamily:"monospace"}}>{fmt$(r.amount)}</td>
                        <td style={{padding:"11px 14px"}}>
                          <div style={{display:"flex",alignItems:"center",gap:7}}>
                            <div style={{width:60,background:C.border,borderRadius:3,height:4}}><div style={{width:`${Math.min(r.days,100)}%`,background:sc,height:4,borderRadius:3}}/></div>
                            <span style={{color:sc,fontSize:12,fontFamily:"monospace"}}>{r.days}d</span>
                          </div>
                        </td>
                        <td style={{padding:"11px 14px"}}><Pill label={r.status} color={sc}/></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {arCritical>0&&<div style={{padding:"10px 14px",background:C.red+"10",borderTop:`1px solid ${C.red}22`,fontSize:12,color:C.red}}>⚠ {fmt$(arCritical)} from FedEx Freight is 97+ days. Legal review required — contact Kelsey.</div>}
            </div>
          </div>
        )}

        {/* ════ SALES & BD ════ */}
        {tab==="sales"&&(
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10}}>
              {[
                {label:"Pipeline Value",value:fmt$(pipTotal),color:C.accent,sub:"8 opportunities"},
                {label:"Direct Shipper %",value:"46%",trend:17,color:C.green,sub:"↑ from 29%"},
                {label:"Email Open Rate",value:"51%",color:C.gold,sub:"week 8"},
                {label:"Reply Rate",value:"14.9%",trend:4.2,color:C.accent},
                {label:"Active Revenue",value:fmt$(pipelineData.filter(d=>d.stage==="active").reduce((s,d)=>s+d.value,0)),trend:18.2,color:C.green},
                {label:"Avg Deal Size",value:fmt$(Math.round(pipTotal/pipelineData.length)),color:C.gold},
              ].map((k,i)=><KCard key={k.label} {...k} delay={i*50}/>)}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 18px"}}>
                <SHead title="Broker vs Direct Shipper" sub="Goal: 60% direct by Q4"/>
                <ResponsiveContainer width="100%" height={180}>
                  <AreaChart data={brokerVsDirect} margin={{top:4,right:4,left:0,bottom:0}}>
                    <defs>
                      <linearGradient id="gDirect" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.green} stopOpacity={0.3}/><stop offset="95%" stopColor={C.green} stopOpacity={0}/></linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
                    <XAxis dataKey="w" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/>
                    <YAxis tick={{fill:C.muted,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>`${v}%`}/>
                    <Tooltip formatter={v=>`${v}%`} contentStyle={{background:C.s2,border:`1px solid ${C.border}`,borderRadius:6,fontSize:11}}/>
                    <Area type="monotone" dataKey="broker" name="Broker" stroke={C.muted} fill="none" strokeWidth={1.5} strokeDasharray="4 4"/>
                    <Area type="monotone" dataKey="direct" name="Direct" stroke={C.green} fill="url(#gDirect)" strokeWidth={2.5}/>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 18px"}}>
                <SHead title="Outreach Performance"/>
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={outreachData} margin={{top:4,right:4,left:0,bottom:0}}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
                    <XAxis dataKey="w" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/>
                    <YAxis tick={{fill:C.muted,fontSize:9}} axisLine={false} tickLine={false}/>
                    <Tooltip contentStyle={{background:C.s2,border:`1px solid ${C.border}`,borderRadius:6,fontSize:11}}/>
                    <Line type="monotone" dataKey="sent" name="Sent" stroke={C.muted} strokeWidth={1.5} dot={false}/>
                    <Line type="monotone" dataKey="opened" name="Opened" stroke={C.accent} strokeWidth={2} dot={false}/>
                    <Line type="monotone" dataKey="replied" name="Replied" stroke={C.green} strokeWidth={2.5} dot={{r:3,fill:C.green}}/>
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
              <div style={{padding:"14px 18px 10px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <SHead title="Sales Pipeline"/><span style={{color:C.gold,fontFamily:"monospace",fontSize:13,fontWeight:700}}>{fmt$(pipTotal)}</span>
              </div>
              <div style={{overflowX:"auto"}}>
                <table>
                  <thead><tr style={{background:C.s2}}>
                    {["Prospect","Type","Lane","Stage","Value","Owner"].map(h=><th key={h} style={{padding:"9px 14px",color:C.muted,fontSize:9,fontWeight:700,letterSpacing:0.9,textTransform:"uppercase",whiteSpace:"nowrap"}}>{h}</th>)}
                  </tr></thead>
                  <tbody>
                    {pipelineData.map((d,i)=>(
                      <tr key={d.name} style={{borderBottom:`1px solid ${C.border}`,background:i%2===0?C.card:C.s1}}>
                        <td style={{padding:"10px 14px",fontWeight:700,color:C.text,whiteSpace:"nowrap"}}>{d.name}</td>
                        <td style={{padding:"10px 14px",color:C.muted}}>{d.type}</td>
                        <td style={{padding:"10px 14px",color:C.muted,whiteSpace:"nowrap"}}>{d.lane}</td>
                        <td style={{padding:"10px 14px"}}><Pill label={d.stage} color={scPipeline(d.stage)}/></td>
                        <td style={{padding:"10px 14px",color:C.gold,fontWeight:700,fontFamily:"monospace",whiteSpace:"nowrap"}}>{fmt$(d.value)}</td>
                        <td style={{padding:"10px 14px",color:C.muted}}>{d.owner}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ════ GOV READY ════ */}
        {tab==="gov"&&(
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10}}>
              {[
                {label:"Overall Readiness",value:`${govPct}%`,color:C.gold,sub:`${govRequirements.filter(r=>r.status==="complete").length}/${govRequirements.length} complete`},
                {label:"SAM.gov Status",value:"In Progress",color:C.accent,sub:"~2 weeks to active"},
                {label:"Bid Pipeline",value:fmt$(govBids.reduce((s,b)=>s+b.value,0)),color:C.gold,sub:"5 opportunities"},
                {label:"FMCSA Rating",value:"Satisfactory",color:C.green,sub:"Meets baseline"},
                {label:"Certs Needed",value:"2",color:C.amber,sub:"SBA 8(a) + DBE"},
                {label:"Largest Bid",value:"$520K",color:C.accent,sub:"DoD/DLA — KC"},
              ].map((k,i)=><KCard key={k.label} {...k} delay={i*50}/>)}
            </div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 18px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                <SHead title="Readiness Checklist" sub="Federal procurement requirements"/>
                <span style={{color:C.gold,fontWeight:800,fontSize:20,fontFamily:"monospace"}}>{govPct}%</span>
              </div>
              <div style={{background:C.border,borderRadius:5,height:7,marginBottom:16}}>
                <div style={{width:`${govPct}%`,background:`linear-gradient(90deg,${C.accent},${C.green})`,height:7,borderRadius:5}}/>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:7}}>
                {govRequirements.map((r,i)=>{
                  const sc=scSt(r.status);
                  const icon=r.status==="complete"?"✓":r.status==="in-progress"?"◑":r.status==="review"?"⚠":"○";
                  return (
                    <div key={i} style={{display:"flex",alignItems:"center",gap:11,padding:"10px 12px",background:C.s2,borderRadius:7,border:`1px solid ${C.border}`}}>
                      <span style={{color:sc,fontSize:13,width:16,flexShrink:0}}>{icon}</span>
                      <span style={{color:C.muted,fontSize:10,width:80,flexShrink:0}}>{r.category}</span>
                      <span style={{flex:1,color:C.text,fontSize:12}}>{r.item}</span>
                      <div style={{display:"flex",alignItems:"center",gap:7,flexShrink:0}}>
                        <div style={{width:55,background:C.border,borderRadius:3,height:4}}><div style={{width:`${r.pct}%`,background:sc,height:4,borderRadius:3}}/></div>
                        <span style={{color:sc,fontSize:11,fontWeight:700,fontFamily:"monospace",minWidth:26}}>{r.pct}%</span>
                      </div>
                      <Pill label={r.status} color={sc}/>
                      <span style={{color:C.muted,fontSize:10,minWidth:70,textAlign:"right"}}>{r.owner}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
              <div style={{padding:"14px 18px 10px",borderBottom:`1px solid ${C.border}`}}><SHead title="Government Bid Pipeline"/></div>
              <div style={{overflowX:"auto"}}>
                <table>
                  <thead><tr style={{background:C.s2}}>
                    {["Agency","Opportunity","Est. Value","Stage"].map(h=><th key={h} style={{padding:"9px 14px",color:C.muted,fontSize:9,fontWeight:700,letterSpacing:0.9,textTransform:"uppercase",whiteSpace:"nowrap"}}>{h}</th>)}
                  </tr></thead>
                  <tbody>
                    {govBids.map((b,i)=>(
                      <tr key={i} style={{borderBottom:`1px solid ${C.border}`,background:i%2===0?C.card:C.s1}}>
                        <td style={{padding:"10px 14px",fontWeight:700,color:C.accent,whiteSpace:"nowrap"}}>{b.agency}</td>
                        <td style={{padding:"10px 14px",color:C.text}}>{b.title}</td>
                        <td style={{padding:"10px 14px",color:C.gold,fontWeight:700,fontFamily:"monospace",whiteSpace:"nowrap"}}>{fmt$(b.value)}</td>
                        <td style={{padding:"10px 14px"}}><Pill label={b.stage} color={scBid(b.stage)}/></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{padding:"10px 14px",background:C.accent+"10",borderTop:`1px solid ${C.accent}22`,fontSize:12,color:C.accent}}>◉ SAM.gov must be active before submitting any bid. Complete within 2 weeks.</div>
            </div>
          </div>
        )}

        {/* ════ FLEET ════ */}
        {tab==="fleet"&&(
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10}}>
              {[
                {label:"Fleet Availability",value:"94%",sub:"target 98%",color:C.gold},
                {label:"Units Available",value:`${fleet.filter(f=>f.status==="available").length}`,sub:"of "+fleet.length,color:C.green},
                {label:"In Shop",value:`${fleet.filter(f=>f.status==="in-shop").length}`,sub:"active repair",color:C.gold},
                {label:"Out of Service",value:`${fleet.filter(f=>f.status==="out-of-service").length}`,sub:"awaiting parts",color:C.red},
                {label:"PMs Overdue",value:`${fleet.filter(f=>f.priority==="high"&&f.status!=="available").length}`,sub:"high priority",color:C.red},
                {label:"Open Work Orders",value:"3",sub:"target <5",color:C.green},
              ].map((k,i)=><KCard key={k.label} {...k} delay={i*50}/>)}
            </div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 18px"}}>
              <SHead title="Fleet Status Board" sub="Managed in Fleetrock — operational view"/>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {fleet.map((u,i)=>{
                  const sc=u.status==="available"?C.green:u.status==="in-shop"?C.gold:C.red;
                  const pc=u.priority==="high"?C.red:u.priority==="medium"?C.gold:C.muted;
                  return (
                    <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 14px",background:C.s2,border:`1px solid ${u.status==="out-of-service"?C.red+"44":C.border}`,borderRadius:8,flexWrap:"wrap"}}>
                      <span style={{fontSize:20,flexShrink:0}}>{u.type==="Semi"?"🚛":"🚚"}</span>
                      <div style={{flex:1,minWidth:100}}>
                        <div style={{color:C.text,fontWeight:700,fontSize:13}}>{u.unit}</div>
                        <div style={{color:C.muted,fontSize:11,marginTop:2}}>{u.issue}</div>
                      </div>
                      <div style={{textAlign:"center",minWidth:75}}>
                        <div style={{color:C.muted,fontSize:9,textTransform:"uppercase",letterSpacing:0.8}}>Next PM</div>
                        <div style={{color:C.text,fontSize:12,fontWeight:700,marginTop:2}}>{u.pm}</div>
                      </div>
                      <div style={{display:"flex",gap:6}}>
                        <Pill label={u.priority} color={pc}/>
                        <Pill label={u.status} color={sc}/>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{marginTop:10,padding:"10px 12px",background:C.jonathan+"10",border:`1px solid ${C.jonathan}33`,borderRadius:7,fontSize:12,color:C.jonathan}}>
                ◉ Full PM schedules, work orders, and service history live in <strong>Fleetrock</strong>.
              </div>
            </div>
          </div>
        )}

        {/* ════ TEAM ════ */}
        {tab==="team"&&(
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10}}>
              {[
                {label:"Team Members",value:"6",sub:"core profiles",color:C.accent},
                {label:"KPIs On Target",value:"14/24",sub:"58% passing",color:C.gold},
                {label:"Critical Actions",value:"3",sub:"immediate attention",color:C.red},
                {label:"Future Director",value:"Aaralyn",sub:"Phase 1 active",color:C.aaralyn},
              ].map((k,i)=><KCard key={k.label} {...k} delay={i*50}/>)}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(340px,1fr))",gap:14}}>
              {teamMembers.map(m=><TeamCard key={m.id} member={m} onExpand={setExpandedMember}/>)}
            </div>
          </div>
        )}

        {/* ════ HR ════ */}
        {tab==="hr"&&(
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10}}>
              {[
                {label:"Total Headcount",value:"10",sub:"active + trainee",color:C.kelsey},
                {label:"HR Docs Complete",value:"7/10",sub:"3 in progress",color:C.gold},
                {label:"Payroll On-Time",value:"100%",color:C.green},
                {label:"AR Collection",value:"82%",sub:"target 95%+",color:C.red},
              ].map((k,i)=><KCard key={k.label} {...k} delay={i*50}/>)}
            </div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
              <div style={{padding:"14px 18px 10px",borderBottom:`1px solid ${C.border}`}}><SHead title="Headcount Roster" sub="All active team members — managed by Kelsey"/></div>
              <div style={{display:"flex",flexDirection:"column",gap:0}}>
                {hrRoster.map((p,i)=>{
                  const dc=p.docs==="Complete"?C.green:C.gold;
                  return (
                    <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 18px",borderBottom:`1px solid ${C.border}`,background:i%2===0?C.card:C.s1,flexWrap:"wrap"}}>
                      <div style={{width:34,height:34,borderRadius:8,background:C.kelsey+"22",display:"flex",alignItems:"center",justifyContent:"center",color:C.kelsey,fontWeight:800,fontSize:12,flexShrink:0}}>
                        {p.name.split(" ")[0].slice(0,2).toUpperCase()}
                      </div>
                      <div style={{flex:1,minWidth:130}}>
                        <div style={{color:C.text,fontWeight:700,fontSize:13}}>{p.name}</div>
                        <div style={{color:C.muted,fontSize:11,marginTop:1}}>{p.role}</div>
                      </div>
                      <div style={{color:C.muted,fontSize:11,minWidth:70}}>{p.since}</div>
                      <div style={{display:"flex",gap:6}}>
                        <Pill label="active" color={C.green}/>
                        <Pill label={p.docs} color={dc}/>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{padding:"10px 16px",background:C.kelsey+"10",borderTop:`1px solid ${C.kelsey}22`,fontSize:12,color:C.kelsey}}>
                ⚠ Larry, Aaralyn, and Carl have HR docs in progress — complete before end of month.
              </div>
            </div>
          </div>
        )}

        {/* ════ COMPLIANCE ════ */}
        {tab==="compliance"&&(
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10}}>
              {[
                {label:"Overall Score",value:"84%",color:C.gold,sub:"4 items need attention"},
                {label:"DOT Status",value:"Active",color:C.green,sub:"No violations"},
                {label:"FMCSA Rating",value:"Satisfactory",color:C.green},
                {label:"HOS Violations",value:"3",color:C.amber,sub:"30-day window"},
                {label:"IFTA Q1",value:"Pending",color:C.amber,sub:"Zero paid gallons risk"},
                {label:"Gov Readiness",value:`${govPct}%`,color:C.accent,sub:"SAM.gov in progress"},
              ].map((k,i)=><KCard key={k.label} {...k} delay={i*50}/>)}
            </div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 18px"}}>
              <SHead title="Compliance Checklist"/>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {complianceItems.map((item,i)=>{
                  const sc=item.status==="pass"?C.green:item.status==="warning"?C.amber:C.accent;
                  const icon=item.status==="pass"?"✓":item.status==="warning"?"⚠":"◉";
                  return (
                    <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 13px",background:C.s2,borderRadius:7,border:`1px solid ${C.border}`}}>
                      <span style={{color:sc,fontSize:14,width:18}}>{icon}</span>
                      <span style={{flex:1,color:C.text,fontSize:12}}>{item.label}</span>
                      <div style={{display:"flex",alignItems:"center",gap:8}}>
                        <div style={{width:70,background:C.border,borderRadius:3,height:4}}><div style={{width:`${item.pct}%`,background:sc,height:4,borderRadius:3}}/></div>
                        <span style={{color:sc,fontSize:11,fontWeight:700,fontFamily:"monospace",minWidth:26}}>{item.pct}%</span>
                      </div>
                      <Pill label={item.status} color={sc}/>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 18px"}}>
              <SHead title="Action Items" sub="Immediate attention required"/>
              {[
                {p:"HIGH",c:C.red,o:"Kelsey",t:"IFTA Q1 — zero tax-paid gallons. Review Comdata records. File immediately."},
                {p:"HIGH",c:C.red,o:"JJ / MJ",t:"James W. — 3 HOS violations in 30 days. Written warning before next dispatch."},
                {p:"MEDIUM",c:C.amber,o:"Larry / MJ",t:"Complete SAM.gov registration. Target: 2 weeks. Unlocks all gov opportunities."},
                {p:"MEDIUM",c:C.amber,o:"Kelsey",t:"FedEx Freight AR ($84,200 / 97d). Escalate to legal review if no response this week."},
                {p:"LOW",c:C.accent,o:"Branden",t:"ELD compliance gap (96%). Identify events and coach affected drivers."},
              ].map((item,i)=>(
                <div key={i} style={{display:"flex",gap:10,padding:"11px 0",borderBottom:i<4?`1px solid ${C.border}`:"none"}}>
                  <Pill label={item.p} color={item.c}/>
                  <div style={{flex:1}}>
                    <div style={{color:C.text,fontSize:12,lineHeight:1.55}}>{item.t}</div>
                    <div style={{color:C.muted,fontSize:10,marginTop:3}}>Owner: {item.o}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Team Modal */}
      {expandedMember&&<TeamModal member={expandedMember} onClose={()=>setExpandedMember(null)}/>}
    </div>
  );
}
