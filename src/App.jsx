import { useState, useRef } from "react";

/* ── TOKENS ─────────────────────────────────────────────────────────────── */
const C = {
  black:   "#0a0a0a",
  white:   "#f4f4f0",
  yellow:  "#e8ff00",
  red:     "#ff2d2d",
  blue:    "#00aaff",
  green:   "#00e676",
  border:  "#0a0a0a",
  gray:    "#1e1e1e",
  gray2:   "#2e2e2e",
  muted:   "#888",
  faint:   "#ddd",
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;600;700&family=IBM+Plex+Sans:wght@300;400;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{background:${C.white};font-family:'IBM Plex Sans',monospace;}
input,select,textarea{font-family:'IBM Plex Mono',monospace;background:${C.white};border:2px solid ${C.black};padding:8px 12px;font-size:13px;color:${C.black};outline:none;width:100%;border-radius:0;}
input:focus,select:focus,textarea:focus{background:${C.yellow};border-color:${C.black};}
select option{background:${C.white};}
@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
`;

/* ── DATA ───────────────────────────────────────────────────────────────── */
const EXERCISE_BANK = {
  Strength:["Bench Press","Squat","Deadlift","Pull-Ups","OHP","Barbell Row","Dips","Bulgarian Split Squat"],
  Cardio:  ["Running","Cycling","Jump Rope","Swimming","Rowing Machine","Stair Climber"],
  HIIT:    ["Burpees","Mountain Climbers","Box Jumps","KB Swings","Sprint Intervals","Battle Ropes"],
  Yoga:    ["Sun Salutation","Warrior Flow","Hip Opener","Yin Sequence","Breathwork"],
  Mobility:["Foam Rolling","PNF Stretch","Band Work","Dynamic Warmup","Joint Mobility"],
};

const INIT_LOGS = [
  {id:1,date:"2025-05-16",type:"Strength",name:"PUSH A",     dur:55,kcal:420,exercises:[{n:"Bench Press",s:4,r:8,kg:80},{n:"OHP",s:3,r:10,kg:50},{n:"Dips",s:3,r:12,kg:0}]},
  {id:2,date:"2025-05-14",type:"Cardio",  name:"ZONE 2 RUN",  dur:38,kcal:330,exercises:[{n:"Running",s:1,r:1,kg:0}]},
  {id:3,date:"2025-05-12",type:"Strength",name:"LEG DAY",     dur:72,kcal:540,exercises:[{n:"Squat",s:5,r:5,kg:105},{n:"Deadlift",s:4,r:5,kg:120},{n:"Bulgarian Split Squat",s:3,r:10,kg:25}]},
  {id:4,date:"2025-05-10",type:"HIIT",    name:"METABOLIC",   dur:25,kcal:360,exercises:[{n:"Burpees",s:5,r:15,kg:0},{n:"Mountain Climbers",s:4,r:20,kg:0}]},
  {id:5,date:"2025-05-08",type:"Cardio",  name:"INTERVALS",   dur:30,kcal:290,exercises:[{n:"Sprint Intervals",s:8,r:1,kg:0}]},
  {id:6,date:"2025-05-06",type:"Strength",name:"PULL B",      dur:60,kcal:450,exercises:[{n:"Deadlift",s:4,r:6,kg:115},{n:"Barbell Row",s:4,r:8,kg:75},{n:"Pull-Ups",s:4,r:8,kg:0}]},
];

const WEIGHT_DATA = [78.4,78.0,77.5,77.1,76.8,76.3,75.9,75.5,75.1,74.8,74.4,74.0];
const WEEK_ACTS   = [2,5,0,7,4,6,3];
const STRENGTH_PRG = {
  "SQUAT":    [80,85,90,95,100,102,105],
  "DEADLIFT": [100,105,110,115,120,120,122],
  "BENCH":    [60,65,70,72,75,77,80],
};

const DIET = {
  "BULK": {kcal:2900,p:180,c:330,f:80,meals:[
    {time:"07:00",name:"BREAKFAST",items:["Oats 100g + banana","4 whole eggs","Full-fat milk 300ml"],kcal:660},
    {time:"10:30",name:"PRE-WORKOUT",items:["Whey 40g + water","Rice cake × 2","Apple"],kcal:400},
    {time:"13:00",name:"LUNCH",items:["Chicken breast 220g","Basmati rice 160g","Stir-fry greens"],kcal:720},
    {time:"16:30",name:"POST-WORKOUT",items:["Banana + whey shake","Handful dates"],kcal:430},
    {time:"19:30",name:"DINNER",items:["Salmon 200g","Sweet potato 200g","Broccoli + EVOO"],kcal:690},
  ]},
  "CUT": {kcal:1850,p:170,c:140,f:55,meals:[
    {time:"07:00",name:"BREAKFAST",items:["Greek yogurt 200g","Berries 100g","2 eggs"],kcal:360},
    {time:"12:30",name:"LUNCH",items:["Turkey breast 160g","Garden salad large","Rice cake × 1"],kcal:410},
    {time:"15:30",name:"SNACK",items:["Cottage cheese 150g","Cucumber + carrot","10 almonds"],kcal:230},
    {time:"19:00",name:"DINNER",items:["White fish 160g","Cauliflower rice 200g","Asparagus"],kcal:370},
    {time:"21:00",name:"WIND-DOWN",items:["Casein shake 30g","Chamomile tea"],kcal:175},
  ]},
  "MAINTAIN": {kcal:2300,p:155,c:255,f:70,meals:[
    {time:"07:30",name:"BREAKFAST",items:["Whole-grain toast × 2","Eggs × 3 scrambled","OJ 200ml"],kcal:530},
    {time:"13:00",name:"LUNCH",items:["Quinoa salad 300g","Chicken strips 150g","Avocado ½"],kcal:610},
    {time:"16:00",name:"SNACK",items:["Mixed nuts 30g","Protein bar 50g"],kcal:280},
    {time:"19:30",name:"DINNER",items:["Lean beef stir-fry 180g","Brown rice 150g","Mixed veg"],kcal:640},
  ]},
};

const SOCIAL_FEED = [
  {id:1,user:"PRIYA_M",time:"2H",post:"5KM MORNING RUN. 28:14. NEW PB 🏃‍♀️ LEGS STILL SHAKING.",type:"Cardio",likes:21,liked:false,comments:5},
  {id:2,user:"ARJUN_K",time:"5H",post:"DEADLIFT 130KG × 3. SIX MONTHS IN THE MAKING. 🏋️",type:"Strength",likes:38,liked:true,comments:11},
  {id:3,user:"SNEHA_R",time:"1D",post:"REST DAY YOGA. SOMETIMES RECOVERY IS THE HARDEST WORKOUT.",type:"Yoga",likes:29,liked:false,comments:7},
  {id:4,user:"KARTHIK",time:"2D",post:"25 MIN HIIT. MINUTE 18 WAS NOT REAL. SURVIVED. ⚡",type:"HIIT",likes:17,liked:false,comments:3},
];

/* ── HELPERS ─────────────────────────────────────────────────────────────── */
const typeAccent = t => ({Strength:C.yellow,Cardio:C.green,HIIT:C.red,Yoga:C.blue,Mobility:C.muted})[t]||C.yellow;
const typeTag    = t => ({Strength:"STR",Cardio:"RUN",HIIT:"HIT",Yoga:"YOG",Mobility:"MOB"})[t]||"WRK";

/* ── UI ATOMS ────────────────────────────────────────────────────────────── */
function BrutalCard({children,accent,style={}}) {
  return (
    <div style={{background:C.white,border:`2.5px solid ${C.black}`,borderRadius:0,
      padding:"16px 14px",boxShadow:`4px 4px 0 ${accent||C.black}`,
      marginBottom:12,...style}}>
      {children}
    </div>
  );
}

function BrutalBtn({children,onClick,color=C.yellow,text=C.black,disabled,full,small}) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      background:disabled?"#ccc":color, color:disabled?"#888":text,
      border:`2px solid ${C.black}`, borderRadius:0, padding:small?"6px 12px":"11px 18px",
      fontFamily:"'Bebas Neue',cursive", fontSize:small?14:17, letterSpacing:1.5,
      cursor:disabled?"not-allowed":"pointer", width:full?"100%":"auto",
      boxShadow:disabled?"none":`3px 3px 0 ${C.black}`,
      transition:"all .1s", display:"inline-block",
    }}
    onMouseDown={e=>{if(!disabled){e.currentTarget.style.boxShadow="1px 1px 0 "+C.black;e.currentTarget.style.transform="translate(2px,2px)"}}}
    onMouseUp={e=>{e.currentTarget.style.boxShadow=`3px 3px 0 ${C.black}`;e.currentTarget.style.transform=""}}
    >{children}</button>
  );
}

function Label({children}) {
  return <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:C.muted,letterSpacing:2,textTransform:"uppercase",marginBottom:5}}>{children}</p>;
}

function BigNum({n,unit,color=C.black}) {
  return <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:44,color,lineHeight:1,letterSpacing:1}}>{n}<span style={{fontSize:18,color:C.muted,marginLeft:3}}>{unit}</span></span>;
}

function Tag({label,accent}) {
  return <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,fontWeight:700,
    background:accent||C.yellow,color:C.black,padding:"2px 8px",border:`1.5px solid ${C.black}`,
    letterSpacing:1}}>{label}</span>;
}

/* Sparkline SVG */
function Spark({data,color=C.yellow,h=60}) {
  const W=300,P=8,mn=Math.min(...data),mx=Math.max(...data),rng=mx-mn||1;
  const pts=data.map((v,i)=>[P+(i/(data.length-1))*(W-P*2),h-P-((v-mn)/rng)*(h-P*2)]);
  const d=pts.map((p,i)=>i===0?`M${p[0]},${p[1]}`:`L${p[0]},${p[1]}`).join(" ");
  const area=`${d} L${pts.at(-1)[0]},${h} L${pts[0][0]},${h} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${h}`} style={{width:"100%",height:h,display:"block"}}>
      <defs><linearGradient id={`g${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={color} stopOpacity=".4"/>
        <stop offset="100%" stopColor={color} stopOpacity="0"/>
      </linearGradient></defs>
      <path d={area} fill={`url(#g${color.replace("#","")})`}/>
      <path d={d} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
      {pts.map((p,i)=>i===pts.length-1?<circle key={i} cx={p[0]} cy={p[1]} r={5} fill={color} stroke={C.black} strokeWidth="2"/>:
        <circle key={i} cx={p[0]} cy={p[1]} r={2.5} fill={color}/>)}
    </svg>
  );
}

/* Bar Chart */
function Bars({data,labels,color=C.yellow,h=80}) {
  const mx=Math.max(...data,1);
  return (
    <div style={{display:"flex",gap:4,alignItems:"flex-end",height:h}}>
      {data.map((v,i)=>(
        <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
          <div style={{width:"100%",
            background: i===data.length-1?color:`${color}70`,
            border:`1.5px solid ${C.black}`,
            height:`${(v/mx)*(h-18)}px`,minHeight:4,
            transition:"height .5s"}}/>
          {labels&&<span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:C.muted}}>{labels[i]}</span>}
        </div>
      ))}
    </div>
  );
}

/* Macro bar */
function MacroBar({label,val,pct,color}) {
  return (
    <div style={{marginBottom:10}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
        <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:C.muted,letterSpacing:1}}>{label}</span>
        <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,color}}>{val}G</span>
      </div>
      <div style={{height:10,background:"#e0e0e0",border:`1.5px solid ${C.black}`}}>
        <div style={{height:"100%",width:`${pct}%`,background:color,transition:"width .6s"}}/>
      </div>
    </div>
  );
}

/* ── SCREENS ─────────────────────────────────────────────────────────────── */

function Dashboard({profile,logs}) {
  const totalKcal = logs.reduce((a,l)=>a+l.kcal,0);
  const totalMin  = logs.reduce((a,l)=>a+l.dur,0);
  const thisWeek  = logs.filter(l=>(Date.now()-new Date(l.date))/86400000<=7).length;
  const bmi       = (profile.weight/((profile.height/100)**2)).toFixed(1);

  return (
    <div style={{animation:"fadeUp .35s ease"}}>
      {/* HERO */}
      <div style={{background:C.yellow,border:`2.5px solid ${C.black}`,padding:"20px 18px",
        marginBottom:12,boxShadow:`6px 6px 0 ${C.black}`,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",right:-10,top:-10,width:100,height:100,
          background:"rgba(0,0,0,.06)",border:`2px solid ${C.black}`,borderRadius:"50%"}}/>
        <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:C.black,opacity:.6,letterSpacing:2,marginBottom:4}}>
          STREAK / {profile.streak} DAYS
        </p>
        <h1 style={{fontFamily:"'Bebas Neue',cursive",fontSize:42,color:C.black,letterSpacing:2,lineHeight:1,marginBottom:4}}>
          {profile.name.split(" ")[0].toUpperCase()}.
        </h1>
        <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:12,color:C.black,opacity:.7,marginBottom:16}}>
          {profile.goal.toUpperCase()} · {thisWeek} SESSIONS THIS WEEK
        </p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
          {[{l:"WORKOUTS",v:profile.totalWorkouts},{l:"KCAL",v:totalKcal.toLocaleString()},{l:"HOURS",v:Math.floor(totalMin/60)}].map(s=>(
            <div key={s.l} style={{background:C.black,padding:"10px 8px",textAlign:"center"}}>
              <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:28,color:C.yellow,letterSpacing:1}}>{s.v}</div>
              <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:9,color:C.muted,letterSpacing:1.5}}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* WEEK BARS */}
      <BrutalCard accent={C.yellow}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:20,letterSpacing:2}}>WEEKLY LOAD</span>
          <Tag label={`${thisWeek}/7`} accent={C.yellow}/>
        </div>
        <Bars data={WEEK_ACTS} labels={["M","T","W","T","F","S","S"]} color={C.yellow} h={80}/>
      </BrutalCard>

      {/* BODY STATS */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
        <BrutalCard accent={C.green} style={{marginBottom:0}}>
          <Label>Weight</Label>
          <BigNum n={profile.weight} unit="kg" color={C.black}/>
          <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:C.green,marginTop:4,marginBottom:8}}>↓ 1.8KG/MO</p>
          <Spark data={WEIGHT_DATA} color={C.green} h={44}/>
        </BrutalCard>
        <BrutalCard accent={C.blue} style={{marginBottom:0}}>
          <Label>Body Data</Label>
          {[["BMI",bmi,C.yellow],["HT",`${profile.height}CM`,C.blue],["AGE",`${profile.age}Y`,C.muted]].map(([l,v,c])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:8,
              borderBottom:`1px solid ${C.faint}`,paddingBottom:6}}>
              <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:C.muted,letterSpacing:1}}>{l}</span>
              <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:22,color:c,letterSpacing:1}}>{v}</span>
            </div>
          ))}
        </BrutalCard>
      </div>

      {/* RECENT */}
      <BrutalCard accent={C.black}>
        <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:20,letterSpacing:2,marginBottom:12}}>RECENT SESSIONS</p>
        {logs.slice(0,4).map(log=>{
          const acc=typeAccent(log.type);
          return (
            <div key={log.id} style={{display:"flex",gap:10,alignItems:"center",
              marginBottom:8,padding:"8px 10px",background:C.black,border:`1.5px solid ${C.black}`}}>
              <div style={{width:36,height:36,background:acc,border:`1.5px solid ${C.black}`,
                display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:13,color:C.black,letterSpacing:1}}>{typeTag(log.type)}</span>
              </div>
              <div style={{flex:1}}>
                <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:16,color:C.white,letterSpacing:1}}>{log.name}</p>
                <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:C.muted}}>{log.date} · {log.exercises.length} EX</p>
              </div>
              <div style={{textAlign:"right"}}>
                <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,color:acc}}>{log.kcal}</p>
                <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:9,color:C.muted}}>{log.dur}MIN</p>
              </div>
            </div>
          );
        })}
      </BrutalCard>
    </div>
  );
}

/* LOG */
function Log({onSave}) {
  const [name,setName]     = useState("");
  const [type,setType]     = useState("Strength");
  const [dur,setDur]       = useState("");
  const [kcal,setKcal]     = useState("");
  const [exs,setExs]       = useState([{name:"",s:"",r:"",kg:""}]);
  const [ok,setOk]         = useState(false);

  const addEx    = ()=>setExs(e=>[...e,{name:"",s:"",r:"",kg:""}]);
  const removeEx = i=>setExs(e=>e.filter((_,j)=>j!==i));
  const upd      = (i,f,v)=>setExs(e=>e.map((x,j)=>j===i?{...x,[f]:v}:x));

  const save=()=>{
    if(!name.trim())return;
    onSave({id:Date.now(),date:new Date().toISOString().split("T")[0],type,name:name.toUpperCase(),
      dur:+dur||0,kcal:+kcal||0,exercises:exs.filter(e=>e.name).map(e=>({n:e.name,s:+e.s||0,r:+e.r||0,kg:+e.kg||0}))});
    setOk(true);
    setTimeout(()=>setOk(false),2000);
    setName("");setDur("");setKcal("");setExs([{name:"",s:"",r:"",kg:""}]);
  };

  const inp={width:"100%",padding:"9px 12px",border:`2px solid ${C.black}`,
    background:C.white,fontSize:13,color:C.black,fontFamily:"'IBM Plex Mono',monospace",
    outline:"none",borderRadius:0,boxSizing:"border-box"};

  const acc=typeAccent(type);

  return (
    <div style={{animation:"fadeUp .35s ease"}}>
      <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:38,letterSpacing:3,color:C.black,marginBottom:4}}>LOG SESSION</p>
      <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:C.muted,marginBottom:16,letterSpacing:1}}>DOCUMENT EVERY REP. EVERY SET. EVERY SECOND.</p>

      {ok && <div style={{background:C.green,border:`2px solid ${C.black}`,padding:"10px 14px",
        marginBottom:12,boxShadow:`3px 3px 0 ${C.black}`}}>
        <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,letterSpacing:2,color:C.black}}>✓ SESSION LOGGED</span>
      </div>}

      <BrutalCard accent={acc}>
        <Label>Session Name</Label>
        <input style={inp} value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. PUSH A, ZONE 2..."/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:10}}>
          <div>
            <Label>Type</Label>
            <select style={inp} value={type} onChange={e=>setType(e.target.value)}>
              {Object.keys(EXERCISE_BANK).map(k=><option key={k}>{k}</option>)}
            </select>
          </div>
          <div>
            <Label>Duration (min)</Label>
            <input style={inp} type="number" value={dur} onChange={e=>setDur(e.target.value)} placeholder="45"/>
          </div>
          <div>
            <Label>Kcal Burned</Label>
            <input style={inp} type="number" value={kcal} onChange={e=>setKcal(e.target.value)} placeholder="400"/>
          </div>
          <div style={{display:"flex",alignItems:"flex-end"}}>
            <div style={{width:40,height:40,background:acc,border:`2px solid ${C.black}`,
              display:"flex",alignItems:"center",justifyContent:"center"}}>
              <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:16,color:C.black}}>{typeTag(type)}</span>
            </div>
          </div>
        </div>
      </BrutalCard>

      <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:20,letterSpacing:2,color:C.black,marginBottom:10}}>EXERCISES</p>
      {exs.map((ex,i)=>(
        <BrutalCard key={i} accent={acc} style={{borderLeft:`4px solid ${acc}`}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
            <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:16,letterSpacing:2,color:acc}}>EX.{String(i+1).padStart(2,"0")}</span>
            {exs.length>1&&<button onClick={()=>removeEx(i)} style={{background:C.red,border:`1.5px solid ${C.black}`,color:C.white,
              padding:"2px 10px",cursor:"pointer",fontFamily:"'IBM Plex Mono',monospace",fontSize:11}}>✕</button>}
          </div>
          <select style={{...inp,marginBottom:8}} value={ex.name} onChange={e=>upd(i,"name",e.target.value)}>
            <option value="">— SELECT EXERCISE —</option>
            {(EXERCISE_BANK[type]||[]).map(n=><option key={n}>{n}</option>)}
          </select>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
            {[["s","SETS"],["r","REPS"],["kg","KG"]].map(([f,l])=>(
              <div key={f}>
                <Label>{l}</Label>
                <input style={inp} type="number" value={ex[f]} onChange={e=>upd(i,f,e.target.value)} placeholder="0"/>
              </div>
            ))}
          </div>
        </BrutalCard>
      ))}
      <div style={{display:"flex",gap:8,marginTop:4}}>
        <button onClick={addEx} style={{flex:1,padding:"11px 0",background:"transparent",
          border:`2px dashed ${C.black}`,fontFamily:"'Bebas Neue',cursive",fontSize:16,
          letterSpacing:2,cursor:"pointer",color:C.black}}>+ ADD</button>
        <div style={{flex:2}}><BrutalBtn onClick={save} disabled={!name.trim()} color={C.yellow} full>SAVE SESSION</BrutalBtn></div>
      </div>
    </div>
  );
}

/* PROGRESS */
function Progress({logs}) {
  const [sk,setSk]=useState("SQUAT");
  const totalKcal=logs.reduce((a,l)=>a+l.kcal,0);
  const avgDur=logs.length?Math.round(logs.reduce((a,l)=>a+l.dur,0)/logs.length):0;
  const catMap={};logs.forEach(l=>{catMap[l.type]=(catMap[l.type]||0)+1;});
  const maxCat=Math.max(...Object.values(catMap),1);

  return (
    <div style={{animation:"fadeUp .35s ease"}}>
      <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:38,letterSpacing:3,color:C.black,marginBottom:4}}>ANALYTICS</p>
      <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:C.muted,marginBottom:16,letterSpacing:1}}>NUMBERS DON'T LIE.</p>

      {/* KPI row */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:12}}>
        {[{v:logs.length,l:"SESSIONS",c:C.yellow},{v:totalKcal,l:"KCAL",c:C.red},{v:`${avgDur}M`,l:"AVG DUR",c:C.blue}].map(s=>(
          <div key={s.l} style={{background:C.black,border:`2px solid ${C.black}`,padding:"14px 10px",
            textAlign:"center",boxShadow:`3px 3px 0 ${s.c}`}}>
            <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:28,color:s.c,letterSpacing:1}}>{s.v}</div>
            <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:9,color:C.muted,letterSpacing:1.5,marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Weight chart */}
      <BrutalCard accent={C.green}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,letterSpacing:2}}>WEIGHT / 12 WEEKS</span>
          <Tag label="-1.8KG" accent={C.green}/>
        </div>
        <Spark data={WEIGHT_DATA} color={C.green} h={80}/>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:4}}>
          {["JAN","FEB","MAR","APR","MAY"].map(m=><span key={m} style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:9,color:C.muted}}>{m}</span>)}
        </div>
      </BrutalCard>

      {/* Strength */}
      <BrutalCard accent={C.yellow}>
        <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,letterSpacing:2,marginBottom:10}}>STRENGTH CURVE</p>
        <div style={{display:"flex",gap:6,marginBottom:12,flexWrap:"wrap"}}>
          {Object.keys(STRENGTH_PRG).map(k=>(
            <button key={k} onClick={()=>setSk(k)} style={{
              fontFamily:"'Bebas Neue',cursive",fontSize:14,letterSpacing:1.5,padding:"4px 12px",
              background:sk===k?C.yellow:"transparent",color:sk===k?C.black:C.muted,
              border:`2px solid ${sk===k?C.black:C.faint}`,cursor:"pointer",
              boxShadow:sk===k?`2px 2px 0 ${C.black}`:"none"}}>
              {k}
            </button>
          ))}
        </div>
        <Spark data={STRENGTH_PRG[sk]} color={C.yellow} h={70}/>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:4}}>
          {STRENGTH_PRG[sk].map((v,i)=><span key={i} style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:9,color:C.muted}}>{v}KG</span>)}
        </div>
      </BrutalCard>

      {/* Split */}
      <BrutalCard accent={C.red}>
        <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,letterSpacing:2,marginBottom:12}}>TRAINING SPLIT</p>
        {Object.entries(catMap).map(([cat,n])=>{
          const acc=typeAccent(cat);
          return (
            <div key={cat} style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:12,color:C.black,fontWeight:600}}>{cat.toUpperCase()}</span>
                <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,color:acc,letterSpacing:1}}>{n}×</span>
              </div>
              <div style={{height:8,background:"#e0e0e0",border:`1.5px solid ${C.black}`}}>
                <div style={{height:"100%",width:`${(n/maxCat)*100}%`,background:acc,transition:"width .6s"}}/>
              </div>
            </div>
          );
        })}
      </BrutalCard>
    </div>
  );
}

/* DIET */
function Diet() {
  const [plan,setPlan]=useState("BULK");
  const [done,setDone]=useState({});
  const curr=DIET[plan];
  const macros=[
    {l:"PROTEIN",v:curr.p,color:C.yellow,pct:Math.round(curr.p*4/curr.kcal*100)},
    {l:"CARBS",  v:curr.c,color:C.blue,  pct:Math.round(curr.c*4/curr.kcal*100)},
    {l:"FAT",    v:curr.f,color:C.red,   pct:Math.round(curr.f*9/curr.kcal*100)},
  ];

  return (
    <div style={{animation:"fadeUp .35s ease"}}>
      <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:38,letterSpacing:3,color:C.black,marginBottom:4}}>NUTRITION</p>
      <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:C.muted,marginBottom:16,letterSpacing:1}}>FOOD IS FUEL. TRACK IT.</p>

      <div style={{display:"flex",gap:6,marginBottom:12}}>
        {Object.keys(DIET).map(p=>(
          <button key={p} onClick={()=>{setPlan(p);setDone({});}} style={{
            fontFamily:"'Bebas Neue',cursive",fontSize:16,letterSpacing:2,padding:"7px 14px",
            background:plan===p?C.yellow:"transparent",color:plan===p?C.black:C.muted,
            border:`2px solid ${plan===p?C.black:C.faint}`,cursor:"pointer",
            boxShadow:plan===p?`3px 3px 0 ${C.black}`:"none"}}>
            {p}
          </button>
        ))}
      </div>

      <BrutalCard accent={C.yellow} style={{marginBottom:12}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div>
            <Label>Daily Target</Label>
            <BigNum n={curr.kcal} unit="kcal"/>
          </div>
          <div style={{background:C.black,padding:"12px 16px",textAlign:"center"}}>
            <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:C.muted,marginBottom:2}}>PLAN</p>
            <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:22,color:C.yellow,letterSpacing:2}}>{plan}</p>
          </div>
        </div>
        {macros.map(m=><MacroBar key={m.l} label={m.l} val={m.v} pct={m.pct} color={m.color}/>)}
      </BrutalCard>

      <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:20,letterSpacing:2,marginBottom:10}}>MEAL SCHEDULE</p>
      {curr.meals.map((meal,i)=>{
        const key=`${plan}-${i}`;
        const isDone=done[key];
        return (
          <div key={i} style={{
            background:isDone?"#f9ffe0":C.white,
            border:`2.5px solid ${C.black}`,
            borderLeft:`6px solid ${isDone?C.green:C.yellow}`,
            padding:"14px 12px",marginBottom:8,
            boxShadow:`3px 3px 0 ${isDone?C.green:C.black}`,
            opacity:isDone?.85:1}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
              <div>
                <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,color:C.black,letterSpacing:1.5}}>{meal.name}</p>
                <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:C.muted,letterSpacing:1}}>{meal.time}</p>
              </div>
              <div style={{display:"flex",gap:8,alignItems:"center"}}>
                <Tag label={`${meal.kcal}KCAL`} accent={isDone?C.green:C.yellow}/>
                <button onClick={()=>setDone(d=>({...d,[key]:!d[key]}))} style={{
                  width:28,height:28,background:isDone?C.green:C.white,
                  border:`2px solid ${C.black}`,cursor:"pointer",
                  fontFamily:"'Bebas Neue',cursive",fontSize:14,color:isDone?C.white:C.muted,
                  display:"flex",alignItems:"center",justifyContent:"center"}}>
                  {isDone?"✓":""}
                </button>
              </div>
            </div>
            {meal.items.map((item,j)=>(
              <div key={j} style={{display:"flex",gap:8,alignItems:"center",marginBottom:4}}>
                <div style={{width:4,height:4,background:isDone?C.green:C.black,flexShrink:0}}/>
                <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:12,color:isDone?C.muted:C.black,
                  textDecoration:isDone?"line-through":"none"}}>{item}</span>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

/* SOCIAL */
function Social() {
  const [feed,setFeed]   = useState(SOCIAL_FEED);
  const [draft,setDraft] = useState(false);
  const [txt,setTxt]     = useState("");
  const [ptype,setPtype] = useState("Strength");

  const like  = id=>setFeed(f=>f.map(p=>p.id===id?{...p,liked:!p.liked,likes:p.liked?p.likes-1:p.likes+1}:p));
  const post  = ()=>{
    if(!txt.trim())return;
    setFeed(f=>[{id:Date.now(),user:"YOU",time:"0S",post:txt.toUpperCase(),type:ptype,likes:0,liked:false,comments:0},...f]);
    setTxt("");setDraft(false);
  };

  const inp={width:"100%",padding:"9px 12px",border:`2px solid ${C.black}`,background:C.white,
    fontSize:13,color:C.black,fontFamily:"'IBM Plex Mono',monospace",outline:"none",borderRadius:0,boxSizing:"border-box"};

  return (
    <div style={{animation:"fadeUp .35s ease"}}>
      <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:38,letterSpacing:3,color:C.black,marginBottom:4}}>COMMUNITY</p>
      <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:C.muted,marginBottom:16,letterSpacing:1}}>SHOW YOUR WORK. INSPIRE OTHERS.</p>

      <BrutalCard accent={C.yellow} style={{marginBottom:12}}>
        {!draft ? (
          <button onClick={()=>setDraft(true)} style={{width:"100%",padding:"12px 14px",
            background:"transparent",border:`2px dashed ${C.black}`,
            fontFamily:"'Bebas Neue',cursive",fontSize:17,letterSpacing:2,
            cursor:"pointer",color:C.muted,textAlign:"left"}}>
            WHAT DID YOU CRUSH TODAY?  ›
          </button>
        ) : (
          <div>
            <textarea value={txt} onChange={e=>setTxt(e.target.value)}
              rows={3} placeholder="TYPE YOUR SESSION HERE..."
              style={{...inp,resize:"none",marginBottom:10,textTransform:"uppercase"}}/>
            <div style={{display:"flex",gap:6,marginBottom:10,flexWrap:"wrap"}}>
              {Object.keys(EXERCISE_BANK).map(k=>(
                <button key={k} onClick={()=>setPtype(k)} style={{
                  fontFamily:"'Bebas Neue',cursive",fontSize:13,letterSpacing:1.5,padding:"3px 10px",
                  background:ptype===k?typeAccent(k):"transparent",
                  color:ptype===k?C.black:C.muted,
                  border:`2px solid ${ptype===k?C.black:C.faint}`,cursor:"pointer",
                  boxShadow:ptype===k?`2px 2px 0 ${C.black}`:"none"}}>
                  {k.toUpperCase()}
                </button>
              ))}
            </div>
            <div style={{display:"flex",gap:8}}>
              <div style={{flex:2}}><BrutalBtn onClick={post} disabled={!txt.trim()} color={C.yellow} full>POST IT</BrutalBtn></div>
              <div style={{flex:1}}><BrutalBtn onClick={()=>setDraft(false)} color={"#e0e0e0"} full>CANCEL</BrutalBtn></div>
            </div>
          </div>
        )}
      </BrutalCard>

      {feed.map(p=>{
        const acc=typeAccent(p.type);
        return (
          <BrutalCard key={p.id} accent={acc}>
            <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
              <div style={{width:44,height:44,background:acc,border:`2.5px solid ${C.black}`,flexShrink:0,
                display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:16,color:C.black,letterSpacing:1}}>{p.user.slice(0,2)}</span>
              </div>
              <div style={{flex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                  <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:16,letterSpacing:1.5,color:C.black}}>{p.user}</span>
                  <div style={{display:"flex",gap:6,alignItems:"center"}}>
                    <Tag label={p.type.toUpperCase()} accent={acc}/>
                    <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:C.muted}}>{p.time}</span>
                  </div>
                </div>
                <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:12,color:C.black,lineHeight:1.6,marginBottom:10,fontWeight:600}}>{p.post}</p>
                <div style={{display:"flex",gap:16}}>
                  <button onClick={()=>like(p.id)} style={{background:"none",border:"none",cursor:"pointer",
                    fontFamily:"'Bebas Neue',cursive",fontSize:15,letterSpacing:1,
                    color:p.liked?C.red:C.muted,display:"flex",gap:6,alignItems:"center",padding:0}}>
                    {p.liked?"♥":"♡"} {p.likes}
                  </button>
                  <button style={{background:"none",border:"none",cursor:"pointer",
                    fontFamily:"'Bebas Neue',cursive",fontSize:15,letterSpacing:1,
                    color:C.muted,display:"flex",gap:6,alignItems:"center",padding:0}}>
                    ◻ {p.comments}
                  </button>
                  <button style={{background:"none",border:"none",cursor:"pointer",
                    fontFamily:"'Bebas Neue',cursive",fontSize:15,letterSpacing:1,
                    color:C.muted,display:"flex",gap:6,alignItems:"center",padding:0}}>
                    ↗ SHARE
                  </button>
                </div>
              </div>
            </div>
          </BrutalCard>
        );
      })}
    </div>
  );
}

/* PROFILE */
function ProfileScreen({profile,onUpdate}) {
  const [edit,setEdit]   = useState(false);
  const [form,setForm]   = useState(profile);
  const bmi=(profile.weight/((profile.height/100)**2)).toFixed(1);
  const bmiLabel=bmi<18.5?"UNDERWEIGHT":bmi<25?"HEALTHY":bmi<30?"OVERWEIGHT":"OBESE";
  const bmiColor=bmi<18.5?C.blue:bmi<25?C.green:bmi<30?C.yellow:C.red;
  const goals=["Build Muscle","Lose Fat","Maintain","Improve Endurance","Increase Strength"];
  const inp={width:"100%",padding:"9px 12px",border:`2px solid ${C.black}`,background:C.white,
    fontSize:13,color:C.black,fontFamily:"'IBM Plex Mono',monospace",outline:"none",borderRadius:0,boxSizing:"border-box"};

  return (
    <div style={{animation:"fadeUp .35s ease"}}>
      <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:38,letterSpacing:3,color:C.black,marginBottom:4}}>PROFILE</p>

      {/* Identity block */}
      <div style={{background:C.black,border:`2.5px solid ${C.black}`,padding:"22px 18px",
        marginBottom:12,boxShadow:`6px 6px 0 ${C.yellow}`,position:"relative"}}>
        <div style={{position:"absolute",top:16,right:16,width:48,height:48,background:C.yellow,
          border:`2px solid ${C.white}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,color:C.black}}>{profile.avatar}</span>
        </div>
        <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:C.muted,letterSpacing:2,marginBottom:4}}>ATHLETE</p>
        <h2 style={{fontFamily:"'Bebas Neue',cursive",fontSize:32,color:C.white,letterSpacing:2,marginBottom:6}}>{profile.name.toUpperCase()}</h2>
        <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:C.muted,marginBottom:14,letterSpacing:1}}>SINCE {profile.joinDate.toUpperCase()}</p>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
          <Tag label={profile.goal.toUpperCase()} accent={C.yellow}/>
          <Tag label={`🔥 ${profile.streak}D STREAK`} accent={C.yellow}/>
          <Tag label={`${profile.totalWorkouts} SESSIONS`} accent={C.green}/>
        </div>
      </div>

      {/* BMI gauge */}
      <BrutalCard accent={bmiColor}>
        <Label>BMI Score</Label>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:10}}>
          <BigNum n={bmi} color={bmiColor}/>
          <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:22,color:bmiColor,letterSpacing:2}}>{bmiLabel}</span>
        </div>
        <div style={{height:12,background:"#e0e0e0",border:`2px solid ${C.black}`,marginBottom:4}}>
          <div style={{height:"100%",width:`${Math.min((bmi/40)*100,100)}%`,
            background:`linear-gradient(90deg,${C.blue},${C.green},${C.yellow},${C.red})`,transition:"width .6s"}}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between"}}>
          {["<18.5","18.5-25","25-30","30+"].map(l=>(
            <span key={l} style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:9,color:C.muted}}>{l}</span>
          ))}
        </div>
      </BrutalCard>

      {!edit ? (
        <BrutalCard accent={C.black}>
          <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,letterSpacing:2,marginBottom:12}}>STATS</p>
          {[["AGE",`${profile.age}Y`],["WEIGHT",`${profile.weight}KG`],["HEIGHT",`${profile.height}CM`],["GOAL",profile.goal.toUpperCase()]].map(([l,v])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",
              padding:"10px 0",borderBottom:`1.5px solid ${C.faint}`}}>
              <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:C.muted,letterSpacing:1}}>{l}</span>
              <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:20,color:C.black,letterSpacing:1}}>{v}</span>
            </div>
          ))}
          <div style={{marginTop:14}}>
            <BrutalBtn onClick={()=>setEdit(true)} color={C.yellow} full>EDIT PROFILE</BrutalBtn>
          </div>
        </BrutalCard>
      ) : (
        <BrutalCard accent={C.yellow}>
          <p style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,letterSpacing:2,marginBottom:12}}>EDIT PROFILE</p>
          {[["Name","name","text"],["Age","age","number"],["Weight (kg)","weight","number"],["Height (cm)","height","number"]].map(([l,f,t])=>(
            <div key={f} style={{marginBottom:10}}>
              <Label>{l}</Label>
              <input style={inp} type={t} value={form[f]} onChange={e=>setForm(p=>({...p,[f]:t==="number"?+e.target.value:e.target.value}))}/>
            </div>
          ))}
          <div style={{marginBottom:12}}>
            <Label>Goal</Label>
            <select style={inp} value={form.goal} onChange={e=>setForm(p=>({...p,goal:e.target.value}))}>
              {goals.map(g=><option key={g}>{g}</option>)}
            </select>
          </div>
          <div style={{display:"flex",gap:8}}>
            <div style={{flex:2}}><BrutalBtn onClick={()=>{onUpdate(form);setEdit(false);}} color={C.yellow} full>SAVE</BrutalBtn></div>
            <div style={{flex:1}}><BrutalBtn onClick={()=>{setForm(profile);setEdit(false);}} color="#e0e0e0" full>CANCEL</BrutalBtn></div>
          </div>
        </BrutalCard>
      )}
    </div>
  );
}

/* ── APP SHELL ────────────────────────────────────────────────────────────── */
const NAV=[
  {id:"home",    label:"HOME",   icon:"⚡"},
  {id:"log",     label:"LOG",    icon:"+"},
  {id:"progress",label:"STATS",  icon:"▲"},
  {id:"diet",    label:"EAT",    icon:"◉"},
  {id:"social",  label:"CREW",   icon:"◈"},
  {id:"profile", label:"YOU",    icon:"▣"},
];

const INIT_PROFILE={name:"Ravi Chandrasekhar",age:27,weight:74.0,height:178,
  goal:"Build Muscle",avatar:"RC",streak:12,totalWorkouts:47,joinDate:"Jan 2025"};

export default function App() {
  const [tab,setTab]         = useState("home");
  const [profile,setProfile] = useState(INIT_PROFILE);
  const [logs,setLogs]       = useState(INIT_LOGS);

  return (
    <div style={{fontFamily:"'IBM Plex Sans',sans-serif",background:C.white,minHeight:"100vh"}}>
      <style>{FONTS}</style>

      {/* TOP BAR */}
      <div style={{background:C.black,borderBottom:`3px solid ${C.yellow}`,padding:"0 16px",
        display:"flex",alignItems:"center",justifyContent:"space-between",height:52,
        position:"sticky",top:0,zIndex:30}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:30,height:30,background:C.yellow,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:16,color:C.black}}>FT</span>
          </div>
          <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:22,color:C.white,letterSpacing:3}}>FITTRACK</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{fontFamily:"'Bebas Neue',cursive",fontSize:16,color:C.yellow,letterSpacing:1}}>
            🔥 {profile.streak}D
          </div>
          <div style={{width:30,height:30,background:C.yellow,border:`2px solid ${C.white}`,
            display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:14,color:C.black}}>{profile.avatar}</span>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{padding:"16px 14px 90px",maxWidth:480,margin:"0 auto"}}>
        {tab==="home"     && <Dashboard profile={profile} logs={logs}/>}
        {tab==="log"      && <Log onSave={l=>setLogs(p=>[l,...p])}/>}
        {tab==="progress" && <Progress logs={logs}/>}
        {tab==="diet"     && <Diet/>}
        {tab==="social"   && <Social/>}
        {tab==="profile"  && <ProfileScreen profile={profile} onUpdate={setProfile}/>}
      </div>

      {/* BOTTOM NAV */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,background:C.black,
        borderTop:`3px solid ${C.yellow}`,display:"flex",zIndex:30}}>
        {NAV.map(n=>{
          const active=tab===n.id;
          return (
            <button key={n.id} onClick={()=>setTab(n.id)}
              style={{flex:1,background:active?C.yellow:"transparent",border:"none",
                borderRight:`1px solid ${C.gray2}`,cursor:"pointer",
                display:"flex",flexDirection:"column",alignItems:"center",
                justifyContent:"center",padding:"8px 0 6px",gap:2,
                transition:"background .15s"}}>
              <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:18,color:active?C.black:C.muted,lineHeight:1}}>{n.icon}</span>
              <span style={{fontFamily:"'Bebas Neue',cursive",fontSize:11,letterSpacing:1.5,color:active?C.black:C.muted}}>{n.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
