import { useId, useState } from 'react';
import { Activity, Boxes, CalendarDays, ChevronRight, Download, LayoutGrid } from 'lucide-react';

const views = [
  { name:'Plant Operations', sections:['Overview','Production','Maintenance','Quality & safety'], labels:['Line availability','OEE','Open actions'], values:[['96.4%','82.6%','14'],['94.1%','79.2%','18'],['97.2%','85.4%','9']], chart:'Production trend', rows:['SMS-2','SMS-3','Maintenance'] },
  { name:'Production Planner', sections:['Schedule','Billet & slab','Allocation','Planning'], labels:['Planned runs','Allocated batches','Pending batches'], values:[['24','18','6'],['20','16','4'],['28','21','7']], chart:'Production schedule', rows:['Plate','Rail','SPM'] },
  { name:'PGP Operations', sections:['Overview','Shift logs','Historical records','Reports'], labels:['Gas flow','EAF cycles','Log entries'], values:[['840 Nm³/h','12','26'],['780 Nm³/h','10','22'],['910 Nm³/h','14','30']], chart:'Gas flow trend', rows:['Gas plant','EAF','Shift handover'] },
];
const shifts = ['Shift A','Shift B','Shift C'];
const waves = [[62,66,54,64,47,52,35,44,27,33,19],[68,54,60,43,54,29,36,40,22,31,27],[70,69,55,61,45,38,49,32,38,20,12]];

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
    <div className="dash-chrome"><span className="dash-lights"><i/><i/><i/></span><span>{view.name}</span><span className="dash-demo">DEMO DATA</span></div>
    <div className="dash-layout">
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
    </div>
  </div>;
}
