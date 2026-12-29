// 拾星日記：遊戲資料、互動、存檔與 2D 場景繪製
"use strict";
const KEY="starlight_diary_save_v1";
const JOBS=[
 {name:"Q版",icon:"🐾",min:300,max:900,energy:10,time:1,base:3,desc:"可愛的迷你角色"},
 {name:"半身",icon:"🖼️",min:500,max:900,energy:20,time:1,base:3,desc:"胸像與半身角色"},
 {name:"立繪",icon:"🪄",min:1000,max:4000,energy:35,time:2,base:3,desc:"完整角色設計與立繪"},
 {name:"插圖",icon:"🌠",min:4500,max:10000,energy:60,time:3,base:2,desc:"精緻構圖與情境"}
];
const FOOD=[
 {id:"sandwich",name:"雞蛋三明治",icon:"🥪",price:85,hunger:21,mood:3},
 {id:"curry",name:"咖哩飯",icon:"🍛",price:160,hunger:36,mood:6},
 {id:"bento",name:"暖暖便當",icon:"🍱",price:125,hunger:30,mood:4},
 {id:"pudding",name:"布丁",icon:"🍮",price:95,hunger:11,mood:10},
 {id:"milk",name:"鮮奶",icon:"🥛",price:55,hunger:12,mood:2},
 {id:"soup",name:"蔬菜濃湯",icon:"🥣",price:110,hunger:26,mood:4}
];
const ING=[
 {id:"rice",name:"白米",icon:"🍚",price:32},{id:"egg",name:"雞蛋",icon:"🥚",price:24},{id:"veg",name:"蔬菜",icon:"🥬",price:34},{id:"meat",name:"雞肉",icon:"🍗",price:52},{id:"bread",name:"吐司",icon:"🍞",price:28},{id:"milkI",name:"牛奶",icon:"🥛",price:29},{id:"flour",name:"麵粉",icon:"🌾",price:25},{id:"fruit",name:"水果",icon:"🍓",price:43}
];
const RECIPES=[
 {name:"蛋炒飯",icon:"🍳",needs:{rice:1,egg:1,veg:1},hunger:42,mood:8,trust:3,energy:8},
 {name:"雞肉燉飯",icon:"🍲",needs:{rice:1,meat:1,veg:1},hunger:55,mood:10,trust:4,energy:11},
 {name:"法式吐司",icon:"🍞",needs:{bread:1,egg:1,milkI:1},hunger:34,mood:14,trust:3,energy:7},
 {name:"草莓小鬆餅",icon:"🥞",needs:{flour:1,egg:1,milkI:1,fruit:1},hunger:25,mood:21,trust:6,energy:10},
 {name:"蔬菜雞蛋湯",icon:"🥣",needs:{veg:1,egg:1},hunger:30,mood:7,trust:2,energy:6},
 {name:"水果牛奶",icon:"🍓",needs:{fruit:1,milkI:1},hunger:24,mood:11,trust:3,energy:4}
];
const GIFTS=[
 {id:"bear",name:"柔軟小熊",icon:"🧸",price:280,aff:16,mood:12,trust:5,msg:"「……好軟。它可以陪我睡嗎？」"},
 {id:"book",name:"童話繪本",icon:"📚",price:170,aff:10,mood:9,trust:4,msg:"「你可以唸給我聽嗎？」"},
 {id:"pencil",name:"彩色鉛筆",icon:"🖍️",price:140,aff:11,mood:13,trust:3,msg:"「我也想畫跟你一樣好看的圖！」"},
 {id:"scarf",name:"暖和圍巾",icon:"🧣",price:220,aff:12,mood:8,trust:5,msg:"「很暖……謝謝你。」"},
 {id:"star",name:"星星夜燈",icon:"🌟",price:340,aff:18,mood:12,trust:6,msg:"「這樣晚上就沒有那麼黑了！」"}
];
const UPGRADES=[
 {id:"rug",name:"柔軟地毯",icon:"🧶",price:420,desc:"讓房間變得更溫馨。每日心情 +3。"},
 {id:"plant",name:"窗邊盆栽",icon:"🪴",price:360,desc:"讓家裡多一點生機。每日心情 +2。"},
 {id:"lamp",name:"月亮小夜燈",icon:"🌙",price:650,desc:"夜晚不再恐懼。每日信任 +2。"},
 {id:"desk",name:"專屬畫畫桌",icon:"🖍️",price:980,desc:"孩子有自己的小天地。每日好感 +3。"}
];
const REQUESTS=[
 ["星河","委託一張原創貓耳角色","🌙"],["奶油","想替自己的 OC 畫新圖","🍰"],["小桃","生日賀圖，喜歡柔和的顏色","🍑"],["藍莓","冒險者角色委託","🫐"],["夜行","神秘幻想風角色","🌌"],["風鈴","想畫一個溫暖的小故事","🎐"],["米米","紀念日的角色禮物","🌷"],["鹿森","森林主題的角色","🦌"],["小羽","原創魔法學徒設定","🪽"],["晴空","想要可愛的作品","🪁"],["冬青","簡潔淡色系角色","🌿"],["白貓","小小收藏用作品","🐈"]
];
const WEATHER=[["☀️","晴朗"],["🌧️","小雨"],["☁️","多雲"],["☀️","晴朗"],["🌦️","陣雨"],["🌥️","微晴"],["🌙","晴朗"]];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>Math.round(n).toLocaleString("zh-TW");
const clamp=(x,a=0,b=100)=>Math.min(b,Math.max(a,x));
const rand=(seed)=>{let x=Math.sin(seed*9283.51+123.45)*43758.5453;return x-Math.floor(x)};
function initial(){return {v:1,name:"小星",day:1,slot:0,money:3000,energy:100,rep:10,hunger:56,mood:45,aff:8,trust:7,health:90,prices:[550,750,2300,6200],done:[0,0,0,0],accepted:[[],[],[],[]],orders:0,earned:0,pantry:{rice:1,egg:1,veg:1},owned:[],gifts:[],care:{},log:[{day:1,text:"把小星帶回了家。從今天起，一起開始新的生活。"}],line:"「……我真的可以待在這裡嗎？」",events:[],dailyCook:0,history:0}}
function safeLoad(){try{let a=JSON.parse(localStorage.getItem(KEY));if(a&&a.v===1&&typeof a.money==="number"&&Array.isArray(a.prices)&&Array.isArray(a.done))return Object.assign(initial(),a)}catch(e){}return initial()}
let S=safeLoad(),tab="work",job=2,shopTab="food",toastTimer,dialogIndex=0;
const EXPRESSION_NAMES={normal:"日常",happy:"開心",shy:"害羞",sad:"難過"};
let reaction=null,reactionUntil=0;
function react(emotion=null){reaction=emotion;reactionUntil=emotion?Date.now()+12000:0}
function currentExpression(){
 if(reaction&&Date.now()<reactionUntil)return reaction;
 if(S.hunger<28||S.mood<30||S.health<45)return "sad";
 if(S.mood>=70)return "happy";
 return "normal";
}
const $=id=>document.getElementById(id);
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));$("saveState").textContent="已自動存檔"}catch(e){$("saveState").textContent="本機存檔不可用・可匯出"}}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),2600)}
function addLog(text){S.log.unshift({day:S.day,text});S.log=S.log.slice(0,60)}
function say(text,emotion=null){S.line=text;dialogIndex=0;react(emotion)}
function adjust(a){for(const [k,v] of Object.entries(a)) S[k]=clamp(S[k]+v)}
function remaining(){return 8-S.slot}
function check(cost=0,time=0,energy=0){if(S.money<cost){toast("星星不夠，先接幾份委託吧！");return false}if(remaining()<time){toast("今天的時間不夠了，明天再繼續吧。");return false}if(S.energy<energy){toast("體力不足，先休息一下吧。");return false}return true}
function can(cost=0,time=0,energy=0){return S.money>=cost&&remaining()>=time&&S.energy>=energy}
function spend(cost=0,time=0,energy=0){S.money-=cost;S.energy-=energy;S.slot+=time;if(time)S.hunger=clamp(S.hunger-time*2)}
function progress(){checkMilestones();render();save()}
function rel(){return S.trust>=80?"家人":S.trust>=55?"依賴的家人":S.trust>=30?"開始信任":S.trust>=15?"慢慢熟悉":"有點陌生"}
const milestones=[
 {id:"meal",test:()=>S.dailyCook>=1||S.history>=1,title:"第一頓自製晚餐",msg:"「原來……有人為我做飯，是這種感覺。」"},
 {id:"trust30",test:()=>S.trust>=30,title:"第一聲主動的早安",msg:"「早安！今天也會一起吃飯嗎？」"},
 {id:"trust60",test:()=>S.trust>=60,title:"畫在紙上的家",msg:"「我畫了我們的家，也畫了你！你看！」"},
 {id:"trust85",test:()=>S.trust>=85,title:"永遠的家",msg:"「我以前以為沒有地方屬於我。現在……這裡就是我的家。」"}
];
function checkMilestones(){for(const m of milestones){if(!S.events.includes(m.id)&&m.test()){S.events.push(m.id);addLog("✦ 解鎖故事："+m.title);say(m.msg,reaction==="shy"?"shy":"happy");toast("解鎖故事："+m.title)}}}
function dialogLines(){if(S.hunger<25)return ["「肚子有點餓……」","「如果可以的話，我想吃點東西。」"];if(S.mood<25)return ["「今天有一點不開心……」","「你能陪我一下嗎？」"];if(S.trust<15)return ["「……我可以坐在這裡嗎？」","「我會乖乖的，不會給你添麻煩。」","「這裡比外面暖好多。」"];if(S.trust<50)return ["「你在畫畫嗎？我可以看看嗎？」","「今天的飯好香。」","「我會好好珍惜這個家的。」"];return ["「今天也一起加油吧！」","「你工作累了的話，也要好好休息喔！」","「我最喜歡和你一起吃飯的時候！」","「我想畫一張我們的全家福！」"]}
function nextLine(){let a=dialogLines();say(a[dialogIndex++%a.length]);dialogIndex=dialogIndex||1;renderHeader();save()}
function weather(){return WEATHER[(S.day-1)%WEATHER.length]}
function renderHeader(){
 $("money").textContent=fmt(S.money);$("energy").textContent=S.energy+"/100";$("rep").textContent=S.rep;
 $("childName").textContent=S.name;$("relationship").textContent=rel();$("dialogue").textContent=S.line;
 $("day").textContent="第 "+S.day+" 天";$("weatherIcon").textContent=weather()[0];$("weatherText").textContent=weather()[1]+"・"+["春日","夏日","秋日","冬日"][Math.floor((S.day-1)/30)%4];
 $("clock").textContent=String(8+S.slot*2).padStart(2,"0")+":00";$("part").textContent=S.slot<2?"早晨":S.slot<4?"午後":S.slot<6?"傍晚":"夜晚";
 const ms=[["🍙 飽食度",S.hunger,"#e5b27e"],["💗 好感度",S.aff,"#dc93b2"],["🌼 心情值",S.mood,"#a98dd4"],["🤝 信任度",S.trust,"#88acd4"],["🌿 健康值",S.health,"#8cc2a7"],["✨ 繪師名氣",S.rep,"#d3b16f"]];
 $("meters").innerHTML=ms.map(([n,v,c])=>'<div class="meter"><div class="mhead"><b>'+n+'</b><span>'+v+'/100</span></div><div class="bar" aria-label="'+n+' '+v+'"><i style="width:'+v+'%;--fill:'+c+'"></i></div></div>').join("");
 $("stage").textContent=S.trust>=80?"成為家人":S.trust>=50?"逐漸依賴":S.trust>=20?"建立信任":"初次相遇";
 $("dayStatus").textContent=remaining()>0?"剩餘 "+remaining()+" 格行動時間":"今天已經很晚了";
 $("rest").disabled=S.energy>=100||remaining()<1;
 const recent=S.log.slice(0,4);$("log").innerHTML=recent.map(x=>'<div class="logentry"><i>✦</i><span>'+esc(x.text)+'</span><time>第 '+x.day+' 天</time></div>').join("");
 const goal=S.trust<30?["第一個小小的家","陪伴、料理與送禮，把信任度提升至 30。"]:S.trust<60?["安心的日常","把信任度提升至 60，解鎖「畫在紙上的家」。"]:S.trust<85?["家的模樣","把信任度提升至 85，解鎖最終故事。"]:["星光歸處","已解鎖「永遠的家」。繼續過著屬於你們的日常吧！"];
 $("goalTitle").textContent=goal[0];$("goalText").textContent=goal[1];
}
function chance(i,p=S.prices[i]){let j=JOBS[i],r=(p-j.min)/(j.max-j.min);return clamp(Math.round(91-73*r+S.rep*.34),6,98)}
function demand(i,p=S.prices[i]){let j=JOBS[i];return Math.max(0,Math.floor((chance(i,p)/100)*(j.base+S.rep/38+1.8)+rand(S.day*15+i*31)*1.08))}
function offer(i,n){let seed=S.day*71+i*117+n*13,q=rand(seed+13),quality=q<.30?"簡單":q<.78?"標準":"精緻";let delta=quality==="簡單"?.8:quality==="精緻"?1.2:1;let j=JOBS[i],person=REQUESTS[Math.floor(rand(seed+5)*REQUESTS.length)];return{person,quality,energy:Math.round(j.energy*delta),time:j.time,price:S.prices[i]}}
function disabled(b){return b?"":" disabled"}
function workView(){const j=JOBS[job],p=S.prices[job],c=chance(job),d=demand(job),open=Array.from({length:d},(_,n)=>n).filter(n=>!(S.accepted[job]||[]).includes(n)),left=open.length;
 let html='<div class="workhead"><div><div class="eyebrow">Freelance Studio</div><h2>繪師工作室</h2><p>設定價格、接下委託，用畫筆賺取生活所需的星星。</p></div><span class="badge-info">已完成 '+S.orders+' 單</span></div>';
 html+='<div class="job-tabs">'+JOBS.map((x,i)=>'<button class="jobtype '+(i===job?'selected':'')+'" data-job="'+i+'"><span>'+x.icon+'</span>'+x.name+'</button>').join("")+'</div>';
 html+='<div class="quote"><div class="quote-line"><label for="priceRange">'+j.name+'・我的報價</label><div class="price-entry">✨ <input id="priceNumber" type="number" min="'+j.min+'" max="'+j.max+'" step="50" value="'+p+'" aria-label="委託價格"></div></div><input id="priceRange" type="range" min="'+j.min+'" max="'+j.max+'" step="50" value="'+p+'"><div class="limits"><span>最低 '+fmt(j.min)+'</span><span>最高 '+fmt(j.max)+'</span></div><div class="estimate"><div><small>接單機會</small><strong style="color:#8669ba" id="estChance">'+c+'%</strong></div><div><small>基礎消耗</small><strong>⚡ '+j.energy+'</strong></div><div><small>工作時間</small><strong>⏳ '+j.time+' 格</strong></div></div></div>';
 html+='<div class="offer-head"><b>今日委託 <span class="subtle" id="offerCount">('+left+' 份)</span></b><span class="subtle">品相決定實際體力消耗</span></div><div class="offer-list">';
 if(!left)html+='<div class="empty">✦<br>目前沒有這類型的委託。<br>降低報價或明天再來看看吧！</div>';
 else for(const n of open){const o=offer(job,n);html+='<div class="offer"><div class="avatar">'+o.person[2]+'</div><div class="offer-main"><div class="offer-name">'+o.person[0]+' <span class="quality">'+o.quality+'</span></div><div class="offer-desc">'+o.person[1]+'<br>⚡ '+o.energy+' ・ ⏳ '+o.time+' 格</div><div class="earn">✨ '+fmt(p)+'</div></div><button class="primary" data-accept="'+n+'"'+disabled(can(0,o.time,o.energy))+'>接單完成</button></div>'}
 return html+'</div><div class="notice">低價能吸引更多委託，但體力與時間有限。報價提升後，客戶需求也會改變。</div>';
}
function setPrice(v){const j=JOBS[job],n=Number(v);if(!Number.isFinite(n))return;S.prices[job]=clamp(Math.round(n/50)*50,j.min,j.max);renderWork();save()}
function accept(n){const d=demand(job);if(n<0||n>=d||(S.accepted[job]||[]).includes(n)){toast("這份委託已不存在。");return}const o=offer(job,n);if(!check(0,o.time,o.energy))return;spend(0,o.time,o.energy);S.money+=o.price;S.earned+=o.price;S.orders++;S.done[job]++;S.accepted[job].push(n);S.rep=clamp(S.rep+(o.quality==="精緻"?3:o.quality==="標準"?2:1));addLog("完成 "+JOBS[job].name+"（"+o.quality+"），收入 ✨ "+fmt(o.price)+"。");say(S.trust>25?"「辛苦了！你畫的圖真漂亮。」":"「……你每天都在畫畫嗎？」");toast("委託完成！ +"+fmt(o.price)+" ✨");progress()}
function itemCard(item,desc,action,price,enabled=true,button="購買"){return '<div class="item"><div class="itemtop"><div class="itemicon">'+item.icon+'</div><div><h3>'+item.name+'</h3><p>'+desc+'</p></div></div><div class="itemfoot"><strong>'+price+'</strong><button class="primary" '+action+disabled(enabled)+'>'+button+'</button></div></div>'}
function shopView(){let html='<div class="workhead"><div><div class="eyebrow">Little Market</div><h2>街角小商店</h2><p>把日常的需要與小小的心意帶回家。</p></div><span class="badge-info">✨ '+fmt(S.money)+'</span></div><div class="seg">'+[["food","現成餐點"],["ingredient","食材"],["gift","禮物"]].map(([k,n])=>'<button data-shop="'+k+'" class="'+(shopTab===k?'on':'')+'">'+n+'</button>').join("")+'</div>';
 if(shopTab==="food"){html+='<div class="callout">購買即可餵食孩子，使用 1 格生活時間；不用消耗額外體力。</div><div class="storegrid">'+FOOD.map((x,i)=>itemCard(x,"飽食 +"+x.hunger+"・心情 +"+x.mood,'data-food="'+i+'"','✨ '+x.price,can(x.price,1),"買來餵食")).join("")+'</div>'}
 if(shopTab==="ingredient"){html+='<div class="callout">食材會放進冰箱，可到廚房製作料理。購買食材不消耗行動時間。</div><div class="storegrid">'+ING.map((x,i)=>itemCard(x,"庫存 "+(S.pantry[x.id]||0)+' 份','data-ing="'+i+'"','✨ '+x.price,can(x.price),"購買")).join("")+'</div>'}
 if(shopTab==="gift"){html+='<div class="callout">買下禮物後立即送給孩子，消耗 1 格時間。同種禮物多次贈送效果會減半。</div><div class="storegrid">'+GIFTS.map((x,i)=>itemCard(x,"好感 +"+(S.gifts.includes(x.id)?Math.ceil(x.aff/2):x.aff)+"・信任 +"+(S.gifts.includes(x.id)?Math.ceil(x.trust/2):x.trust),'data-gift="'+i+'"','✨ '+x.price,can(x.price,1),"購買送禮")).join("")+'</div>'}return html}
function feed(i){let x=FOOD[i];if(!check(x.price,1))return;spend(x.price,1);adjust({hunger:x.hunger,mood:x.mood,aff:2,trust:1});addLog("買了"+x.name+"給"+S.name+"吃。");say(S.trust<15?"「這個……都是給我的嗎？」":"「好好吃！謝謝你！」","happy");toast("飽食 +" + x.hunger);progress()}
function buyIng(i){let x=ING[i];if(!check(x.price))return;spend(x.price);S.pantry[x.id]=(S.pantry[x.id]||0)+1;addLog("購買食材："+x.name+"。");toast(x.name+" 已放進冰箱");progress()}
function gift(i){let x=GIFTS[i];if(!check(x.price,1))return;let r=S.gifts.includes(x.id)?.5:1;spend(x.price,1);adjust({aff:Math.ceil(x.aff*r),mood:Math.ceil(x.mood*r),trust:Math.ceil(x.trust*r)});if(!S.gifts.includes(x.id))S.gifts.push(x.id);addLog("送給"+S.name+x.name+"。");say(x.msg,"shy");toast("好感 +"+Math.ceil(x.aff*r)+" ♡");progress()}
function hasRecipe(x){return Object.entries(x.needs).every(([id,n])=>(S.pantry[id]||0)>=n)}
function cookView(){let pantry=ING.filter(i=>S.pantry[i.id]>0).map(i=>'<span class="chip">'+i.icon+' '+i.name+' ×'+S.pantry[i.id]+'</span>').join("");return '<div class="workhead"><div><div class="eyebrow">Home Kitchen</div><h2>家庭小廚房</h2><p>用自己準備的料理，讓日子多一點家的味道。</p></div><button class="secondary" data-goshop="">買食材</button></div><div class="callout">料理需消耗食材、1 格時間與少量體力；製作完成後會直接餵食孩子。</div><div class="section-head"><h2>冰箱庫存</h2><span class="subtle">'+Object.values(S.pantry).reduce((a,b)=>a+b,0)+' 份</span></div><div class="pantry">'+(pantry||'<span class="subtle">冰箱空空的，去商店買食材吧！</span>')+'</div><div class="section-head"><h2>今日食譜</h2></div><div class="storegrid">'+RECIPES.map((x,i)=>{let needs=Object.entries(x.needs).map(([id,n])=>(S.pantry[id]||0)>=n?"✓ "+ING.find(y=>y.id===id).name:"✕ "+ING.find(y=>y.id===id).name).join("・");return itemCard(x,needs+'<br>飽食 +'+x.hunger+'・心情 +'+x.mood,'data-cook="'+i+'"',"⚡ "+x.energy,hasRecipe(x)&&can(0,1,x.energy),hasRecipe(x)?"下廚":"缺食材")}).join("")+'</div>'}
function cook(i){let x=RECIPES[i];if(!hasRecipe(x)){toast("食材不足。");return}if(!check(0,1,x.energy))return;for(let [id,n] of Object.entries(x.needs))S.pantry[id]-=n;spend(0,1,x.energy);adjust({hunger:x.hunger,mood:x.mood,aff:5,trust:x.trust,health:2});S.dailyCook++;S.history++;addLog("親手製作"+x.name+"。");say("「好香！這是你特別做給我的嗎？」","happy");toast("料理完成！飽食 +"+x.hunger+" ♡");progress()}
const INTERACTIONS=[
 {id:"chat",icon:"💬",name:"聊聊天",desc:"聆聽孩子的日常，建立安全感。",energy:3,cost:0,stats:{aff:4,trust:6,mood:6},msg:"「謝謝你願意聽我說話……」"},
 {id:"draw",icon:"🎨",name:"一起畫畫",desc:"用畫筆一起創作，發現孩子的喜好。",energy:7,cost:0,stats:{aff:7,trust:4,mood:12},msg:"「你看！我畫了星星，還有我們！」"},
 {id:"read",icon:"📖",name:"陪伴讀故事",desc:"聽一個溫柔的童話，安心度過時光。",energy:4,cost:0,stats:{aff:5,trust:5,mood:9},msg:"「還想再聽一次……可以嗎？」"},
 {id:"walk",icon:"🌳",name:"到公園散步",desc:"買杯飲料，在街角欣賞花草。",energy:10,cost:80,stats:{aff:6,trust:5,mood:18,health:4},msg:"「今天的天空好漂亮，我們下次還可以來嗎？」"},
 {id:"care",icon:"🧼",name:"整理與照顧",desc:"準備乾淨的衣物、舒適的生活空間。",energy:5,cost:25,stats:{aff:3,trust:5,mood:5,health:10},msg:"「我好喜歡乾乾淨淨的房間。」"}
];
function careView(){return '<div class="workhead"><div><div class="eyebrow">Together</div><h2>陪伴時光</h2><p>真正的家不只由家具組成，也由彼此的陪伴構成。</p></div><span class="badge-info">♡ '+rel()+'</span></div><div class="callout">每種互動每天有效一次，每次消耗 1 格時間。和孩子相處也需要留給自己休息的空間。</div>'+INTERACTIONS.map((x,i)=>'<div class="interaction"><div class="avatar" style="--av:#f3eafa">'+x.icon+'</div><div><b>'+x.name+'</b><small>'+x.desc+'<br>⚡ '+x.energy+(x.cost?' ・ ✨ '+x.cost:'')+' ・ 信任 +'+x.stats.trust+'</small></div><button class="primary" data-care="'+i+'"'+disabled(!S.care[x.id]&&can(x.cost,1,x.energy))+'>'+(S.care[x.id]?'今日完成':'去陪伴')+'</button></div>').join("")+'<div class="section-head" style="margin-top:20px"><h2>故事收藏</h2><span class="subtle">'+S.events.length+'/'+milestones.length+'</span></div>'+milestones.map(m=>'<div class="interaction"><div class="avatar">'+(S.events.includes(m.id)?"✦":"🔒")+'</div><div><b>'+m.title+'</b><small>'+(S.events.includes(m.id)?esc(m.msg):"尚未解鎖")+'</small></div></div>').join("")}
function care(i){let x=INTERACTIONS[i];if(S.care[x.id])return;if(!check(x.cost,1,x.energy))return;spend(x.cost,1,x.energy);adjust(x.stats);S.care[x.id]=true;say(x.msg,["chat","read","care"].includes(x.id)?"shy":"happy");addLog("和"+S.name+"一起"+x.name+"。");toast("信任 +"+x.stats.trust+" ♡");progress()}
function homeView(){return '<div class="workhead"><div><div class="eyebrow">Our Little Home</div><h2>我們的小家</h2><p>慢慢把租來的小公寓，裝成溫暖的家。</p></div><span class="badge-info">'+S.owned.length+'/'+UPGRADES.length+'</span></div><div class="callout">購買家具會出現在房間畫面中，並在隔天提供持續的生活加成。</div><div class="storegrid">'+UPGRADES.map((x,i)=>itemCard(x,x.desc,'data-up="'+i+'"',S.owned.includes(x.id)?'已擁有':'✨ '+fmt(x.price),!S.owned.includes(x.id)&&can(x.price),S.owned.includes(x.id)?"已布置":"購買布置")).join("")+'</div><div class="section-head" style="margin-top:21px"><h2>家庭紀錄</h2></div><div class="estimate"><div><small>共同生活</small><strong>'+S.day+' 天</strong></div><div><small>已完成委託</small><strong>'+S.orders+' 單</strong></div><div><small>累積收入</small><strong>✨ '+fmt(S.earned)+'</strong></div></div><div class="section-head" style="margin-top:19px"><h2>房間裡的禮物</h2></div><div class="pantry">'+(GIFTS.filter(x=>S.gifts.includes(x.id)).map(x=>'<span class="chip">'+x.icon+' '+x.name+'</span>').join('')||'<span class="subtle">還沒有收到禮物。</span>')+'</div>'}
function upgrade(i){let x=UPGRADES[i];if(S.owned.includes(x.id)||!check(x.price))return;spend(x.price);S.owned.push(x.id);adjust({mood:5,aff:3});addLog("布置了"+x.name+"。");say("「房間變得更漂亮了！」","happy");toast("新家具已布置 ✦");progress()}
function renderWork(){let scroll=$("workspace").scrollTop; $("workspace").innerHTML=tab==="work"?workView():tab==="shop"?shopView():tab==="cook"?cookView():tab==="care"?careView():homeView();$("workspace").scrollTop=scroll;if(tab==="work"){
 let range=$("priceRange"),num=$("priceNumber");if(range){range.addEventListener("input",()=>{num.value=range.value;$("estChance").textContent=chance(job,Number(range.value))+"%"});range.addEventListener("change",()=>setPrice(range.value));num.addEventListener("change",()=>setPrice(num.value));num.addEventListener("keydown",e=>{if(e.key==="Enter")num.blur()})}
 }document.querySelectorAll(".nav").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab))}
function render(){renderHeader();renderWork();drawScene()}
function selectTab(t){tab=t;renderWork()}
function rest(){if(S.energy>=100||!check(0,1))return;spend(0,1);S.energy=clamp(S.energy+30);addLog("在家休息片刻，恢復了體力。");say("「你也要好好休息呀。」");toast("體力恢復 +30 ⚡");progress()}
function modal(title,body,buttons){$("modalInner").innerHTML='<h2 id="modalTitle">'+title+'</h2>'+body+'<div class="btns">'+buttons+'</div>';$("modal").classList.add("show");$("modalInner").querySelector("button")?.focus()}
function closeModal(){$("modal").classList.remove("show")}
function sleepConfirm(){modal("結束今天？",'<p>休息到隔天會恢復全部體力，孩子的飽食度與心情會隨時間變化。新的一天將有新的委託。</p>'+(S.hunger<45?'<div class="story-note">孩子有點餓。如果還有時間，可以先準備晚餐。</div>':''),'<button class="ghost" data-close="">再待一下</button><button class="primary" data-nextday="">進入第 '+(S.day+1)+' 天</button>')}
function nextDay(){closeModal();let wasHungry=S.hunger<35;S.day++;S.slot=0;S.energy=100;S.done=[0,0,0,0];S.accepted=[[],[],[],[]];S.care={};S.dailyCook=0;adjust({hunger:-24,mood:wasHungry?-10:-4,health:wasHungry?-5:2,trust:wasHungry?0:1});if(S.owned.includes("rug"))adjust({mood:3});if(S.owned.includes("plant"))adjust({mood:2});if(S.owned.includes("lamp"))adjust({trust:2});if(S.owned.includes("desk"))adjust({aff:3});addLog("迎來新的一天。體力完全恢復，委託已更新。");
 if(S.day%5===0){S.money+=120;addLog("收到社區兒童生活物資補助：✨ 120。")}
 say(S.trust<20?"「早……今天也會在這裡嗎？」":"「早安！新的一天開始囉！」");toast("第 "+S.day+" 天・早安！");progress()}
function settings(){modal("遊戲設定",'<p>存檔儲存在目前瀏覽器。若想換裝置或備份，可以匯出存檔。</p><label for="rename" class="muted tiny">孩子的名字</label><input type="text" id="rename" maxlength="10" value="'+esc(S.name)+'"><div class="save-actions"><button class="secondary" data-export="">匯出存檔</button><button class="secondary" data-import="">匯入存檔</button><button class="ghost" data-reset="">重新開始</button></div>','<button class="ghost" data-close="">關閉</button><button class="primary" data-rename="">儲存名字</button>')}
function exportSave(){let blob=new Blob([JSON.stringify(S,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="拾星日記-存檔.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("已匯出存檔")}
function importSave(file){if(!file)return;let reader=new FileReader();reader.onload=()=>{try{let a=JSON.parse(reader.result);if(a.v!==1||!Number.isFinite(a.money)||!Number.isInteger(a.day)||!Array.isArray(a.prices)||a.prices.length!==4||!Array.isArray(a.done)||!Array.isArray(a.owned)||!Array.isArray(a.gifts)||!Array.isArray(a.events)||!Array.isArray(a.log)||typeof a.name!=="string")throw Error();S=Object.assign(initial(),a);react();closeModal();progress();toast("存檔已載入！")}catch(e){toast("無法讀取這份存檔，請選擇本遊戲的 JSON。")}};reader.readAsText(file)}
$("loadFile").addEventListener("change",e=>{importSave(e.target.files[0]);e.target.value=""});
document.body.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||b.disabled)return;let d=b.dataset;
 if(d.tab)selectTab(d.tab);else if(d.job!==undefined){job=+d.job;renderWork()}else if(d.accept!==undefined)accept(+d.accept);else if(d.shop){shopTab=d.shop;renderWork()}else if(d.food!==undefined)feed(+d.food);else if(d.ing!==undefined)buyIng(+d.ing);else if(d.gift!==undefined)gift(+d.gift);else if(d.cook!==undefined)cook(+d.cook);else if(d.care!==undefined)care(+d.care);else if(d.up!==undefined)upgrade(+d.up);else if(d.goshop!==undefined){shopTab="ingredient";selectTab("shop")}else if(d.close!==undefined)closeModal();else if(d.nextday!==undefined)nextDay();else if(d.export!==undefined)exportSave();else if(d.import!==undefined)$("loadFile").click();else if(d.rename!==undefined){let n=$("rename").value.trim();if(n)S.name=n;closeModal();progress();toast("名字已儲存")}else if(d.reset!==undefined)modal("重新開始遊戲？","<p>目前的進度將被清除。建議先匯出存檔備份。</p>",'<button class="ghost" data-close="">取消</button><button class="primary" data-confirmreset="">開始新故事</button>');else if(d.confirmreset!==undefined){S=initial();react();tab="work";job=2;closeModal();progress();toast("新的故事開始了")}
});
$("rest").onclick=rest;$("sleep").onclick=sleepConfirm;$("settings").onclick=settings;$("nextLine").onclick=()=>{let lines=dialogLines();S.line=lines[dialogIndex++%lines.length];react();renderHeader();save()};$("scene").onclick=()=>selectTab("care");$("scene").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectTab("care")}};$("modal").addEventListener("click",e=>{if(e.target===$("modal"))closeModal()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
// Original procedural 2D room illustration, all drawn within the HTML.
const canvas=$("room"),ctx=canvas.getContext("2d");
// 原創角色表情圖：使用 assets/ 內的四張透明 PNG。
const SPRITE_DATA = {
  "sad": "assets/sad.png",
  "happy": "assets/happy.png",
  "shy": "assets/shy.png",
  "normal": "assets/normal.png"
};
const SPRITES={};
for(const [emotion,src] of Object.entries(SPRITE_DATA)){
 const img=new Image();img.decoding="async";img.src=src;SPRITES[emotion]=img;
}
function drawCharacter(t){
 const emotion=currentExpression(),label=$("expression");
 if(label.textContent!==EXPRESSION_NAMES[emotion]) label.textContent=EXPRESSION_NAMES[emotion];
 const active=SPRITES[emotion],fallback=SPRITES.normal;
 const img=active.complete&&active.naturalWidth?active:(fallback.complete&&fallback.naturalWidth?fallback:null);
 const h=310,w=h*774/1271,foot=545,x=455;
 el(x,foot+3,w*.34,10,"#70527535");
 if(img){
  // Every sprite uses the same fixed source rectangle and foot anchor, so switching cannot shift the character.
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";
  ctx.drawImage(img,637,402,774,1271,x-w/2,foot-h+Math.sin(t/850)*1.25,w,h);ctx.restore();
 }else{
  ctx.save();ctx.fillStyle="#7e6b98";ctx.font="16px sans-serif";ctx.textAlign="center";ctx.fillText("角色準備中…",x,foot-145);ctx.restore();
 }
 return emotion;
}
const C=(x,y,w,h,r,fill,stroke,l=2)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=l;ctx.stroke()}};
function poly(points,fill,stroke,line=2){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line;ctx.stroke()}}
function el(x,y,rx,ry,color,stroke,l=2){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(color){ctx.fillStyle=color;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=l;ctx.stroke()}}
function line(x1,y1,x2,y2,c,w=3){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.lineCap="round";ctx.stroke()}
function star(x,y,r,c){poly([[x,y-r],[x+r*.25,y-r*.25],[x+r,y],[x+r*.25,y+r*.25],[x,y+r],[x-r*.25,y+r*.25],[x-r,y],[x-r*.25,y-r*.25]],c)}
function drawPlant(x,y,scale=1){ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);C(-23,-25,46,30,7,"#c49aa3","#997b86");poly([[-22,-17],[22,-17],[17,13],[-17,13]],"#b98694","#967184");line(0,-24,0,-83,"#648a74",5);line(0,-30,-24,-58,"#648a74",4);line(0,-46,25,-72,"#648a74",4);el(-18,-62,12,21,"#8faf91","#739f81");el(18,-76,12,22,"#a8c7a0","#789d81");el(2,-93,12,23,"#729f88","#608c74");el(-27,-36,16,8,"#a6c5a1");ctx.restore()}
function drawBear(x,y,s=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);el(-15,-29,10,10,"#c89d82","#9d7866");el(15,-29,10,10,"#c89d82","#9d7866");el(0,-12,25,22,"#d1ad91","#9d7866");el(0,13,18,22,"#d1ad91","#9d7866");el(-8,-13,2,3,"#503d43");el(8,-13,2,3,"#503d43");el(0,-5,7,5,"#ead4ba");el(0,-7,2.5,2,"#76514b");el(-14,26,10,6,"#c89d82");el(14,26,10,6,"#c89d82");ctx.restore()}
function drawScene(t=0){
 const night=S.slot>=6,dusk=S.slot>=4&&S.slot<6,rain=weather()[0]==="🌧️"||weather()[0]==="🌦️";ctx.clearRect(0,0,960,600);
 // wall and floor
 let g=ctx.createLinearGradient(0,0,0,460);g.addColorStop(0,night?"#85779f":dusk?"#e3c0d4":"#e5d9ee");g.addColorStop(1,night?"#a496bb":dusk?"#edd3d5":"#f1e6e8");ctx.fillStyle=g;ctx.fillRect(0,0,960,600);
 C(0,407,960,15,0,night?"#655b82":"#b9a2ba");g=ctx.createLinearGradient(0,422,0,600);g.addColorStop(0,night?"#8e7796":"#d7abb1");g.addColorStop(1,night?"#b499af":"#f1d7c9");ctx.fillStyle=g;ctx.fillRect(0,422,960,178);
 for(let i=-3;i<13;i++)line(i*110+30,422,i*160-120,600,night?"#b29aae":"#d1aaa9",2);for(let y of [470,525,580])line(0,y,960,y,night?"#b29aae":"#e2bfc0",2);
 // window and exterior
 C(85,61,270,272,17,"#c9b6c8","#927fa4",3);C(100,76,240,242,9,"#f5edf5");ctx.save();ctx.beginPath();ctx.roundRect(111,87,218,220,5);ctx.clip();
 let sky=ctx.createLinearGradient(0,87,0,305);sky.addColorStop(0,night?"#424264":dusk?"#efa4b9":rain?"#a8b1d5":"#a4c1e8");sky.addColorStop(1,night?"#8c7faa":dusk?"#f9dbc1":rain?"#d0c8df":"#e7ecf0");ctx.fillStyle=sky;ctx.fillRect(111,87,218,220);
 if(night){el(282,130,19,19,"#f9e7c0");el(291,124,16,16,"#514e70");for(let i=0;i<15;i++)star(120+rand(i*5)*200,94+rand(i*15)*106,1.5+rand(i)*2,"#fff5dc")}
 else {el(263,128,23,23,rain?"#ced0df":dusk?"#ffd8b1":"#fff1ce");for(let i=0;i<3;i++){let x=128+i*68,y=130+i%2*30;el(x,y,23,9,"#f6f4f4bb");el(x+16,y-6,20,12,"#f6f4f4bb");el(x+38,y,18,8,"#f6f4f4bb")}}
 for(let i=0;i<8;i++){let x=104+i*32,h=36+rand(i+34)*82;C(x,307-h,28,h,2,night?"#676283":dusk?"#b99aad":"#aeb6cc");for(let a=0;a<2;a++)for(let b=0;b<3;b++)C(x+5+a*11,315-h+b*16,6,8,1,night?(rand(i*9+a+b)>.4?"#f4d399":"#7c7796"):"#d8d7df")}if(rain){for(let i=0;i<26;i++){let x=112+rand(i*17)*216,y=85+((rand(i*7)*230+t*.045)%230);line(x,y,x-5,y+14,"#e8e6f388",2)}}ctx.restore();
 C(210,82,10,231,2,"#f1e9f0");C(104,190,231,10,2,"#f1e9f0");C(79,324,282,16,6,"#ae98ba","#9581a5",2);
 // curtains
 poly([[67,55],[133,55],[131,124],[124,185],[138,304],[83,321],[68,252]],night?"#887aab":"#cbb6dd","#a68fc0");
 poly([[307,55],[371,55],[369,252],[355,321],[303,304],[317,185],[309,124]],night?"#887aab":"#cbb6dd","#a68fc0");
 for(let i=0;i<3;i++){line(82+i*15,64,89+i*13,172,"#e1d2f2",3);line(325+i*15,63,320+i*14,172,"#e1d2f2",3)}
 line(64,51,374,51,"#9b82b2",7);el(64,51,7,7,"#9b82b2");el(374,51,7,7,"#9b82b2");
 // framed art and shelf
 C(477,68,105,115,7,"#a88fb6","#8f789d",2);C(485,76,89,99,4,"#fff3e8");el(525,117,25,25,"#cbb8e6");star(540,96,12,"#e4bf82");poly([[495,161],[520,128],[540,158],[550,139],[568,161]],"#b1c5b0");C(610,137,250,15,6,night?"#a795ae":"#c9a7a6","#a88da0",2);
 for(let i=0;i<5;i++){C(619+i*17,98+(i%2)*7,14,39-(i%2)*7,3,["#b8a3d4","#edbdbe","#9cbab1","#f2d2ac","#aeb9dd"][i],"#a991b0",1)}
 C(729,99,48,40,6,"#e6cbd9","#b699b5");C(737,109,32,23,4,"#e9e1f4");el(752,120,9,8,"#b8a5d7");star(815,111,16,"#dec17a");
 // low dresser, lamp and plant
 C(744,267,184,130,12,night?"#a98da6":"#c7a4ab","#a286a0",3);C(734,254,204,20,7,"#e0bfc2","#a88aa3",2);
 for(let y of [281,335]){C(754,y,165,47,7,"#e0c0ca","#ba9aac");el(836,y+23,6,5,"#a48a9c")}C(758,392,12,25,4,"#a689a0");C(907,392,12,25,4,"#a689a0");
 line(850,254,850,201,"#aa8ca4",5);el(850,252,28,5,"#a88aa4");poly([[819,172],[879,172],[896,211],[802,211]],night?"#f8db9b":"#eee0c5","#c4a999",2);
 if(night){let glow=ctx.createRadialGradient(850,206,8,850,206,110);glow.addColorStop(0,"#ffe8a344");glow.addColorStop(1,"#ffe8a300");ctx.fillStyle=glow;ctx.fillRect(720,96,260,250)}
 if(S.owned.includes("plant"))drawPlant(790,253,.85);else{C(759,231,45,22,4,"#e2cbc1","#b99ca3");C(764,225,35,9,3,"#eee1ce")}
 // couch
 el(485,490,315,60,"#91719530");
 C(206,306,500,177,42,night?"#ad97c1":"#c4b0dc","#a18bb4",4);
 C(224,319,228,117,31,night?"#baa6cb":"#d7c7e9","#b19dc5",3);C(460,319,228,117,31,night?"#baa6cb":"#d7c7e9","#b19dc5",3);
 C(232,419,448,70,25,night?"#b6a0ce":"#d2bfe7","#ac97c3",3);line(450,429,450,479,"#b29bc7",3);
 C(188,376,83,116,28,night?"#b29bc8":"#cbb8e1","#aa93c0",3);C(649,376,83,116,28,night?"#b29bc8":"#cbb8e1","#aa93c0",3);
 C(216,482,470,35,9,night?"#a88ebc":"#b8a2ce","#a28bb7",3);C(239,513,22,20,3,"#92788d");C(649,513,22,20,3,"#92788d");
 // throw pillows
 ctx.save();ctx.translate(294,385);ctx.rotate(-.16);C(-33,-38,66,76,17,"#e6b6c8","#c89eb3",2);star(0,0,16,"#f8e4df");ctx.restore();
 ctx.save();ctx.translate(619,383);ctx.rotate(.17);C(-36,-38,72,75,17,"#eccfb0","#cdb59e",2);line(-22,-22,22,22,"#f6e3cb",4);ctx.restore();
 // rug
 if(S.owned.includes("rug")){el(485,563,292,57,"#d8bfdc","#b69cbd",3);el(485,563,270,45,"#f1dfe7","#cdb1d1",3);for(let i=0;i<10;i++)star(260+i*50,564,4,"#c8add4")}else{el(483,564,225,30,"#c9aab980")}
 // User's full custom character, gently breathing and changing expression.
 const emotion=drawCharacter(t);
 // collected gifts on sofa
 if(S.gifts.includes("bear"))drawBear(569,449,1.05);if(S.gifts.includes("book")){ctx.save();ctx.translate(331,460);ctx.rotate(-.12);C(-27,-12,54,26,3,"#e9b4af","#b989a2");C(-22,-11,44,20,2,"#fff2df");line(0,-10,0,10,"#c7a6b5",3);ctx.restore()}if(S.gifts.includes("pencil")){C(660,447,34,19,4,"#d4aecf","#ab8bb7");for(let i=0;i<5;i++)line(664+i*5,449,667+i*5,463,["#e6aa95","#e1be6d","#a5c4aa","#9cb8d6","#ba9bd8"][i],3)}
 if(S.gifts.includes("scarf")){ctx.save();ctx.translate(647,465);ctx.rotate(.12);C(-25,-9,50,13,5,"#d78fa9","#ad7490",2);C(-23,-2,12,23,4,"#d78fa9","#ad7490",2);line(-19,18,-19,23,"#b97d96",2);ctx.restore()}
 if(S.owned.includes("desk")){C(74,430,116,15,5,"#dab9b7","#a88aa2");C(82,445,10,80,3,"#a98fa6");C(172,445,10,80,3,"#a98fa6");C(101,416,54,15,3,"#f7eff2","#bfa4b8");star(128,422,6,"#bd9bcc")}
 if(S.owned.includes("lamp")||S.gifts.includes("star")){let x=797,y=226;star(x,y,21,"#ffe5a4");el(x,y+20,20,5,"#b89dc0")}
 // foreground table
 el(754,555,129,22,"#906e8840");C(663,505,184,47,17,night?"#c1a1b2":"#e8c7c8","#bd99af",3);C(678,551,12,40,3,"#a98da1");C(821,551,12,40,3,"#a98da1");el(724,518,23,8,"#f4e4dc");C(710,493,27,27,7,"#f5e6e9","#c59eb4");el(724,496,12,3,"#b18b80");ctx.beginPath();ctx.arc(737,508,8,-Math.PI/2,Math.PI/2);ctx.strokeStyle="#c59eb4";ctx.lineWidth=4;ctx.stroke();C(771,510,45,10,3,"#c2aed9");C(766,501,49,10,3,"#eee0b9");star(788,505,4,"#d4a9bd");
 if(emotion==="happy"){star(565,253+Math.sin(t/650)*4,8,"#fff3b8");star(347,273,5,"#fff3bd")}
 // subtle light ambience
 if(night){ctx.fillStyle="#45345b12";ctx.fillRect(0,0,960,600)}
}
let lastFrame=0;function animate(t){if(t-lastFrame>75){drawScene(t);lastFrame=t}requestAnimationFrame(animate)}render();save();requestAnimationFrame(animate);
