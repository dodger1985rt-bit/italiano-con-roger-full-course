const STORAGE_KEY = "italianoRogerFullCourseProgress";
const levels = [
  {code:"A1",name:"Beginner",desc:"Build your foundations and everyday phrases.",lessons:[
    ["Greetings and introductions","Say hello and introduce yourself.","Ciao, mi chiamo Roger.","CHOW, mee KYAH-moh ROH-jer.","Hello, my name is Roger.",[["ciao","hello"],["mi chiamo","my name is"],["piacere","nice to meet you"],["buongiorno","good morning"]],"What does 'mi chiamo' mean?",["My name is","I am hungry","Good evening"],0],
    ["Where are you from?","Talk about where you come from.","Sono inglese e vivo a Liverpool.","SOH-no een-GLAY-zeh eh VEE-voh ah LEE-ver-pool.","I am English and I live in Liverpool.",[["sono","I am"],["inglese","English"],["vivo","I live"],["dove","where"]],"What does 'vivo' mean?",["I live","I want","I see"],0],
    ["How are you?","Ask and answer how someone feels.","Sto bene, grazie. E tu?","stoh BEH-neh, GRAHT-see-eh. eh too?","I'm well, thank you. And you?",[["sto","I am / I feel"],["bene","well"],["grazie","thank you"],["e tu?","and you?"]],"How do you say 'thank you'?",["Prego","Grazie","Scusa"],1],
    ["Ordering a drink","Order politely in a café.","Vorrei un'acqua, per favore.","vor-RAY oon AH-kwah, pair fah-VOH-reh.","I would like a water, please.",[["vorrei","I would like"],["un'acqua","a water"],["per favore","please"],["il conto","the bill"]],"What does 'vorrei' mean?",["I would like","I have","I need"],0],
    ["Numbers and prices","Understand simple numbers and prices.","Quanto costa questo?","KWAN-toh KOH-stah KWEH-stoh?","How much does this cost?",[["quanto","how much"],["costa","it costs"],["questo","this"],["euro","euro"]],"What does 'quanto costa?' mean?",["Where is it?","How much does it cost?","What time is it?"],1]
  ]},
  {code:"A2",name:"Elementary",desc:"Handle familiar situations and simple conversations.",lessons:[
    ["Daily routines","Describe your everyday routine.","Di solito mi sveglio alle sette.","dee SOH-lee-toh mee ZVEL-yoh AHL-leh SET-teh.","I usually wake up at seven.",[["di solito","usually"],["mi sveglio","I wake up"],["alle","at"],["sette","seven"]],"What does 'mi sveglio' mean?",["I go to bed","I wake up","I get dressed"],1],
    ["Talking about yesterday","Describe a recent event.","Ieri ho lavorato tutto il giorno.","YEH-ree oh lah-voh-RAH-toot-to eel JOR-noh.","Yesterday I worked all day.",[["ieri","yesterday"],["ho lavorato","I worked"],["tutto","all"],["giorno","day"]],"Which word means yesterday?",["Domani","Oggi","Ieri"],2]
  ]},
  {code:"B1",name:"Intermediate",desc:"Speak with more confidence about experiences and plans.",lessons:[
    ["Talking about experiences","Describe places you have visited.","Ho visitato Roma e Venezia.","oh vee-zee-TAH-toh ROH-mah eh veh-NET-see-ah.","I have visited Rome and Venice.",[["ho visitato","I have visited"],["Roma","Rome"],["e","and"],["Venezia","Venice"]],"How do you say 'I have visited'?",["Sono andato","Ho visitato","Vado"],1],
    ["Future plans","Talk about what you intend to do.","L'anno prossimo andrò in Italia.","LAHN-noh PROH-see-moh an-DROH een ee-TAH-lee-ah.","Next year I will go to Italy.",[["l'anno prossimo","next year"],["andrò","I will go"],["in Italia","to Italy"],["presto","soon"]],"What does 'andrò' mean?",["I went","I go","I will go"],2]
  ]},
  {code:"B2",name:"Upper intermediate",desc:"Develop natural expression and more detailed discussion.",lessons:[
    ["Giving your opinion","Express a balanced opinion.","Secondo me, è una buona idea.","seh-KON-doh meh, eh OO-nah BWOH-nah ee-DEH-ah.","In my opinion, it is a good idea.",[["secondo me","in my opinion"],["è","it is"],["buona","good"],["idea","idea"]],"What does 'secondo me' mean?",["In my opinion","For example","At the moment"],0]
  ]},
  {code:"C1",name:"Advanced",desc:"Understand nuance and communicate fluently.",lessons:[
    ["Nuanced opinions","Use a more considered expression.","Per quanto mi riguarda, sono d'accordo.","pair KWAN-toh mee ree-GWAR-dah, SOH-noh dah-KOR-doh.","As far as I'm concerned, I agree.",[["per quanto mi riguarda","as far as I'm concerned"],["sono d'accordo","I agree"],["tuttavia","however"],["nonostante","despite"]],"How do you say 'I agree'?",["Sono d'accordo","Non lo so","Mi dispiace"],0]
  ]},
  {code:"C2",name:"Proficiency",desc:"Refine precision, idiom and sophisticated communication.",lessons:[
    ["Idiomatic expression","Understand a common Italian idiom.","Alla fine, tutto è bene quel che finisce bene.","AHL-lah FEE-neh, TOOT-toh eh BEH-neh kwel keh fee-NEE-sheh BEH-neh.","All's well that ends well.",[["alla fine","in the end"],["tutto","everything"],["quel che","that which"],["finisce","ends"]],"What does 'alla fine' mean?",["At first","In the end","Right now"],1]
  ]}
];
let progress = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"completed":[],"words":[]}');
let active = null;
const $ = id => document.getElementById(id);
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(progress));renderLevels();updateStats();}
function updateStats(){$("completedCount").textContent=progress.completed.length;$("wordCount").textContent=progress.words.length;}
function renderLevels(){
  $("levels").innerHTML="";
  levels.forEach(level=>{
    const all=level.lessons.length, done=level.lessons.filter((_,i)=>progress.completed.includes(level.code+"-"+i)).length;
    const card=document.createElement("button");card.className="level-card";
    card.innerHTML=`<div class="level-code">${level.code}</div><h3>${level.name}</h3><p>${level.desc}</p><div class="progress-track"><div class="progress-fill" style="width:${all?done/all*100:0}%"></div></div><div class="progress-label"><span>${done} of ${all} complete</span><span>Explore →</span></div>`;
    card.onclick=()=>showLevel(level);$("levels").appendChild(card);
  });updateStats();
}
function showLevel(level){
  $("lessonArea").classList.remove("hidden");
  $("lessonLevel").textContent=level.code+" · "+level.name;
  $("lessonTitle").textContent="Choose a lesson";
  $("lessonDescription").textContent="Start with the first lesson or revisit one you have completed.";
  $("lessonNumber").textContent=level.code;
  $("phraseItalian").textContent="Scegli una lezione.";
  $("phrasePhonetic").textContent="SHAY-lyee OO-nah let-TSYOH-neh.";
  $("phraseEnglish").textContent="Choose a lesson.";
  $("vocab").innerHTML="";$("question").textContent="Your lessons";$("answers").innerHTML="";$("feedback").textContent="";
  const list=document.createElement("div");list.className="answers";
  level.lessons.forEach((lesson,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=(progress.completed.includes(level.code+"-"+i)?"✓ ":"")+`${i+1}. ${lesson[0]}`;b.onclick=()=>openLesson(level,i);list.appendChild(b);});
  $("answers").appendChild(list);active={level,index:0};$("completeBtn").classList.add("hidden");
  $("lessonArea").scrollIntoView({behavior:"smooth",block:"start"});
}
function openLesson(level,i){
  active={level,index:i};const l=level.lessons[i];
  $("lessonLevel").textContent=level.code+" · "+level.name;$("lessonTitle").textContent=l[0];$("lessonDescription").textContent=l[1];$("lessonNumber").textContent=String(i+1).padStart(2,"0");
  $("phraseItalian").textContent=l[2];$("phrasePhonetic").textContent=l[3];$("phraseEnglish").textContent=l[4];
  $("vocab").innerHTML=l[5].map(w=>`<div class="word"><b>${w[0]}</b><span>${w[1]}</span></div>`).join("");
  $("question").textContent=l[6];$("answers").innerHTML="";$("feedback").textContent="";
  l[7].forEach((a,j)=>{const b=document.createElement("button");b.className="answer";b.textContent=a;b.onclick=()=>{[...$("answers").children].forEach(x=>x.classList.remove("correct","wrong"));b.classList.add(j===l[8]?"correct":"wrong");$("feedback").textContent=j===l[8]?"Bravissimo! Correct.":"Not quite — have another try. Riprova!";if(j===l[8]&&!progress.words.includes(l[5][0][0])){progress.words.push(l[5][0][0]);save();}};$("answers").appendChild(b);});
  $("completeBtn").classList.remove("hidden");$("completeBtn").textContent=progress.completed.includes(level.code+"-"+i)?"Lesson completed ✓":"Mark lesson as complete ✓";
}
function speak(){
  if(!active)return;const text=active.level.lessons[active.index][2];
  if(!("speechSynthesis" in window)){alert("Audio playback is not supported by this browser.");return;}
  speechSynthesis.cancel();const utter=new SpeechSynthesisUtterance(text);utter.lang="it-IT";utter.rate=.72;utter.pitch=1;speechSynthesis.speak(utter);
}
$("listenBtn").onclick=speak;$("repeatBtn").onclick=speak;
$("completeBtn").onclick=()=>{if(!active)return;const key=active.level.code+"-"+active.index;if(!progress.completed.includes(key))progress.completed.push(key);save();$("completeBtn").textContent="Lesson completed ✓";};
$("backBtn").onclick=()=>{$("lessonArea").classList.add("hidden");};
$("continueBtn").onclick=()=>{const level=levels.find(x=>x.lessons.some((_,i)=>!progress.completed.includes(x.code+"-"+i)))||levels[0];showLevel(level);openLesson(level,Math.max(0,level.lessons.findIndex((_,i)=>!progress.completed.includes(level.code+"-"+i))));};
$("resetBtn").onclick=()=>{if(confirm("Reset all your lesson progress?")){progress={completed:[],words:[]};save();}};
renderLevels();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));}
