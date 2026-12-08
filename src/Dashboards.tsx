import { useId, useState } from 'react';
import { Activity, Box, Boxes, CalendarDays, ChevronRight, Download, LayoutGrid, RotateCw } from 'lucide-react';
import { IsoBlock } from './PlantArt';

const views = [
  { name:'Plant Operations', sections:['Overview','Production','Maintenance','Quality & safety'], labels:['Line availability','OEE','Open actions'], values:[['96.4%','82.6%','14'],['94.1%','79.2%','18'],['97.2%','85.4%','9']], chart:'Production trend', rows:['SMS-2','SMS-3','Maintenance'] },
  { name:'Production Planner', sections:['Schedule','Billet & slab','Allocation','Planning'], labels:['Planned runs','Allocated batches','Pending batches'], values:[['24','18','6'],['20','16','4'],['28','21','7']], chart:'Production schedule', rows:['Plate','Rail','SPM'] },
  { name:'PGP Operations', sections:['Overview','Shift logs','Historical records','Reports'], labels:['Gas flow','EAF cycles','Log entries'], values:[['840 Nm³/h','12','26'],['780 Nm³/h','10','22'],['910 Nm³/h','14','30']], chart:'Gas flow trend', rows:['Gas plant','EAF','Shift handover'] },
];
const shifts = ['Shift A','Shift B','Shift C'];
const waves = [[62,66,54,64,47,52,35,44,27,33,19],[68,54,60,43,54,29,36,40,22,31,27],[70,69,55,61,45,38,49,32,38,20,12]];

const stacks = [
  {id:'CD-01',bay:'CD',x:20,y:25,h:4, grade:'IS 2062',weight:18},
  {id:'CD-02',bay:'CD',x:66,y:25,h:6, grade:'S355',weight:28},
  {id:'CD-03',bay:'CD',x:113,y:25,h:3, grade:'IS 2062',weight:12},
  {id:'CD-04',bay:'CD',x:160,y:25,h:5, grade:'S355',weight:22},
  {id:'DE-01',bay:'DE',x:20,y:89,h:3, grade:'S355',weight:14},
  {id:'DE-02',bay:'DE',x:66,y:89,h:5, grade:'IS 2062',weight:24},
  {id:'DE-03',bay:'DE',x:113,y:89,h:7, grade:'S355',weight:32},
  {id:'DE-04',bay:'DE',x:160,y:89,h:4, grade:'IS 2062',weight:17},
];

function Yard({compact}: {compact:boolean}) {
  const [mode,setMode] = useState('3D');
  const [bay,setBay] = useState('All bays');
  const [flipped,setFlipped] = useState(false);
  const [selected,setSelected] = useState('CD-02');
  const visible = stacks.filter(s => bay === 'All bays' || s.bay === bay);
  const active = visible.find(s => s.id === selected) ?? visible[0];
  const project = (x:number,y:number,z:number):[number,number] => flipped ? [245+((210-x)-(145-y))*1.55,37+((210-x)+(145-y))*.67-z] : [193+(x-y)*1.55,45+(x+y)*.67-z];
  const ordered = [...visible].sort((a,b) => (a.x+a.y-b.x-b.y)*(flipped?-1:1));
  return <div className="yard-body">
    {!compact && <div className="demo-tools">
      <div className="segmented" aria-label="Display mode">{['3D','2D'].map(m => <button key={m} aria-pressed={mode===m} onClick={()=>setMode(m)}>{m} view</button>)}</div>
      <label>Bay <select value={bay} onChange={e=>setBay(e.target.value)}>{['All bays','CD','DE'].map(b=><option key={b}>{b}</option>)}</select></label>
      <button className="tool-button" disabled={mode==='2D'} onClick={()=>setFlipped(!flipped)}><RotateCw size={16}/> Rotate</button>
    </div>}
    <div className="yard-stage">
      <svg viewBox="0 0 540 305" role="img" aria-label={`${mode} yard display for ${bay}, with ${visible.length} material stacks`}>
        {mode==='3D' ? <>
          <IsoBlock x={0} y={0} z={-10} w={210} d={145} h={10} project={project} colors={['#122749','#0c1932','#14294d']}/>
          {[13,57,101,145,189].map(x => <line key={x} x1={project(x,0,0)[0]} y1={project(x,0,0)[1]} x2={project(x,145,0)[0]} y2={project(x,145,0)[1]} stroke="#284878"/>)}
          {[16,62,74,124].map(y => <line key={y} x1={project(0,y,0)[0]} y1={project(0,y,0)[1]} x2={project(210,y,0)[0]} y2={project(210,y,0)[1]} stroke={y===74?'#69b8ff':'#36588a'} strokeDasharray={y===74?'7 6':undefined}/>)}
          {ordered.map(s => <g key={s.id}>{Array.from({length:s.h},(_,i)=><IsoBlock key={i} x={s.x} y={s.y} z={i*5} w={32} d={24} h={4} project={project} colors={s.id===active.id ? ['#50b2f3','#135883','#287cb4'] : s.bay==='CD' ? ['#2d5fd1','#173271','#23458c'] : ['#1e777f','#10444f','#155765']} stroke={s.id===active.id?'#a1dcff':'#4b87cb'}/>)}</g>)}
          {['CD','DE'].map((key,i)=>{const [x,y]=project(198,i===0?40:106,3);return <text key={key} x={x} y={y} textAnchor="middle" fill="#d4e6ff" fontSize="14" fontFamily="monospace">{key}</text>;})}
        </> : <>
          <rect x="47" y="35" width="446" height="233" rx="8" fill="#102442" stroke="#41699f"/>
          <path d="M48 151h444" stroke="#69b8ff" strokeDasharray="8 6"/>
          {visible.map(s=><g key={s.id}><rect x={27+s.x*2.25} y={17+s.y*1.91} width="76" height="48" rx="5" fill={s.id===active.id?'#236cb0':s.bay==='CD'?'#254791':'#175761'} stroke={s.id===active.id?'#a1dcff':'#4b87cb'}/><text x={65+s.x*2.25} y={46+s.y*1.91} textAnchor="middle" fill="#e4efff" fontSize="14">{s.id}</text></g>)}
        </>}
      </svg>
    </div>
    {!compact && <div className="yard-info"><label>Material stack <select value={active.id} onChange={e=>setSelected(e.target.value)}>{visible.map(s=><option key={s.id}>{s.id}</option>)}</select></label><div aria-live="polite"><strong>{active.id}</strong> · {active.grade} · {active.h} plates · {active.weight} t</div></div>}
  </div>;
}

export default function Dashboard({index, compact=false}: {index:number;compact?:boolean}) {
  const [shift,setShift]=useState(0);
  const [panel,setPanel]=useState(0);
  const id=useId();
  const view=views[index];
  const chart=waves[(shift+panel)%3].map((v,i)=>`${i*35},${v}`).join(' ');
  function download() {
    const blob=new Blob([`Shift,${view.labels.join(',')}\n${shifts[shift]},${view.values[shift].join(',')}\n`],{type:'text/csv'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a'); a.href=url; a.download='pgp-demo.csv'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <div className={`dashboard ${compact?'dashboard-compact':''}`} aria-hidden={compact||undefined}>
    <div className="dash-chrome"><span className="dash-lights"><i/><i/><i/></span><span>{view?.name ?? 'Plate Yard / Spatial Inventory'}</span><span className="dash-demo">DEMO DATA</span></div>
    {index===3 ? <Yard compact={compact}/> : <div className="dash-layout">
      <div className="dash-rail"><div className="dash-brand"><Boxes size={16}/> {view.name}</div>{view.sections.map((s,i)=>compact?<div className={`dash-tab ${i===0?'dash-active':''}`} key={s}><LayoutGrid size={13}/>{s}</div>:<button key={s} className={`dash-tab ${i===panel?'dash-active':''}`} aria-pressed={i===panel} onClick={()=>setPanel(i)}><LayoutGrid size={14}/>{s}</button>)}</div>
      <div className="dash-main">
        <div className="dash-heading"><strong>{index===1 && panel===0?'Planning overview':view.sections[panel]}</strong>{compact?<span className="dash-shift"><CalendarDays size={13}/> Shift A</span>:<div className="dash-actions"><label><span className="sr-only">Shift</span><select value={shift} onChange={e=>setShift(Number(e.target.value))}>{shifts.map((s,i)=><option key={s} value={i}>{s}</option>)}</select></label>{index===2 && <button onClick={download} className="tool-button"><Download size={16}/> CSV</button>}</div>}</div>
        <div className="dash-metrics">{view.labels.map((l,i)=><div key={l}><span>{l}</span><strong>{view.values[shift][i]}</strong></div>)}</div>
        <div className="dash-chart"><div><Activity size={15}/>{panel===0?view.chart:`${view.sections[panel]} activity`}</div>
          {index===1 ? <div className="schedule">{view.rows.map((row,i)=><div key={row}><span>{row}</span><div><i style={{marginLeft:`${i*16+shift*6}%`,width:`${59-i*9+panel*4}%`}}/></div></div>)}</div> :
          <svg viewBox="0 0 350 92" preserveAspectRatio="none" role="img" aria-label={`Illustrative ${shifts[shift]} ${panel===0?view.chart:view.sections[panel]+' activity'}`}><defs><linearGradient id={id} x2="0" y2="1"><stop stopColor="#388eff" stopOpacity=".34"/><stop offset="1" stopColor="#388eff" stopOpacity="0"/></linearGradient></defs>{[19,40,61,82].map(y=><line key={y} x1="0" x2="350" y1={y} y2={y} stroke="#22334f" strokeDasharray="4 4"/>)}<polygon points={`0,92 ${chart} 350,92`} fill={`url(#${id})`}/><polyline points={chart} stroke="#639fff" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke"/></svg>}
        </div>
        {!compact && <div className="dash-rows">{view.rows.map((r,i)=><div key={r}><span><ChevronRight size={14}/>{r}</span><span>{['In progress','Scheduled','Logged'][(i+shift+panel)%3]}</span></div>)}</div>}
      </div>
    </div>}
  </div>;
}
