type Point = [number, number, number];
type Projector = (x: number, y: number, z: number) => [number, number];
const iso: Projector = (x, y, z) => [301 + (x - y) * 1.16, 168 + (x + y) * .53 - z];
const coords = (points: Point[], project: Projector = iso) => points.map(p => project(...p).join(',')).join(' ');

export function IsoBlock({ x, y, z = 0, w, d, h, project = iso, colors = ['#122b53', '#0c1935', '#142b51'], stroke = '#477bd0' }: {
  x: number; y: number; z?: number; w: number; d: number; h: number; project?: Projector; colors?: string[]; stroke?: string;
}) {
  const a: Point = [x, y, z+h], b: Point = [x+w, y, z+h], c: Point = [x+w, y+d, z+h], e: Point = [x, y+d, z+h];
  return <g stroke={stroke} strokeWidth=".85" strokeLinejoin="round">
    <polygon points={coords([b,c,[x+w,y+d,z],[x+w,y,z]], project)} fill={colors[1]} />
    <polygon points={coords([e,c,[x+w,y+d,z],[x,y+d,z]], project)} fill={colors[2]} />
    <polygon points={coords([a,b,c,e], project)} fill={colors[0]} />
  </g>;
}

function Trace({points, color = '#3973c3', width = 1, dash}: {points: Point[]; color?:string; width?:number; dash?:string}) {
  return <polyline points={coords(points)} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinejoin="round" />;
}

function Tank({x,y,z,h,r,bright=false}: {x:number;y:number;z:number;h:number;r:number;bright?:boolean}) {
  const [cx,cy] = iso(x,y,z+h);
  const edge = bright ? '#61c7ff' : '#5184d8';
  return <g stroke={edge} strokeWidth=".95">
    <path d={`M${cx-r},${cy} v${h} a${r},${r*.45} 0 0 0 ${2*r},0 v${-h}Z`} fill="url(#plant-cylinder)"/>
    <ellipse cx={cx} cy={cy} rx={r} ry={r*.45} fill="#173465"/>
    <ellipse cx={cx} cy={cy} rx={r*.73} ry={r*.32} fill={bright ? '#153962' : '#0d2349'}/>
    {h > 30 && [.22,.71,.85].map(t => <path key={t} d={`M${cx-r},${cy+h*t} a${r},${r*.45} 0 0 0 ${2*r},0`} fill="none" opacity=".8"/>)}
  </g>;
}

export default function PlantArt() {
  return <div className="plant-art" aria-hidden="true">
    <svg viewBox="0 0 580 442" fill="none">
      <defs>
        <radialGradient id="plant-halo"><stop stopColor="#153e90" stopOpacity=".53"/><stop offset="1" stopColor="#101d46" stopOpacity="0"/></radialGradient>
        <linearGradient id="plant-cylinder"><stop stopColor="#1c4785"/><stop offset=".55" stopColor="#133166"/><stop offset="1" stopColor="#091735"/></linearGradient>
        <linearGradient id="plant-ground" x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#13264d"/><stop offset="1" stopColor="#0a1530"/></linearGradient>
        <pattern id="plant-grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" stroke="#6592ed" strokeOpacity=".14" strokeWidth="1"/></pattern>
        <radialGradient id="grid-fade"><stop offset=".22" stopColor="white"/><stop offset=".9" stopColor="black"/></radialGradient>
        <mask id="plant-mask"><ellipse cx="304" cy="223" rx="307" ry="221" fill="url(#grid-fade)"/></mask>
      </defs>
      <ellipse cx="306" cy="227" rx="285" ry="210" fill="url(#plant-halo)"/>
      <rect x="0" y="0" width="580" height="442" fill="url(#plant-grid)" mask="url(#plant-mask)"/>
      <Trace points={[[-21,-17,0],[234,-17,0],[234,207,0],[-21,207,0],[-21,-17,0]]} color="#244779" dash="4 6"/>
      <Trace points={[[-30,38,0],[-30,223,0],[186,223,0]]} color="#1f3763"/>
      <IsoBlock x={0} y={0} w={216} d={189} h={8} colors={['url(#plant-ground)','#0c1833','#102044']} stroke="#3d69ae"/>
      {[15,35,55,75,95,115,135,155,175,195].map(i => <Trace key={i} points={[[i,2,8],[i,187,8]]} color="#203c69"/>)}
      {[15,35,55,75,95,115,135,155,175].map(i => <Trace key={i} points={[[2,i,8],[214,i,8]]} color="#203c69"/>)}
      <Trace points={[[7,168,9],[142,168,9],[142,180,9],[207,180,9],[207,36,9]]} color="#4e8eff" width={1.5}/>
      <Trace points={[[4,161,9],[129,161,9],[129,84,9],[195,84,9]]} color="#223e72" width={2}/>
      <Trace points={[[19,175,9],[110,175,9]]} color="#4d6a9d" dash="7 5"/>
      <IsoBlock x={158} y={13} z={8} w={43} d={55} h={17} />
      <Tank x={178} y={27} z={25} h={31} r={13}/>
      <Tank x={179} y={49} z={25} h={28} r={12}/>
      <IsoBlock x={38} y={12} z={8} w={111} d={71} h={54} colors={['#183964','#0d234a','#112b55']} />
      <IsoBlock x={47} y={19} z={62} w={91} d={51} h={12} colors={['#183b6b','#10264c','#152e56']}/>
      {[52,64,76,88,100,112,124,136].map(i => <g key={i}><Trace points={[[i,21,74],[i,67,74]]} color="#30588b"/><Trace points={[[i,83,13],[i,83,60]]} color="#3f63a0"/><Trace points={[[i+2,83.2,48],[i+9,83.2,48]]} color="#71b6ff" width={2.4}/></g>)}
      <Trace points={[[39,83.2,35],[149,83.2,35]]} color="#4a75b7" />
      {[23,35,47,59,71].map(i => <Trace key={i} points={[[149, i,60],[149,i,12]]} color="#2f5187"/>)}
      <Tank x={70} y={38} z={74} h={73} r={9} bright/>
      <Tank x={91} y={36} z={74} h={87} r={8} bright/>
      <Tank x={111} y={34} z={74} h={63} r={7}/>
      <IsoBlock x={14} y={88} z={8} w={101} d={54} h={29} colors={['#122d5b','#10234d','#132d59']} />
      <IsoBlock x={22} y={96} z={37} w={77} d={32} h={7} />
      {[26,38,50,62,74,86,98].map(i => <g key={i}><Trace points={[[i,98,44],[i,126,44]]} color="#3a679e"/><Trace points={[[i,142.2,25],[i+7,142.2,25]]} color="#589bf3" width={3}/><Trace points={[[i,142.2,11],[i,142.2,35]]} color="#2e548a"/></g>)}
      <IsoBlock x={127} y={95} z={8} w={64} d={58} h={39} colors={['#163461','#13274f','#11274c']}/>
      {[133,145,157,169,181].map(i => <g key={i}><Trace points={[[i,99,47],[i,150,47]]} color="#345d92"/><Trace points={[[i,153.2,23],[i,153.2,40],[i+7,153.2,40],[i+7,153.2,23],[i,153.2,23]]} color="#4989d7"/></g>)}
      <Tank x={151} y={114} z={47} h={13} r={13}/>
      <Tank x={173} y={114} z={47} h={13} r={13} bright/>
      <Trace points={[[37,62,41],[29,62,41],[29,111,41],[118,111,41],[118,110,53],[146,110,53]]} color="#68bfff" width={2.5}/>
      <Trace points={[[36,66,46],[25,66,46],[25,118,46],[91,118,46]]} color="#4b83cb" width={1.8}/>
      <Trace points={[[187,52,30],[201,52,30],[201,134,30],[190,134,30]]} color="#59aaff" width={2}/>
      {[0,1,2].map(i => <IsoBlock key={i} x={28 + i*20} y={151} z={8} w={14} d={10} h={5} colors={['#234581','#0f2959','#163a6d']}/>)}
      {[[7,168,9],[207,180,9],[207,36,9],[109,175,9],[6,7,9],[142,168,9]].map(([x,y,z]) => { const [cx,cy] = iso(x,y,z); return <g key={`${x}-${y}`}><circle cx={cx} cy={cy} r="6" fill="#448dff" opacity=".22"/><circle cx={cx} cy={cy} r="2.5" fill="#80d0ff"/></g>; })}
      {[{x:30,y:180,w:124,k:'01',t:'PRODUCTION',line:'154,194 177,194 220,218'}, {x:396,y:92,w:136,k:'02',t:'PLANT MONITOR',line:'396,106 369,106 342,134'}, {x:394,y:356,w:145,k:'03',t:'MATERIAL FLOW',line:'394,370 370,370 350,349'}].map(label => <g key={label.k}>
        <polyline points={label.line} stroke="#5589d8" strokeWidth="1" />
        <circle cx={label.line.split(' ').at(-1)?.split(',')[0]} cy={label.line.split(' ').at(-1)?.split(',')[1]} r="2.4" fill="#78bfff"/>
        <rect x={label.x} y={label.y} width={label.w} height="28" rx="4" fill="#0c1730" stroke="#35588d"/>
        <text x={label.x+9} y={label.y+18} fill="#77b4ff" fontSize="10" fontFamily="'IBM Plex Mono',monospace">{label.k}</text>
        <text x={label.x+31} y={label.y+18} fill="#c0d5f5" fontSize="10" letterSpacing=".55" fontFamily="'IBM Plex Mono',monospace">{label.t}</text>
      </g>)}
      <path d="M57 300h10m-5-5v10m441-60h10m-5-5v10m-392 104h10m-5-5v10m360-213h10m-5-5v10" stroke="#517ec2" opacity=".65"/>
    </svg>
    <div className="art-caption mono"><span><i/> INDUSTRIAL SYSTEMS</span><span>FIG. 01 / ISOMETRIC</span></div>
  </div>;
}
