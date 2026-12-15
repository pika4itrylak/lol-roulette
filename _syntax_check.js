
const rolePools={
TOP:"Aatrox Akali Camille ChoGath Darius DrMundo Fiora Garen Gnar Gwen Illaoi Irelia Jax Jayce Kennen Kled Malphite Mordekaiser Nasus Olaf Ornn Pantheon Poppy Quinn Renekton Rengar Riven Rumble Sett Shen Singed Sion TahmKench Teemo Tryndamere Urgot Volibear Wukong Yasuo Yone Yorick Gragas K Sante".replaceAll(" "," ").split(" "),
JUNGLE:"Amumu BelVeth Brand Briar Camille Diana Ekko Elise Evelynn Fiddlesticks Gragas Graves Hecarim Ivern JarvanIV Karthus Kayn KhaZix Kindred LeeSin Lillia Maokai MasterYi Nidalee Nocturne NunuWillump Olaf Poppy Rammus RekSai Rengar Sejuani Shaco Shyvana Skarner Sylas Taliyah Trundle Udyr Vi Viego Volibear Warwick Wukong XinZhao Zac Zed".split(" "),
MID:"Ahri Akali Anivia Annie AurelionSol Azir Cassiopeia Corki Diana Ekko Fizz Galio Heimerdinger Hwei Irelia Kassadin Katarina LeBlanc Lissandra Lux Malzahar Naafiri Neeko Orianna Pantheon Qiyana Ryze Seraphine Smolder Swain Sylas Syndra Taliyah Talon TwistedFate Veigar Vex Viktor Vladimir Xerath Yasuo Yone Zed Zoe".split(" "),
ADC:"Aphelios Ashe Caitlyn Corki Draven Ezreal Jhin Jinx Kaisa Kalista KogMaw Lucian MissFortune Nilah Samira Senna Seraphine Sivir Smolder Tristana Twitch Varus Vayne Xayah Yasuo".split(" "),
SUPPORT:"Alistar Bard Blitzcrank Braum Brand Janna Karma Leona Lulu Milio Morgana Nami Nautilus Neeko Pantheon Pyke Rakan Rell RenataGlasc Senna Seraphine Shaco Sona Soraka Swain TahmKench Taric Thresh VelKoz Xerath Yuumi Zilean Zyra".split(" ")
};
const counterHints={
NunuWillump:{role:"JUNGLE",picks:["Ivern","XinZhao","Sejuani","Sion","Briar","Kindred","Rammus","Zac","Lillia","Belveth","Shyvana","Zyra","Rengar","Zed","MasterYi"]},
Aatrox:{role:"TOP",picks:["Quinn","Vayne","Malphite"]},Akali:{role:"MID",picks:["Lissandra","Galio","Malzahar"]},Camille:{role:"TOP",picks:["Jax","Poppy","Renekton"]},Darius:{role:"TOP",picks:["Vayne","Quinn","Kayle"]},DrMundo:{role:"TOP",picks:["Gwen","Fiora","Illaoi"]},Fiora:{role:"TOP",picks:["Malphite","Quinn","Poppy"]},Garen:{role:"TOP",picks:["Camille","Kayle","Vayne"]},Gnar:{role:"TOP",picks:["Irelia","Jax","Camille"]},Gwen:{role:"TOP",picks:["Jax","Riven","Fiora"]},Illaoi:{role:"TOP",picks:["Yorick","Mordekaiser","Vayne"]},Irelia:{role:"TOP",picks:["Jax","Poppy","Malphite"]},Jax:{role:"TOP",picks:["Malphite","Gragas","Poppy"]},Malphite:{role:"TOP",picks:["Sylas","Mordekaiser","Gwen"]},Mordekaiser:{role:"TOP",picks:["Fiora","Vayne","Jax"]},Nasus:{role:"TOP",picks:["Vayne","Gwen","Darius"]},Ornn:{role:"TOP",picks:["Fiora","Gwen","Vayne"]},Renekton:{role:"TOP",picks:["Quinn","Vayne","Poppy"]},Sett:{role:"TOP",picks:["Vayne","Quinn","Kennen"]},Shen:{role:"TOP",picks:["Mordekaiser","Gwen","Darius"]},Teemo:{role:"TOP",picks:["Malphite","Ornn","Kennen"]},
Amumu:{role:"JUNGLE",picks:["Kindred","Graves","Nidalee"]},BelVeth:{role:"JUNGLE",picks:["Rammus","Warwick","Poppy"]},Evelynn:{role:"JUNGLE",picks:["RekSai","Rengar","Warwick"]},Graves:{role:"JUNGLE",picks:["Rammus","Warwick","Ivern"]},Kayn:{role:"JUNGLE",picks:["Poppy","Warwick","Rengar"]},KhaZix:{role:"JUNGLE",picks:["Rammus","Poppy","RekSai"]},LeeSin:{role:"JUNGLE",picks:["Poppy","Udyr","RekSai"]},MasterYi:{role:"JUNGLE",picks:["Rammus","Warwick","Amumu"]},Nocturne:{role:"JUNGLE",picks:["Rammus","Udyr","Warwick"]},Shaco:{role:"JUNGLE",picks:["RekSai","LeeSin","Warwick"]},Viego:{role:"JUNGLE",picks:["Rammus","Poppy","Warwick"]},Warwick:{role:"JUNGLE",picks:["Rammus","Kindred","Graves"]},
Ahri:{role:"MID",picks:["Kassadin","Fizz","Naafiri"]},AurelionSol:{role:"MID",picks:["Fizz","Katarina","Syndra"]},Azir:{role:"MID",picks:["Kassadin","Fizz","Naafiri"]},Katarina:{role:"MID",picks:["Galio","Lissandra","Malzahar"]},LeBlanc:{role:"MID",picks:["Lissandra","Galio","Malzahar"]},Lux:{role:"MID",picks:["Fizz","Katarina","Zed"]},Malzahar:{role:"MID",picks:["Kassadin","Xerath","Zed"]},Orianna:{role:"MID",picks:["Fizz","Kassadin","Zed"]},Syndra:{role:"MID",picks:["Fizz","Kassadin","Zed"]},Sylas:{role:"MID",picks:["Akshan","Vex","Cassiopeia"]},Yasuo:{role:"MID",picks:["Pantheon","Renekton","Annie"]},Yone:{role:"MID",picks:["Pantheon","Renekton","Annie"]},Zed:{role:"MID",picks:["Malphite","Lissandra","Pantheon"]},
Aphelios:{role:"ADC",picks:["Caitlyn","Draven","Jhin"]},Ashe:{role:"ADC",picks:["Draven","Lucian","Samira"]},Caitlyn:{role:"ADC",picks:["Draven","Sivir","Nilah"]},Draven:{role:"ADC",picks:["Jinx","Caitlyn","Ashe"]},Ezreal:{role:"ADC",picks:["Draven","Kalista","Jhin"]},Jinx:{role:"ADC",picks:["Draven","Caitlyn","Tristana"]},KaiSa:{role:"ADC",picks:["Draven","Caitlyn","Nilah"]},KogMaw:{role:"ADC",picks:["Draven","Sivir","Twitch"]},Lucian:{role:"ADC",picks:["Draven","Caitlyn","Ashe"]},MissFortune:{role:"ADC",picks:["Draven","Sivir","Samira"]},Samira:{role:"ADC",picks:["Caitlyn","Ashe","Jhin"]},Vayne:{role:"ADC",picks:["Draven","Caitlyn","Jhin"]},Xayah:{role:"ADC",picks:["Caitlyn","Jhin","Draven"]},
Alistar:{role:"SUPPORT",picks:["Janna","Morgana","Bard"]},Blitzcrank:{role:"SUPPORT",picks:["Morgana","Braum","Thresh"]},Braum:{role:"SUPPORT",picks:["Morgana","Zyra","Brand"]},Janna:{role:"SUPPORT",picks:["Nautilus","Blitzcrank","Pyke"]},Lulu:{role:"SUPPORT",picks:["Nautilus","Blitzcrank","Pyke"]},Morgana:{role:"SUPPORT",picks:["Zyra","Brand","Bard"]},Nami:{role:"SUPPORT",picks:["Blitzcrank","Nautilus","Pyke"]},Nautilus:{role:"SUPPORT",picks:["Morgana","Braum","Janna"]},Pyke:{role:"SUPPORT",picks:["Nautilus","Leona","Rell"]},Rakan:{role:"SUPPORT",picks:["Janna","Nautilus","Poppy"]},Thresh:{role:"SUPPORT",picks:["Morgana","Braum","Zyra"]},Yuumi:{role:"SUPPORT",picks:["Nautilus","Blitzcrank","Leona"]}
};
const names={TOP:"Верхняя линия",JUNGLE:"Лес",MID:"Центральная линия",ADC:"Стрелок",SUPPORT:"Поддержка"};
let champions=[],version="",matchupDB=null,lane="TOP",enemyLane="TOP",mode="both",excluded=new Set(JSON.parse(localStorage.getItem("lolExcluded")||"[]")),last=null,busy=false,history=JSON.parse(localStorage.getItem("lolHistory")||"[]");
const $=id=>document.getElementById(id);
function key(s){return s.replace(/[^a-z0-9]/gi,"").toLowerCase()}
function rolesFor(id){
 const found=new Set(Object.entries(rolePools).filter(([r,arr])=>arr.some(x=>key(x)===key(id))).map(([r])=>r));
 if(matchupDB&&matchupDB.matchups)for(const entry of Object.values(matchupDB.matchups)){if(key(entry.championSlug)===key(id)){const role=normalizeLane(entry.lane);if(names[role])found.add(role);}}
 return [...found];
}
async function init(){
 try{
  const [v,md]=await Promise.all([fetch("https://ddragon.leagueoflegends.com/api/versions.json").then(r=>r.json()),fetch("./matchups.json",{cache:"no-store"}).then(r=>r.json())]);version=v[0];matchupDB=md;
  const d=await fetch("https://ddragon.leagueoflegends.com/cdn/"+version+"/data/ru_RU/champion.json").then(r=>r.json());
  champions=Object.values(d.data).map(c=>({...c,roles:rolesFor(c.id)})).sort((a,b)=>a.name.localeCompare(b.name));
  $("count").textContent=champions.length+" чемпионов • версия Data Dragon "+version;
  fillEnemySelect();render();$("count").textContent=champions.length+" чемпионов • данные матчапов: "+Object.keys(matchupDB.matchups||{}).length+" линий/чемпионов";
 }catch(e){$("count").textContent="Не удалось загрузить список. Проверь подключение к интернету.";console.error(e)}
}
function available(forLane=lane){const q=$("search").value.trim().toLowerCase();return champions.filter(c=>c.roles.includes(forLane)&&!excluded.has(c.id)&&(!q||c.name.toLowerCase().includes(q)||c.id.toLowerCase().includes(q)))}
function championById(id){return champions.find(c=>c.id===id);}
function counterSlug(id){
 const aliases={NunuWillump:"nunu",Wukong:"monkeyking",RenataGlasc:"renata-glasc",KSante:"ksante"};
 return (aliases[id]||id).toLowerCase().replace(/[^a-z0-9]/g,"");
}
function normalizeLane(value){
 const v=(value||"").toUpperCase();
 if(v==="JGL"||v==="JUNGLE")return "JUNGLE";
 if(v==="SUP"||v==="SUPPORT")return "SUPPORT";
 if(v==="ADC"||v==="BOT"||v==="BOTTOM")return "ADC";
 return v;
}
function matchupFor(champ,role){
 if(!matchupDB||!matchupDB.matchups)return null;
 const slug=counterSlug(champ.id);
 const wanted=normalizeLane(role);
 for(const entry of Object.values(matchupDB.matchups)){
  if(counterSlug(entry.championSlug)===slug&&normalizeLane(entry.lane)===wanted)return entry;
 }
 return null;
}
function findCounterChampion(item){
 const k=counterSlug(item.championKey||"");
 return champions.find(c=>counterSlug(c.id)===k||key(c.name)===key(item.championName));
}
function counterCard(item){
 const champ=findCounterChampion(item);
 const image=champ?'<img loading="lazy" src="https://ddragon.leagueoflegends.com/cdn/'+version+'/img/champion/'+champ.image.full+'" alt="">':'';
 const name=champ?champ.name:item.championName;
 const tier=item.winRate>=55?"Сильный контрпик":item.winRate>=52?"Преимущество":"Ровный матчап";
 return '<div class="countercard matchup-card">'+image+'<strong>'+name+'</strong><b class="matchup-wr">'+Number(item.winRate).toFixed(1)+'%</b><small>'+tier+' · '+Number(item.playCount).toLocaleString("ru-RU")+' игр</small></div>';
}
function matchupSourceNote(){
 const date=matchupDB&&matchupDB.updatedAt?new Date(matchupDB.updatedAt).toLocaleDateString("ru-RU"):"";
 return '<div class="counterempty matchup-source">Источник: <a class="counterlink" target="_blank" rel="noopener" href="https://github.com/fkher003/LOL-Peak">LOL-Peak</a> · Ranked Emerald+ · набор '+matchupDB.version+' · снимок '+date+'. Процент — винрейт указанного контрпика в матчапе; число игр показано рядом. Это не live-статистика. Данные распространяются по MIT License.</div>';
}
function renderMatchup(champ,role,targetId,titleText){
 const entry=matchupFor(champ,role);
 const target=$(targetId);
 if(!entry||!Array.isArray(entry.counters)||!entry.counters.length){
  target.innerHTML='<div class="counterempty">Для <b>'+champ.name+'</b> на линии «'+names[role]+'» в подключённом наборе пока нет статистической выборки.</div>'+matchupSourceNote();
  return;
 }
 const rows=entry.counters.slice().sort((x,y)=>y.winRate-x.winRate);
 target.innerHTML='<div class="counterempty matchup-heading">'+titleText+' <b>'+champ.name+'</b> · '+names[role]+'.</div><div class="matchup-grid">'+rows.map(counterCard).join("")+'</div>'+matchupSourceNote();
}
function showEnemyCounters(){
 const typed=$("enemySearch").value.trim().toLowerCase();
 const role=$("enemyLane").value;
 const candidates=champions.filter(c=>c.roles.includes(role));
 const enemy=candidates.find(c=>c.name.toLowerCase()===typed||c.id.toLowerCase()===typed)||candidates.find(c=>c.name.toLowerCase().startsWith(typed))||candidates.find(c=>c.name.toLowerCase().includes(typed)||c.id.toLowerCase().includes(typed));
 if(!typed||!enemy){$("counterResult").innerHTML='<div class="counterempty">Не нашёл чемпиона на выбранной линии. Выбери вариант из поиска или уточни имя.</div>';return;}
 renderMatchup(enemy,role,"counterResult","Контрпики против");
}
function showCountersForMyPick(champ){
 const target=$("myCounterResult");
 const wanted=normalizeLane(lane);
 const ownSlug=counterSlug(champ.id);
 const rows=[];
 if(matchupDB&&matchupDB.matchups){
  for(const entry of Object.values(matchupDB.matchups)){
   if(normalizeLane(entry.lane)!==wanted)continue;
   const against=entry.counters.find(x=>counterSlug(x.championKey)===ownSlug||key(x.championName)===key(champ.name));
   if(!against)continue;
   const opponent=champions.find(c=>counterSlug(c.id)===counterSlug(entry.championSlug));
   if(opponent)rows.push({championKey:opponent.id,championName:opponent.name,winRate:against.winRate,playCount:against.playCount,tier:against.tier});
  }
 }
 rows.sort((a,b)=>b.winRate-a.winRate);
 if(!rows.length){
  target.innerHTML='<div class="counterempty">Для <b>'+champ.name+'</b> на линии «'+names[lane]+'» в наборе пока нет обратной статистики матчапов.</div>'+matchupSourceNote();
  return;
 }
 target.innerHTML='<div class="counterempty matchup-heading">Противники с преимуществом над <b>'+champ.name+'</b> · '+names[lane]+'.</div><div class="matchup-grid">'+rows.map(counterCard).join("")+'</div>'+matchupSourceNote();
}
function fillEnemySelect(){
 $("enemyLane").value=enemyLane;
 const role=$("enemyLane").value;
 const list=champions.filter(c=>c.roles.includes(role)).sort((a,b)=>a.name.localeCompare(b.name));
 $("enemyOptions").innerHTML=list.map(c=>'<option value="'+c.name+'"></option>').join("");
 $("enemySearch").value="";
 $("enemySearch").placeholder="Поиск среди "+list.length+" чемпионов линии «"+names[role]+"»…";
}
function saveState(){localStorage.setItem("lolExcluded",JSON.stringify([...excluded]));localStorage.setItem("lolHistory",JSON.stringify(history));}
function drawHistory(){$("historyList").innerHTML=history.length?history.map(x=>'<span class="historyitem">'+x+'</span>').join(""):'<span class="count">Пока пусто — крути рулетку!</span>';}
function render(){
 const q=$("search").value.trim().toLowerCase();
 const arr=champions.filter(c=>c.roles.includes(lane)&&(!q||c.name.toLowerCase().includes(q)||c.id.toLowerCase().includes(q))).filter(c=>$("showExcluded").checked||!excluded.has(c.id));
 $("grid").innerHTML=arr.map(c=>'<button class="tile '+(excluded.has(c.id)?'off':'')+'" data-id="'+c.id+'" title="'+c.name+'"><img loading="lazy" src="https://ddragon.leagueoflegends.com/cdn/'+version+'/img/champion/'+c.image.full+'" alt=""><span>'+c.name+'</span></button>').join("");
 $("grid").querySelectorAll(".tile").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.id;if(mode==="role"){const c=champions.find(x=>x.id===id);if(!c)return;$("champName").textContent=c.name;$("champTitle").textContent=c.title;$("laneLabel").textContent=names[lane].toUpperCase();const img=$("splash");img.hidden=false;img.style.opacity=0;img.src="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/"+c.id+"_0.jpg";img.onload=()=>img.style.opacity=1;$("placeholder").style.display="none";return;}excluded.has(id)?excluded.delete(id):excluded.add(id);saveState();render()}));
 $("count").textContent=available().length+" доступно из "+champions.filter(c=>c.roles.includes(lane)).length+" для этой линии";
}
function choose(){
 let pickedLane=lane;
 if(mode==="both"||mode==="role"||mode==="all"){const possible=Object.keys(rolePools);pickedLane=possible[Math.floor(Math.random()*possible.length)];}
 lane=pickedLane;document.querySelectorAll(".lane").forEach(x=>x.classList.toggle("active",x.dataset.lane===lane));render();
 if(mode==="role"){$("champName").textContent="Роль: "+names[lane];$("champTitle").textContent="Теперь выбери чемпиона из списка ниже";$("laneLabel").textContent=names[lane].toUpperCase();$("splash").hidden=true;$("placeholder").style.display="grid";$("placeholder").textContent="⚔";return;}
 const pool=(mode==="all"?champions.filter(c=>!excluded.has(c.id)&&(!$("search").value.trim()||c.name.toLowerCase().includes($("search").value.trim().toLowerCase())||c.id.toLowerCase().includes($("search").value.trim().toLowerCase()))):available(pickedLane));if(!pool.length){$("champName").textContent="Нет чемпионов";$("champTitle").textContent="Сними исключения или измени поиск";return}
 const options=pool.filter(c=>c.id!==last);const c=(options.length?options:pool)[Math.floor(Math.random()*(options.length||pool.length))];last=c.id;lane=pickedLane;
 document.querySelectorAll(".lane").forEach(x=>x.classList.toggle("active",x.dataset.lane===lane));
 $("champName").textContent=c.name;$("champTitle").textContent=c.title;$("laneLabel").textContent=names[lane].toUpperCase();
 history.unshift(names[lane]+" — "+c.name);history=history.slice(0,8);saveState();drawHistory();showCountersForMyPick(c);
 const img=$("splash");img.hidden=false;img.style.opacity=0;img.src="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/"+c.id+"_0.jpg";img.onload=()=>img.style.opacity=1;$("placeholder").style.display="none";
}
function spin(){if(busy||!champions.length)return;busy=true;$("spin").disabled=true;$("spin").textContent="✦ ВЫБИРАЕМ…";let n=0;const t=setInterval(()=>{let rollLane=lane;if(mode==="both"||mode==="role"||mode==="all"){const possible=Object.keys(rolePools);rollLane=possible[Math.floor(Math.random()*possible.length)];}const p=mode==="all"?champions.filter(c=>!excluded.has(c.id)):available(rollLane);if(p.length){const c=p[Math.floor(Math.random()*p.length)];$("champName").textContent=c.name;$("champTitle").textContent=c.title;$("laneLabel").textContent=names[rollLane].toUpperCase()}n++;if(n>15){clearInterval(t);choose();busy=false;$("spin").disabled=false;$("spin").textContent="✦ КРУТИТЬ РУЛЕТКУ ✦"}},75)}
document.querySelectorAll(".mode").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode;document.querySelectorAll(".mode").forEach(x=>x.classList.toggle("active",x===b));$("laneLabel").textContent=mode==="both"?"РОЛЬ И ЧЕМПИОН СЛУЧАЙНО":mode==="role"?"СЛУЧАЙНАЯ РОЛЬ":mode==="all"?"ВСЁ СЛУЧАЙНО":"ВЫБРАННАЯ ЛИНИЯ";}));
document.querySelectorAll(".lane").forEach(b=>b.addEventListener("click",()=>{lane=b.dataset.lane;enemyLane=lane;$("enemyLane").value=enemyLane;last=null;document.querySelectorAll(".lane").forEach(x=>x.classList.toggle("active",x===b));$("laneLabel").textContent=names[lane].toUpperCase();$("champName").textContent="Твой чемпион?";$("champTitle").textContent="Нажми кнопку, чтобы испытать удачу";$("splash").hidden=true;$("placeholder").style.display="grid";render()}));
$("spin").addEventListener("click",spin);$("again").addEventListener("click",spin);$("reset").addEventListener("click",()=>{excluded.clear();saveState();render()});$("search").addEventListener("input",render);$("showExcluded").addEventListener("change",render);
$("installHelpBtn").addEventListener("click",()=> $("installHelp").classList.toggle("open"));
$("counterBtn").addEventListener("click",showEnemyCounters);$("enemyLane").addEventListener("change",()=>{enemyLane=$("enemyLane").value;fillEnemySelect();$("counterResult").innerHTML='<div class="counterempty">Теперь выбери чемпиона на линии «'+names[enemyLane]+'».</div>';});$("enemyLane").addEventListener("change",()=>{enemyLane=$("enemyLane").value;});

drawHistory();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(reg=>reg.update()).catch(err=>console.log("SW:",err)));}
init();
