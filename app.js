// ==================== SCENE MANAGER ====================
var SCENES = ["s-intro1","s-intro2","s-intro3","s-roulette","s-rugpull",
"s-format1","s-recap1","s-blackjack","s-carte","s-ville","s-cover",
"s-labyrinth","s-memory","s-crime","s-chiffre","s-heist","s-radio",
"s-paroles","s-interro","s-mois","s-fingerprint","s-morse","s-safe",
"s-cluedo","s-salle","s-blindtest","s-puzzle","s-reveal","s-ticket","s-final"];

function setProgress(id){
  var idx = SCENES.indexOf(id);
  var pct = (idx/(SCENES.length-1))*100;
  document.getElementById("progress").style.width = pct + "%";
}

function goScene(id){
  var cur = document.querySelector(".scene.on");
  if(cur) cur.classList.remove("on");
  var next = document.getElementById(id);
  next.classList.add("on");
  window.scrollTo(0,0);
  setProgress(id);
  if(id==="s-intro3") runKit();
  if(id==="s-rugpull") runRugpull();
  if(id==="s-format1") initFormat();
  if(id==="s-blackjack") initBJ();
  if(id==="s-carte") initCarte();
  if(id==="s-cover") initCover();
  if(id==="s-labyrinth") initLaby();
  if(id==="s-memory") initMemory();
  if(id==="s-crime") initCrime();
  if(id==="s-heist") initHeist();
  if(id==="s-radio") initRadio();
  if(id==="s-paroles") initParoles();
  if(id==="s-interro") initInterro();
  if(id==="s-fingerprint") initFP();
  if(id==="s-cluedo") initCluedo();
  if(id==="s-blindtest") initBlindtest();
  if(id==="s-puzzle") initPuzzle();
  if(id==="s-reveal"){ buildPoster("revealPoster"); fireConfetti(); }
}

// ==================== INTRO 1 : TYPEWRITER ====================
function typeIn(id, text, delay, speed, cb){
  var el = document.getElementById(id);
  if(!el){ if(cb) cb(); return; }
  var i = 0;
  setTimeout(function(){
    var iv = setInterval(function(){
      el.textContent = text.slice(0,i); i++;
      if(i > text.length){ clearInterval(iv); if(cb) cb(); }
    }, speed);
  }, delay);
}
typeIn("i1a","Mathéo…",500,70,function(){
  var big = document.getElementById("i1big");
  var j=0; var word="ATTENTION";
  var iv=setInterval(function(){ big.textContent=word.slice(0,j); j++; if(j>word.length){clearInterval(iv);
    typeIn("i1b","Ton cadeau 2026 arrive dans… quelques étapes.",300,35,function(){
      typeIn("i1c","Mais avant, il va falloir mériter la révélation.",300,28,function(){
        document.getElementById("i1btn").style.display="inline-block";
      });
    });
  }}, 90);
});

// ==================== INTRO 2 : STAMP ====================
var stampDone=false;
var io2 = new MutationObserver(function(){
  var s = document.getElementById("s-intro2");
  if(s.classList.contains("on") && !stampDone){
    stampDone=true;
    setTimeout(function(){ document.getElementById("stamp").classList.add("on"); },400);
  }
});
io2.observe(document.getElementById("s-intro2"),{attributes:true});

// ==================== INTRO 3 : KIT ====================
var kitRan=false;
function runKit(){
  if(kitRan) return; kitRan=true;
  var items = document.querySelectorAll(".kit-item");
  items.forEach(function(it,i){
    setTimeout(function(){ it.classList.add("drop"); }, 300 + i*280);
  });
  setTimeout(function(){ document.getElementById("kitBtn").style.display="inline-block"; }, 300 + items.length*280 + 300);
}

// ==================== ROULETTE ====================
var GIFTS = [
  {t:"Week-end au ski",e:"🎿",c:"#4ab8f0"},
  {t:"Une PS5",e:"🎮",c:"#EF476F"},
  {t:"Caisse de Get 27",e:"🍾",c:"#06D6A0"},
  {t:"Billet pour Bali",e:"✈️",c:"#FF9F1C"},
  {t:"Maillot de l'OM",e:"👕",c:"#118AB2"},
  {t:"Stage de pilotage",e:"🏎️",c:"#c084f0"},
  {t:"AirPods Max",e:"🎧",c:"#FFD166"},
  {t:"Chaîne en or",e:"💎",c:"#EF476F"},
  {t:"McDo à vie",e:"🍔",c:"#06D6A0"},
  {t:"Un gâteau",e:"🎂",c:"#FF9F1C"},
  {t:"Un tatouage",e:"🎨",c:"#118AB2"},
  {t:"???",e:"🎭",c:"#c084f0"}
];
(function buildWheel(){
  var wheel = document.getElementById("wheel");
  var n = GIFTS.length;
  var grad = "conic-gradient(";
  for(var i=0;i<n;i++){
    var a1 = (i/n)*360, a2=((i+1)/n)*360;
    grad += GIFTS[i].c + " " + a1 + "deg " + a2 + "deg";
    if(i<n-1) grad += ",";
  }
  grad += ")";
  wheel.style.background = grad;
  for(var k=0;k<n;k++){
    var ang = (k/n)*360 + (360/n)/2;
    var em = document.createElement("div");
    em.textContent = GIFTS[k].e;
    em.style.cssText = "position:absolute;top:50%;left:50%;font-size:1.3rem;transform:rotate("+ang+"deg) translateY(-120px) rotate("+(-ang)+"deg);transform-origin:0 0";
    wheel.appendChild(em);
  }
})();
var spinCount=0, spinning=false, curRot=0;
function spinWheel(){
  if(spinning) return;
  spinning=true;
  document.getElementById("spinResult").textContent="";
  document.getElementById("spinResult").className="spin-result";
  var pick = Math.floor(Math.random()*GIFTS.length);
  var n=GIFTS.length;
  var target = 360*5 + (360 - (pick/n)*360 - (360/n)/2);
  curRot += target;
  document.getElementById("wheel").style.transform = "rotate("+curRot+"deg)";
  setTimeout(function(){
    spinning=false;
    spinCount++;
    var res = document.getElementById("spinResult");
    res.textContent = GIFTS[pick].e + " " + GIFTS[pick].t;
    // Glitch sur le "???" mystère
    if(GIFTS[pick].t==="???"){
      setTimeout(function(){ res.classList.add("spin-glitch"); setTimeout(function(){ res.textContent=""; res.classList.remove("spin-glitch"); },500); },700);
    }
    document.getElementById("spinCount").textContent = "Tirages : " + spinCount + " / 3 minimum";
    document.getElementById("spinHint").textContent = spinCount<3 ? "👆 encore…" : "👆 ou tourne encore…";
    if(spinCount>=3) document.getElementById("spinDone").style.display="inline-block";
  }, 4100);
}

// ==================== RUG PULL ====================
var rugRan=false;
function runRugpull(){
  if(rugRan) return; rugRan=true;
  var el = document.getElementById("rp1");
  var lines = ["Sympa.","Sauf que non.","Aucun de ces cadeaux n'est le bon.","Ton vrai cadeau, il faut le MÉRITER."];
  var i=0;
  function next(){
    if(i>=lines.length){ document.getElementById("rpBtn").style.display="inline-block"; return; }
    el.style.opacity=0;
    setTimeout(function(){ el.textContent=lines[i]; el.style.transition="opacity .4s"; el.style.opacity=1; i++; setTimeout(next,1400); },300);
  }
  next();
}

// ==================== FORMAT LABYRINTH ====================
var fmtFails=0;
var FMT_TREE = {
  root:{q:"Quel FORMAT prend ton cadeau ?",opts:[
    {t:"Un objet",e:"🎁",go:"objet"},
    {t:"Un voyage",e:"✈️",go:"voyage"},
    {t:"Culinaire",e:"🍽️",go:"resto"},
    {t:"Un événement",e:"🎫",go:"evt"}
  ]},
  evt:{q:"Un événement… quel genre ?",opts:[
    {t:"Un match",e:"⚽",go:"FAIL:Un match ? On te tease mais non."},
    {t:"Un ciné",e:"🎬",go:"FAIL:Un ciné ? Sois sérieux."},
    {t:"Un concert",e:"🎤",go:"WIN"},
    {t:"Un festival",e:"🎪",go:"FAIL:Un festival ? Presque, mais non."}
  ]},
  voyage:{q:"Un voyage ? Où ça ?",opts:[
    {t:"Asie",e:"🌏",go:"asie"},{t:"Amérique",e:"🗽",go:"FAIL:Yanis n'a PAS les moyens de te payer l'Amérique."},
    {t:"Europe",e:"🏰",go:"FAIL:Un city-trip ? Mignon, mais non."},{t:"Afrique",e:"🦁",go:"FAIL:Un safari ? Tu rêves mon grand."}
  ]},
  asie:{q:"Asie… quel pays ?",opts:[
    {t:"Japon",e:"🗾",go:"FAIL:Tokyo ?! Yanis vend un rein alors. Retour."},
    {t:"Thaïlande",e:"🏝️",go:"FAIL:La Thaïlande ? Repose-toi un peu."},
    {t:"Vietnam",e:"🍜",go:"FAIL:Un bon pho, mais non."},
    {t:"Corée",e:"🇰🇷",go:"FAIL:Séoul ? Redescends sur Terre."}
  ]},
  objet:{q:"Un objet… quel type ?",opts:[
    {t:"Tech",e:"📱",go:"tech"},{t:"Vêtement",e:"👔",go:"FAIL:Un vêtement ? T'en as déjà trop."},
    {t:"Bijou",e:"💍",go:"FAIL:Un bijou ? On n'est pas fiancés."},{t:"Déco",e:"🖼️",go:"FAIL:De la déco ? T'es pas si vieux."}
  ]},
  tech:{q:"De la tech… quoi ?",opts:[
    {t:"iPhone",e:"📱",go:"FAIL:Un iPhone ? Tu crois vraiment ?"},
    {t:"MacBook",e:"💻",go:"FAIL:Un MacBook ? Ambitieux. Non."},
    {t:"iPad",e:"📲",go:"FAIL:Un iPad ? Pour faire quoi ?"},
    {t:"Console",e:"🎮",go:"FAIL:Encore une console ?"}
  ]},
  resto:{q:"Culinaire… quel style ?",opts:[
    {t:"Étoilé",e:"⭐",go:"etoile"},{t:"Street food",e:"🌮",go:"FAIL:Un kebab ? Je peux mieux faire."},
    {t:"Cave à vin",e:"🍷",go:"FAIL:T'y connais rien en vin."},{t:"Brunch",e:"🥐",go:"FAIL:Un brunch ? Sérieusement ?"}
  ]},
  etoile:{q:"Étoilé… combien d'étoiles ?",opts:[
    {t:"1 étoile",e:"⭐",go:"FAIL:Même 1 étoile, Yanis transpire."},
    {t:"2 étoiles",e:"✨",go:"FAIL:2 étoiles ? Tu abuses."},
    {t:"3 étoiles",e:"🌟",go:"FAIL:3 étoiles Michelin ?! Tu délires."},
    {t:"Peu importe",e:"🍽️",go:"FAIL:Non, retour au menu."}
  ]}
};
var fmtNode="root";
function initFormat(){ fmtFails=0; fmtNode="root"; renderFormat(); }
function renderFormat(){
  var node = FMT_TREE[fmtNode];
  document.getElementById("fmtQ").textContent = node.q;
  document.getElementById("fmtFail").textContent = "";
  var box = document.getElementById("fmtChoices");
  box.innerHTML = "";
  node.opts.forEach(function(o){
    var d = document.createElement("div");
    d.className = "choice-card";
    d.innerHTML = '<span class="choice-emoji">'+o.e+'</span>'+o.t;
    d.onclick = function(){ handleFormat(o.go); };
    box.appendChild(d);
  });
}
function handleFormat(go){
  if(go==="WIN"){ goScene("s-recap1"); return; }
  if(go.indexOf("FAIL:")===0){
    fmtFails++;
    document.getElementById("fmtFail").textContent = "🚨 " + go.slice(5);
    document.getElementById("fmtFailCount").textContent = "Tentatives ratées : " + fmtFails + (fmtFails>2?" · Yanis fatigue…":"");
    setTimeout(function(){ fmtNode="root"; renderFormat(); }, 1800);
    return;
  }
  fmtNode = go; renderFormat();
}

// ==================== HELPERS COMMUNS ====================
function norm(s){ return (s||"").toLowerCase().replace(/[éè]/g,"e").replace(/[àâ]/g,"a").replace(/[^a-z0-9]/g,""); }

function flashValidate(txt,color,cb){
  var t = document.getElementById("transition-layer");
  t.style.background = "#000";
  t.innerHTML = '<div class="validate-flash" style="color:'+color+'">'+txt+'</div>';
  t.classList.add("on");
  setTimeout(function(){ t.classList.remove("on"); t.innerHTML=""; if(cb) cb(); }, 1400);
}

setProgress("s-intro1");

// ==================== BLACK JACK ====================
var SUITS = ["♠","♥","♦","♣"];
var VALS = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
var bjDeck=[], bjPlayer=[], bjDealer=[], bjStanding=false, bjOver=false;

function bjNewDeck(){
  var d=[];
  for(var s=0;s<4;s++) for(var v=0;v<13;v++) d.push({s:SUITS[s],v:VALS[v]});
  // shuffle
  for(var i=d.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=d[i]; d[i]=d[j]; d[j]=t; }
  return d;
}
function cardVal(c){
  if(c.v==="A") return 11;
  if(c.v==="J"||c.v==="Q"||c.v==="K") return 10;
  return parseInt(c.v);
}
function handScore(h){
  var s=0, aces=0;
  h.forEach(function(c){ s+=cardVal(c); if(c.v==="A") aces++; });
  while(s>21 && aces>0){ s-=10; aces--; }
  return s;
}
function renderCard(c, hidden){
  if(hidden) return '<div class="card card-hidden">?</div>';
  var red = (c.s==="♥"||c.s==="♦") ? "red" : "";
  return '<div class="card '+red+'"><div class="card-val">'+c.v+'</div><div class="card-suit">'+c.s+'</div></div>';
}
function bjRender(){
  var pc = document.getElementById("bjPlayerCards");
  var dc = document.getElementById("bjDealerCards");
  pc.innerHTML = bjPlayer.map(function(c){return renderCard(c,false)}).join("");
  document.getElementById("bjPlayerScore").textContent = "Score : " + handScore(bjPlayer);
  if(bjStanding||bjOver){
    dc.innerHTML = bjDealer.map(function(c){return renderCard(c,false)}).join("");
    document.getElementById("bjDealerScore").textContent = "Score : " + handScore(bjDealer);
  } else {
    dc.innerHTML = renderCard(bjDealer[0],false) + renderCard(bjDealer[1],true);
    document.getElementById("bjDealerScore").textContent = "Score : ?";
  }
}
function initBJ(){
  bjDeck = bjNewDeck();
  bjPlayer = [bjDeck.pop(), bjDeck.pop()];
  bjDealer = [bjDeck.pop(), bjDeck.pop()];
  bjStanding=false; bjOver=false;
  document.getElementById("bjMsg").textContent="";
  document.getElementById("bjHit").disabled=false;
  document.getElementById("bjStand").disabled=false;
  document.getElementById("bjNext").style.display="none";
  bjRender();
  if(handScore(bjPlayer)===21) bjStand();
}
function bjHit(){
  if(bjOver) return;
  bjPlayer.push(bjDeck.pop());
  bjRender();
  if(handScore(bjPlayer)>21){ bjEnd("bust"); }
  else if(handScore(bjPlayer)===21){ bjStand(); }
}
function bjStand(){
  if(bjOver) return;
  bjStanding=true;
  document.getElementById("bjHit").disabled=true;
  document.getElementById("bjStand").disabled=true;
  var iv = setInterval(function(){
    if(handScore(bjDealer)<17){ bjDealer.push(bjDeck.pop()); bjRender(); }
    else { clearInterval(iv); bjResolve(); }
  }, 700);
}
function bjResolve(){
  var p = handScore(bjPlayer), d = handScore(bjDealer);
  if(d>21) bjEnd("win");
  else if(p>d) bjEnd("win");
  else if(p===d) bjEnd("push");
  else bjEnd("lose");
}
function bjEnd(res){
  bjOver=true; bjRender();
  var msg = document.getElementById("bjMsg");
  if(res==="win"){
    msg.textContent = "✓ TU GAGNES";
    msg.style.color = "#06D6A0";
    var tbl = document.getElementById("bjTable");
    var token = document.createElement("div");
    token.className="bj-token"; token.textContent="🎤";
    tbl.appendChild(token);
    setTimeout(function(){
      var caption = document.createElement("div");
      caption.className="mono";
      caption.style.cssText="font-size:11px;color:#FFD166;letter-spacing:2px;margin-top:.5rem";
      caption.textContent="Un premier fragment. Continue.";
      tbl.appendChild(caption);
      document.getElementById("bjNext").style.display="inline-block";
    }, 800);
  } else {
    msg.textContent = res==="bust" ? "✗ BUST — la maison gagne" : res==="push" ? "= ÉGALITÉ — rejoue" : "✗ PERDU — rejoue";
    msg.style.color = "#c1121f";
    setTimeout(initBJ, 2200);
  }
}

// ==================== CARTE ENQUETEUR (durcie) ====================
// 8 indices, seulement 5 sont vrais pour CONCERT, les autres sont des pièges
var CARTE_NOTES = [
  {id:"n1",t:"Bruit de foule 🔊",x:8,y:10,valid:true},
  {id:"n2",t:"Grande scène 🎭",x:70,y:6,valid:true},
  {id:"n3",t:"Micro 🎤",x:8,y:38,valid:true},
  {id:"n4",t:"Musique live 🎵",x:74,y:32,valid:true},
  {id:"n5",t:"Guitare, batterie 🥁",x:38,y:82,valid:true},
  {id:"n6",t:"Ballon rond ⚽",x:6,y:66,valid:false,fake:"match"},
  {id:"n7",t:"Chapiteau ⛺",x:78,y:60,valid:false,fake:"festival"},
  {id:"n8",t:"Écran géant 🎬",x:70,y:85,valid:false,fake:"match"}
];
var CARTE_TARGETS = [
  {id:"t-concert",label:"🎤 CONCERT",x:35,y:45,correct:true},
  {id:"t-match",label:"⚽ MATCH",x:8,y:88,correct:false},
  {id:"t-festival",label:"🎪 FESTIVAL",x:78,y:88,correct:false}
];
var carteSelected=null, carteLinked={};
function initCarte(){
  carteSelected=null; carteLinked={};
  var board = document.getElementById("corkboard");
  var svg = document.getElementById("linkLayer");
  board.querySelectorAll(".clue-note,.target-note").forEach(function(e){e.remove()});
  svg.innerHTML="";
  CARTE_TARGETS.forEach(function(tg){
    var d = document.createElement("div");
    d.className="target-note"; d.id=tg.id;
    d.style.left=tg.x+"%"; d.style.top=tg.y+"%";
    d.textContent=tg.label;
    d.onclick = function(){ linkTo(tg); };
    board.appendChild(d);
  });
  CARTE_NOTES.forEach(function(nt){
    var d = document.createElement("div");
    d.className="clue-note"; d.id=nt.id;
    d.style.left=nt.x+"%"; d.style.top=nt.y+"%";
    d.innerHTML='<div class="clue-pin"></div>'+nt.t;
    d.onclick = function(){ selectNote(nt.id); };
    board.appendChild(d);
  });
  document.getElementById("carteStatus").textContent = "0 / 5 bons fils reliés";
}
function selectNote(id){
  if(carteLinked[id]) return;
  document.querySelectorAll(".clue-note").forEach(function(e){e.classList.remove("selected")});
  carteSelected = id;
  document.getElementById(id).classList.add("selected");
}
function linkTo(tg){
  if(!carteSelected) return;
  var note = CARTE_NOTES.find(function(n){return n.id===carteSelected});
  if(!note) return;
  // Cas cible incorrecte → refuse et flash rouge
  if(!tg.correct){
    var tel = document.getElementById(tg.id);
    tel.classList.add("wrong");
    setTimeout(function(){ tel.classList.remove("wrong"); }, 500);
    return;
  }
  // Cible correcte (CONCERT) : seulement les 5 vrais indices sont acceptés
  if(!note.valid){
    var tel2 = document.getElementById(tg.id);
    tel2.classList.add("wrong");
    setTimeout(function(){ tel2.classList.remove("wrong"); }, 500);
    document.getElementById(carteSelected).classList.remove("selected");
    carteSelected=null;
    return;
  }
  carteLinked[carteSelected]=true;
  var noteEl = document.getElementById(carteSelected);
  noteEl.classList.remove("selected"); noteEl.classList.add("linked");
  var board = document.getElementById("corkboard");
  var svg = document.getElementById("linkLayer");
  var br = board.getBoundingClientRect();
  var nr = noteEl.getBoundingClientRect();
  var tr = document.getElementById(tg.id).getBoundingClientRect();
  var x1 = (nr.left+nr.width/2 - br.left);
  var y1 = (nr.top+nr.height/2 - br.top);
  var x2 = (tr.left+tr.width/2 - br.left);
  var y2 = (tr.top+tr.height/2 - br.top);
  var ln = document.createElementNS("http://www.w3.org/2000/svg","line");
  ln.setAttribute("x1",x1); ln.setAttribute("y1",y1);
  ln.setAttribute("x2",x2); ln.setAttribute("y2",y2);
  ln.setAttribute("stroke","#c1121f"); ln.setAttribute("stroke-width","2");
  svg.appendChild(ln);
  carteSelected=null;
  var validLinked = Object.keys(carteLinked).filter(function(k){
    return CARTE_NOTES.find(function(n){return n.id===k}).valid;
  }).length;
  document.getElementById("carteStatus").textContent = validLinked + " / 5 bons fils reliés";
  if(validLinked>=5){
    document.getElementById("t-concert").classList.add("correct");
    setTimeout(function(){
      document.getElementById("carteStatus").innerHTML = "<span style='color:#06D6A0'>✓ Tout mène à un CONCERT.</span>";
      setTimeout(function(){ goScene("s-ville"); }, 1400);
    }, 500);
  }
}

// ==================== ENIGMES TEXTE ====================
var ANSWERS = {
  ville:["marseille"],
  chiffre:["a7"],
  mois:["avril","avril2027"],
  morse:["2027"],
  salle:["stadedefrance","sdf","lestadedefrance"]
};
var HINTS = {
  ville:["Ce n'est PAS Aix.","La cité phocéenne, le Vieux-Port.","6 lettres. Commence par M."],
  chiffre:["Une lettre + un chiffre.","L'autoroute qui descend vers le Sud.","A_ · le chiffre est entre 5 et 9."],
  mois:["C'est un mois du printemps.","Le 4ème mois de l'année.","6 lettres, commence par A."],
  morse:["Décode chaque groupe : 2, puis 0, puis 2, puis 7.","C'est une année récente.","2 0 2 7."],
  salle:["C'est à Saint-Denis, au nord de Paris.","Ouvert en 1998 pour la Coupe du Monde.","Stade de _______"]
};
var hintIdx = {ville:0,chiffre:0,mois:0,morse:0,salle:0};
function showHint(key){
  var arr = HINTS[key];
  var i = hintIdx[key];
  if(i>=arr.length) i=arr.length-1;
  document.getElementById(key+"-hint").textContent = "💡 " + arr[i];
  if(hintIdx[key]<arr.length-1) hintIdx[key]++;
}
function checkAnswer(key){
  var inp = document.getElementById(key+"Input");
  var val = norm(inp.value);
  var ok = ANSWERS[key].some(function(a){ return norm(a)===val; });
  if(!val){ inp.classList.add("wrong"); setTimeout(function(){inp.classList.remove("wrong")},400); return; }
  if(ok){
    inp.classList.remove("wrong");
    handleEnigmaSuccess(key);
  } else {
    inp.classList.add("wrong");
    setTimeout(function(){inp.classList.remove("wrong")},400);
  }
}
function handleEnigmaSuccess(key){
  if(key==="ville"){ flashValidate("MARSEILLE ✓","#118AB2", function(){ goScene("s-cover"); }); }
  else if(key==="chiffre"){ carTransition(); }
  else if(key==="mois"){ calTransition(); }
  else if(key==="morse"){ flashValidate("2027 ✓","#FFD166", function(){ goScene("s-safe"); }); }
  else if(key==="salle"){ stadeTransition(); }
}

// ==================== COVER MATCH ====================
// Une cover reste orpheline : "L'inconnu"
var COVER_PAIRS = [
  {cover:"BANDIT SAOUL",artist:"Nekfeu",id:"nek"},
  {cover:"LEGENDARY",artist:"Ninho",id:"nin"},
  {cover:"LITHOPÉDION",artist:"Damso",id:"dam"},
  {cover:"POLAK",artist:"PLK",id:"plk"},
  {cover:"C'EST LA VIE",artist:"Jul",id:"jul"},
  {cover:"???",artist:null,id:"unknown"}  // orphan
];
var covSelected = null;
var covLinked = {};

function initCover(){
  covSelected = null; covLinked = {};
  var col1 = document.getElementById("covCol1");
  var col2 = document.getElementById("covCol2");
  var svg = document.getElementById("covSvg");
  col1.innerHTML=""; col2.innerHTML=""; svg.innerHTML="";
  // Colonne 1 : covers (mélangées)
  var covers = COVER_PAIRS.slice();
  for(var i=covers.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=covers[i]; covers[i]=covers[j]; covers[j]=t; }
  covers.forEach(function(p){
    var d = document.createElement("div");
    d.className="cover-item cover-img"+(p.artist===null?" orphan":"");
    d.textContent = p.cover;
    d.setAttribute("data-id", p.id);
    d.setAttribute("data-side", "left");
    d.onclick = function(){ covSelect(this); };
    col1.appendChild(d);
  });
  // Colonne 2 : artistes (mélangés, SCH n'est PAS dans la liste)
  var artists = COVER_PAIRS.filter(function(p){return p.artist!==null});
  for(var k=artists.length-1;k>0;k--){ var m=Math.floor(Math.random()*(k+1)); var u=artists[k]; artists[k]=artists[m]; artists[m]=u; }
  artists.forEach(function(p){
    var d = document.createElement("div");
    d.className="cover-item";
    d.textContent = p.artist;
    d.setAttribute("data-id", p.id);
    d.setAttribute("data-side", "right");
    d.onclick = function(){ covSelect(this); };
    col2.appendChild(d);
  });
  document.getElementById("covStatus").textContent = "0 / 5 liens tracés";
  // Resize SVG to match
  setTimeout(function(){
    var wrap = document.getElementById("coverWrap");
    svg.setAttribute("width", wrap.offsetWidth);
    svg.setAttribute("height", wrap.offsetHeight);
  }, 50);
}
function covSelect(el){
  var id = el.getAttribute("data-id");
  var side = el.getAttribute("data-side");
  if(covLinked[id]) return;
  if(covSelected){
    if(covSelected.side===side){
      // reselect
      document.querySelector('.cover-item[data-id="'+covSelected.id+'"][data-side="'+covSelected.side+'"]').classList.remove("selected");
      covSelected = {id:id, side:side, el:el};
      el.classList.add("selected");
    } else {
      // try link
      if(covSelected.id===id){
        // correct pair
        covLinked[id] = true;
        el.classList.remove("selected"); el.classList.add("linked");
        covSelected.el.classList.remove("selected"); covSelected.el.classList.add("linked");
        drawCovLink(covSelected.el, el);
        covSelected = null;
        var count = Object.keys(covLinked).length;
        document.getElementById("covStatus").textContent = count + " / 5 liens tracés";
        if(count>=5){
          setTimeout(function(){
            document.getElementById("covStatus").innerHTML = "<span style='color:#c1121f'>⚠ Une cover reste orpheline. Un artiste manque à l'appel…</span>";
            setTimeout(function(){ goScene("s-labyrinth"); }, 2600);
          }, 500);
        }
      } else {
        // wrong pair — flash
        el.classList.add("wrong");
        covSelected.el.classList.add("wrong");
        setTimeout(function(){
          el.classList.remove("wrong","selected");
          covSelected.el.classList.remove("wrong","selected");
          covSelected = null;
        }, 500);
      }
    }
  } else {
    covSelected = {id:id, side:side, el:el};
    el.classList.add("selected");
  }
}
function drawCovLink(el1, el2){
  var svg = document.getElementById("covSvg");
  var wrap = document.getElementById("coverWrap");
  var br = wrap.getBoundingClientRect();
  var r1 = el1.getBoundingClientRect();
  var r2 = el2.getBoundingClientRect();
  var x1 = r1.right - br.left;
  var y1 = r1.top + r1.height/2 - br.top;
  var x2 = r2.left - br.left;
  var y2 = r2.top + r2.height/2 - br.top;
  var ln = document.createElementNS("http://www.w3.org/2000/svg","line");
  ln.setAttribute("x1",x1); ln.setAttribute("y1",y1);
  ln.setAttribute("x2",x2); ln.setAttribute("y2",y2);
  ln.setAttribute("stroke","#06D6A0"); ln.setAttribute("stroke-width","2");
  ln.setAttribute("stroke-dasharray","5,3");
  svg.appendChild(ln);
}

// ==================== LABYRINTHE 15x15 ====================
var LABY_SIZE = 15, LABY_CELL = 22;
var labyGrid=[], labyPX=0, labyPY=0, labyItems={key:false,ticket:false,note:false};
var labyItemPos = {};

function labyGen(){
  // init walls
  var g=[];
  for(var r=0;r<LABY_SIZE;r++){
    g[r]=[];
    for(var c=0;c<LABY_SIZE;c++) g[r][c]={t:true,r:true,b:true,l:true,v:false};
  }
  // recursive backtracker iterative
  var stack=[[0,0]]; g[0][0].v=true;
  var dirs=[[-1,0,'t','b'],[1,0,'b','t'],[0,-1,'l','r'],[0,1,'r','l']];
  while(stack.length){
    var cur=stack[stack.length-1], cr=cur[0], cc=cur[1], nb=[];
    for(var i=0;i<dirs.length;i++){
      var nr=cr+dirs[i][0], nc=cc+dirs[i][1];
      if(nr>=0&&nr<LABY_SIZE&&nc>=0&&nc<LABY_SIZE&&!g[nr][nc].v) nb.push(i);
    }
    if(nb.length){
      var p=nb[Math.floor(Math.random()*nb.length)], d=dirs[p];
      var nr2=cr+d[0], nc2=cc+d[1];
      g[cr][cc][d[2]]=false; g[nr2][nc2][d[3]]=false; g[nr2][nc2].v=true;
      stack.push([nr2,nc2]);
    } else stack.pop();
  }
  return g;
}

function initLaby(){
  labyGrid = labyGen();
  labyPX=0; labyPY=0;
  labyItems={key:false,ticket:false,note:false};
  // place items at fixed spots
  labyItemPos = {
    key:    {x: 7, y: 3},
    ticket: {x: 3, y: 10},
    note:   {x: 11, y: 7}
  };
  document.getElementById("lb-key").classList.remove("got");
  document.getElementById("lb-ticket").classList.remove("got");
  document.getElementById("lb-note").classList.remove("got");
  labyDraw();
  // keyboard listener
  document.removeEventListener("keydown", labyKey);
  document.addEventListener("keydown", labyKey);
}
function labyKey(e){
  var sc = document.getElementById("s-labyrinth");
  if(!sc.classList.contains("on")) return;
  if(e.key==="ArrowUp"){e.preventDefault();labyMove(0,-1);}
  else if(e.key==="ArrowDown"){e.preventDefault();labyMove(0,1);}
  else if(e.key==="ArrowLeft"){e.preventDefault();labyMove(-1,0);}
  else if(e.key==="ArrowRight"){e.preventDefault();labyMove(1,0);}
}
function labyMove(dx,dy){
  var cell = labyGrid[labyPY][labyPX];
  if(dx===1 && cell.r) return;
  if(dx===-1 && cell.l) return;
  if(dy===1 && cell.b) return;
  if(dy===-1 && cell.t) return;
  labyPX+=dx; labyPY+=dy;
  // check items
  Object.keys(labyItemPos).forEach(function(k){
    var p = labyItemPos[k];
    if(labyPX===p.x && labyPY===p.y && !labyItems[k]){
      labyItems[k]=true;
      document.getElementById("lb-"+k).classList.add("got");
    }
  });
  labyDraw();
  // exit
  if(labyPX===LABY_SIZE-1 && labyPY===LABY_SIZE-1){
    var allGot = labyItems.key && labyItems.ticket && labyItems.note;
    setTimeout(function(){
      if(allGot){
        flashValidate("SORTI ✓","#06D6A0", function(){ goScene("s-memory"); });
      } else {
        // force retour sur soi-même si tous pas ramassés
        // en réalité on laisse passer quand même — juste un message plus court
        flashValidate("SORTIE","#FFD166", function(){ goScene("s-memory"); });
      }
    }, 200);
  }
}
function labyDraw(){
  var cv = document.getElementById("labyCanvas");
  var ctx = cv.getContext("2d");
  ctx.clearRect(0,0,cv.width,cv.height);
  // walls
  ctx.strokeStyle = "#FFD166";
  ctx.lineWidth = 1.5;
  for(var r=0;r<LABY_SIZE;r++){
    for(var c=0;c<LABY_SIZE;c++){
      var x=c*LABY_CELL, y=r*LABY_CELL, cell=labyGrid[r][c];
      if(cell.t){ ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+LABY_CELL,y); ctx.stroke(); }
      if(cell.r){ ctx.beginPath(); ctx.moveTo(x+LABY_CELL,y); ctx.lineTo(x+LABY_CELL,y+LABY_CELL); ctx.stroke(); }
      if(cell.b){ ctx.beginPath(); ctx.moveTo(x,y+LABY_CELL); ctx.lineTo(x+LABY_CELL,y+LABY_CELL); ctx.stroke(); }
      if(cell.l){ ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x,y+LABY_CELL); ctx.stroke(); }
    }
  }
  // items
  ctx.font = "14px sans-serif";
  ctx.textAlign="center"; ctx.textBaseline="middle";
  Object.keys(labyItemPos).forEach(function(k){
    if(labyItems[k]) return;
    var p = labyItemPos[k];
    var e = k==="key"?"🔑":k==="ticket"?"🎫":"📝";
    ctx.fillText(e, p.x*LABY_CELL+LABY_CELL/2, p.y*LABY_CELL+LABY_CELL/2);
  });
  // exit
  ctx.fillStyle="#c1121f";
  ctx.fillRect((LABY_SIZE-1)*LABY_CELL+3, (LABY_SIZE-1)*LABY_CELL+3, LABY_CELL-6, LABY_CELL-6);
  ctx.fillStyle="#fff"; ctx.font="10px sans-serif";
  ctx.fillText("🚪",(LABY_SIZE-1)*LABY_CELL+LABY_CELL/2, (LABY_SIZE-1)*LABY_CELL+LABY_CELL/2);
  // player
  ctx.fillStyle="#06D6A0";
  ctx.beginPath();
  ctx.arc(labyPX*LABY_CELL+LABY_CELL/2, labyPY*LABY_CELL+LABY_CELL/2, LABY_CELL/3, 0, Math.PI*2);
  ctx.fill();
  ctx.font="12px sans-serif"; ctx.fillStyle="#000";
  ctx.fillText("🕵️", labyPX*LABY_CELL+LABY_CELL/2, labyPY*LABY_CELL+LABY_CELL/2);
}

// ==================== MEMORY 8 paires ====================
// Silhouettes/emojis stylisés (pas de vrais visages, respect droits image)
var MEM_PAIRS = [
  {id:"jul",emoji:"🎤",label:"JUL"},
  {id:"plk",emoji:"🎧",label:"PLK"},
  {id:"nin",emoji:"💎",label:"NINHO"},
  {id:"boo",emoji:"👑",label:"BOOBA"},
  {id:"dam",emoji:"🔥",label:"DAMSO"},
  {id:"nek",emoji:"📖",label:"NEKFEU"},
  {id:"gaz",emoji:"❄️",label:"GAZO"},
  {id:"maes",emoji:"⚡",label:"MAES"}
];
var memCards=[], memFlipped=[], memMatched=0, memLock=false;

function initMemory(){
  memMatched=0; memFlipped=[]; memLock=false;
  memCards = [];
  MEM_PAIRS.forEach(function(p){
    memCards.push({id:p.id,label:p.label,emoji:p.emoji,type:"emoji"});
    memCards.push({id:p.id,label:p.label,emoji:p.emoji,type:"label"});
  });
  // shuffle
  for(var i=memCards.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=memCards[i]; memCards[i]=memCards[j]; memCards[j]=t; }
  var grid = document.getElementById("memGrid");
  grid.innerHTML="";
  memCards.forEach(function(c,i){
    var d = document.createElement("div");
    d.className="mem-card"; d.setAttribute("data-i",i);
    d.innerHTML = '<span class="mem-hidden">?</span>';
    d.onclick = function(){ memFlip(i,d,c); };
    grid.appendChild(d);
  });
  document.getElementById("memStatus").textContent = "0 / 8 paires";
}
function memFlip(i,el,c){
  if(memLock) return;
  if(el.classList.contains("flipped") || el.classList.contains("matched")) return;
  el.classList.add("flipped");
  el.innerHTML = c.type==="emoji" ? '<span style="font-size:1.8rem">'+c.emoji+'</span>' : '<span style="font-family:Bebas Neue,sans-serif;font-size:.85rem;letter-spacing:1px">'+c.label+'</span>';
  memFlipped.push({i:i,el:el,c:c});
  if(memFlipped.length===2){
    memLock=true;
    var a=memFlipped[0], b=memFlipped[1];
    if(a.c.id===b.c.id){
      setTimeout(function(){
        a.el.classList.add("matched"); b.el.classList.add("matched");
        memMatched++;
        document.getElementById("memStatus").textContent = memMatched + " / 8 paires";
        memFlipped=[]; memLock=false;
        if(memMatched>=8){
          setTimeout(function(){
            document.getElementById("memStatus").innerHTML = "<span style='color:#c1121f'>⚠ Un rappeur manque à l'appel…</span>";
            setTimeout(function(){ goScene("s-crime"); }, 2200);
          }, 500);
        }
      }, 500);
    } else {
      setTimeout(function(){
        a.el.classList.remove("flipped"); b.el.classList.remove("flipped");
        a.el.innerHTML='<span class="mem-hidden">?</span>';
        b.el.innerHTML='<span class="mem-hidden">?</span>';
        memFlipped=[]; memLock=false;
      }, 900);
    }
  }
}

// ==================== SCENE DE CRIME (loupe) ====================
var crimeFound = {ticket:false,poster:false,plate:false};
function initCrime(){
  crimeFound = {ticket:false,poster:false,plate:false};
  document.getElementById("cf-ticket").classList.remove("on");
  document.getElementById("cf-poster").classList.remove("on");
  document.getElementById("cf-plate").classList.remove("on");
  document.getElementById("crimeStatus").textContent = "0 / 3 trouvés";
  document.getElementById("obj-ticket").classList.remove("found");
  document.getElementById("obj-poster").classList.remove("found");
  document.getElementById("obj-plate").classList.remove("found");
  var scene = document.getElementById("crimeScene");
  var mask = document.getElementById("crimeMask");
  scene.onmousemove = function(e){
    var r = scene.getBoundingClientRect();
    mask.style.setProperty("--x", (e.clientX-r.left)+"px");
    mask.style.setProperty("--y", (e.clientY-r.top)+"px");
  };
  scene.ontouchmove = function(e){
    var r = scene.getBoundingClientRect();
    var t = e.touches[0];
    mask.style.setProperty("--x", (t.clientX-r.left)+"px");
    mask.style.setProperty("--y", (t.clientY-r.top)+"px");
    e.preventDefault();
  };
  scene.ontouchstart = function(e){
    var r = scene.getBoundingClientRect();
    var t = e.touches[0];
    mask.style.setProperty("--x", (t.clientX-r.left)+"px");
    mask.style.setProperty("--y", (t.clientY-r.top)+"px");
  };
}
function crimeFind(k){
  if(crimeFound[k]) return;
  crimeFound[k]=true;
  document.getElementById("obj-"+k).classList.add("found");
  document.getElementById("cf-"+k).classList.add("on");
  var n = Object.keys(crimeFound).filter(function(x){return crimeFound[x]}).length;
  document.getElementById("crimeStatus").textContent = n + " / 3 trouvés";
  if(n>=3){
    setTimeout(function(){
      document.getElementById("crimeStatus").innerHTML = "<span style='color:#06D6A0'>✓ Preuves rassemblées : ticket S_H, affiche 24 A___, plaque A7</span>";
      setTimeout(function(){ goScene("s-chiffre"); }, 2400);
    }, 500);
  }
}

// ==================== TRANSITION VOITURE (A7) ====================
function carTransition(){
  var t = document.getElementById("transition-layer");
  var dashes = "";
  for(var i=0;i<8;i++){ dashes += '<div class="road-dash" style="top:'+(i*70-70)+'px;animation-delay:'+(i*0.05)+'s"></div>'; }
  t.innerHTML =
    '<div class="road">'+
      '<div class="road-lines">'+dashes+'</div>'+
      '<div class="a7-sign">A7</div>'+
      '<div class="car"><div class="car-emoji">🏎️</div><div class="plate">YANIS-13</div></div>'+
    '</div>';
  t.classList.add("on");
  setTimeout(function(){ t.classList.remove("on"); t.innerHTML=""; goScene("s-heist"); }, 2400);
}

// ==================== HEIST — Casse au bon timing ====================
var heistHits=0, heistTotal=5, heistTimer=0, heistIv=null, heistTgtIv=null;
function initHeist(){
  heistHits=0; heistTimer=0;
  document.getElementById("heistHits").textContent = "0 / 5";
  document.getElementById("heistTimer").textContent = "0s";
  document.getElementById("heistStatus").textContent = "";
  var arena = document.getElementById("heistArena");
  arena.innerHTML="";
  if(heistIv) clearInterval(heistIv);
  if(heistTgtIv) clearInterval(heistTgtIv);
  heistIv = setInterval(function(){
    heistTimer++;
    document.getElementById("heistTimer").textContent = heistTimer+"s";
  }, 1000);
  heistSpawn();
}
function heistSpawn(){
  var arena = document.getElementById("heistArena");
  var r = arena.getBoundingClientRect();
  var W = arena.offsetWidth, H = arena.offsetHeight;
  var x = 20 + Math.random()*(W-100);
  var y = 20 + Math.random()*(H-100);
  var t = document.createElement("div");
  t.className="heist-target";
  t.style.left=x+"px"; t.style.top=y+"px";
  t.style.transform="scale(0)";
  arena.appendChild(t);
  // grow then shrink
  setTimeout(function(){ t.style.transition="transform .3s"; t.style.transform="scale(1)"; }, 30);
  var life = 900 + Math.random()*400;
  var removeTimer = setTimeout(function(){
    if(t.parentNode){
      t.style.transform="scale(0)";
      setTimeout(function(){ if(t.parentNode) t.remove(); },200);
      if(heistHits<heistTotal) heistSpawn();
    }
  }, life);
  t.onclick = function(){
    clearTimeout(removeTimer);
    t.classList.add("hit");
    setTimeout(function(){ if(t.parentNode) t.remove(); }, 300);
    heistHits++;
    document.getElementById("heistHits").textContent = heistHits + " / " + heistTotal;
    if(heistHits>=heistTotal){
      if(heistIv) clearInterval(heistIv);
      document.getElementById("heistStatus").innerHTML = "<span style='color:#06D6A0'>✓ Casse réussi en "+heistTimer+"s. Dossier récupéré.</span>";
      setTimeout(function(){ goScene("s-radio"); }, 2000);
    } else {
      heistSpawn();
    }
  };
}

// ==================== RADIO — Syntonisation ====================
var RADIO_TARGET = 984; // 98.4 FM
var radioTuned = false;
function initRadio(){
  radioTuned = false;
  document.getElementById("radioSlider").value = 880;
  document.getElementById("radioFreq").textContent = "88.0 FM";
  document.getElementById("radioSignal").textContent = "⚊ AUCUN SIGNAL";
  document.getElementById("radioMsg").textContent = "";
  document.getElementById("radioNext").style.display = "none";
}
function tuneRadio(val){
  var v = parseInt(val);
  var freq = (v/10).toFixed(1);
  document.getElementById("radioFreq").textContent = freq + " FM";
  var dist = Math.abs(v - RADIO_TARGET);
  var sigEl = document.getElementById("radioSignal");
  var msgEl = document.getElementById("radioMsg");
  if(dist > 40){
    sigEl.textContent = "⚊ AUCUN SIGNAL";
    msgEl.textContent = "";
  } else if(dist > 20){
    sigEl.textContent = "⚌ ~ * bzzt * ~ ~ ~";
    msgEl.textContent = "…bzzzt…";
  } else if(dist > 8){
    sigEl.textContent = "⚏ signal faible…";
    msgEl.textContent = "…une voix… tu chauffes…";
  } else if(dist > 2){
    sigEl.textContent = "▮▮▯ SIGNAL";
    msgEl.textContent = '"…le concert… évé… 2027…"';
  } else {
    sigEl.textContent = "▮▮▮ SIGNAL CLAIR";
    msgEl.innerHTML = '<span style="color:#4aff7a">"…le concert de l\'année… avril 2027… stade… Paris… ne rate pas ça…"</span>';
    if(!radioTuned){
      radioTuned = true;
      setTimeout(function(){
        document.getElementById("radioNext").style.display = "inline-block";
      }, 800);
    }
  }
}

// ==================== PAROLES ====================
var PAROLES = [
  {before:"Toute la",blank:"BANDE",after:"organisée",song:"Bande Organisée",answer:"bande"},
  {before:"Je",blank:"LA",after:"connais, elle sait qu'elle a mon cœur",song:"Je la connais",answer:"la"},
  {before:"On roule à fond sur l'",blank:"AUTOBAHN",after:"",song:"Autobahn",answer:"autobahn"}
];
var parStep=0, parInited=false;
function initParoles(){
  parStep=0; parInited=true;
  renderParoles();
}
function renderParoles(){
  var c = document.getElementById("parolesContainer");
  if(parStep>=PAROLES.length){
    flashValidate("PAROLES ✓","#FFD166", function(){ goScene("s-interro"); });
    return;
  }
  var p = PAROLES[parStep];
  c.innerHTML =
    '<div class="mono" style="font-size:10px;color:#666;margin-bottom:.5rem">'+(parStep+1)+' / '+PAROLES.length+'</div>'+
    '<div class="lyric-line">'+p.before+' <span class="lyric-blank">____</span> '+p.after+'</div>'+
    '<input class="answer-input" id="parInput" placeholder="Mot manquant…" autocomplete="off">'+
    '<button class="btn" onclick="checkParole()">Valider</button>'+
    '<div class="mono" style="font-size:10px;color:#444;margin-top:.75rem">indice : morceau « '+p.song+' »</div>';
}
function checkParole(){
  var inp = document.getElementById("parInput");
  var val = norm(inp.value);
  var p = PAROLES[parStep];
  if(val===norm(p.answer)){
    parStep++;
    renderParoles();
  } else {
    inp.classList.add("wrong");
    setTimeout(function(){inp.classList.remove("wrong")},400);
  }
}

// ==================== INTERROGATOIRE AUDIO (version facile) ====================
var interroPlayed = false, interroTimer = null;
var INTERRO_TEXT = "Il vient du Sud… il a fait Bercy deux fois l'an dernier… ce printemps 2027, il va tout casser au Stade de France. C'est TOUT ce que je peux dire.";
var INTERRO_CHOICES = [
  {t:"Il vient du Nord", correct:false},
  {t:"Il joue au Stade de France en 2027", correct:true},
  {t:"Il a annulé ses concerts", correct:false},
  {t:"Il fait un feat avec Jul", correct:false}
];

function initInterro(){
  interroPlayed = false;
  document.getElementById("interroMsg").textContent = "Cliquer sur PLAY pour écouter…";
  document.getElementById("interroLabel").textContent = "▶ ÉCOUTER";
  document.getElementById("interroPlay").classList.remove("playing");
  document.getElementById("interroWave").classList.add("silent");
  document.getElementById("interroQ").style.display = "none";
  if(interroTimer){ clearTimeout(interroTimer); }
}
function playInterro(){
  if(interroPlayed) return;
  interroPlayed = true;
  var msgEl = document.getElementById("interroMsg");
  var wave = document.getElementById("interroWave");
  var label = document.getElementById("interroLabel");
  var play = document.getElementById("interroPlay");
  play.classList.add("playing");
  label.textContent = "● EN LECTURE";
  wave.classList.remove("silent");
  msgEl.textContent = "";
  // typewriter effect
  var i = 0;
  var iv = setInterval(function(){
    msgEl.textContent = INTERRO_TEXT.slice(0,i); i++;
    if(i>INTERRO_TEXT.length){
      clearInterval(iv);
      label.textContent = "■ TERMINÉ";
      wave.classList.add("silent");
      setTimeout(function(){
        document.getElementById("interroQ").style.display = "block";
        var box = document.getElementById("interroChoices");
        box.innerHTML = "";
        INTERRO_CHOICES.forEach(function(ch){
          var b = document.createElement("button");
          b.className = "qcm-btn";
          b.textContent = ch.t;
          b.onclick = function(){
            if(ch.correct){
              b.classList.add("correct");
              setTimeout(function(){ goScene("s-mois"); }, 900);
            } else {
              b.classList.add("wrong");
              setTimeout(function(){ b.classList.remove("wrong"); }, 500);
            }
          };
          box.appendChild(b);
        });
      }, 600);
    }
  }, 45);
}

// ==================== TRANSITION CALENDRIER ====================
function calTransition(){
  var t = document.getElementById("transition-layer");
  t.innerHTML = '<div class="cal-page"><div class="cal-top">2027</div><div class="cal-month" id="calMonth">JANV</div></div>';
  t.classList.add("on");
  var months=["JANV","FÉVR","MARS","AVRIL"];
  var i=0;
  var el = document.getElementById("calMonth");
  var iv = setInterval(function(){
    el.classList.remove("cal-flip"); void el.offsetWidth; el.classList.add("cal-flip");
    el.textContent = months[i];
    i++;
    if(i>=months.length){
      clearInterval(iv);
      el.style.color="#c1121f";
      setTimeout(function(){ t.classList.remove("on"); t.innerHTML=""; goScene("s-fingerprint"); }, 1100);
    }
  }, 450);
}

// ==================== EMPREINTES — Analyse par attributs ====================
// Chaque empreinte a 3 attributs : forme (spiral/loop/arch), inclinaison (L/R/N), nb de crêtes (low/med/high)
// L'empreinte modèle affiche ses attributs. Il doit trouver celle qui les match TOUS.
var FP_ATTRIBS = ["spiral","loop","arch"];
var FP_INCLINE = ["L","N","R"];
var FP_RIDGES = ["low","med","high"];

var fpTarget = null;
var fpItems = [];

function fpMakeSvg(shape, incline, ridges, size){
  size = size || 100;
  var rot = incline==="L" ? -15 : incline==="R" ? 15 : 0;
  var ridgeCount = ridges==="low" ? 4 : ridges==="med" ? 7 : 10;
  var svg = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width:'+size+'px;height:'+size+'px;display:block;margin:0 auto">';
  svg += '<g transform="rotate('+rot+' 50 50)">';
  if(shape==="spiral"){
    // spiral ridges
    for(var i=0;i<ridgeCount;i++){
      var r = 8 + i*(35/ridgeCount);
      svg += '<circle cx="50" cy="50" r="'+r+'" fill="none" stroke="#FFD166" stroke-width="1.2" opacity="'+(0.4+i/ridgeCount*0.6)+'"/>';
    }
  } else if(shape==="loop"){
    // curved loops
    for(var j=0;j<ridgeCount;j++){
      var yOff = 15 + j*(50/ridgeCount);
      svg += '<path d="M 15 '+yOff+' Q 50 '+(yOff-15)+' 85 '+yOff+'" fill="none" stroke="#FFD166" stroke-width="1.2" opacity="'+(0.4+j/ridgeCount*0.6)+'"/>';
    }
  } else {
    // arch
    for(var k=0;k<ridgeCount;k++){
      var yA = 20 + k*(45/ridgeCount);
      svg += '<path d="M 12 '+yA+' Q 50 '+(yA-25)+' 88 '+yA+'" fill="none" stroke="#FFD166" stroke-width="1.2" opacity="'+(0.4+k/ridgeCount*0.6)+'"/>';
    }
  }
  svg += '</g></svg>';
  return svg;
}

function initFP(){
  // pick a target
  var shape = FP_ATTRIBS[Math.floor(Math.random()*3)];
  var incl = FP_INCLINE[Math.floor(Math.random()*3)];
  var rid = FP_RIDGES[Math.floor(Math.random()*3)];
  fpTarget = {shape:shape,incline:incl,ridges:rid};
  // render target
  var tSvg = fpMakeSvg(shape,incl,rid,120);
  var attrs = '<div style="font-family:DM Mono,monospace;font-size:10px;color:#888;letter-spacing:1px;margin-top:.5rem;line-height:1.6">';
  attrs += 'FORME : <b style="color:#FFD166">'+shape.toUpperCase()+'</b><br>';
  attrs += 'INCLINAISON : <b style="color:#FFD166">'+(incl==="L"?"GAUCHE":incl==="R"?"DROITE":"NEUTRE")+'</b><br>';
  attrs += 'CRÊTES : <b style="color:#FFD166">'+(rid==="low"?"FAIBLES":rid==="med"?"MOYENNES":"NOMBREUSES")+'</b>';
  attrs += '</div>';
  document.getElementById("fpTargetSvg").innerHTML = tSvg + attrs;
  // generate 6 items — 1 correct + 5 différents
  fpItems = [];
  fpItems.push({shape:shape,incline:incl,ridges:rid,correct:true});
  var attempts=0;
  while(fpItems.length<6 && attempts<50){
    attempts++;
    var s = FP_ATTRIBS[Math.floor(Math.random()*3)];
    var i = FP_INCLINE[Math.floor(Math.random()*3)];
    var r = FP_RIDGES[Math.floor(Math.random()*3)];
    // must differ from target on at least one attribute
    if(s===shape && i===incl && r===rid) continue;
    // check no duplicate
    var dup = fpItems.some(function(f){ return f.shape===s && f.incline===i && f.ridges===r; });
    if(dup) continue;
    fpItems.push({shape:s,incline:i,ridges:r,correct:false});
  }
  // shuffle
  for(var m=fpItems.length-1;m>0;m--){ var n=Math.floor(Math.random()*(m+1)); var t=fpItems[m]; fpItems[m]=fpItems[n]; fpItems[n]=t; }
  var grid = document.getElementById("fpGrid");
  grid.innerHTML="";
  fpItems.forEach(function(fp,idx){
    var d = document.createElement("div");
    d.className="fp-item";
    d.innerHTML = '<div class="fp-num">#'+(idx+1)+'</div>' + fpMakeSvg(fp.shape,fp.incline,fp.ridges,60);
    d.onclick = function(){
      if(fp.correct){
        d.classList.add("correct");
        setTimeout(function(){
          document.getElementById("fpStatus").innerHTML = "<span style='color:#06D6A0'>✓ MATCH CONFIRMÉ · Empreinte identifiée</span>";
          setTimeout(function(){ goScene("s-morse"); }, 1400);
        }, 400);
      } else {
        d.classList.add("wrong");
        setTimeout(function(){ d.classList.remove("wrong"); }, 500);
      }
    };
    grid.appendChild(d);
  });
  document.getElementById("fpStatus").textContent = "";
}

// ==================== MORSE — transition après validation ====================
// (checkAnswer + handleEnigmaSuccess sont déjà dans le bloc 2, "morse" mène à s-safe)

// ==================== COFFRE-FORT ====================
var SAFE_CODE = [2,0,2,7];
var safeDials = [0,0,0,0];
var safeOpened = false;

function dialUp(i){
  if(safeOpened) return;
  safeDials[i] = (safeDials[i]+1) % 10;
  document.getElementById("d"+i).textContent = safeDials[i];
}
function dialDown(i){
  if(safeOpened) return;
  safeDials[i] = (safeDials[i]+9) % 10;
  document.getElementById("d"+i).textContent = safeDials[i];
}
function tryOpenSafe(){
  if(safeOpened) return;
  var match = safeDials.every(function(d,i){ return d===SAFE_CODE[i]; });
  var status = document.getElementById("safeStatus");
  if(match){
    safeOpened = true;
    status.innerHTML = "<span style='color:#06D6A0'>✓ COFFRE OUVERT</span>";
    var content = document.getElementById("safeContent");
    content.style.display = "block";
    setTimeout(function(){
      var caption = document.createElement("div");
      caption.className = "mono";
      caption.style.cssText = "font-size:11px;color:#FFD166;letter-spacing:2px;margin-top:.75rem;line-height:1.6";
      caption.innerHTML = 'Une bouteille de Get 27.<br><span style="color:#888;font-size:10px">« Pour tenir à ma réputation »</span>';
      document.querySelector(".safe").appendChild(caption);
      document.getElementById("safeNext").style.display = "inline-block";
    }, 600);
  } else {
    status.innerHTML = "<span style='color:#c1121f'>✗ Mauvais code · réessaie</span>";
    var safe = document.querySelector(".safe");
    safe.style.animation = "shake .4s";
    setTimeout(function(){ safe.style.animation = ""; }, 400);
  }
}

// ==================== CLUEDO — Identification du suspect ====================
var CLUEDO_CLUES = [
  "Le suspect vient d'une ville du Sud de la France.",
  "Son nom d'artiste fait exactement 3 lettres.",
  "Il a fait des featurings avec Jul, PLK et Ninho.",
  "Il a rempli le Vélodrome de Marseille en 2023."
];
var CLUEDO_SUSPECTS = [
  {name:"JUL", desc:"Marseille · 3 lettres", correct:false, why:"Jul ne peut pas faire un feat avec lui-même."},
  {name:"SCH", desc:"Aubagne · 3 lettres · Vélodrome 2023", correct:true},
  {name:"NINHO", desc:"Longjumeau · 5 lettres", correct:false, why:"Ninho vient d'Île-de-France, pas du Sud."},
  {name:"PNL", desc:"Corbeil · 3 lettres", correct:false, why:"PNL vient de banlieue parisienne."}
];
function initCluedo(){
  var cbox = document.getElementById("cluedoClues");
  cbox.innerHTML = "";
  CLUEDO_CLUES.forEach(function(cl, i){
    var d = document.createElement("div");
    d.className = "cluedo-clue";
    d.innerHTML = '<div class="cluedo-clue-num">Indice '+(i+1)+' / '+CLUEDO_CLUES.length+'</div>' + cl;
    cbox.appendChild(d);
  });
  var sbox = document.getElementById("cluedoSuspects");
  sbox.innerHTML = "";
  var suspects = CLUEDO_SUSPECTS.slice();
  for(var i=suspects.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=suspects[i]; suspects[i]=suspects[j]; suspects[j]=t; }
  suspects.forEach(function(s){
    var d = document.createElement("div");
    d.className = "cluedo-suspect";
    d.innerHTML = '<div class="cluedo-suspect-name">'+s.name+'</div><div class="cluedo-suspect-desc">'+s.desc+'</div>';
    d.onclick = function(){
      if(s.correct){
        d.style.borderColor = "#06D6A0";
        d.style.background = "#0a1a15";
        document.getElementById("cluedoStatus").innerHTML =
          '<div style="font-family:Bebas Neue,sans-serif;font-size:32px;letter-spacing:3px;color:#c1121f;margin-top:1rem">SUSPECT IDENTIFIÉ</div>'+
          '<div style="font-family:Bebas Neue,sans-serif;font-size:60px;letter-spacing:6px;color:#FFD166;line-height:1">S.C.H.</div>'+
          '<div class="mono" style="font-size:11px;color:#888;margin-top:.5rem">Julien Schwarzer · Aubagne · Marseille</div>';
        setTimeout(function(){ goScene("s-salle"); }, 3500);
      } else {
        d.classList.add("wrong");
        setTimeout(function(){ d.classList.remove("wrong"); }, 500);
        if(s.why){
          document.getElementById("cluedoStatus").innerHTML = "<span style='color:#c1121f;font-size:12px'>✗ "+s.why+"</span>";
          setTimeout(function(){ document.getElementById("cluedoStatus").textContent = ""; }, 2200);
        }
      }
    };
    sbox.appendChild(d);
  });
  document.getElementById("cluedoStatus").textContent = "";
}

// ==================== TRANSITION STADE ====================
function stadeTransition(){
  var t = document.getElementById("transition-layer");
  t.innerHTML =
    '<div style="text-align:center">'+
    '<svg class="stade-svg" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">'+
      '<ellipse cx="200" cy="140" rx="150" ry="80" fill="none" stroke="#FFD166" stroke-width="2"><animate attributeName="stroke-dasharray" from="0 700" to="700 0" dur="1.2s" fill="freeze"/></ellipse>'+
      '<ellipse cx="200" cy="140" rx="95" ry="48" fill="none" stroke="#EF476F" stroke-width="2"><animate attributeName="stroke-dasharray" from="0 450" to="450 0" dur="1.2s" begin="0.3s" fill="freeze"/></ellipse>'+
      '<rect x="170" y="120" width="60" height="40" fill="#06D6A0" opacity="0"><animate attributeName="opacity" from="0" to=".6" dur=".5s" begin="1.2s" fill="freeze"/></rect>'+
    '</svg>'+
    '<div class="type-title" style="color:#FFD166;font-size:28px;letter-spacing:2px;margin-top:1rem">LE TEMPLE ULTIME</div>'+
    '</div>';
  t.classList.add("on");
  setTimeout(function(){ t.classList.remove("on"); t.innerHTML=""; goScene("s-blindtest"); }, 2600);
}

// ==================== BLIND TEST FINAL — 3 morceaux SCH ====================
var BT_TRACKS = [
  {label:"Extrait 1", id:"5s2PHrU33oErqnBeqoeJTJ", answer:"Bande Organisée", opts:["Bande Organisée","Je la connais","Autobahn","Fusil"]},
  {label:"Extrait 2", id:"6lZbLMHu98qpkOY0t3efUK", answer:"Je la connais", opts:["Autobahn","Je la connais","Bande Organisée","Anarchie"]},
  {label:"Extrait 3", id:"5HEtuK03ygUzqca6yfgOYZ", answer:"Autobahn", opts:["Bande Organisée","Fusil","Autobahn","Je la connais"]}
];
var btStep = 0, btInited = false;
function initBlindtest(){
  btInited = true;
  btStep = 0;
  renderBtStep();
}
function renderBtStep(){
  var c = document.getElementById("btContainer");
  if(btStep < BT_TRACKS.length){
    var tk = BT_TRACKS[btStep];
    c.innerHTML =
      '<div class="bt-track-label">'+tk.label+' · quel morceau ?</div>'+
      '<div class="spotify-embed"><iframe src="https://open.spotify.com/embed/track/'+tk.id+'?utm_source=generator&theme=0" width="100%" height="80" frameborder="0" allow="encrypted-media" loading="lazy"></iframe></div>'+
      '<div class="qcm-grid" id="btQcm"></div>';
    var g = document.getElementById("btQcm");
    tk.opts.forEach(function(o){
      var b = document.createElement("button");
      b.className = "qcm-btn"; b.textContent = o;
      b.onclick = function(){ btAnswer(o, tk.answer, b); };
      g.appendChild(b);
    });
  } else {
    flashValidate("SCH ✓ CONFIRMÉ", "#c1121f", function(){ goScene("s-puzzle"); });
  }
}
function btAnswer(chosen, correct, btn){
  if(chosen === correct){
    btn.classList.add("correct");
    setTimeout(function(){
      btStep++;
      renderBtStep();
    }, 700);
  } else {
    btn.classList.add("wrong");
    setTimeout(function(){ btn.classList.remove("wrong"); }, 500);
  }
}

// ==================== PUZZLE 9 FRAGMENTS ====================
var PUZ_Q = [
  {q:"Vrai prénom de SCH ?", a:"Julien", opts:["Julien","Karim","Kevin","Anas"]},
  {q:"Sa ville de naissance ?", a:"Aubagne", opts:["Aubagne","Toulon","Nice","Lyon"]},
  {q:"Son tout premier projet (2015) ?", a:"A7", opts:["A7","JVLIVS","Anarchie","Rooftop"]},
  {q:"Sa cité d'origine à Marseille ?", a:"La Busserine", opts:["La Busserine","La Castellane","Frais Vallon","Bassens"]},
  {q:"Sa maison / label ?", a:"Maison Baron Rouge", opts:["Maison Baron Rouge","Wati B","92i","Rec.118"]},
  {q:"Feat culte du collectif marseillais (2020) ?", a:"Bande Organisée", opts:["Bande Organisée","La Kiffance","DKR","Bye Bye"]},
  {q:"Concert au Vélodrome en quelle année ?", a:"2023", opts:["2021","2022","2023","2024"]},
  {q:"Combien de Bercy en 2024 ?", a:"2", opts:["1","2","3","4"]},
  {q:"Sa trilogie d'albums façon empire romain ?", a:"JVLIVS", opts:["JVLIVS","CAESAR","NERO","MAXIMVS"]}
];
var puzOpen = 0, puzInited = false, posterDataUrl = "";
function initPuzzle(){
  if(puzInited) return;
  puzInited = true;
  posterDataUrl = posterSvgUrl();
  var grid = document.getElementById("puzzleGrid");
  grid.innerHTML = "";
  for(var i=0;i<9;i++){
    var col = i%3, row = Math.floor(i/3);
    var tile = document.createElement("div");
    tile.className = "puz-tile"; tile.id = "tile-"+i;
    var bgx = (col/2)*100, bgy = (row/2)*100;
    tile.innerHTML = '<div class="frag" style="background-image:url('+posterDataUrl+');background-position:'+bgx+'% '+bgy+'%"></div><div class="puz-lock">🔒</div>';
    (function(idx){ tile.onclick = function(){ openPuzQ(idx); }; })(i);
    grid.appendChild(tile);
  }
}
function openPuzQ(idx){
  var tile = document.getElementById("tile-"+idx);
  if(tile.classList.contains("open")) return;
  var q = PUZ_Q[idx];
  document.getElementById("puzQNum").textContent = "Fragment " + (idx+1) + " / 9";
  document.getElementById("puzQText").textContent = q.q;
  var box = document.getElementById("puzQChoices");
  box.innerHTML = "";
  q.opts.forEach(function(o){
    var b = document.createElement("button");
    b.className = "qcm-btn"; b.style.width = "100%"; b.style.margin = "6px 0"; b.textContent = o;
    b.onclick = function(){ answerPuz(o, q.a, b, idx); };
    box.appendChild(b);
  });
  document.getElementById("puz-modal").classList.add("on");
}
function answerPuz(chosen, correct, btn, idx){
  if(norm(chosen) === norm(correct)){
    btn.classList.add("correct");
    setTimeout(function(){
      document.getElementById("puz-modal").classList.remove("on");
      document.getElementById("tile-"+idx).classList.add("open");
      puzOpen++;
      document.getElementById("puzProgress").textContent = puzOpen + " / 9 débloqués";
      if(puzOpen >= 9){ setTimeout(function(){ goScene("s-reveal"); }, 900); }
    }, 600);
  } else {
    btn.classList.add("wrong");
    setTimeout(function(){ btn.classList.remove("wrong"); }, 500);
  }
}

// ==================== POSTER SVG (affiche SCH originale) ====================
function posterSvg(){
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400">'+
    '<defs>'+
      '<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0508"/><stop offset="1" stop-color="#0a0a0a"/></linearGradient>'+
      '<radialGradient id="glow" cx="0.5" cy="0.32" r="0.5"><stop offset="0" stop-color="#c1121f" stop-opacity="0.55"/><stop offset="1" stop-color="#c1121f" stop-opacity="0"/></radialGradient>'+
    '</defs>'+
    '<rect width="300" height="400" fill="url(#bg)"/>'+
    '<rect width="300" height="400" fill="url(#glow)"/>'+
    '<circle cx="150" cy="120" r="70" fill="none" stroke="#FFD166" stroke-width="1" opacity="0.3"/>'+
    '<circle cx="150" cy="120" r="52" fill="none" stroke="#FFD166" stroke-width="1" opacity="0.5"/>'+
    '<text x="150" y="140" font-family="Bebas Neue, sans-serif" font-size="90" fill="#FFD166" text-anchor="middle" letter-spacing="4">SCH</text>'+
    '<text x="150" y="200" font-family="DM Mono, monospace" font-size="12" fill="#fff" text-anchor="middle" letter-spacing="4">CONCERT ÉVÉNEMENT</text>'+
    '<line x1="60" y1="220" x2="240" y2="220" stroke="#c1121f" stroke-width="2"/>'+
    '<text x="150" y="262" font-family="Bebas Neue, sans-serif" font-size="30" fill="#fff" text-anchor="middle" letter-spacing="2">STADE DE FRANCE</text>'+
    '<text x="150" y="292" font-family="DM Mono, monospace" font-size="11" fill="#aaa" text-anchor="middle" letter-spacing="2">SAINT-DENIS</text>'+
    '<text x="150" y="345" font-family="Bebas Neue, sans-serif" font-size="42" fill="#FFD166" text-anchor="middle" letter-spacing="2">24 AVRIL 2027</text>'+
    '<text x="150" y="378" font-family="DM Mono, monospace" font-size="10" fill="#666" text-anchor="middle" letter-spacing="3">20:00 · PARIS</text>'+
  '</svg>';
}
function posterSvgUrl(){
  return '"data:image/svg+xml;utf8,' + encodeURIComponent(posterSvg()) + '"';
}
function buildPoster(elId){
  var el = document.getElementById(elId);
  el.innerHTML = '<div style="border-radius:10px;overflow:hidden;box-shadow:0 20px 60px rgba(193,18,31,.3),0 0 0 1px rgba(255,209,102,.2)">'+posterSvg()+'</div>';
}

// ==================== CONFETTI FINAL ====================
function fireConfetti(){
  var cv = document.getElementById("confetti");
  cv.style.display = "block";
  cv.width = window.innerWidth;
  cv.height = window.innerHeight;
  var ctx = cv.getContext("2d");
  var cols = ["#FFD166","#c1121f","#fff","#06D6A0","#FF9F1C"];
  var P = [];
  for(var k=0; k<220; k++){
    P.push({
      x: Math.random()*cv.width, y: -20,
      vx: (Math.random()-0.5)*7, vy: 1.5 + Math.random()*5,
      r: 3 + Math.random()*7,
      c: cols[Math.floor(Math.random()*cols.length)],
      rot: Math.random()*360, vr: (Math.random()-0.5)*14,
      s: Math.random()>0.4 ? "r" : "c"
    });
  }
  var fr = 0;
  function d(){
    ctx.clearRect(0,0,cv.width,cv.height);
    var al = Math.max(0, 1 - fr/300);
    P.forEach(function(p){
      p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.vy += 0.08;
      ctx.save();
      ctx.globalAlpha = al;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.c;
      if(p.s === "c"){
        ctx.beginPath();
        ctx.arc(0, 0, p.r, 0, Math.PI*2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.r, -p.r/2, p.r*2, p.r);
      }
      ctx.restore();
    });
    fr++;
    if(fr < 320) requestAnimationFrame(d);
    else cv.style.display = "none";
  }
  d();
}