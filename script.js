const P=[
["Последняя горизонталь",1,"6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1"],
["Слабое поле f7",1,"r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4"],
["Спёртый мат",1,"6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1"],
["Король и ферзь",1,"6k1/8/6K1/8/8/8/8/1Q6 w - - 0 1"],
["Арабский мат",1,"7k/R7/5N2/8/8/8/8/6K1 w - - 0 1"],
["Дурацкий мат",1,"rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2"],
["Линейный мат",2,"7k/8/8/8/8/8/R7/1R4K1 w - - 0 1"],
["Жертва на восьмой",2,"3r2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1"],
["Наследие Лусены",2,"5r1k/6pp/7N/8/8/1Q6/8/6K1 w - - 0 1"],
["Двойные ладьи",2,"r5k1/5ppp/8/8/8/8/3R1PPP/3R2K1 w - - 0 1"],
["Ферзь и пешка",2,"5rk1/5p1p/5Pp1/8/8/8/3Q4/6K1 w - - 0 1"],
["Лестница",3,"8/8/7k/R7/8/8/8/1R4K1 w - - 0 1"],
["Мат Анастасии",3,"5rk1/5ppp/8/3N3Q/8/3R4/5PPP/6K1 w - - 0 1"],
["Длинная лестница",4,"8/8/8/7k/R7/8/8/1R4K1 w - - 0 1"],
["Мат Филидора",4,"4r2k/6pp/8/6N1/8/1Q6/8/6K1 w - - 0 1"]];
// 50 разных уровней: 15 готовых задач и 35 новых, которые строятся по номеру уровня
const hand=n=>P.filter(p=>p[1]===n);
const fresh=(n,count)=>Array.from({length:count},()=>["Поймай короля",n,null]);
P.splice(0,P.length,...hand(1),...fresh(1,14),...hand(2),...fresh(2,21),...hand(3),...hand(4));
function make(n){
  let s=i*7919+1;const R=k=>(s=s*16807%2147483647)%k;
  const sets=n===1?["Q","R","RR","QN","QB"]:["Q","RR","RN","QN"];
  for(;;){
    const a=Array(64).fill("");let k;
    do k=R(64);while(k>7&&k<56&&k%8>0&&k%8<7);
    a[k]="k";
    for(const p of "K"+sets[i%sets.length]){let q;do q=R(64);while(a[q]);a[q]=p}
    const f=[0,1,2,3,4,5,6,7].map(r=>a.slice(r*8,r*8+8).map(x=>x||"1").join("").replace(/1+/g,m=>m.length)).join("/");
    if(new Chess(f+" b - - 0 1").in_check())continue;
    game=new Chess(f+" w - - 0 1");
    const ms=game.moves({verbose:true}),one=ms.some(m=>wins(m,1));
    if(n===1?one:!one&&ms.some(m=>wins(m,2)))return game.fen();
  }
}
const base='<rect x="10" y="36" width="25" height="5" rx="2"/>';
const G={
p:'<path d="M16 36Q22 29 20 21H25Q23 29 29 36Z"/><circle cx="22.5" cy="14" r="6.5"/><rect x="16" y="19" width="13" height="3.5" rx="1.5"/>',
r:'<path d="M16 18H29L31 36H14Z"/><path d="M12 8H17V12H20V8H25V12H28V8H33V19H12Z"/>',
b:'<path d="M19 28H26L30 36H15Z"/><path d="M22.5 9C33 17 31 25 26 29H19C14 25 12 17 22.5 9Z"/><circle cx="22.5" cy="7" r="2.5"/><path class="x" d="M25 16L20 23"/>',
n:'<path d="M14 36C14 27 21 27 22 21L13 26L8 21L18 11L20 4L25 9C35 12 36 25 31 36Z"/><path class="x" d="M19 15H20"/>',
q:'<path d="M12 13L17 24L18 9L22.5 23L27 9L28 24L33 13L30 36H15Z"/><circle cx="12" cy="12" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="27" cy="8" r="2.5"/><circle cx="33" cy="12" r="2.5"/>',
k:'<path d="M22.5 18C27 11 38 15 34 24L29 36H16L11 24C7 15 18 11 22.5 18Z"/><path d="M21 3H24V6H27V9H24V15H21V9H18V6H21Z"/>'};
const $=id=>document.getElementById(id);
let saved=0;try{saved=Number(localStorage.getItem("level"))||0}catch(e){}
let max=saved;try{max=Math.max(max,Number(localStorage.getItem("max"))||0)}catch(e){}
function levels(){
  $("map").innerHTML="";
  P.forEach((_,n)=>{
    const b=document.createElement("button");
    b.className="act"+(n>max?" lock":"");
    b.textContent=(n+1)+(n<max?" ✓":n>max?" 🔒":"");
    b.onclick=()=>{
      if(n>max){$("warn").textContent=`Ошибка: уровень ${n+1} закрыт. Сначала пройдите уровень ${max+1}.`;return}
      show(false);load(n);
    };
    $("map").append(b);
  });
}
function show(on){
  if(on)levels();
  $("map").hidden=!on;$("warn").textContent="";
  $("open").setAttribute("aria-expanded",on);
}
$("open").onclick=()=>show($("map").hidden);
let i=0,game,left,sel=null,last=[],busy=false,over=false,timer;

// ход верен, если после него мат форсирован за оставшееся число ходов
function wins(m,n){
  // в задачах на 3–4 хода перебираем только шахи, иначе браузер будет долго считать
  if(P[i][1]>2&&!/[+#]/.test(m.san))return false;
  game.move(m);
  let ok=game.in_checkmate();
  if(!ok&&n>1&&!game.game_over())
    ok=game.moves().every(r=>{game.move(r);const x=game.moves({verbose:true}).some(m2=>wins(m2,n-1));game.undo();return x});
  game.undo();return ok;
}
const solution=()=>game.moves({verbose:true}).find(m=>wins(m,left));

function load(n){
  clearTimeout(timer);i=n;if(!P[i][2])P[i][2]=make(P[i][1]);game=new Chess(P[i][2]);left=P[i][1];sel=null;last=[];busy=over=false;
  const side=P[i][2].split(" ")[1]==="w"?"белые":"чёрные";
  $("title").textContent=P[i][0];
  $("task").textContent=`Ходят ${side}. Мат в ${left} ${left===1?"ход":"хода"}.${left>2?" Каждый ваш ход должен быть шахом.":""}`;
  $("msg").textContent="Нажмите на фигуру, затем на клетку.";
  draw();
}
function draw(){
  const flip=P[i][2].split(" ")[1]==="b";
  const can=sel?game.moves({square:sel,verbose:true}).map(m=>m.to):[];
  $("board").innerHTML="";
  for(let k=0;k<64;k++){
    const n=flip?63-k:k,f=n%8,r=8-Math.floor(n/8),s="abcdefgh"[f]+r,p=game.get(s);
    const b=document.createElement("button");
    b.className="sq"+((f+r)%2?" d":"")+(s===sel?" sel":"")+(last.includes(s)?" last":"")+(can.includes(s)?" can":"");
    b.setAttribute("aria-label",s+(p?" "+p.color+p.type:""));
    if(p)b.innerHTML=`<svg viewBox="0 0 45 45" class="${p.color}" aria-hidden="true">${G[p.type]}${base}</svg>`;
    if(k%8===0)b.insertAdjacentHTML("beforeend",`<i class="co r">${r}</i>`);
    if(k>=56)b.insertAdjacentHTML("beforeend",`<i class="co f">${s[0]}</i>`);
    b.onclick=()=>click(s);
    $("board").append(b);
  }
  $("next").disabled=!over&&i>=max;
  $("score").textContent=`Уровень ${i+1} из ${P.length}`;
}
function click(s){
  if(busy||over)return;
  const p=game.get(s);
  if(p&&p.color===game.turn()){sel=s;draw();return}
  if(!sel)return;
  const m=game.moves({square:sel,verbose:true}).find(m=>m.to===s&&(!m.promotion||m.promotion==="q"));
  sel=null;
  if(!m){draw();return}
  const ok=wins(m,left);
  game.move(m);last=[m.from,m.to];
  if(!ok){
    busy=true;$("msg").textContent="Этот ход не ведёт к мату в срок. Попробуйте другой.";
    timer=setTimeout(()=>{game.undo();last=[];busy=false;draw()},900);
  }else if(game.in_checkmate()){
    over=true;$("msg").textContent=i===P.length-1?"Мат! Вы прошли все уровни.":"Мат! Открыт следующий уровень.";
    max=Math.max(max,i+1);if(!$("map").hidden)levels();
    try{localStorage.setItem("max",max);localStorage.setItem("level",(i+1)%P.length)}catch(e){}
  }else{
    busy=true;$("msg").textContent="Верно! Соперник отвечает…";
    timer=setTimeout(()=>{
      const all=game.moves({verbose:true});
      // соперник выбирает самую упорную защиту
      const r=all.find(x=>{game.move(x);const quick=left>2&&game.moves({verbose:true}).some(m2=>wins(m2,left-2));game.undo();return !quick})||all[0];
      game.move(r);last=[r.from,r.to];
      left--;busy=false;$("msg").textContent=left>1?"Продолжайте атаку.":"Теперь поставьте мат.";draw();
    },700);
  }
  draw();
}
$("hint").onclick=()=>{if(busy||over)return;sel=solution().from;draw();$("msg").textContent="Ходите выделенной фигурой."};
$("show").onclick=()=>{if(busy||over)return;const m=solution();sel=null;last=[m.from,m.to];draw();$("msg").textContent=`Ход: ${m.from} → ${m.to}. Сделайте его на доске.`};
$("reset").onclick=()=>load(i);
$("next").onclick=()=>load((i+1)%P.length);
load(saved%P.length);
