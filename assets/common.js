
"use strict";
const ROKUYO=["大安","赤口","先勝","友引","先負","仏滅"];
const ROKUYO_MEANING={"大安":"何事にも吉とされる日。結婚式や開店など祝い事に選ばれやすい日です。","赤口":"正午ごろだけ吉で、朝夕は凶とされる日。火や刃物に注意する日とされます。","先勝":"午前が吉、午後は凶とされる日。「先んずれば勝つ」の意味があります。","友引":"朝夕は吉、正午は凶とされる日。友を引くといわれ、葬儀を避ける風習があります。","先負":"午前は凶、午後が吉とされる日。急がず落ち着いて過ごす日とされます。","仏滅":"何事も慎む日とされ、祝い事を避ける風習があります。"};
const WD=["日","月","火","水","木","金","土"];
const EQUINOX={2026:{spring:20,autumn:23},2027:{spring:21,autumn:23},2028:{spring:20,autumn:22}};
const _kyu=new Intl.DateTimeFormat("ja-JP-u-ca-chinese",{month:"numeric",day:"numeric"});
function rokuyo(y,m,d){try{const p=_kyu.formatToParts(new Date(Date.UTC(y,m-1,d,3,0,0)));const mo=parseInt(p.find(x=>x.type==="month").value.replace(/\D/g,""),10);const da=parseInt(p.find(x=>x.type==="day").value,10);return ROKUYO[(mo+da)%6];}catch(e){return "";}}
function nthMonday(y,m,n){const first=new Date(y,m-1,1).getDay();return 1+((8-first)%7)+(n-1)*7;}
function key(y,m,d){return y+"-"+String(m).padStart(2,"0")+"-"+String(d).padStart(2,"0");}
function holidays(y){
 const eq=EQUINOX[y]||{spring:20,autumn:23};const map=new Map();
 const add=(m,d,n)=>map.set(key(y,m,d),n);
 add(1,1,"元日");add(1,nthMonday(y,1,2),"成人の日");add(2,11,"建国記念の日");add(2,23,"天皇誕生日");
 add(3,eq.spring,"春分の日");add(4,29,"昭和の日");add(5,3,"憲法記念日");add(5,4,"みどりの日");add(5,5,"こどもの日");
 add(7,nthMonday(y,7,3),"海の日");add(8,11,"山の日");add(9,nthMonday(y,9,3),"敬老の日");add(9,eq.autumn,"秋分の日");
 add(10,nthMonday(y,10,2),"スポーツの日");add(11,3,"文化の日");add(11,23,"勤労感謝の日");
 // 国民の休日: weekday sandwiched between two holidays
 const extra=[];map.forEach((n,k)=>{const[y2,m,d]=k.split("-").map(Number);const dt=new Date(y,m-1,d+1);const k2=key(dt.getFullYear(),dt.getMonth()+1,dt.getDate());const dt2=new Date(y,m-1,d+2);const k3=key(dt2.getFullYear(),dt2.getMonth()+1,dt2.getDate());
  if(dt.getFullYear()===y&&!map.has(k2)&&map.has(k3)&&dt.getDay()!==0)extra.push(k2);});
 extra.forEach(k=>map.set(k,"国民の休日"));
 // 振替休日: holiday on Sunday -> next non-holiday day
 const subs=[];map.forEach((n,k)=>{const[y2,m,d]=k.split("-").map(Number);if(new Date(y,m-1,d).getDay()===0){let dt=new Date(y,m-1,d+1);while(map.has(key(dt.getFullYear(),dt.getMonth()+1,dt.getDate())))dt=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()+1);if(dt.getFullYear()===y)subs.push(key(dt.getFullYear(),dt.getMonth()+1,dt.getDate()));}});
 subs.forEach(k=>{if(!map.has(k))map.set(k,"振替休日");});
 return new Map([...map.entries()].sort());
}
function eraYear(y){if(y>=2019)return "令和"+(y-2018)+"年";if(y>=1989)return "平成"+(y-1988)+"年";if(y>=1926)return "昭和"+(y-1925)+"年";return y+"年";}
function todayKey(){const t=new Date();return key(t.getFullYear(),t.getMonth()+1,t.getDate());}
function monthTable(y,m,opts){
 opts=Object.assign({weekStart:0,showRokuyo:true,showHoliday:true,big:false,memo:false,filter:null,onDay:null,showMoon:false,showKichi:false,bigMemo:false,showKyureki:false},opts||{});
 const hol=holidays(y);const first=new Date(y,m-1,1);const days=new Date(y,m,0).getDate();
 const offset=(first.getDay()-opts.weekStart+7)%7;const heads=[];for(let i=0;i<7;i++)heads.push(WD[(opts.weekStart+i)%7]);
 let h='<table class="cal'+(opts.big?" big-month":"")+'"><thead><tr>'+heads.map((w,i)=>'<th>'+w+'</th>').join("")+"</tr></thead><tbody><tr>";
 for(let i=0;i<offset;i++)h+='<td class="empty"></td>';
 for(let d=1;d<=days;d++){const wd=new Date(y,m-1,d).getDay();const k=key(y,m,d);const hn=hol.get(k);const rk=rokuyo(y,m,d);
  const cls=[wd===0?"sun":wd===6?"sat":"",hn?"hol":"",k===todayKey()?"today":"",opts.filter&&rk!==opts.filter?"dim":""].join(" ");
  h+='<td class="'+cls+'" data-date="'+k+'"><button type="button" class="day" data-date="'+k+'" aria-label="'+y+'年'+m+'月'+d+'日"><span class="num">'+d+'</span>'
    +(opts.showRokuyo?'<span class="rk">'+rk+'</span>':"")
   +(opts.showKyureki&&kyureki(y,m,d)?'<span class="kyu">旧暦'+kyureki(y,m,d).label+'</span>':"")
   +(opts.showHoliday&&hn?'<span class="hn">'+hn+'</span>':"")
   +(opts.showKichi&&kichijitsu(y,m,d).length?'<span class="kichi">★'+kichijitsu(y,m,d).join('・')+'</span>':"")
   +(opts.showMoon&&moonMark(y,m,d)?'<span class="moon">'+moonMark(y,m,d)+'</span>':"")
   +(opts.bigMemo?'<span class="memo big-memo" style="display:block"></span>':opts.memo?'<span class="memo" style="display:block"></span><span class="memo" style="display:block"></span>':"")
   +"</button></td>";
  if((offset+d)%7===0&&d<days)h+="</tr><tr>";}
 const rem=(offset+days)%7;if(rem)for(let i=rem;i<7;i++)h+='<td class="empty"></td>';
 return h+"</tr></tbody></table>";
}
function toast(msg){let t=document.querySelector(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t);}t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
function initTheme(){document.documentElement.dataset.theme=localStorage.getItem("cal-theme")==="light"?"light":"dark";
 document.querySelectorAll("[data-theme-toggle]").forEach(b=>{b.addEventListener("click",()=>{const next=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=next;localStorage.setItem("cal-theme",next);b.textContent=next==="dark"?"☀ ライト":"🌙 ダーク";});b.textContent=document.documentElement.dataset.theme==="dark"?"☀ ライト":"🌙 ダーク";});}
document.addEventListener("DOMContentLoaded",initTheme);

/* ===== Gap-complete additions 23 Dec 2026 ===== */
const ROKUYO_GUIDE={
"大安":{wedding:"結婚式・入籍に選ばれやすい日です。",funeral:"葬儀も差し支えないとされます。",moving:"引っ越し・開店にも向くとされます。"},
"赤口":{wedding:"正午ごろ以外は避ける風習があります。",funeral:"特に強い決まりはありませんが、午前・夕方は慎むとされます。",moving:"火や刃物に注意し、大きな決断は正午ごろが目安とされます。"},
"先勝":{wedding:"午前に行うのがよいとされます。",funeral:"午前が吉とされるため、早い時間が選ばれやすい日です。",moving:"午前中に済ませるとよいとされます。"},
"友引":{wedding:"朝夕は吉とされます。",funeral:"「友を引く」といわれ、葬儀・告別式を避ける風習が広くあります。",moving:"朝夕が向くとされます。"},
"先負":{wedding:"午後が吉とされます。",funeral:"午後が落ち着くとされます。",moving:"急がず午後に行うのがよいとされます。"},
"仏滅":{wedding:"祝い事を避ける風習があり、結婚式場の料金が下がることもあります。気にしない人も増えています。",funeral:"葬儀は差し支えないとされ、火葬場が休みになる地域もあります。",moving:"大きな決断や契約を避ける風習があります。"}};
const SEKKI_2027=[[1,5,"小寒"],[1,20,"大寒"],[2,4,"立春"],[2,19,"雨水"],[3,6,"啓蟄"],[3,21,"春分"],[4,5,"清明"],[4,20,"穀雨"],[5,6,"立夏"],[5,21,"小満"],[6,6,"芒種"],[6,21,"夏至"],[7,7,"小暑"],[7,23,"大暑"],[8,8,"立秋"],[8,23,"処暑"],[9,8,"白露"],[9,23,"秋分"],[10,8,"寒露"],[10,24,"霜降"],[11,8,"立冬"],[11,22,"小雪"],[12,7,"大雪"],[12,22,"冬至"]];
const SEKKI_NAMES=["小寒","大寒","立春","雨水","啓蟄","春分","清明","穀雨","立夏","小満","芒種","夏至","小暑","大暑","立秋","処暑","白露","秋分","寒露","霜降","立冬","小雪","大雪","冬至"];
/* approximate solar longitude -> sekki date for non-2027 years */
function sekkiApprox(y){const out=[];const base=[[1,5],[1,20],[2,4],[2,19],[3,5],[3,20],[4,4],[4,20],[5,5],[5,21],[6,5],[6,21],[7,7],[7,22],[8,7],[8,23],[9,7],[9,23],[10,8],[10,23],[11,7],[11,22],[12,7],[12,21]];
 const adj=(y===2026)?[1,1,1,1,1,0,1,0,1,0,1,0,0,1,1,0,1,0,0,1,1,0,0,1]:null;
 base.forEach((b,i)=>out.push([b[0],b[1]+(adj?adj[i]:0),SEKKI_NAMES[i]]));return out;}
function sekkiList(y){return y===2027?SEKKI_2027:sekkiApprox(y);}
function sekkiOn(y,m,d){const s=sekkiList(y).find(x=>x[0]===m&&x[1]===d);return s?s[2]:null;}
const STEMS=["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"],BRANCHES=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
function dayKanshi(y,m,d){const diff=Math.round((Date.UTC(y,m-1,d)-Date.UTC(2027,0,1))/86400000);const idx=((16+diff)%60+60)%60;return{idx,stem:STEMS[idx%10],branch:BRANCHES[idx%12],name:STEMS[idx%10]+BRANCHES[idx%12]};}
/* setsu month: starts 小寒=丑月 ... 立春=寅月 etc. returns branch index of setsu month */
function setsuMonth(y,m,d){const starts=[[1,5,1],[2,4,2],[3,6,3],[4,5,4],[5,6,5],[6,6,6],[7,7,7],[8,8,8],[9,8,9],[10,8,10],[11,8,11],[12,7,0]];
 const sk=sekkiList(y);const map={"小寒":1,"立春":2,"啓蟄":3,"清明":4,"立夏":5,"芒種":6,"小暑":7,"立秋":8,"白露":9,"寒露":10,"立冬":11,"大雪":0};
 let cur=0; /* before 小寒 = 子月 (from previous 大雪) */
 sk.forEach(s=>{if(map[s[2]]!==undefined&&(m>s[0]||(m===s[0]&&d>=s[1])))cur=map[s[2]];});return cur;}
const ICHIRYU={2:[1,6],3:[2,9],4:[0,3],5:[3,4],6:[5,6],7:[6,9],8:[0,7],9:[3,8],10:[6,9],11:[9,10],0:[0,11],1:[0,3]};
function isIchiryu(y,m,d){return ICHIRYU[setsuMonth(y,m,d)].includes(BRANCHES.indexOf(dayKanshi(y,m,d).branch));}
function isTensha(y,m,d){const k=dayKanshi(y,m,d).name;const sm=setsuMonth(y,m,d);
 if([2,3,4].includes(sm))return k==="戊寅";if([5,6,7].includes(sm))return k==="甲午";
 if([8,9,10].includes(sm))return k==="戊申";return k==="甲子";}
function kichijitsu(y,m,d){const out=[];if(isTensha(y,m,d))out.push("天赦日");if(isIchiryu(y,m,d))out.push("一粒万倍日");
 if(dayKanshi(y,m,d).branch==="寅")out.push("寅の日");return out;}
function moonAge(y,m,d){const syn=29.53058867;const ref=Date.UTC(2000,0,6,18,14);const t=Date.UTC(y,m-1,d,3,0);
 let age=((t-ref)/86400000)%syn;if(age<0)age+=syn;return age;}
function moonMark(y,m,d){const a=moonAge(y,m,d);if(a<1||a>28.5)return"🌑 新月（概算）";if(Math.abs(a-14.77)<1)return"🌕 満月（概算）";return null;}
function download(name,content,type){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([content],{type:type||"text/plain;charset=utf-8"}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}
function csvOf(rows){return "\ufeff"+rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\r\n");}
function xlsOf(title,rows){const tr=rows.map((r,i)=>"<tr>"+r.map(c=>"<"+(i?"td":"th")+">"+String(c).replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</"+(i?"td":"th")+">").join("")+"</tr>").join("");
 return '<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"></head><body><h2>'+title+'</h2><table border="1">'+tr+"</table></body></html>";}
function icsOf(events,calName){let s="BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//koyomi-calendar//JP\r\nX-WR-CALNAME:"+calName+"\r\n";
 events.forEach(ev=>{const[y,m,d]=ev.date.split("-").map(Number);const end=new Date(y,m-1,d+1);
  const ek=end.getFullYear()+String(end.getMonth()+1).padStart(2,"0")+String(end.getDate()).padStart(2,"0");
  s+="BEGIN:VEVENT\r\nUID:"+ev.date+"-"+ev.title+"@koyomi-calendar\r\nDTSTART;VALUE=DATE:"+y+String(m).padStart(2,"0")+String(d).padStart(2,"0")+"\r\nDTEND;VALUE=DATE:"+ek+"\r\nSUMMARY:"+ev.title+"\r\nEND:VEVENT\r\n";});
 return s+"END:VCALENDAR\r\n";}
function yearRows(y){const hol=holidays(y);const rows=[["日付","曜日","祝日","六曜","吉日","二十四節気","月齢（概算）"]];
 for(let dt=new Date(y,0,1);dt.getFullYear()===y;dt=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()+1)){
  const m=dt.getMonth()+1,d=dt.getDate(),k=key(y,m,d);
  rows.push([k,WD[dt.getDay()]+"曜日",hol.get(k)||"",rokuyo(y,m,d),kichijitsu(y,m,d).join("・"),sekkiOn(y,m,d)||"",moonAge(y,m,d).toFixed(1)]);}
 return rows;}
function monthRows(y,m){const hol=holidays(y);const rows=[["日付","曜日","祝日","六曜","吉日","二十四節気","月齢（概算）","メモ"]];
 const days=new Date(y,m,0).getDate();
 for(let d=1;d<=days;d++){const k=key(y,m,d);rows.push([k,WD[new Date(y,m-1,d).getDay()]+"曜日",hol.get(k)||"",rokuyo(y,m,d),kichijitsu(y,m,d).join("・"),sekkiOn(y,m,d)||"",moonAge(y,m,d).toFixed(1),""]);}
 return rows;}
function offStats(y){const hol=holidays(y);let weekend=0,weekdayHol=0,totalOff=0;
 for(let dt=new Date(y,0,1);dt.getFullYear()===y;dt=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()+1)){
  const wd=dt.getDay(),isHol=hol.has(key(y,dt.getMonth()+1,dt.getDate()));
  if(wd===0||wd===6)weekend++;if(isHol&&wd!==0&&wd!==6)weekdayHol++;if(wd===0||wd===6||isHol)totalOff++;}
 return{weekend,weekdayHol,totalOff,holidays:hol.size};}
function isOffDay(dt){const hol=holidays(dt.getFullYear());const wd=dt.getDay();
 return wd===0||wd===6||hol.has(key(dt.getFullYear(),dt.getMonth()+1,dt.getDate()));}
function paidLeaveExamples(y,maxLeave){const out=[];const seen=new Set();
 for(let dt=new Date(y,0,1);dt.getFullYear()===y;dt=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()+1)){
  if(isOffDay(dt))continue;
  /* take leave starting dt for maxLeave weekdays, measure stretch */
  let leave=0,end=new Date(dt),cur=new Date(dt);
  while(leave<maxLeave){if(!isOffDay(cur))leave++;end=new Date(cur);cur=new Date(cur.getFullYear(),cur.getMonth(),cur.getDate()+1);if(cur.getFullYear()>y+1)break;}
  let start=new Date(dt);while(isOffDay(new Date(start.getFullYear(),start.getMonth(),start.getDate()-1)))start=new Date(start.getFullYear(),start.getMonth(),start.getDate()-1);
  let fin=new Date(end);while(isOffDay(new Date(fin.getFullYear(),fin.getMonth(),fin.getDate()+1)))fin=new Date(fin.getFullYear(),fin.getMonth(),fin.getDate()+1);
  const len=Math.round((fin-start)/86400000)+1;const id=start.toDateString()+len;
  if(len>=4&&!seen.has(id)){seen.add(id);out.push({start:new Date(start),end:fin,len,leaveStart:new Date(dt)});}}
 return out.sort((a,b)=>b.len-a.len).slice(0,6);}
function eraOfDate(y,m,d){const t=y*10000+m*100+d;
 if(t>=20190501)return"令和"+(y-2018)+"年";if(t>=19890108)return"平成"+(y-1988)+"年";
 if(t>=19261225)return"昭和"+(y-1925)+"年";if(t>=19120730)return"大正"+(y-1911)+"年";
 if(t>=18680908)return"明治"+(y-1867)+"年";return"明治以前";}
function etoOfYear(y){return BRANCHES[((y-4)%12+12)%12];}
function ageOn(birth,on){let a=on.getFullYear()-birth.getFullYear();const mm=on.getMonth()-birth.getMonth();
 if(mm<0||(mm===0&&on.getDate()<birth.getDate()))a--;return a;}

/* ===== Fix batch 23 Dec 2026: kyureki/share/moon list/days/PWA ===== */
function kyureki(y,m,d){try{const p=_kyu.formatToParts(new Date(Date.UTC(y,m-1,d,3,0,0)));
 const moRaw=p.find(x=>x.type==="month").value;const mo=parseInt(moRaw.replace(/\D/g,""),10);
 const da=parseInt(p.find(x=>x.type==="day").value,10);
 return{month:mo,day:da,leap:/閏/.test(moRaw),label:(/閏/.test(moRaw)?"閏":"")+mo+"月"+da+"日"};}catch(e){return null;}}
function shareHtml(text){const u=encodeURIComponent(location.href.split("#")[0]);const t=encodeURIComponent(text);
 return '<span class="share-row"><a class="btn share-btn" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url='+u+'&text='+t+'">LINEでシェア</a>'
 +'<a class="btn share-btn" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text='+t+'&url='+u+'">Xでシェア</a></span>';}
function moonEvents(y){const out=[];let prev=moonAge(y,1,1);
 for(let dt=new Date(y,0,2);dt.getFullYear()===y;dt=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()+1)){
  const a=moonAge(dt.getFullYear(),dt.getMonth()+1,dt.getDate());
  if(prev<14.77&&a>=14.77)out.push({date:key(y,dt.getMonth()+1,dt.getDate()),type:"満月"});
  if(a<prev&&prev>28)out.push({date:key(y,dt.getMonth()+1,dt.getDate()),type:"新月"});
  prev=a;}
 return out.sort((x,z)=>x.date<z.date?-1:1);}
function businessDays(from,to){let n=0;const step=from<=to?1:-1;let cur=new Date(from);
 while(step>0?cur<=to:cur>=to){if(!isOffDay(cur))n+=step;cur=new Date(cur.getFullYear(),cur.getMonth(),cur.getDate()+step);}
 return n;}
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol)){
 window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{});});}

/* ===== Unique features 23 Dec 2026: finder / my-holidays / overlay / share QR ===== */
function parseDateList(text,year){
 const out=new Set();if(!text)return out;
 const re=/(?:(\d{4})\s*[-/年]\s*)?(\d{1,2})\s*[-/月]\s*(\d{1,2})\s*日?/g;let m;
 while((m=re.exec(String(text)))!==null){
  const y=m[1]?parseInt(m[1],10):(year||2027),mo=parseInt(m[2],10),d=parseInt(m[3],10);
  if(mo<1||mo>12||d<1||d>31)continue;
  const dt=new Date(y,mo-1,d);
  if(dt.getFullYear()===y&&dt.getMonth()===mo-1&&dt.getDate()===d)out.add(key(y,mo,d));}
 return out;}
const FINDER_PURPOSES={
 wedding:{label:"結婚式・入籍",rokuyo:{"大安":50,"友引":35,"先勝":30,"先負":25,"赤口":10,"仏滅":-40},
  note:"結婚式は土日祝の人気日ほど会場料金が高くなりやすい一方、平日や仏滅は割引になることがあります。六曜を気にしない人も増えています。"},
 moving:{label:"引っ越し",rokuyo:{"大安":50,"先勝":35,"友引":30,"先負":25,"赤口":5,"仏滅":-35},
  note:"引っ越しは月末・土日祝に料金が上がりやすいため、平日午前（先勝など）も有力な候補です。"},
 contract:{label:"契約・納車・開店",rokuyo:{"大安":45,"先勝":40,"友引":25,"先負":20,"赤口":0,"仏滅":-40},
  note:"契約・納車は寅の日（出ていったものが戻る日）や天赦日と重なる日が特に選ばれます。"},
 celebration:{label:"お祝い・行事",rokuyo:{"大安":50,"友引":40,"先勝":30,"先負":25,"赤口":10,"仏滅":-30},
  note:"お祝い事は参加しやすい土日祝と、朝夕が吉とされる友引の組み合わせも人気です。"}};
function scoreDate(y,m,d,purpose,weekendPref){
 const P=FINDER_PURPOSES[purpose]||FINDER_PURPOSES.wedding;
 const rk=rokuyo(y,m,d),kichi=kichijitsu(y,m,d);
 const wd=new Date(y,m-1,d).getDay(),hn=holidays(y).get(key(y,m,d))||"";
 const isWeekend=wd===0||wd===6,isOff=isWeekend||!!hn;
 let score=P.rokuyo[rk]||0;const reasons=[];
 reasons.push("六曜は"+rk+"（"+(score>=35?"祝い事に選ばれやすい日":score>=20?"悪くない日":score>=0?"時間帯に注意する日":"祝い事を避ける風習がある日")+"）");
 kichi.forEach(k=>{let pts=k==="天赦日"?25:k==="寅の日"?(purpose==="contract"?25:purpose==="moving"?10:15):15;
  score+=pts;reasons.push("★"+k+"と重なります");});
 if(weekendPref==="weekend"){
  if(isOff){score+=25;reasons.push(hn?"祝日（"+hn+"）で参加しやすい日です":"土日で参加しやすい日です");}
  else if(wd===5){score+=8;reasons.push("金曜で、翌日から休みの人が多い日です");}
  else reasons.push("平日のため、参加者の都合確認が必要です");}
 else if(weekendPref==="weekday"){
  if(!isOff){score+=20;reasons.push("平日で、料金・予約の面で有利になりやすい日です");}
  else{score-=5;reasons.push("土日祝のため、料金が高くなりやすい日です");}}
 else{if(isOff){score+=8;reasons.push(hn?"祝日（"+hn+"）です":"土日です");}}
 if(rk==="仏滅")reasons.push("仏滅は避ける風習がありますが、気にしなければ料金・空きの面で有利なこともあります");
 return{date:key(y,m,d),y,m,d,wd,rokuyo:rk,kichi,holiday:hn,isWeekend,isOff,score,reasons};}
function findDates(opts){
 const o=Object.assign({year:2027,purpose:"wedding",fromMonth:1,toMonth:12,weekendPref:"weekend",blackout:new Set(),limit:10},opts||{});
 const all=[];
 for(let m=o.fromMonth;m<=o.toMonth;m++){
  const days=new Date(o.year,m,0).getDate();
  for(let d=1;d<=days;d++){
   if(o.blackout.has(key(o.year,m,d)))continue;
   all.push(scoreDate(o.year,m,d,o.purpose,o.weekendPref));}}
 const ranked=all.slice().sort((a,b)=>b.score-a.score||(a.date<b.date?-1:1));
 return{top:ranked.slice(0,o.limit),
  bestWeekday:ranked.find(x=>!x.isOff)||null,
  bestWeekend:ranked.find(x=>x.isOff)||null,
  bestNonButsumetsu:ranked.find(x=>x.rokuyo!=="仏滅")||null,
  total:all.length};}
function myOffChecker(year,companySet,weeklyOff){
 const hol=holidays(year);
 return function(dt){const k=key(dt.getFullYear(),dt.getMonth()+1,dt.getDate());
  return !!(weeklyOff[dt.getDay()]||hol.has(k)||(companySet&&companySet.has(k)));};}
function myHolidaysCalc(year,companySet,weeklyOff){
 const isOff=myOffChecker(year,companySet,weeklyOff);
 let totalOff=0,companyCount=0;const breaks=[];let cur=null;
 for(let dt=new Date(year,0,1);dt.getFullYear()===year;dt=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()+1)){
  const k=key(year,dt.getMonth()+1,dt.getDate());
  if(companySet&&companySet.has(k)&&!weeklyOff[dt.getDay()]&&!holidays(year).has(k))companyCount++;
  if(isOff(dt)){totalOff++;if(!cur)cur={start:new Date(dt),end:new Date(dt)};else cur.end=new Date(dt);}
  else{if(cur){cur.len=Math.round((cur.end-cur.start)/86400000)+1;if(cur.len>=3)breaks.push(cur);cur=null;}}}
 if(cur){cur.len=Math.round((cur.end-cur.start)/86400000)+1;if(cur.len>=3)breaks.push(cur);}
 breaks.sort((a,b)=>b.len-a.len||a.start-b.start);
 function bridges(maxLeave){const out=[],seen=new Set();
  for(let dt=new Date(year,0,1);dt.getFullYear()===year;dt=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()+1)){
   if(isOff(dt))continue;
   let leave=0,end=new Date(dt),c=new Date(dt),guard=0;
   while(leave<maxLeave&&guard++<40){if(!isOff(c))leave++;end=new Date(c);c=new Date(c.getFullYear(),c.getMonth(),c.getDate()+1);}
   let start=new Date(dt);guard=0;
   while(isOff(new Date(start.getFullYear(),start.getMonth(),start.getDate()-1))&&guard++<40)start=new Date(start.getFullYear(),start.getMonth(),start.getDate()-1);
   let fin=new Date(end);guard=0;
   while(isOff(new Date(fin.getFullYear(),fin.getMonth(),fin.getDate()+1))&&guard++<40)fin=new Date(fin.getFullYear(),fin.getMonth(),fin.getDate()+1);
   const len=Math.round((fin-start)/86400000)+1,id=key(start.getFullYear(),start.getMonth()+1,start.getDate())+"_"+len;
   if(len>=4&&!seen.has(id)){seen.add(id);
    const leaveDays=[];for(let x=new Date(dt);x<=end;x=new Date(x.getFullYear(),x.getMonth(),x.getDate()+1))if(!isOff(x))leaveDays.push(key(x.getFullYear(),x.getMonth()+1,x.getDate()));
    out.push({start:new Date(start),end:fin,len,leaveDays});}}
  return out.sort((a,b)=>b.len-a.len||a.start-b.start).slice(0,6);}
 return{totalOff,companyCount,breaks,longest:breaks[0]||null,bridge1:bridges(1),bridge2:bridges(2)};}
function parseICS(text){
 const lines=String(text||"").replace(/\r\n[ \t]/g,"").replace(/\n[ \t]/g,"").split(/\r?\n/);
 const out=[];let cur=null;
 lines.forEach(line=>{
  if(line==="BEGIN:VEVENT")cur={};
  else if(line==="END:VEVENT"){if(cur&&cur.date)out.push(cur);cur=null;}
  else if(cur){
   const i=line.indexOf(":");if(i<0)return;
   const name=line.slice(0,i).split(";")[0],val=line.slice(i+1);
   if(name==="DTSTART"){const m=val.match(/(\d{4})(\d{2})(\d{2})/);
    if(m)cur.date=m[1]+"-"+m[2]+"-"+m[3];}
   else if(name==="SUMMARY")cur.title=val.replace(/\\,/g,",").replace(/\\;/g,";").replace(/\\n/gi," ").trim();}});
 return out.filter(e=>e.date).map(e=>({date:e.date,title:e.title||"予定"}));}
function parseCSVEvents(text,year){
 const out=[];
 String(text||"").split(/\r?\n/).forEach(line=>{
  if(!line.trim())return;
  const cells=line.split(",").map(c=>c.trim().replace(/^"|"$/g,""));
  const dates=parseDateList(cells[0],year);
  if(!dates.size)return;
  const date=[...dates][0];
  out.push({date,title:cells.slice(1).join(" ").trim()||"予定"});});
 return out;}
function qrSvg(text,cell){
 if(typeof qrcode==="undefined")return "";
 try{const q=qrcode(0,"M");q.addData(text,"Byte");q.make();
  const n=q.getModuleCount(),c=cell||6,pad=c*2,size=n*c+pad*2;let rects="";
  for(let r=0;r<n;r++)for(let col=0;col<n;col++)
   if(q.isDark(r,col))rects+='<rect x="'+(pad+col*c)+'" y="'+(pad+r*c)+'" width="'+c+'" height="'+c+'"/>';
  return '<svg class="qr" width="'+size+'" height="'+size+'" viewBox="0 0 '+size+" "+size+'" role="img" aria-label="この設定のQRコード"><rect width="'+size+'" height="'+size+'" fill="#fff"/><g fill="#141A3D">'+rects+"</g></svg>";}
 catch(e){return "";}}
function copyText(text){
 if(navigator.clipboard&&navigator.clipboard.writeText)
  return navigator.clipboard.writeText(text).then(()=>true).catch(()=>false);
 return Promise.resolve(false);}
function shareConfigHtml(url){
 return '<div class="share-config"><button type="button" class="btn" data-copy-url="'+url.replace(/"/g,"&quot;")+'">設定リンクをコピー</button>'
 +'<span class="qr-box">'+qrSvg(url,5)+'</span>'
 +'<p class="share-note">このリンク／QRコードを開くと、同じ設定で表示されます。印刷して貼っておく使い方もできます。</p></div>';}
document.addEventListener("click",e=>{
 const b=e.target.closest?e.target.closest("[data-copy-url]"):null;if(!b)return;
 copyText(b.getAttribute("data-copy-url")).then(ok=>toast(ok?"リンクをコピーしました":"コピーできませんでした。URLを手動でコピーしてください"));});

document.querySelectorAll("[data-menu-toggle]").forEach(b=>{b.addEventListener("click",()=>{const nav=b.closest(".nav");const open=nav.classList.toggle("open");b.setAttribute("aria-expanded",open);b.textContent=open?"✕ 閉じる":"☰ メニュー";});});
