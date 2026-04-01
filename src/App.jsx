import { useState, useEffect } from "react";

const START = new Date("2026-04-01");
const END   = new Date("2026-07-31");

const HABITS = [
  { id:"morning-no", e:"📚", name:"Morning Norwegian",  sub:"60 min · Duolingo + Grammar",         color:"#3a7bd5", wG:7 },
  { id:"commute-no", e:"🎧", name:"Listen & Learn",     sub:"Commute · NRK Radio / podcast",       color:"#7c5cbf", wG:5 },
  { id:"cook-no",    e:"🍳", name:"Cook & Learn",       sub:"18:00 · Norwegian audio while cooking",color:"#e67e22", wG:7 },
  { id:"evening-no", e:"📖", name:"Evening Deep Study", sub:"19:30 · Reading, writing, speaking",  color:"#00c9a7", wG:7 },
  { id:"gym",        e:"🏋️", name:"Gym Session",        sub:"Goal: 4× per week",                   color:"#e74c3c", wG:4 },
  { id:"lights-out", e:"🌙", name:"In Bed by 22:00",    sub:"Sleep consistency",                   color:"#f4c542", wG:7 },
];

const JOURNEY = [
  { city:"Oslo",     emoji:"🏙", sub:"Du begynner!",               week:0,  fact:"Oslo er Norges hovedstad.", a1:false },
  { city:"Drammen",  emoji:"🌿", sub:"First words sticking",        week:2,  fact:"Drammen er kjent for sin vakre elv.", a1:false },
  { city:"Flåm",     emoji:"🌊", sub:"Phrases starting to flow",    week:4,  fact:"Flåm ligger ved en vakker fjord.", a1:false },
  { city:"Bergen",   emoji:"🏔", sub:"A1 Unlocked! 🎉",             week:7,  fact:"Bergen er en vakker kystby i Vest-Norge.", a1:true  },
  { city:"Ålesund",  emoji:"⛵", sub:"Sentences forming naturally", week:10, fact:"Ålesund er kjent for Art Nouveau-arkitektur.", a1:false },
  { city:"Tromsø",   emoji:"🌌", sub:"Reading & listening click",   week:13, fact:"Tromsø er en god plass å se nordlyset.", a1:false },
  { city:"Alta",     emoji:"🌠", sub:"The aurora greets you",       week:15, fact:"Alta er kjent som nordlyshovedstaden i verden.", a1:false },
  { city:"Nordkapp", emoji:"🏆", sub:"A2 Reached! 🎯",             week:17, fact:"Nordkapp er Europas nordligste punkt.", a1:false },
];

const WORDS = [
  {no:"hei",en:"hello",p:"hay"},{no:"takk",en:"thank you",p:"tahk"},
  {no:"ja / nei",en:"yes / no",p:"ya / nay"},{no:"god morgen",en:"good morning",p:"goo morgen"},
  {no:"god natt",en:"good night",p:"goo naht"},{no:"hyggelig",en:"nice / cosy",p:"hüg-elig"},
  {no:"unnskyld",en:"excuse me / sorry",p:"oon-shool"},{no:"vær så god",en:"you're welcome",p:"vair shaw goo"},
  {no:"jeg forstår ikke",en:"I don't understand",p:"yay for-stor ik-ke"},{no:"hva heter du?",en:"what's your name?",p:"va heter doo"},
  {no:"jeg heter…",en:"my name is…",p:"yay heter"},{no:"hvor er…?",en:"where is…?",p:"vor air"},
  {no:"vann",en:"water",p:"vahn"},{no:"mat",en:"food",p:"maht"},
  {no:"jeg er sulten",en:"I am hungry",p:"yay air sool-ten"},{no:"lykke til",en:"good luck",p:"lü-ke til"},
  {no:"flott",en:"great / excellent",p:"flot"},{no:"treningssenter",en:"gym",p:"tren-ings-sen-ter"},
  {no:"selvfølgelig",en:"of course",p:"sel-føl-elig"},{no:"i dag",en:"today",p:"ee dahg"},
  {no:"i morgen",en:"tomorrow",p:"ee morgen"},{no:"nordlyset",en:"the northern lights",p:"nor-lü-set"},
  {no:"fjord",en:"fjord",p:"fyord"},{no:"snø",en:"snow",p:"snø"},
  {no:"kald",en:"cold",p:"kahl"},{no:"varm",en:"warm",p:"vahm"},
  {no:"nå",en:"now",p:"naw"},{no:"igjen",en:"again",p:"ee-yen"},
  {no:"snart",en:"soon",p:"snaht"},{no:"vet ikke",en:"I don't know",p:"vet ik-ke"},
];

const PHASES = [
  { id:1, name:"Foundation",       sub:"Sounds & Survival",    weeks:[1,2,3],    color:"#3a7bd5", emoji:"🔤",
    topics:["Norwegian alphabet — æ, ø, å","Greetings & introductions","Numbers, days, months","Basic S-V-O sentence structure","100 most common words"] },
  { id:2, name:"A1 Building",      sub:"First Real Sentences", weeks:[4,5,6,7],  color:"#00c9a7", emoji:"💬",
    topics:["Present tense verbs (regular + irregular)","Nouns & articles — en / ei / et","Family, food, home vocabulary","Questions: Hva? Hvem? Hvor? Når?","Negation with ikke · Adjectives & colours"] },
  { id:3, name:"A1 Consolidation", sub:"Talking About Time",   weeks:[8,9,10],   color:"#7c5cbf", emoji:"⏳",
    topics:["Past tense — preteritum","Future expressions — skal, vil","Shopping & travel phrases","500-word vocabulary target","Short simple conversations"] },
  { id:4, name:"A2 Transition",    sub:"Connecting Ideas",     weeks:[11,12,13], color:"#e67e22", emoji:"🔗",
    topics:["Perfect tense — har + past participle","Modal verbs: kan, vil, skal, må, bør","Adjective agreement","Subordinate clauses: fordi, når, hvis","Reading simple NRK texts"] },
  { id:5, name:"A2 Solidifying",   sub:"Real Language",        weeks:[14,15,16], color:"#e74c3c", emoji:"🌟",
    topics:["Relative pronouns: som, hvor","Writing full paragraphs","Understanding NRK slow radio","700–800 word vocabulary target","Everyday conversation scenarios"] },
  { id:6, name:"A2 Mastery",       sub:"Confidence & Review",  weeks:[17],       color:"#f4c542", emoji:"🏆",
    topics:["Full grammar revision","Mock A2 conversation scenarios","Read a real Norwegian article","Write a letter in Norwegian","Feire! Du klarte det! 🎉"] },
];

const WEEK_THEME = {
  1:"Alphabet & Sounds",2:"Greetings & Self-Introduction",3:"Numbers, Days & Time",
  4:"Present Tense Verbs",5:"Nouns & Articles",6:"Family & Home",7:"Questions & Negation",
  8:"Past Tense — Preteritum",9:"Future & Plans",10:"Shopping & Travel",
  11:"Perfect Tense",12:"Modal Verbs",13:"Reading Practice",
  14:"Relative Clauses",15:"Writing Paragraphs",16:"Conversation Scenarios",17:"Full Review & Mock A2",
};

const DAY_ROT = {
  1:{m:"Grammar concept — study one rule deeply",e:"Vocabulary practice — Anki + new words"},
  2:{m:"Vocabulary building — 20 new words",e:"Reading exercise — short NRK text"},
  3:{m:"🏋️ Early morning gym — 5:30 to 7:00 AM",e:"Deep Norwegian study — gym done, full focus tonight! 📖"},
  4:{m:"Listening & shadowing — mimic a speaker",e:"Grammar review — revisit this week's rule"},
  5:{m:"Speaking & phrases — practise out loud",e:"Week revision — what did you learn?"},
  6:{m:"Rest or light NRK 📻 — passive listening only",e:"Optional Anki catch-up"},
  0:{m:"Rest day — your brain consolidates learning 🧠",e:"Prepare vocabulary list for the week ahead"},
};

// ── ICS Generator ─────────────────────────────────────────────────────────────

function generateICS() {
  const ev = [
    { s:"🏋️ Early Morning Gym — Wednesday", d:"5:30 AM gym — empty gym, powerful start!", t:"0530", days:"WE" },
    { s:"📚 Morning Norwegian — 60 min",     d:"Duolingo + Grammar. Start your day strong.", t:"0530", days:"MO,TU,TH,FR" },
    { s:"🎧 Commute · Listen & Learn",       d:"NRK Radio or Norwegian podcast",            t:"0730", days:"MO,TU,WE,TH,FR" },
    { s:"🗂 Lunch · Anki Flashcards",        d:"10 min vocab review — keep it sharp",       t:"1230", days:"MO,TU,WE,TH,FR" },
    { s:"🏋️ Gym Session — pick 3 evenings", d:"Mon/Tue/Thu/Fri — go before cooking",       t:"1700", days:"MO,TU,TH,FR" },
    { s:"🍳 Cook & Learn",                   d:"Norwegian audio while cooking · 90 min",    t:"1800", days:"MO,TU,WE,TH,FR,SA,SU" },
    { s:"📖 Evening Deep Study — 60 min",    d:"Reading, writing and speaking practice",     t:"1930", days:"MO,TU,WE,TH,FR,SA,SU" },
    { s:"🌙 Wind Down · NRK Clips",          d:"Light Norwegian review before sleep",        t:"2130", days:"MO,TU,WE,TH,FR,SA,SU" },
    { s:"🛌 Lights Out — 22:00",             d:"In bed on time. Sleep is learning too.",     t:"2150", days:"MO,TU,WE,TH,FR,SA,SU" },
  ];
  const uid = i => `norsk-habit-${i}-${Date.now()}@reise`;
  let c = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Norsk Reise//EN\r\nCALSCALE:GREGORIAN\r\nX-WR-CALNAME:🇳🇴 Norsk Reise\r\nMETHOD:PUBLISH\r\n";
  ev.forEach((e, i) => {
    c += `BEGIN:VEVENT\r\nUID:${uid(i)}\r\nDTSTART:20260401T${e.t}00\r\nRRULE:FREQ=WEEKLY;BYDAY=${e.days}\r\nSUMMARY:${e.s}\r\nDESCRIPTION:${e.d}\r\nBEGIN:VALARM\r\nTRIGGER:PT0S\r\nACTION:DISPLAY\r\nDESCRIPTION:${e.s}\r\nEND:VALARM\r\nEND:VEVENT\r\n`;
  });
  c += "END:VCALENDAR";
  return c;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const toStr = d => d.toISOString().split("T")[0];
const TODAY = toStr(new Date());

function currentWeek() {
  const diff = Date.now() - START.getTime();
  return Math.max(1, Math.min(17, Math.ceil(diff / (7 * 86400000))));
}
function daysLeft() {
  const n = new Date(); n.setHours(0,0,0,0);
  return Math.max(0, Math.ceil((END - n) / 86400000));
}
function getWeekDates() {
  const td = new Date(), dw = td.getDay();
  const mon = new Date(td);
  mon.setDate(td.getDate() - (dw === 0 ? 6 : dw - 1));
  return Array.from({length:7}, (_,i) => { const d = new Date(mon); d.setDate(mon.getDate()+i); return toStr(d); });
}
function wordOfDay() {
  const d = new Date();
  return WORDS[(d.getFullYear()*366 + d.getMonth()*31 + d.getDate()) % WORDS.length];
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  const [tab, setTab]           = useState("today");
  const [completions, setC]     = useState({});
  const [why, setWhy]           = useState("");
  const [editWhy, setEditWhy]   = useState(false);
  const [whyDraft, setWhyDraft] = useState("");
  const [freezeUsed, setFreeze] = useState({});
  const [loading, setLoading]   = useState(true);
  const [notif, setNotif]       = useState("default");
  const [anim, setAnim]         = useState(null);

  useEffect(() => {
    const s = document.createElement("style");
    s.textContent = `
      *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
      ::-webkit-scrollbar{display:none}
      @keyframes aurora{0%,100%{opacity:.5;transform:translateX(0) scaleY(1)}50%{opacity:.85;transform:translateX(12px) scaleY(1.12)}}
      @keyframes auroraR{0%,100%{opacity:.4;transform:translateX(0)}50%{opacity:.7;transform:translateX(-10px)}}
      @keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(0,201,167,.5)}60%{box-shadow:0 0 0 9px rgba(0,201,167,0)}}
      @keyframes pop{0%{transform:scale(1)}50%{transform:scale(1.06)}100%{transform:scale(1)}}
      @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
      @keyframes glow{0%,100%{text-shadow:0 0 8px rgba(0,201,167,.4)}50%{text-shadow:0 0 18px rgba(0,201,167,.9)}}
    `;
    document.head.appendChild(s);
    return () => document.head.removeChild(s);
  }, []);

  // ── Load from localStorage ──
  useEffect(() => {
    try {
      const raw = localStorage.getItem("norsk-v2");
      if (raw) {
        const d = JSON.parse(raw);
        const c = {};
        for (const [k,v] of Object.entries(d.completions||{})) c[k] = new Set(v);
        setC(c); setWhy(d.why||""); setFreeze(d.freeze||{});
      }
    } catch {}
    setLoading(false);
    if ("Notification" in window) setNotif(Notification.permission);
  }, []);

  // ── Save to localStorage ──
  function persist(c, w, f) {
    const s = {};
    for (const [k,v] of Object.entries(c)) s[k] = [...v];
    try { localStorage.setItem("norsk-v2", JSON.stringify({completions:s,why:w,freeze:f})); } catch {}
  }

  function toggle(id) {
    setAnim(id); setTimeout(()=>setAnim(null), 450);
    setC(prev => {
      const next = {...prev, [TODAY]: new Set(prev[TODAY]??[])};
      next[TODAY].has(id) ? next[TODAY].delete(id) : next[TODAY].add(id);
      persist(next, why, freezeUsed);
      return next;
    });
  }

  function saveWhy(v) { setWhy(v); setEditWhy(false); persist(completions, v, freezeUsed); }

  function useFreeze() {
    const wk = getWeekDates()[0];
    if (freezeUsed[wk]) return;
    const f = {...freezeUsed, [wk]: true};
    setFreeze(f); persist(completions, why, f);
  }

  function isDone(id, date=TODAY) { return completions[date]?.has(id) ?? false; }

  function streak(id) {
    let s=0, d=new Date();
    if (!isDone(id)) d.setDate(d.getDate()-1);
    while (completions[toStr(d)]?.has(id)) { s++; d.setDate(d.getDate()-1); }
    return s;
  }

  function wkCount(id) { return getWeekDates().filter(d=>completions[d]?.has(id)).length; }

  function totalHours() {
    const mins = {"morning-no":60,"commute-no":30,"cook-no":45,"evening-no":60,"gym":60,"lights-out":0};
    let t=0;
    for (const [,set] of Object.entries(completions)) for (const id of set) t += (mins[id]||0);
    return Math.round(t/60);
  }

  async function enableNotifs() {
    if (!("Notification" in window)) return;
    const p = await Notification.requestPermission();
    setNotif(p);
    if (p==="granted") new Notification("🇳🇴 Norsk Reise", {body:"Aurora mode on! Lykke til 🌠"});
  }

  if (loading) return (
    <div style={{background:"#070714",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"sans-serif"}}>
      <div style={{textAlign:"center",animation:"fadeIn .6s ease"}}>
        <div style={{fontSize:48,marginBottom:12}}>🌠</div>
        <div style={{color:"#00c9a7",fontSize:14}}>Loading your journey…</div>
      </div>
    </div>
  );

  const done = completions[TODAY]?.size ?? 0;
  const wk   = currentWeek();
  const dl   = daysLeft();
  const dow  = new Date().getDay();
  const isWed = dow === 3;
  const isWknd = dow === 0 || dow === 6;
  const p = {completions,isDone,toggle,streak,wkCount,totalHours,done,wk,dl,why,setWhy:saveWhy,editWhy,setEditWhy,whyDraft,setWhyDraft,freezeUsed,useFreeze,notif,enableNotifs,anim,isWed,isWknd};

  return (
    <div style={{background:"#070714",minHeight:"100vh",color:"#fff",fontFamily:"'Inter',-apple-system,sans-serif",maxWidth:430,margin:"0 auto",paddingBottom:90,overflow:"hidden",position:"relative"}}>
      <div style={{position:"fixed",inset:0,maxWidth:430,margin:"0 auto",pointerEvents:"none",zIndex:0}}>
        <div style={{position:"absolute",top:-60,left:-30,right:-30,height:260,background:"radial-gradient(ellipse at 30% 50%,rgba(0,201,167,.13) 0%,transparent 70%)",animation:"aurora 9s ease-in-out infinite"}}/>
        <div style={{position:"absolute",top:-30,left:20,right:-50,height:200,background:"radial-gradient(ellipse at 70% 40%,rgba(124,92,191,.10) 0%,transparent 70%)",animation:"auroraR 11s ease-in-out infinite"}}/>
        <div style={{position:"absolute",top:10,left:50,right:0,height:160,background:"radial-gradient(ellipse at 50% 60%,rgba(58,123,213,.07) 0%,transparent 70%)",animation:"aurora 13s ease-in-out infinite"}}/>
      </div>

      <div style={{position:"relative",zIndex:1,padding:"16px 18px 12px",borderBottom:"1px solid rgba(255,255,255,.05)"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:10,color:"#33335a",marginBottom:3}}>{new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</div>
            <div style={{fontSize:22,fontWeight:800,letterSpacing:-0.5,background:"linear-gradient(120deg,#e0e0ff,#7c5cbf)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>🇳🇴 Norsk Reise</div>
            <div style={{fontSize:11,color:"#00c9a7",marginTop:2}}>Week {wk} · {dl}d to A2 · {WEEK_THEME[wk]||""}</div>
          </div>
          <div style={{textAlign:"center"}}>
            <div style={{fontSize:30,fontWeight:800,lineHeight:1,color:done===HABITS.length?"#00c9a7":"#fff",animation:done===HABITS.length?"glow 2s ease-in-out infinite":undefined}}>{done}/{HABITS.length}</div>
            <div style={{fontSize:9,color:"#33335a",letterSpacing:1}}>TODAY</div>
          </div>
        </div>
        <div style={{marginTop:10,background:"rgba(255,255,255,.05)",borderRadius:6,height:4}}>
          <div style={{width:`${(done/HABITS.length)*100}%`,height:"100%",background:"linear-gradient(90deg,#3a7bd5,#00c9a7)",borderRadius:6,transition:"width .5s ease"}}/>
        </div>
        {isWed && <div style={{marginTop:8,background:"rgba(228,78,60,.1)",borderRadius:8,padding:"5px 10px",fontSize:11,color:"#e74c3c",fontWeight:700}}>🏋️ Wednesday Gym Day — Early gym 5:30 AM</div>}
      </div>

      <div style={{position:"relative",zIndex:1,padding:"0 14px"}}>
        {tab==="today"    && <TodayTab    {...p}/>}
        {tab==="journey"  && <JourneyTab  wk={wk} dl={dl}/>}
        {tab==="study"    && <StudyTab    wk={wk} isWed={isWed} isWknd={isWknd} dow={dow}/>}
        {tab==="progress" && <ProgressTab {...p}/>}
        {tab==="more"     && <MoreTab     notif={notif} enableNotifs={enableNotifs} freezeUsed={freezeUsed} useFreeze={useFreeze} completions={completions} setC={setC} why={why} persist={persist}/>}
      </div>

      <nav style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:"rgba(5,5,18,.96)",backdropFilter:"blur(16px)",borderTop:"1px solid rgba(255,255,255,.05)",display:"flex",padding:"8px 0 22px",zIndex:100}}>
        {[["today","✅","Today"],["journey","🗺","Journey"],["study","📖","Study"],["progress","📊","Progress"],["more","⚙️","More"]].map(([id,icon,label])=>(
          <button key={id} onClick={()=>setTab(id)} style={{flex:1,background:"none",border:"none",color:tab===id?"#00c9a7":"#2a2a50",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"2px 0",transition:"color .2s"}}>
            <span style={{fontSize:19}}>{icon}</span>
            <span style={{fontSize:9,fontWeight:tab===id?700:400,letterSpacing:.5}}>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

// ── Today ─────────────────────────────────────────────────────────────────────

function TodayTab({isDone,toggle,streak,wkCount,why,setWhy,editWhy,setEditWhy,whyDraft,setWhyDraft,anim}) {
  const word = wordOfDay();
  return (
    <div style={{paddingTop:14,animation:"fadeIn .4s ease"}}>
      <div style={{background:"linear-gradient(135deg,rgba(58,123,213,.16),rgba(124,92,191,.10))",border:"1px solid rgba(58,123,213,.25)",borderRadius:16,padding:14,marginBottom:12}}>
        <div style={{fontSize:9,color:"#3a7bd5",fontWeight:700,letterSpacing:1.2,marginBottom:6}}>WORD OF THE DAY</div>
        <div style={{display:"flex",alignItems:"baseline",gap:10}}>
          <div style={{fontSize:30,fontWeight:800}}>{word.no}</div>
          <div style={{fontSize:12,color:"#7c5cbf",fontStyle:"italic"}}>/{word.p}/</div>
        </div>
        <div style={{fontSize:14,color:"#888",marginTop:3}}>{word.en}</div>
      </div>

      <div onClick={()=>{if(!editWhy){setEditWhy(true);setWhyDraft(why);}}} style={{background:"rgba(255,255,255,.025)",border:"1px solid rgba(255,255,255,.07)",borderRadius:16,padding:14,marginBottom:12,cursor:"pointer"}}>
        <div style={{fontSize:9,color:"#33335a",fontWeight:700,letterSpacing:1.2,marginBottom:6}}>MY WHY</div>
        {editWhy ? (
          <div onClick={e=>e.stopPropagation()}>
            <input value={whyDraft} onChange={e=>setWhyDraft(e.target.value)} placeholder="I am learning Norwegian because…" autoFocus style={{width:"100%",background:"transparent",border:"none",outline:"none",color:"#fff",fontSize:13,fontStyle:"italic"}}/>
            <button onClick={()=>setWhy(whyDraft)} style={{marginTop:10,background:"#3a7bd5",border:"none",borderRadius:8,color:"#fff",fontSize:12,padding:"6px 16px",cursor:"pointer",fontWeight:700}}>Save</button>
          </div>
        ) : (
          <div style={{fontSize:13,color:why?"#bbb":"#22224a",fontStyle:"italic"}}>{why||"Tap to write your reason for learning Norwegian…"}</div>
        )}
      </div>

      {HABITS.map(h => {
        const done=isDone(h.id), s=streak(h.id), wc=wkCount(h.id), isAnim=anim===h.id;
        return (
          <div key={h.id} onClick={()=>toggle(h.id)} style={{background:done?`${h.color}16`:"rgba(255,255,255,.025)",border:`1.5px solid ${done?h.color+"77":"rgba(255,255,255,.06)"}`,borderRadius:16,padding:"13px 14px",marginBottom:10,display:"flex",alignItems:"center",gap:12,cursor:"pointer",animation:isAnim?"pop .4s ease":undefined,transition:"border-color .3s,background .3s",userSelect:"none"}}>
            <div style={{fontSize:24}}>{h.e}</div>
            <div style={{flex:1}}>
              <div style={{fontWeight:600,fontSize:14,color:done?"#555":"#ddd",textDecoration:done?"line-through":"none",transition:"color .3s"}}>{h.name}</div>
              <div style={{fontSize:11,color:"#2a2a50",marginTop:1}}>{h.sub}</div>
              <div style={{display:"flex",gap:10,marginTop:5}}>
                {s>0 && <span style={{fontSize:11,color:"#f4c542"}}>🔥 {s}d streak</span>}
                <span style={{fontSize:11,color:"#2a2a50"}}>{wc}/{h.wG} this week</span>
              </div>
            </div>
            <div style={{width:26,height:26,borderRadius:"50%",border:`2px solid ${done?h.color:"#1a1a38"}`,background:done?h.color:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all .3s",animation:done?"pulse 2s infinite":undefined}}>
              {done && <span style={{color:"#fff",fontSize:12,fontWeight:800}}>✓</span>}
            </div>
          </div>
        );
      })}
      <div style={{textAlign:"center",color:"#1a1a38",fontSize:12,paddingBottom:8,marginTop:4}}>Tap to check off · Lykke til! 🇳🇴</div>
    </div>
  );
}

// ── Journey ───────────────────────────────────────────────────────────────────

function JourneyTab({wk}) {
  let curIdx = 0;
  JOURNEY.forEach((j,i) => { if (wk >= j.week) curIdx = i; });
  const cur  = JOURNEY[curIdx];
  const next = JOURNEY[Math.min(curIdx+1, JOURNEY.length-1)];

  return (
    <div style={{paddingTop:14,animation:"fadeIn .4s ease"}}>
      <div style={{background:"linear-gradient(135deg,rgba(0,201,167,.14),rgba(124,92,191,.08))",border:"1px solid rgba(0,201,167,.22)",borderRadius:16,padding:16,marginBottom:20}}>
        <div style={{fontSize:9,color:"#00c9a7",fontWeight:700,letterSpacing:1.2,marginBottom:6}}>YOU ARE HERE</div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:26,fontWeight:800}}>{cur.emoji} {cur.city}</div>
            <div style={{fontSize:12,color:"#888",marginTop:3,fontStyle:"italic"}}>{cur.fact}</div>
          </div>
          <div style={{textAlign:"center",minWidth:80}}>
            <div style={{fontSize:10,color:"#33335a",marginBottom:4}}>Next stop</div>
            <div style={{fontSize:24}}>{next.emoji}</div>
            <div style={{fontSize:12,color:"#7c5cbf",fontWeight:700}}>{next.city}</div>
            <div style={{fontSize:10,color:"#33335a"}}>{next.week > wk ? `Wk ${next.week}` : "You're here!"}</div>
          </div>
        </div>
      </div>

      <div style={{position:"relative",paddingLeft:4}}>
        <div style={{position:"absolute",left:28,top:20,bottom:20,width:2,background:"linear-gradient(180deg,rgba(0,201,167,.25),rgba(124,92,191,.2),rgba(58,123,213,.1))"}}/>
        {[...JOURNEY].reverse().map((j) => {
          const unlocked = wk >= j.week, isCur = j.city === cur.city, isGoal = j.city === "Nordkapp";
          return (
            <div key={j.city} style={{display:"flex",alignItems:"flex-start",gap:14,marginBottom:18,position:"relative"}}>
              <div style={{width:40,height:40,borderRadius:"50%",background:isCur?"linear-gradient(135deg,#00c9a7,#3a7bd5)":unlocked?"rgba(0,201,167,.14)":"rgba(255,255,255,.03)",border:`2px solid ${isCur?"#00c9a7":unlocked?"rgba(0,201,167,.35)":"rgba(255,255,255,.05)"}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:18,zIndex:1,animation:isCur?"pulse 2.5s infinite":undefined,transition:"all .3s"}}>
                {unlocked ? j.emoji : "🔒"}
              </div>
              <div style={{flex:1,background:isCur?"rgba(0,201,167,.07)":"rgba(255,255,255,.02)",border:`1px solid ${isCur?"rgba(0,201,167,.25)":"rgba(255,255,255,.04)"}`,borderRadius:14,padding:"10px 12px",opacity:unlocked?1:0.35,transition:"opacity .3s"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:2}}>
                  <div style={{fontSize:14,fontWeight:700,color:isCur?"#fff":unlocked?"#ccc":"#444"}}>{j.city}</div>
                  {j.a1   && <div style={{background:"rgba(0,201,167,.18)",border:"1px solid rgba(0,201,167,.35)",borderRadius:6,padding:"1px 7px",fontSize:9,color:"#00c9a7",fontWeight:700}}>A1 🎉</div>}
                  {isGoal && <div style={{background:"rgba(244,197,66,.18)",border:"1px solid rgba(244,197,66,.35)",borderRadius:6,padding:"1px 7px",fontSize:9,color:"#f4c542",fontWeight:700}}>A2 GOAL 🏆</div>}
                </div>
                <div style={{fontSize:11,color:"#33335a"}}>{j.sub} · Week {j.week}</div>
                {unlocked && <div style={{fontSize:11,color:"#7c5cbf",marginTop:5,fontStyle:"italic"}}>"{j.fact}"</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Study ─────────────────────────────────────────────────────────────────────

function StudyTab({wk, isWed, isWknd, dow}) {
  const [expanded, setExpanded] = useState(null);
  const phase   = PHASES.find(p=>p.weeks.includes(wk)) || PHASES[0];
  const dayF    = DAY_ROT[dow];
  const theme   = WEEK_THEME[wk] || "Study";
  const phaseWkProgress = ((wk - phase.weeks[0]) / phase.weeks.length * 100).toFixed(0);
  const resources = [
    {e:"🦉",n:"Duolingo",d:"Daily XP — keep the streak!"},
    {e:"🗂",n:"Anki",d:"Spaced repetition flashcards"},
    {e:"📻",n:"NRK Radio",d:"Live Norwegian — nrk.no/radio"},
    {e:"🎮",n:"Clozemaster",d:"Vocab in sentence context"},
    {e:"💬",n:"LoecsenNO",d:"Phrases & pronunciation"},
    {e:"📺",n:"NRK TV",d:"Shows with Norwegian subtitles"},
  ];
  return (
    <div style={{paddingTop:14,animation:"fadeIn .4s ease"}}>
      <div style={{background:"linear-gradient(135deg,rgba(124,92,191,.16),rgba(58,123,213,.10))",border:"1px solid rgba(124,92,191,.25)",borderRadius:16,padding:14,marginBottom:14}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
          <div>
            <div style={{fontSize:9,color:"#7c5cbf",fontWeight:700,letterSpacing:1.2,marginBottom:4}}>{isWed?"🏋️ GYM MORNING":isWknd?"🌿 REST DAY":"TODAY'S FOCUS"}</div>
            <div style={{fontSize:16,fontWeight:700}}>{theme}</div>
          </div>
          <div style={{background:"rgba(124,92,191,.2)",borderRadius:10,padding:"4px 10px",fontSize:11,color:"#7c5cbf",fontWeight:700}}>W{wk}/17</div>
        </div>
        {!isWknd ? (
          <>
            <div style={{background:"rgba(0,0,0,.35)",borderRadius:12,padding:"10px 12px",marginBottom:8}}>
              <div style={{fontSize:9,color:"#3a7bd5",fontWeight:700,letterSpacing:.8,marginBottom:4}}>🌅 MORNING SESSION</div>
              <div style={{fontSize:13,color:"#ccc"}}>{dayF.m}</div>
            </div>
            <div style={{background:"rgba(0,0,0,.35)",borderRadius:12,padding:"10px 12px"}}>
              <div style={{fontSize:9,color:"#00c9a7",fontWeight:700,letterSpacing:.8,marginBottom:4}}>🌙 EVENING SESSION (60 MIN)</div>
              <div style={{fontSize:13,color:"#ccc"}}>{dayF.e}</div>
            </div>
          </>
        ) : (
          <div style={{background:"rgba(0,0,0,.35)",borderRadius:12,padding:"10px 12px"}}>
            <div style={{fontSize:13,color:"#888"}}>{dayF.m}</div>
          </div>
        )}
      </div>

      <div style={{background:"rgba(255,255,255,.025)",border:`1px solid ${phase.color}33`,borderRadius:16,padding:14,marginBottom:14}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
          <div>
            <div style={{fontSize:9,color:phase.color,fontWeight:700,letterSpacing:1.2,marginBottom:3}}>CURRENT PHASE {phase.emoji}</div>
            <div style={{fontSize:15,fontWeight:700}}>{phase.name}</div>
            <div style={{fontSize:11,color:"#444"}}>{phase.sub}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:24,fontWeight:800,color:phase.color}}>{phaseWkProgress}%</div>
            <div style={{fontSize:10,color:"#33335a"}}>phase done</div>
          </div>
        </div>
        <div style={{background:"rgba(255,255,255,.05)",borderRadius:4,height:4}}>
          <div style={{width:`${phaseWkProgress}%`,height:"100%",background:phase.color,borderRadius:4,transition:"width .5s ease"}}/>
        </div>
      </div>

      <div style={{background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.05)",borderRadius:16,padding:14,marginBottom:14}}>
        <div style={{fontSize:11,fontWeight:700,color:"#555",marginBottom:10}}>🔗 Tools to use</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          {resources.map(r=>(
            <div key={r.n} style={{display:"flex",gap:8,alignItems:"center",background:"rgba(255,255,255,.025)",borderRadius:10,padding:"8px 10px"}}>
              <span style={{fontSize:18}}>{r.e}</span>
              <div><div style={{fontSize:12,fontWeight:600,color:"#ccc"}}>{r.n}</div><div style={{fontSize:10,color:"#444"}}>{r.d}</div></div>
            </div>
          ))}
        </div>
      </div>

      <div style={{background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.04)",borderRadius:16,padding:14,marginBottom:8}}>
        <div style={{fontSize:11,fontWeight:700,color:"#555",marginBottom:12}}>📋 Full Learning Path — 17 Weeks</div>
        {PHASES.map(ph => {
          const isActive = ph.id === phase.id, isDone = ph.weeks[ph.weeks.length-1] < wk, isExp = expanded === ph.id;
          return (
            <div key={ph.id} style={{marginBottom:8}}>
              <div onClick={()=>setExpanded(isExp?null:ph.id)} style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer",background:isActive?"rgba(255,255,255,.04)":"transparent",borderRadius:10,padding:"8px 10px"}}>
                <div style={{width:30,height:30,borderRadius:"50%",background:isDone?"rgba(0,201,167,.18)":isActive?`${ph.color}22`:"rgba(255,255,255,.03)",border:`1.5px solid ${isDone?"#00c9a7":isActive?ph.color:"rgba(255,255,255,.06)"}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,flexShrink:0}}>
                  {isDone?"✓":ph.emoji}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:600,color:isActive?"#fff":isDone?"#00c9a7":"#555"}}>{ph.name}</div>
                  <div style={{fontSize:10,color:"#33335a"}}>Wks {ph.weeks[0]}–{ph.weeks[ph.weeks.length-1]} · {ph.sub}</div>
                </div>
                <span style={{color:"#22224a",fontSize:11}}>{isExp?"▲":"▼"}</span>
              </div>
              {isExp && (
                <div style={{marginLeft:50,marginTop:4}}>
                  {ph.topics.map((t,i)=>(
                    <div key={i} style={{fontSize:12,color:"#555",padding:"3px 0 3px 10px",borderLeft:`2px solid ${ph.color}33`,marginBottom:2}}>• {t}</div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Progress ──────────────────────────────────────────────────────────────────

function ProgressTab({completions,streak,wkCount,totalHours,dl,wk}) {
  const today=new Date(), dw=today.getDay();
  const startMon=new Date(today);
  startMon.setDate(today.getDate()-(dw===0?6:dw-1)-21);
  const heatDates=[];
  const c=new Date(startMon);
  while(c<=today){heatDates.push(toStr(c));c.setDate(c.getDate()+1);}
  while(heatDates.length%7)heatDates.push(null);

  const ratio = date => !date ? -1 : (completions[date]?.size??0)/HABITS.length;
  const heatC = r => r<0?"transparent":r===0?"rgba(255,255,255,.03)":r<.35?"rgba(58,123,213,.28)":r<.7?"rgba(0,201,167,.42)":r<1?"rgba(0,201,167,.65)":"#00c9a7";

  const studyDays = Object.entries(completions).filter(([,s])=>s.has("morning-no")||s.has("evening-no")).length;
  const gymWk     = wkCount("gym");
  const hrs       = totalHours();
  const isSun     = today.getDay()===0;
  const wkHabits  = HABITS.reduce((s,h)=>s+wkCount(h.id),0);
  const wkPct     = Math.round(wkHabits/(HABITS.length*7)*100);

  const LEVELS = ["Nybegynner","A1 Building","A1 ✓","A2 Building","A2 Solidifying","A2 🏆"];
  const levelIdx = Math.min(Math.floor((wk-1)/3), 5);
  const LCOLS = ["#3a7bd5","#3a7bd5","#00c9a7","#7c5cbf","#e74c3c","#f4c542"];
  const level = LEVELS[levelIdx], lc = LCOLS[levelIdx];

  return (
    <div style={{paddingTop:14,animation:"fadeIn .4s ease"}}>
      <div style={{background:`linear-gradient(135deg,${lc}22,${lc}0a)`,border:`1px solid ${lc}44`,borderRadius:16,padding:16,marginBottom:14,textAlign:"center"}}>
        <div style={{fontSize:9,color:lc,fontWeight:700,letterSpacing:1.2,marginBottom:6}}>YOUR LEVEL</div>
        <div style={{fontSize:26,fontWeight:800,animation:"glow 3s ease-in-out infinite"}}>{level}</div>
        <div style={{display:"flex",justifyContent:"center",gap:5,marginTop:12}}>
          {LCOLS.map((c,i)=>(
            <div key={i} style={{height:4,width:28,borderRadius:3,background:c,opacity:i<=levelIdx?1:.1,transition:"opacity .4s"}}/>
          ))}
        </div>
        <div style={{fontSize:10,color:"#33335a",marginTop:8}}>Nybegynner → A1 → A2 🏆</div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:14}}>
        {[{v:dl,l:"Days left",c:"#3a7bd5",s:"to A2"},{v:hrs,l:"Hours in",c:"#00c9a7",s:"invested"},{v:`${gymWk}/4`,l:"Gym",c:"#e74c3c",s:"this week"}].map(s=>(
          <div key={s.l} style={{background:"rgba(255,255,255,.025)",border:"1px solid rgba(255,255,255,.05)",borderRadius:14,padding:"12px 6px",textAlign:"center"}}>
            <div style={{fontSize:22,fontWeight:800,color:s.c}}>{s.v}</div>
            <div style={{fontSize:10,color:"#444",marginTop:1}}>{s.l}</div>
            <div style={{fontSize:9,color:"#22224a"}}>{s.s}</div>
          </div>
        ))}
      </div>

      {isSun && (
        <div style={{background:"linear-gradient(135deg,rgba(244,197,66,.12),rgba(244,197,66,.05))",border:"1px solid rgba(244,197,66,.3)",borderRadius:16,padding:14,marginBottom:14}}>
          <div style={{fontSize:11,fontWeight:700,color:"#f4c542",marginBottom:6}}>📊 Weekly Review</div>
          <div style={{fontSize:30,fontWeight:800}}>{wkPct}%</div>
          <div style={{fontSize:12,color:"#888",marginTop:2}}>{wkHabits}/{HABITS.length*7} habits · {gymWk} gym sessions</div>
          <div style={{fontSize:12,color:"#f4c542",fontStyle:"italic",marginTop:8}}>{wkPct>80?"Fremragende! Du er på rett vei 🌟":"Fortsett å prøve — hver dag teller 💪"}</div>
        </div>
      )}

      <div style={{background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.04)",borderRadius:16,padding:14,marginBottom:14}}>
        <div style={{fontSize:11,fontWeight:700,color:"#444",marginBottom:10}}>4-week habit heatmap</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3}}>
          {["M","T","W","T","F","S","S"].map((d,i)=><div key={i} style={{textAlign:"center",fontSize:9,color:"#22224a",marginBottom:3}}>{d}</div>)}
          {heatDates.map((date,i)=><div key={i} style={{aspectRatio:"1",borderRadius:3,background:heatC(ratio(date)),transition:"background .3s"}} title={date??""}/>)}
        </div>
        <div style={{display:"flex",gap:4,alignItems:"center",justifyContent:"flex-end",marginTop:8}}>
          <span style={{fontSize:9,color:"#22224a"}}>Less</span>
          {[0,.25,.5,.75,1].map(r=><div key={r} style={{width:9,height:9,borderRadius:2,background:heatC(r)}}/>)}
          <span style={{fontSize:9,color:"#22224a"}}>More</span>
        </div>
      </div>

      <div style={{background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.04)",borderRadius:16,padding:14}}>
        <div style={{fontSize:11,fontWeight:700,color:"#444",marginBottom:12}}>🔥 Streaks</div>
        {HABITS.map(h => { const s=streak(h.id); return (
          <div key={h.id} style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
            <span style={{fontSize:18}}>{h.e}</span>
            <div style={{flex:1}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{fontSize:12,color:"#aaa"}}>{h.name}</span>
                <span style={{fontSize:12,color:s>0?"#f4c542":"#1a1a38",fontWeight:700}}>{s>0?`🔥 ${s}d`:"—"}</span>
              </div>
              <div style={{background:"rgba(255,255,255,.04)",borderRadius:4,height:3}}>
                <div style={{width:`${Math.min(s/30*100,100)}%`,height:"100%",background:`linear-gradient(90deg,${h.color}77,${h.color})`,borderRadius:4,transition:"width .5s ease"}}/>
              </div>
            </div>
          </div>
        );})}
      </div>
    </div>
  );
}

// ── More ──────────────────────────────────────────────────────────────────────

function MoreTab({notif,enableNotifs,freezeUsed,useFreeze,completions,setC,why,persist}) {
  const wkKey = getWeekDates()[0];
  const freeOk = !freezeUsed[wkKey];
  const [schOpen, setSchOpen] = useState(false);
  const [calDone, setCalDone] = useState(false);
  const [devTaps, setDevTaps] = useState(0);
  const [devMode, setDevMode] = useState(false);
  const [testMsg, setTestMsg] = useState("");
  const [icsOpen, setIcsOpen] = useState(false);

  function downloadICS() {
    try {
      const blob = new Blob([generateICS()], {type:"text/calendar;charset=utf-8"});
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "norsk-reise.ics"; a.click();
      URL.revokeObjectURL(url);
      setCalDone(true);
    } catch { alert("Open this app in Safari on your iPhone to download the calendar file."); }
  }

  function tapVersion() {
    const n = devTaps + 1; setDevTaps(n);
    if (n >= 5) { setDevMode(v => !v); setDevTaps(0); }
  }

  function flash(text) { setTestMsg(text); setTimeout(() => setTestMsg(""), 3500); }

  function fillTestData() {
    const ids = HABITS.map(h => h.id);
    const next = {...completions};
    for (let i = 0; i < 21; i++) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const ds = toStr(d), partial = Math.random() < 0.2;
      next[ds] = partial ? new Set(ids.slice(0, Math.floor(ids.length * .6))) : new Set(ids);
    }
    setC(next);
    persist(next, why, freezeUsed);
    flash("✓ 21 days of sample data loaded — check Progress tab!");
  }

  function clearData() {
    setC({}); persist({}, why, {}); flash("✓ All habit data cleared");
  }

  function testNotif() {
    if (Notification.permission !== "granted") { flash("⚠ Enable notifications first (button above)"); return; }
    new Notification("🇳🇴 Norsk Reise", {body: "📚 Morning Norwegian — this is how your 5:30 AM reminder looks! Lykke til!"});
    flash("✓ Test notification fired!");
  }

  const storageInfo = () => {
    const days = Object.keys(completions).length;
    const checks = Object.values(completions).reduce((s, v) => s + v.size, 0);
    return `Key:        "norsk-v2"\nStorage:    localStorage\nDays:       ${days} tracked\nCheck-offs: ${checks} total\nFreezes:    ${Object.keys(freezeUsed).length} used\nWhy set:    ${why ? "Yes ✓" : "No"}`;
  };

  const schedule = [
    {t:"08:00",i:"☀️",x:"Weekend wake up — Sat & Sun",               c:"#f4c542"},
    {t:"05:30",i:"💧",x:"Weekday wake up & hydrate — Mon to Fri",     c:"#555"},
    {t:"05:30",i:"🏋️",x:"Wednesday — Early morning gym (5:30–7:00)", c:"#e74c3c"},
    {t:"05:30",i:"📚",x:"Mon/Tue/Thu/Fri — Norwegian study · 60 min", c:"#3a7bd5"},
    {t:"07:00",i:"🥣",x:"Breakfast & get ready",                      c:"#555"},
    {t:"07:30",i:"🎧",x:"Commute → NRK podcast",                     c:"#3a7bd5"},
    {t:"08:00",i:"💼",x:"Office hours",                               c:"#444"},
    {t:"12:30",i:"🗂",x:"Lunch · Anki flashcards · 10 min",          c:"#3a7bd5"},
    {t:"16:00",i:"🎧",x:"Commute home → Norwegian audio",             c:"#3a7bd5"},
    {t:"17:00",i:"🏋️",x:"Gym — pick 3 of Mon/Tue/Thu/Fri",          c:"#e74c3c"},
    {t:"18:00",i:"🍳",x:"Cook + Norwegian podcast · 90 min",          c:"#e67e22"},
    {t:"19:30",i:"📖",x:"Evening deep study · 60 min",                c:"#00c9a7"},
    {t:"21:30",i:"🎬",x:"Wind down · NRK clips",                     c:"#3a7bd5"},
    {t:"22:00",i:"🌙",x:"Lights out",                                c:"#555"},
  ];

  return (
    <div style={{paddingTop:14,animation:"fadeIn .4s ease"}}>
      <div style={{background:"linear-gradient(135deg,rgba(0,201,167,.13),rgba(58,123,213,.08))",border:"1px solid rgba(0,201,167,.28)",borderRadius:16,padding:16,marginBottom:12}}>
        <div style={{fontSize:9,color:"#00c9a7",fontWeight:700,letterSpacing:1.2,marginBottom:8}}>✨ RECOMMENDED · AUTOMATIC REMINDERS</div>
        <div style={{fontSize:15,fontWeight:700,marginBottom:6}}>📅 Add to iPhone Calendar</div>
        <div style={{fontSize:12,color:"#666",lineHeight:1.65,marginBottom:14}}>Download your full habit schedule as a calendar file. Open it in Safari on your iPhone — all 9 reminders land in Apple Calendar automatically, repeating every week forever.</div>
        <div style={{background:"rgba(0,0,0,.32)",borderRadius:12,padding:"10px 12px",marginBottom:14}}>
          {[
            ["05:30","🏋️","Early Morning Gym","Wed only"],
            ["05:30","📚","Morning Norwegian — 60 min","Mon·Tue·Thu·Fri"],
            ["07:30","🎧","Commute · Listen & Learn","Weekdays"],
            ["12:30","🗂","Lunch · Anki Review","Weekdays"],
            ["17:00","🏋️","Gym Session (pick 3 days)","Mon·Tue·Thu·Fri"],
            ["18:00","🍳","Cook & Learn","Daily"],
            ["19:30","📖","Evening Deep Study","Daily"],
            ["21:30","🌙","Wind Down","Daily"],
            ["21:50","🛌","Lights Out","Daily"],
          ].map(([t,e,n,d])=>(
            <div key={t+n} style={{display:"flex",alignItems:"center",gap:8,marginBottom:7}}>
              <span style={{fontSize:15}}>{e}</span>
              <div style={{background:"rgba(0,201,167,.16)",borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:700,color:"#00c9a7",minWidth:44,textAlign:"center"}}>{t}</div>
              <div style={{flex:1,fontSize:12,color:"#ccc"}}>{n}</div>
              <div style={{fontSize:10,color:"#3a3a5a"}}>{d}</div>
            </div>
          ))}
        </div>
        <button onClick={downloadICS} style={{background:calDone?"rgba(0,201,167,.22)":"rgba(0,201,167,.16)",border:`1px solid ${calDone?"#00c9a7":"rgba(0,201,167,.38)"}`,color:"#00c9a7",borderRadius:12,padding:13,fontSize:14,fontWeight:700,cursor:"pointer",width:"100%",transition:"all .2s"}}>
          {calDone?"✓ Calendar File Downloaded!":"⬇ Download Calendar File (.ics)"}
        </button>
        {calDone && (
          <div style={{marginTop:12,background:"rgba(0,0,0,.3)",borderRadius:10,padding:"10px 12px",fontSize:12,color:"#666",lineHeight:1.7}}>
            <strong style={{color:"#00c9a7"}}>Next step on iPhone:</strong><br/>
            1. Open the downloaded file in <strong style={{color:"#ccc"}}>Safari</strong><br/>
            2. Tap <strong style={{color:"#ccc"}}>"Add All"</strong> in Apple Calendar<br/>
            3. Done — all reminders repeat automatically 🎉
          </div>
        )}
      </div>

      <div style={{background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.05)",borderRadius:16,padding:14,marginBottom:12}}>
        <div style={{fontSize:13,fontWeight:700,marginBottom:6}}>🔔 Reminders</div>
        <div style={{fontSize:12,color:"#444",marginBottom:12}}>Enable to get nudged at each habit time.</div>
        <button onClick={enableNotifs} style={{background:notif==="granted"?"rgba(0,201,167,.14)":"rgba(58,123,213,.14)",border:`1px solid ${notif==="granted"?"rgba(0,201,167,.35)":"rgba(58,123,213,.35)"}`,color:notif==="granted"?"#00c9a7":"#3a7bd5",borderRadius:12,padding:12,fontSize:13,fontWeight:700,cursor:"pointer",width:"100%"}}>
          {notif==="granted"?"✓ Notifications On":notif==="denied"?"⚠ Blocked — Enable in Browser Settings":"Enable Notifications"}
        </button>
      </div>

      <div style={{background:freeOk?"rgba(244,197,66,.08)":"rgba(255,255,255,.02)",border:`1px solid ${freeOk?"rgba(244,197,66,.3)":"rgba(255,255,255,.05)"}`,borderRadius:16,padding:14,marginBottom:12}}>
        <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:8}}>
          <div>
            <div style={{fontSize:13,fontWeight:700,marginBottom:3}}>🧊 Streak Freeze Token</div>
            <div style={{fontSize:11,color:"#444"}}>Missed a day? Use your weekly freeze — your streak survives.</div>
          </div>
          <div style={{fontSize:24,marginLeft:10}}>{freeOk?"❄️":"✓"}</div>
        </div>
        <button onClick={useFreeze} disabled={!freeOk} style={{background:freeOk?"rgba(244,197,66,.14)":"rgba(255,255,255,.03)",border:`1px solid ${freeOk?"rgba(244,197,66,.35)":"rgba(255,255,255,.04)"}`,color:freeOk?"#f4c542":"#222244",borderRadius:12,padding:"10px",fontSize:12,fontWeight:700,cursor:freeOk?"pointer":"default",width:"100%"}}>
          {freeOk?"Use Freeze Token (1 available)":"Used this week · Resets Monday"}
        </button>
      </div>

      <div style={{background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.04)",borderRadius:16,padding:14,marginBottom:12}}>
        <div onClick={()=>setSchOpen(!schOpen)} style={{display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer",marginBottom:schOpen?12:0}}>
          <div style={{fontSize:13,fontWeight:700}}>📅 Your Daily Routine</div>
          <span style={{color:"#22224a",fontSize:11}}>{schOpen?"▲":"▼"}</span>
        </div>
        {schOpen && schedule.map((s,i)=>(
          <div key={i} style={{display:"flex",gap:10,alignItems:"center",marginBottom:9}}>
            <span style={{fontSize:14}}>{s.i}</span>
            <div style={{background:"rgba(255,255,255,.04)",borderRadius:7,padding:"3px 8px",fontSize:11,fontWeight:700,color:s.c,minWidth:46,textAlign:"center"}}>{s.t}</div>
            <div style={{fontSize:12,color:"#777"}}>{s.x}</div>
          </div>
        ))}
      </div>

      <div style={{background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.04)",borderRadius:16,padding:14,marginBottom:14}}>
        <div style={{fontSize:13,fontWeight:700,marginBottom:10}}>📚 Norwegian Resources</div>
        {[["🦉","Duolingo","Daily streaks — core vocab & grammar"],["📻","NRK Radio","nrk.no/radio — live Norwegian audio"],["🗂","Anki","ankiweb.net — spaced repetition"],["🎮","Clozemaster","Vocab in sentence context"],["💬","LoecsenNO","Phrases & pronunciation guide"],["📺","NRK TV","nrk.no/tv — shows with subtitles"]].map(([e,n,d])=>(
          <div key={n} style={{display:"flex",gap:10,alignItems:"center",marginBottom:10}}>
            <span style={{fontSize:18}}>{e}</span>
            <div><div style={{fontSize:12,fontWeight:600,color:"#bbb"}}>{n}</div><div style={{fontSize:11,color:"#444"}}>{d}</div></div>
          </div>
        ))}
      </div>

      {devMode && (
        <div style={{background:"rgba(228,78,60,.06)",border:"1px solid rgba(228,78,60,.22)",borderRadius:16,padding:16,marginBottom:14,animation:"fadeIn .3s ease"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
            <div>
              <div style={{fontSize:9,color:"#e74c3c",fontWeight:700,letterSpacing:1.2}}>🔧 HIDDEN TEST LAB</div>
              <div style={{fontSize:14,fontWeight:700,marginTop:2}}>Developer Tools</div>
            </div>
            <button onClick={()=>setDevMode(false)} style={{background:"rgba(228,78,60,.15)",border:"1px solid rgba(228,78,60,.3)",color:"#e74c3c",borderRadius:8,padding:"4px 12px",fontSize:11,fontWeight:700,cursor:"pointer"}}>✕ Close</button>
          </div>
          {testMsg && <div style={{background:"rgba(0,201,167,.1)",border:"1px solid rgba(0,201,167,.3)",borderRadius:10,padding:"9px 12px",fontSize:12,color:"#00c9a7",fontWeight:600,marginBottom:12}}>{testMsg}</div>}
          <div style={{background:"rgba(0,0,0,.35)",borderRadius:12,padding:"10px 12px",marginBottom:10}}>
            <div onClick={()=>setIcsOpen(!icsOpen)} style={{display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer",marginBottom:icsOpen?8:0}}>
              <div style={{fontSize:12,fontWeight:700,color:"#ccc"}}>📄 Raw Calendar ICS File</div>
              <span style={{fontSize:10,color:"#444"}}>{icsOpen?"▲ Hide":"▼ Preview"}</span>
            </div>
            {icsOpen && (
              <>
                <textarea readOnly value={generateICS()} style={{width:"100%",height:170,background:"rgba(0,0,0,.6)",color:"#00c9a7",fontSize:9,borderRadius:8,border:"1px solid rgba(0,201,167,.2)",padding:10,fontFamily:"monospace",resize:"none",outline:"none",lineHeight:1.5}}/>
                <div style={{fontSize:10,color:"#444",marginTop:4}}>Each BEGIN:VEVENT = one reminder. RRULE = weekly recurrence. VALARM = the notification trigger.</div>
              </>
            )}
          </div>
          <button onClick={testNotif} style={{background:"rgba(124,92,191,.15)",border:"1px solid rgba(124,92,191,.3)",color:"#7c5cbf",borderRadius:12,padding:11,fontSize:12,fontWeight:700,cursor:"pointer",width:"100%",marginBottom:8}}>🔔 Fire Test Notification Now</button>
          <button onClick={downloadICS} style={{background:"rgba(0,201,167,.1)",border:"1px solid rgba(0,201,167,.25)",color:"#00c9a7",borderRadius:12,padding:11,fontSize:12,fontWeight:700,cursor:"pointer",width:"100%",marginBottom:8}}>📅 Re-download Calendar File (.ics)</button>
          <button onClick={fillTestData} style={{background:"rgba(58,123,213,.15)",border:"1px solid rgba(58,123,213,.3)",color:"#3a7bd5",borderRadius:12,padding:11,fontSize:12,fontWeight:700,cursor:"pointer",width:"100%",marginBottom:8}}>
            📊 Fill 21 Days Sample Data
            <div style={{fontSize:10,fontWeight:400,opacity:.7,marginTop:2}}>Tests heatmap, streaks & progress visuals</div>
          </button>
          <div style={{background:"rgba(0,0,0,.4)",borderRadius:12,padding:"10px 14px",marginBottom:8}}>
            <div style={{fontSize:9,color:"#444",fontWeight:700,letterSpacing:1,marginBottom:7}}>💾 STORAGE INSPECTOR</div>
            <pre style={{fontSize:11,color:"#5a5a8a",margin:0,fontFamily:"monospace",whiteSpace:"pre-wrap",lineHeight:1.7}}>{storageInfo()}</pre>
          </div>
          <button onClick={clearData} style={{background:"rgba(228,78,60,.08)",border:"1px solid rgba(228,78,60,.25)",color:"#e74c3c",borderRadius:12,padding:11,fontSize:12,fontWeight:700,cursor:"pointer",width:"100%"}}>
            🗑 Clear All Habit Data
            <div style={{fontSize:10,fontWeight:400,opacity:.7,marginTop:2}}>Resets app data only — calendar NOT affected</div>
          </button>
          <div style={{background:"rgba(244,197,66,.07)",border:"1px solid rgba(244,197,66,.2)",borderRadius:10,padding:"10px 12px",marginTop:8}}>
            <div style={{fontSize:11,color:"#f4c542",fontWeight:700,marginBottom:4}}>⚠ Calendar Not Affected</div>
            <div style={{fontSize:11,color:"#666",lineHeight:1.6}}>Clearing app data does <strong style={{color:"#aaa"}}>not</strong> remove events from Apple Calendar. Those live inside iOS permanently.<br/><br/>To remove: <strong style={{color:"#aaa"}}>Calendar → Calendars → 🇳🇴 Norsk Reise → Delete Calendar</strong></div>
          </div>
        </div>
      )}

      <div onClick={tapVersion} style={{textAlign:"center",padding:"18px 0 6px",userSelect:"none",cursor:"default"}}>
        <span style={{fontSize:10,color:devTaps>0?"#3a3a7a":"#0e0e22",transition:"color .3s",fontFamily:"monospace"}}>
          {devMode?"🔧 dev mode active — tap to close":devTaps>0?`${"● ".repeat(devTaps)}${"○ ".repeat(5-devTaps)}`:"v2.0 · Norsk Reise · Made with ❤️"}
        </span>
      </div>
    </div>
  );
}
