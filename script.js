"use strict";
const $ = s => document.querySelector(s);
const app = $("#app");
const icons = {
  sound:"M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14",
  mute:"M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5",
  reset:"M4 11a8 8 0 1 1 2 7M4 5v6h6",
  heart:"M12 21S2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-10 13-10 13Z",
  star:"M11 3Q10 11 3 12q7 1 8 9 1-8 8-9-7-1-8-9ZM19 2v5m-2.5-2.5h5",
  lock:"M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3M12 14v3",
  arrow:"M4 12h16m-6-6 6 6-6 6",
  moon:"M20 15A9 9 0 0 1 9 3a9.5 9.5 0 1 0 11 12Z",
  fire:"M12 2q1 6-4 10l-1-5Q-3 20 12 22 27 20 12 2ZM12 21q-5-2 0-7 5 5 0 7Z",
  smile:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 14q4 6 8 0M9 9v1m6-1v1",
  plus:"M12 4v16M4 12h16", stop:"M6 6h12v12H6z",
  shuffle:"M3 6h3c5 0 7 12 12 12h3l-3-3m3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3l-3-3m3 3-3 3",
  bolt:"M14 2 4 14h7l-1 8 10-13h-7z"
};
const icon = k => '<svg aria-hidden="true" class="ico" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>';
const esc = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const btn = (action,label,cls="full") => `<button type="button" class="${cls}" data-action="${action}">${label}</button>`;
const title = (tag,name) => `<div class="label">${tag}</div><h2>${name}</h2>`;
const levels = Object.keys(decks);
const dark = levels[3];
const validTag = t => Object.hasOwn(topics,t);
const key = "velvet.custom.v1";
let custom = [], storageOK = true;
try {
  const data = JSON.parse(localStorage.getItem(key) || "[]");
  custom = data.filter(c => c && levels.includes(c.level) && ["Truth","Dare"].includes(c.type)
    && typeof c.text==="string" && Array.isArray(c.tags) && c.tags.every(validTag)
    && (c.level!==dark || c.tags.length) && Number.isInteger(c.seconds) && c.seconds>=0 && c.seconds<=300);
} catch { storageOK = false; }
function save(list) {
  try { localStorage.setItem(key,JSON.stringify(list)); custom=list; return true; }
  catch { $(".error").textContent="Storage unavailable. Try opening the game via localhost."; return false; }
}
const built = [];
for (const [level,deck] of Object.entries(decks)) {
  for (const [type,rows] of Object.entries(deck)) {
    for (const row of rows) {
      const split = level===dark ? row.indexOf(":") : -1;
      const tags = level===dark ? row.slice(0,split).split(",") : [];
      if(level===dark && (split<1 || !tags.every(validTag))) continue;
      const [text,s] = row.slice(split+1).split("|");
      built.push({level,type,text,tags,seconds:Number(s)||0});
    }
  }
}
let names, turn, level, blocked, seen, active, sound=false, audio, tick, remaining, end;
function chime(freq=550){
  if(!sound) return;
  try {
    audio ??= new AudioContext();
    audio.resume();
    const o=audio.createOscillator(), g=audio.createGain();
    o.frequency.value=freq;
    g.gain.setValueAtTime(.065,audio.currentTime);
    g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.32);
    o.connect(g).connect(audio.destination);
    o.start(); o.stop(audio.currentTime+.33);
  } catch { sound=false; }
}
function header(){
  const toggle = sound?"Mute sound":"Enable sound";
  $("#tools").innerHTML = `<button class="icon" data-action="sound" aria-label="${toggle}" title="${toggle}">${icon(sound?"sound":"mute")}</button>`
   + (names ? (level===dark ? btn("levels","Exit Dark","stop"):"")+
     '<button class="icon" data-action="reset" aria-label="Reset game" title="Reset game">'+icon("reset")+'</button>'+btn("stop","Stop","stop"):"");
}
let previousScreen;
function show(html){
  previousScreen=null;
  clearInterval(tick); tick=null;
  document.body.classList.toggle("home",!names);
  $("#intro").hidden=!!names;
  header();
  app.innerHTML=html;
  app.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function start(){
  names=null; turn=1; seen=new Map(); blocked=new Set(); active=level=null;
  show(title("For two","Who’s playing?")+`
  <form id="players" autocomplete="off">
    <div class="row">${["heart","star"].map((k,i)=>`<label><span>${icon(k)} Player ${i+1}</span><input name="p${i}" maxlength="22" required pattern=".*\\S.*" placeholder="Name or alias" autocomplete="off"></label>`).join("")}</div>
    <div class="rule">${icon("heart")}<div>Either of you can skip anything, anytime. No penalty, no pressure. Always ask before touching.</div></div>
    <label class="check"><input type="checkbox" required>We’re both 18 or older and want to play.</label>
    <button class="primary full">Choose a level ${icon("arrow")}</button>
  </form>`);
}
const extras = () => '<div class="links">'+btn("joke",icon("smile")+" Joke break","plain")+btn("add",icon("plus")+" Add your own","plain")+'</div>';
function selectLevel(){
  level=active=null; blocked.clear();
  const copy=["Memories, dreams & little joys","Butterflies, banter & kisses","Desire, trust & slow moments","Private fantasies & bolder dares"];
  show(title("Choose a level","Set the mood")+levels.map((l,i)=>btn("level"+i,
    `<span class="badge">${icon(["heart","star","fire","moon"][i])}</span><span><strong>${l}</strong><small>${copy[i]}</small></span>${icon(i>1?"lock":"arrow")}`,"level")).join("")+
    '<p>Both players must agree to unlock the last two levels.</p>'+extras());
}
function checklist(){
  return '<div class="topics">'+Object.entries(topics).map(([id,label])=>`<label class="check"><input type="checkbox" name="tag" value="${id}" autocomplete="off">${label}</label>`).join("")+'</div>';
}
function handoff(i){
  show(title(level+" · Player "+(i+1),"Pass to "+esc(names[i]))+
    '<p>Only this player should look at the screen. Pass the device back after confirming.</p>'+
    btn("ready"+i,"I’m "+esc(names[i])+" · Continue","primary full")+btn("levels","Choose another level","plain full"));
}
function consent(i){
  show(title(level+" · Player "+(i+1),esc(names[i])+", are you in?")+
    '<p>Only agree if you want to. You can skip, switch levels or stop anytime.</p>'+
    (level===dark?'<div class="rule">'+icon("lock")+'Tick anything you want to leave out. We’ll hide matching cards for both of you without showing either list.</div>'+checklist():"")+
    btn("agree"+i,"I agree","primary full")+btn("levels","Choose another level","plain full"));
}
function pool(type){
  return built.concat(custom).filter(c=>c.level===level && c.type===type && !c.tags.some(t=>blocked.has(t)));
}
function draw(key,items){
  const used=seen.get(key)||new Set();
  let options=items.filter(c=>!used.has(c.text));
  if(!options.length){
    const last=Array.from(used).pop();
    used.clear();
    options=items.length>1?items.filter(c=>c.text!==last):items;
  }
  const card=options[Math.floor(Math.random()*options.length)];
  used.add(card.text); seen.set(key,used);
  return card;
}
function choose(){
  active=null;
  const types=["Truth","Dare"].filter(t=>pool(t).length);
  const heading=title("Turn "+turn+" · Player "+((turn-1)%2+1),esc(names[(turn-1)%2])+"’s turn");
  show(btn("levels",level+" · Change","pill")+heading+
    (types.length ? '<p>Pick a card or leave it to chance.</p><div class="actions">'+types.map(t=>btn(t,icon(t==="Truth"?"heart":"bolt")+t,"choice")).join("")+'</div>'+
    btn("random",icon("shuffle")+" Random","primary full")+extras():
    '<p>No cards available with these settings. Your choices stay private.</p>'+btn("levels","Pick another level","primary full")));
}
function displayCard(){
  show(btn("levels",level+" · Change","pill")+title("Turn "+turn+" · "+active.type,esc(names[(turn-1)%2])+"’s turn")+
    '<article class="card"><div class="label">'+active.type+'</div><div class="quote">'+esc(active.text)+'</div></article>'+
    (remaining?btn("timer","Start timer · "+remaining+"s"):"")+
    '<div class="actions">'+btn("skip","Skip","")+btn("done","Done","primary")+btn("next","Next →","")+'</div>'+
    '<p>Skip freely. Ask first and wait for a clear yes.</p>'+extras());
}
function timer(){
  const b=$('[data-action="timer"]');
  if(tick){clearInterval(tick);tick=null;b.textContent="Resume · "+remaining+"s";return;}
  remaining ||= active.seconds;
  end=Date.now()+remaining*1000;
  b.textContent="Pause · "+remaining+"s";
  tick=setInterval(()=>{
    remaining=Math.max(0,Math.ceil((end-Date.now())/1000));
    b.textContent=remaining?"Pause · "+remaining+"s":"Time’s up · Restart";
    if(!remaining){clearInterval(tick);tick=null;chime(880);}
  },150);
}
function back(){if(active) displayCard();else if(level) choose();else selectLevel();}
function joke(){
  const item=draw("jokes",jokes.map(text=>({text})));
  show(title("Joke break","Sorry in advance.")+'<div class="card"><div class="quote">'+esc(item.text)+'</div></div>'+btn("joke","Another awful joke")+btn("back","Back to game","primary full"));
}
function add(msg=""){
  show(title("Your deck","Add your own")+`
    <p>Saved in this browser. Anyone using this profile can view these cards. Keep them private, safe and optional.</p>
    <form id="editor" autocomplete="off">
    <div class="row"><label>Level<select name="level">${levels.map(l=>`<option ${l===level?"selected":""}>${l}</option>`).join("")}</select></label>
    <label>Card<select name="type"><option>Truth</option><option>Dare</option></select></label></div>
    <label>Prompt<textarea name="text" rows="3" required maxlength="240"></textarea></label>
    <label id="duration" hidden>Optional timer in seconds<input type="number" min="1" max="300" name="seconds"></label>
    <div id="tagbox" hidden><p>Select every topic this card involves. At least one is required.</p>${checklist()}</div>
    <p class="error" role="status">${storageOK?msg:"Storage unavailable. Try localhost."}</p>
    <button class="primary full">Save card</button>
    </form>`+btn("back","Back to game")+
    (level===dark?'<p>Manage saved cards from level selection.</p>':
    `<details><summary>Manage saved cards (${custom.length})</summary>${custom.map((c,i)=>'<div class="saved">'+esc(c.level+" · "+c.type+" — "+c.text)+btn("delete"+i,"Delete","plain")+'</div>').join("")}</details>`));
  $("#editor").onchange=editorFields;editorFields();
}
function editorFields(){
  const f=$("#editor").elements;
  $("#tagbox").hidden=f.level.value!==dark;
  $("#duration").hidden=f.seconds.disabled=f.type.value!=="Dare";
}
app.addEventListener("submit",e=>{
  e.preventDefault();
  const data=new FormData(e.target);
  if(e.target.id==="players"){
    names=[data.get("p0").trim(),data.get("p1").trim()]; chime();selectLevel();return;
  }
  const c={level:data.get("level"),type:data.get("type"),text:data.get("text").trim(),seconds:Number(data.get("seconds")),tags:data.get("level")===dark?data.getAll("tag"):[]};
  let error="";
  if(!c.text) error="Write a prompt first.";
  else if(c.level===dark&&!c.tags.length) error="Choose the relevant topics first.";
  else if(built.concat(custom).some(x=>x.text.toLowerCase()===c.text.toLowerCase())) error="That card already exists.";
  if(error) $(".error").textContent=error;
  else if(save(custom.concat(c))) add("Card saved.");
});
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-action]")?.dataset.action;
  if(!a)return;
  if(a==="stop")return start();
  if(a==="sound"){sound=!sound;chime();header();return;}
  if(a==="levels")return selectLevel();
  if(a==="reset"){
    if(previousScreen)return;
    const saved=document.createDocumentFragment();
    saved.append(...app.childNodes);
    show(title("New round","Reset the game?")+'<p>Clear turns, agreements, topic choices and card history. Keep names and saved cards.</p>'+btn("restart","Reset game","primary full")+btn("backReset","Cancel"));
    previousScreen=saved;
    return;
  }
  if(a==="restart"){turn=1;seen.clear();return selectLevel();}
  if(a==="backReset"){
    app.replaceChildren(previousScreen);
    previousScreen=null;
    const timerButton=$('[data-action="timer"]');
    if(timerButton && remaining)timerButton.textContent="Start timer · "+remaining+"s";
    app.focus();
    return;
  }
  const i=Number(a.slice(-1));
  if(a.startsWith("level")){level=levels[i];return i>1?handoff(0):choose();}
  if(a.startsWith("ready"))return consent(i);
  if(a.startsWith("agree")){
    app.querySelectorAll("input:checked").forEach(el=>blocked.add(el.value));
    return i===0?handoff(1):choose();
  }
  if(a==="add")return add();
  if(a.startsWith("delete")){
    const index=Number(a.slice(6));
    if(save(custom.filter((_,j)=>j!==index)))add("Card deleted.");
    return;
  }
  if(a==="joke")return joke();
  if(a==="back")return back();
  if(a==="timer")return timer();
  if(["skip","done","next"].includes(a)){
    if(a==="done")chime(720);
    turn++;return choose();
  }
  if(["Truth","Dare","random"].includes(a)){
    const available=["Truth","Dare"].filter(t=>pool(t).length);
    const type=a==="random"?available[Math.floor(Math.random()*available.length)]:a;
    active=draw(level+type,pool(type));remaining=active.seconds;chime();displayCard();
  }
});
start();
