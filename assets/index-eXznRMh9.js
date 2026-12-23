const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./room-DE12x1u-.js","./cloud-BqNGW4aO.js"])))=>i.map(i=>d[i]);
var D0=Object.defineProperty;var z0=(i,e,t)=>e in i?D0(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var F=(i,e,t)=>z0(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const N0="modulepreload",k0=function(i,e){return new URL(i,e).href},wd={},Ro=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let r=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=r(t.map(h=>{if(h=k0(h,n),h in wd)return;wd[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!n)for(let y=o.length-1;y>=0;y--){const _=o[y];if(_.href===h&&(!d||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":N0,d||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),d)return new Promise((y,_)=>{g.addEventListener("load",y),g.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function a(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return s.then(r=>{for(const o of r||[])o.status==="rejected"&&a(o.reason);return e().catch(a)})},U0="右鋭 鑫鎧 衛亭 城礫 釋弘 雨槐 炳漢 雁序 彥帛 盟煦 官儀 勇智 凱輒".split(" "),F0=[["突擊",240,7.5,"弑王徽記","騎士長劍",45,3.3,"深紅噬魂長鞭","血齒旋風環","血色連斬劍氣",7,8,40,.7,55,40,155,"#ff4768"],["先鋒",290,5.8,"禦守胸甲","鐵鏈流星錘",38,3.8,"永恆護衛劍陣","鐵壁山崩","破城星墜",10,8,45,.8,0,52,115,"#ffc459"],["哨衛",220,6.6,"荊棘戰甲","十字重弩砲",40,18,"鋼鐵弩砲陣","連環攻城炸藥桶","屠龍攻城巨弩",10,8,45,.7,16,65,150,"#52d8ff"],["築防",300,6.4,"不動心印","擲石機巨礫",42,12,"亡者地窟刺陣","熔岩隕石砲","鐵處女萬釘陣",9,8,45,.8,55,65,125,"#ff7932"],["控場",220,6.7,"領域卷軸","回聲鐘槌",38,17,"審判天鎖","鎮魂喪鐘","虛空黑洞",8,9,50,.9,45,65,140,"#ad77ff"],["支援",210,7,"戰地草藥","曦光聖輪",36,21,"不屈王旗","裁決聖域","永劫靜滯儀",9,9,45,.7,0,0,0,"#47fac5"],["突擊",270,6.4,"狂戰之心","熔爐巨鎚",38,3.8,"餘燼火環","焚城躍擊","熾燼煉獄",9,10,48,.8,60,85,95,"#ff6f61"],["偵察",210,7.1,"幻影斗篷","雁翎飛刀",38,17,"雁行偵察","亂羽障","千雁歸巢",11,15,48,.8,0,0,150,"#a4dc4f"],["先鋒",250,6.7,"潮汐護體","澤國長戟",38,4.6,"破浪橫掃","潮湧突刺","怒潮決堤",9,9,48,.9,60,65,130,"#4c86ff"],["支援",215,6.8,"聖光餘暉","日輪法杖",38,21,"晨曦閃光","日冕護佑","烈日審判",11,13,50,.9,0,0,170,"#ffe97a"],["控場",220,6.6,"八卦護身","鎮煞符籙",38,17,"縛靈符陣","移形換影","封天八卦陣",11,11,50,.9,40,0,110,"#ee62ff"],["突擊",245,7.2,"孤狼","破陣騎槍",38,5,"孤狼突襲","狼嚎戰吼","群狼狩獵",9,14,46,.8,70,0,75,"#c3d0e6"],["哨衛",225,6.6,"古林之息","穿林標槍",40,18,"荊棘藤網","林影潛行","萬木穿心",11,15,48,.9,55,0,120,"#37c46a"]],Et=(i,e,t,n=!0)=>({gap:i,wind:e,damage:t,block:n}),hn=[{chain:[Et(.36,.13,25),Et(.36,.13,25),Et(.6,.22,44)],range:3.5,speed:0,r:0,recoil:.35,sound:"blade"},{chain:[Et(.64,.22,23),Et(.64,.22,23),Et(1,.36,42,!1)],range:4,speed:0,r:0,recoil:.6,sound:"mace"},{chain:[Et(1.1,.03,60)],range:75,speed:88,r:.14,recoil:1,sound:"crossbow"},{chain:[Et(.92,.14,52)],range:48,speed:46,r:.36,recoil:.8,sound:"boulder"},{chain:[Et(.46,.05,22),Et(.46,.05,22),Et(.62,.12,34)],range:32,speed:40,r:.42,recoil:.4,sound:"bell"},{chain:[Et(.27,.03,14)],range:38,speed:56,r:.24,recoil:.22,sound:"halo"},{chain:[Et(.56,.2,30),Et(.56,.2,30),Et(.86,.32,52,!1)],range:3.9,speed:0,r:0,recoil:.6,sound:"mace"},{chain:[Et(.24,.05,16),Et(.42,.05,20)],range:36,speed:58,r:.16,recoil:.25,sound:"feather"},{chain:[Et(.42,.16,27),Et(.42,.16,27),Et(.66,.24,44)],range:4.5,speed:0,r:0,recoil:.4,sound:"blade"},{chain:[Et(.5,.06,29)],range:40,speed:62,r:.26,recoil:.4,sound:"sun"},{chain:[Et(.42,.06,23)],range:34,speed:42,r:.34,recoil:.3,sound:"paper"},{chain:[Et(.4,.14,26),Et(.62,.2,44)],range:5,speed:0,r:0,recoil:.4,sound:"blade"},{chain:[Et(.82,.12,47)],range:55,speed:64,r:.18,recoil:.8,sound:"spear"}],ws=i=>!hn[i].speed,is={"7E":30,"7R":30,"9R":34,"10Q":14,"10E":15,"10R":24,"12Q":22,"2E":24,"3R":24,"4Q":26,"4R":28,"5E":22,"5R":20},da={"6Q":6.5,"6E":4.4,"7E":3.8,"7R":5.5,"9E":8,"9R":4.6,"10Q":2.2,"10E":.9,"10R":6.5,"11E":9,"12Q":3.6,"1Q":3.4,"2Q":.8,"2E":4,"3R":5.4,"4Q":4.2,"4R":6.2,"5Q":6,"5E":5.4,"5R":5.4},O0={Q:[0,2,3,4,6,8,11],E:[0,1,3,4,8],R:[0,2,11]},Ue=U0.map((i,e)=>{const[t,n,s,a,r,,,o,l,c,h,d,u,f,g,y,_,p]=F0[e],v=(m,M,x,b,R=.4)=>({name:M,cd:x,damage:b,blockable:O0[m].includes(e),wind:R}),S=hn[e],w=S.chain.reduce((m,M)=>m+M.gap,0);return{name:i,id:e,role:t,hp:n,speed:s,passive:a,color:p,range:S.range,weapon:r,dps:Math.round(S.chain.reduce((m,M)=>m+M.damage,0)/w),skills:{Q:v("Q",o,h,g),E:v("E",l,d,y),R:v("R",c,u,_,f)}}}),zs={hz:60,rounds:5,duration:110,prep:8,break:4,size:3,bots:5,gold:0,respawn:4,increment:3,ttk:1,lootEvery:7,firstLoot:7,maxLoot:12,tiers:[100,200,350],weights:[.58,.88],rotate:30,extract:2.6,radius:3,decay:.22,pickup:2.1,magnet:1.5,med:70,medEvery:14,buffer:.18,quick:!1,ai:1,std:!1,attackRevive:5,suddenDeath:18,protection:2,bounty:50,salvage:40,extra:250,maxMods:6,block:.5,blockCD:2.8,counter:1,dodge:.2,dodgeSpeed:17,dodgeCD:3.2,chargePerDamage:.025,seed:1663,snapshotHz:12,goal:0,recoverDrops:!0,core:!1,map:"arena",swap:3,win:4,plant:3.5,defuse:6,fuse:38,power:1,gravity:21,jump:7.4,sprint:1.18,combat:2.4,head:1.4},B0={rounds:3,duration:85,prep:7,gold:200,size:2,quick:!0},H0=(i,e=zs)=>e.respawn+Math.max(0,i-1)*e.increment,If={core:!0,map:"forge",ttk:2.2,power:1.5,head:2,prep:20,duration:100,break:5,gold:800,bounty:200,quick:!1,plant:4,defuse:6,fuse:38,protection:0,combat:1.4,std:!0},Lf={core4:{swap:3,win:4},core6:{swap:5,win:6}},ua={win:3e3,loss:[1900,2400,2900],plant:300,cap:9e3,last:5e3},fo=[6,6,7,6,7,6,7,6,7,7,7,6,7],G0=[250,200,300,200,250,250,250,250,200,250,200,250,200],Co=[{key:"w1",name:"精鍛武器",text:"普攻傷害提高一成",cost:1600,icon:"forge1"},{key:"w2",name:"名匠武器",text:"普攻傷害提高兩成二",cost:2900,icon:"forge2"},{key:"a1",name:"輕型護甲",text:"吸收 25 點傷害",cost:400,icon:"armor1"},{key:"a2",name:"重型護甲",text:"吸收 50 點傷害",cost:1e3,icon:"armor2"},{key:"q",name:"技能充能",text:"",cost:0,icon:""}],V0=[1.05,1.04,.78,.77,1.1,1.41,1.01,1.42,1.17,1.02,1.19,.88,1.01],Df={2:{head:1.5,gap:1.25}},W0=[1,1.1,1.22],zf=[0,25,50],_a=[{name:"新手",sway:.15,react:.85,turn:4.2,duty:.45,block:.02,dodge:.02,lead:.3,skill:7,cover:0,note:"反應慢、常射偏，適合熟悉操作"},{name:"標準",sway:.092,react:.5,turn:6.5,duty:.68,block:.05,dodge:.08,lead:.6,skill:3.5,cover:.5,note:"會配合技能與掩體，仍會失誤"},{name:"高手",sway:.068,react:.38,turn:8,duty:.8,block:.09,dodge:.16,lead:.8,skill:1.8,cover:1,note:"走位積極、會留大招，但打得贏"}],fh=()=>({g:0,w:0,l:0,k:0,d:0,as:0,dmg:0,tk:0,heal:0,sc:0,shot:0,hit:0,head:0,par:0,stop:0,loot:0,save:0,mvp:0,best:0,t:0}),Ed=()=>({name:"",rating:1e3,peak:1e3,xp:0,all:fh(),heroes:{},stages:[],log:[],ranked:0,ts:0}),Nf="yhProfile";function X0(){try{const i=JSON.parse(localStorage.getItem(Nf)??"null");if(i&&typeof i=="object")return{...Ed(),...i,all:{...fh(),...i.all}}}catch{}return Ed()}function kf(i){try{localStorage.setItem(Nf,JSON.stringify(i))}catch{}}const or=i=>{let e=1,t=300;for(;i>=t&&e<100;)i-=t,e++,t=300+(e-1)*60;return{n:e,xp:i,need:t}},Uf=[["青銅",0],["白銀",900],["黃金",1050],["白金",1200],["鑽石",1350],["菁英",1500],["城主",1700]],ph=i=>[...Uf].reverse().find(e=>i>=e[1])[0],va=(i,e)=>e?i/e:0,$0=(i,e,t,n=!1)=>{const s=i.st,a=Math.round;return{g:1,w:e>.5?1:0,l:e<.5?1:0,k:i.kills,d:s.deaths,as:s.assist,dmg:a(s.dmg),tk:a(s.taken),heal:a(s.heal),sc:a(i.score*(t.r.core?.3:1)),shot:s.shot,hit:Math.min(s.hit,s.shot),head:Math.min(s.head,s.hit),par:s.parry,stop:s.stop,loot:s.loot,save:s.save,mvp:n?1:0,best:s.best,t:a(s.time)}};function Td(i,e){const t={...i};for(const n of Object.keys(e))t[n]=n==="best"?Math.max(t[n]??0,e[n]):(t[n]??0)+e[n];return t}function Es(i,e){const t=Math.max(.5,i.st.time/60),n=Math.max(1,e.legs.length/2),s=r=>Math.min(1.4,r),a=20*s(i.st.dmg/t/260)+17*s(i.kills/t/.85)+24*s(e.r.core?i.score/Math.max(1,e.legs.length)/330:i.score/n/520)+12*s((i.st.assist+i.st.heal/220)/t/.7)+10*s((i.st.stop+i.st.save+i.st.parry*.4)/n/1.6)+17*s(1.5/(.6+i.st.deaths/t));return Math.max(1,Math.min(100,Math.round(100*(1-Math.exp(-a/118)))))}const Ff=i=>i.ps.reduce((e,t)=>Es(t,i)>Es(e,i)?t:e),Ma=["火力","精準","生存","奪寶","防守","團隊"];function Po(i){const e=Math.max(1,i.t/60),t=i.g,n=t/(t+4),s=(a,r,o=1.35)=>{const l=100/(1+Math.exp(-o*Math.log(Math.max(.05,a/r))));return Math.round(Math.max(1,Math.min(99,50+(l-50)*n)))};return t?[s(i.dmg/e+i.k/e*90,330),s(va(i.hit,i.shot)*(1+va(i.head,Math.max(1,i.hit))*.8),.33,2),s(1/(.25+i.d/e),.98,1.8),s(i.sc/t,700),s((i.stop*1.4+i.save+i.par*.5)/e,.62),s((i.as+i.heal/160)/e,.75)]:Ma.map(()=>50)}const Io=i=>Math.round(i.reduce((e,t)=>e+t,0)/i.length),q0=[800,1100,1400];function Y0(i,e,t,n,s){const a=n.length?n.reduce((c,h)=>c+h,0)/n.length:q0[t],r=1/(1+10**((a-i.rating)/400)),o=i.ranked<10?48:28,l=o*(e-r)+(e===1?Math.max(0,(s-55)/12):e===0?Math.max(0,(s-60)/10):0);return Math.round(Math.max(e===1?1:-o,l))}function K0(i,e,t,n){const s=e.ps[t],a=e.scores[s.team]-e.scores[1-s.team],r=a>0?1:a<0?0:.5,o=Es(s,e),l=Ff(e).id===t,c=Po(i.all),h=or(i.xp).n,d=n.ranked?Y0(i,r,e.r.ai,n.rivals,o):0,u=Math.round((60+o*1.2+(r===1?60:r?25:0)+(l?25:0))*[.7,1,1.35][e.r.ai]*Math.min(1.5,Math.max(.3,s.st.time/240))),f=$0(s,r,e,l);return i.all=Td(i.all,f),i.heroes[s.a]=Td(i.heroes[s.a]??fh(),f),i.rating=Math.max(100,i.rating+d),i.peak=Math.max(i.peak,i.rating),i.xp+=u,n.ranked&&i.ranked++,i.ts=Date.now(),i.log.unshift({at:i.ts,hero:s.a,win:r,mode:n.mode,size:e.r.size,ai:e.r.ai,s:[e.scores[s.team],e.scores[1-s.team]],k:f.k,d:f.d,as:f.as,dmg:f.dmg,sc:f.sc,acc:Math.round(100*va(f.hit,f.shot)),grade:o,dr:d,online:n.online}),i.log=i.log.slice(0,30),{win:r,grade:o,dr:d,xp:u,mvp:l,before:c,after:Po(i.all),up:or(i.xp).n>h}}function mS(i){var n;const e={},t=i.scores[0]===i.scores[1]?-1:i.scores[0]>i.scores[1]?0:1;if(t<0)return e;for(const s of i.ps){const a=e[n=s.a]??(e[n]={g:0,w:0,k:0,d:0,s:0,m:0});a.g++,a.w+=s.team===t?1:0,a.k+=s.kills,a.d+=s.st.deaths,a.s+=s.score,a.m+=Math.round(s.st.dmg)}return e}Ue.map(i=>i.name);const Q0=i=>i.replace(/[\u0000-\u001f<>&"'`]/g,"").trim().slice(0,12),lr=i=>String(i??"").replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),fs=i=>({text:`擊倒 ${i} 名敵人`,ok:(e,t)=>e.ps[t].kills>=i}),Wi=i=>({text:`親手交付 ${i} 分`,ok:(e,t)=>e.ps[t].score>=i}),Z0=i=>({text:`彈反 ${i} 次`,ok:(e,t)=>e.ps[t].st.parry>=i}),Ad=i=>({text:`陣亡不超過 ${i} 次`,ok:(e,t)=>e.ps[t].st.deaths<=i}),vl=i=>({text:`領先 ${i} 分以上`,ok:(e,t)=>e.scores[e.ps[t].team]-e.scores[1-e.ps[t].team]>=i}),Rr=i=>({text:`單場評分 ${i}`,ok:(e,t)=>Es(e.ps[t],e)>=i}),Rd=i=>({text:`攔下 ${i} 名攜寶者`,ok:(e,t)=>e.ps[t].st.stop>=i}),Cd=i=>({text:`助攻 ${i} 次`,ok:(e,t)=>e.ps[t].st.assist>=i}),J0=i=>({text:`連續擊倒 ${i} 人`,ok:(e,t)=>e.ps[t].st.best>=i}),cr=[{name:"初入英灝城",brief:"一對一，熟悉奪寶與交付。",size:1,ai:0,rounds:1,duration:90,foes:[3],goals:[Wi(200),Ad(2)]},{name:"夜市搭檔",brief:"和隊友在巷弄間推進。",size:2,ai:0,rounds:1,duration:100,goals:[fs(2),Wi(300)]},{name:"金光一瞬",brief:"敵方都是近戰，看準金光彈反。",size:2,ai:0,rounds:1,duration:100,foes:[0,1],goals:[Z0(3),fs(3)]},{name:"東廊狙擊線",brief:"重弩守住高台，善用掩體接近。",size:2,ai:1,rounds:1,duration:110,foes:[2,4],goals:[fs(3),Ad(3)]},{name:"攜寶者獵場",brief:"撤離點頻繁轉移，盯緊攜寶的敵人。",size:3,ai:1,rounds:1,duration:110,rule:{rotate:16},goals:[Rd(2),vl(300)]},{name:"中庭爭奪",brief:"完整四局，考驗攻守輪替。",size:3,ai:1,rounds:2,duration:100,goals:[Wi(900),Rr(55)]},{name:"輕功試煉",brief:"低重力，高台與屋頂任你飛躍。",size:3,ai:1,rounds:1,duration:110,rule:{gravity:12},goals:[fs(5),Wi(600)]},{name:"孤身對決",brief:"一對一連打四局，沒有隊友掩護。",size:1,ai:1,rounds:2,duration:90,goals:[fs(4),Wi(700)]},{name:"金庫大開",brief:"寶物滿地，比誰搬得快。",size:4,ai:1,rounds:1,duration:110,rule:{lootEvery:3,firstLoot:11,maxLoot:13},goals:[Wi(1500),vl(800)]},{name:"雙塔夾擊",brief:"高手登場，先找掩體再出手。",size:2,ai:2,rounds:1,duration:110,foes:[2,5],goals:[fs(3),Rr(55)]},{name:"鐵壁方陣",brief:"敵方重裝齊聚，靠控場撕開缺口。",size:3,ai:2,rounds:1,duration:120,foes:[1,3,5],goals:[Cd(3),Rd(2)]},{name:"疾風殘局",brief:"每局只有 60 秒。",size:3,ai:2,rounds:2,duration:60,goals:[Wi(700),J0(3)]},{name:"五人會戰",brief:"首次五對五，團隊勝過單打。",size:5,ai:1,rounds:1,duration:130,goals:[Cd(5),vl(500)]},{name:"城主近衛",brief:"五名高手守城，技能冷卻更要精算。",size:5,ai:2,rounds:1,duration:130,goals:[fs(6),Rr(60)]},{name:"英灝城主",brief:"最終戰。六局五對五，拿下整座城。",size:5,ai:2,rounds:3,duration:110,goals:[Wi(2500),Rr(65)]}],j0=i=>({...zs,quick:!0,gold:100,size:i.size,bots:i.size*2-1,ai:i.ai,rounds:i.rounds,duration:i.duration,prep:9,...i.rule}),Of=(i,e,t)=>{const n=e.ps[t].team,s=e.scores[n]>e.scores[1-n];return{win:s,flags:[s,...i.goals.map(a=>a.ok(e,t))],stars:s?1+i.goals.filter(a=>a.ok(e,t)).length:0}},bs=[{name:"裂空彈反",text:"彈反成功時炸開環形衝擊，擊飛四周敵人",icon:"riposte"},{name:"殘影步",text:"閃避留下殘影，隨後爆裂並減速追兵",icon:"decoy"},{name:"快手交付",text:"交付讀條縮短四成，離圈不再倒退",icon:"extract"},{name:"躍空推進",text:"空中可再跳一次",icon:"double"},{name:"獵首迴響",text:"擊倒敵人時，Q 與 E 立即就緒",icon:"echo"},{name:"噬血刃",text:"普攻傷害的兩成轉為生命",icon:"leech"},{name:"過載連鎖",text:"施放技能後，下一擊普攻威力倍增",icon:"overload"},{name:"緊急護幕",text:"瀕危時自動展開 80 點護盾（25 秒一次）",icon:"aegis"},{name:"磁吸掠奪",text:"拾取範圍加倍，攜寶仍可全速衝刺",icon:"magnet"}],em={riposte:0,decoy:1,extract:2,double:3,echo:4,leech:5,overload:6,aegis:7,magnet:8},Yn=(i,e)=>i.mods.includes(em[e]),Se=(i,e="")=>`<path d="${i}"/>${e?`<path class="f" d="${e}"/>`:""}`,tm={"0Q":Se("M4 9C12 7 20 12 28 23M9 28C7 20 12 12 23 4","M16 13l3 3-3 3-3-3z"),"0E":Se("M16 8a8 8 0 1 0 .01 0","M16 2l3 6h-6zM30 16l-6 3v-6zM16 30l-3-6h6zM2 16l6-3v6z"),"0R":Se("M5 27C5 14 13 6 27 5","M9 28C10 17 17 10 28 9 23 14 21 22 9 28z"),"1Q":Se("M16 11a5 5 0 1 0 .01 0","M16 1l2 3v5h-4V4zM16 31l-2-3v-5h4v5zM1 16l3-2h5v4H4zM31 16l-3 2h-5v-4h5z"),"1E":Se("M22 16h8M26 12l4 4-4 4","M5 6l13-2v24L5 26z"),"1R":Se("M3 28h26M8 24l-3-3M24 24l3-3","M13 4h6v3h-2v12l-1 5-1-5V7h-2z"),"2Q":Se("M16 17v5M16 22l-8 7M16 22l8 7M16 22v7M5 8q11-6 22 0","M13 6h6v11h-6z"),"2E":Se("M9 9h14v17H9zM9 14h14M9 21h14M16 9q0-5 5-6","M22 1l2 2-2 2-2-2z"),"2R":Se("M4 16h20M7 8h13M7 24h13","M22 11l8 5-8 5zM19 5l6 3-6 3zM19 21l6 3-6 3z"),"3Q":Se("M2 28h28","M4 27l3-12 4 12zM12 27l4-20 4 20zM21 27l4-14 4 14z"),"3E":Se("M3 27q10-2 18-1M2 20q5-1 8 0M4 13q3-1 5 0","M21 8l6 3 2 6-4 6-7 1-5-5 1-7z"),"3R":Se("M16 3a13 13 0 1 0 .01 0","M16 7l2 7h-4zM16 25l-2-7h4zM8 11l6 4-3 2zM24 11l-3 6-3-2zM8 22l3-5 3 1zM24 22l-6-4 3-1z"),"4Q":Se("M16 3v26M3 16h26M7 7l18 18M25 7L7 25","M16 12l4 4-4 4-4-4z"),"4E":Se("M23 9q4 6 0 13M27 6q5 9 0 19","M12 5q6 2 6 12l3 6H3l3-6Q6 7 12 5zM12 25a2 2 0 0 0 3 0z"),"4R":Se("M4 20q12 9 24-8M28 12Q16 3 4 20","M16 11a5 5 0 1 0 .01 0z"),"5Q":Se("M8 3v27","M10 5h17l-5 5 5 6H10z"),"5E":Se("M6 6h20v20H6zM16 2l14 14-14 14L2 16z","M16 13l3 3-3 3-3-3z"),"5R":Se("M16 4a12 12 0 1 0 .01 0M16 9v7l5 4","M16 1l2 3h-4zM16 31l-2-3h4z"),A0:Se("M6 26l5-5M8 20l4 4","M12 20L26 4l2 2-14 16z"),A1:Se("M5 28l8-9M13 19l5-3","M22 6l2-4 2 4 4 2-4 2-2 4-2-4-4-2z"),A2:Se("M3 16h22M9 6q9 10 0 20","M23 12l7 4-7 4z"),A3:Se("M3 20h12M4 12h8","M20 8l7 3 1 7-6 5-6-3-1-7z"),A4:Se("M20 9q5 7 0 14M25 6q7 10 0 20","M5 10h9l3 12H2z"),A5:Se("M16 6a10 10 0 1 0 .01 0","M16 1l2 5h-4zM31 16l-5 2v-4zM16 31l-2-5h4zM1 16l5-2v4z"),"6Q":Se("M16 5a11 11 0 1 0 .01 0","M16 9q5 5 4 10a4 4 0 0 1-8 0q0-3 2-5 1 2 2 2 1-3 0-7z"),"6E":Se("M4 28h24M5 16Q12 2 22 9","M18 8h9v9l-3-3-4 9h-4l5-11z"),"6R":Se("M16 2v28M2 16h28","M16 9q4 4 3 8a3 3 0 0 1-6 0q0-4 3-8zM5 13l4 3-4 3zM27 13l-4 3 4 3z"),"7Q":Se("M2 14q7-7 13 1M30 14q-7-7-13 1","M16 12l3 5-3 9-3-9z"),"7E":Se("M7 25q-5-2-3-7 0-5 5-6 3-7 10-5 6 1 6 7 5 2 3 7-1 4-6 4z","M16 11l3 5-3 8-3-8z"),"7R":Se("M2 11l5-3 5 3M12 7l5-3 5 3M21 12l5-3 4 3","M7 17l2 4-2 7-2-7zM17 13l2 5-2 9-2-9zM26 17l2 4-2 7-2-7z"),"8Q":Se("M2 24q7 0 9-6 3-9 11-8 5 1 5 5-4-3-7 1-3 6 8 8","M22 5l6 1-3 5z"),"8E":Se("M2 21q5-4 10 0t10 0M4 27q5-4 10 0","M6 12h15V7l9 8-9 6v-5H6z"),"8R":Se("M2 28h28M3 23q5-1 7-8Q13 3 24 4q6 1 6 7-5-4-8 1-3 7 8 11","M10 26l3-6 3 6zM18 26l2-5 3 5z"),"9Q":Se("M16 2v5M16 25v5M2 16h5M25 16h5M6 6l4 4M22 22l4 4M26 6l-4 4M10 22l-4 4","M16 11l2 3 4 2-4 2-2 4-2-4-4-2 4-2z"),"9E":Se("M4 24a12 12 0 0 1 24 0M1 24h30M16 3v4M5 9l3 3M27 9l-3 3","M9 24a7 7 0 0 1 14 0z"),"9R":Se("M9 13l-4 17M23 13l4 17M16 15v15","M16 1l2 3 4-1-1 4 3 2-3 2 1 4-4-1-2 3-2-3-4 1 1-4-3-2 3-2-1-4 4 1z"),"10Q":Se("M4 28h24M8 24h16","M11 3h10v17H11zM14 6h4v2h-4zM13 11h6v2h-6zM15 14h2v4h-2z"),"10E":Se("M4 20q4-12 12-6t12-6M24 5l5 3-3 5","M6 20l4 4-4 6-4-6zM20 14h5v8h-5z"),"10R":Se("M11 2h10l9 9v10l-9 9H11l-9-9V11z","M16 9a7 7 0 0 1 0 14 3.500 3.500 0 0 1 0-7 3.500 3.500 0 0 0 0-7z"),"11Q":Se("M2 10h7M1 16h9M2 22h7","M12 12l18 4-18 4 3-4z"),"11E":Se("M22 8q4 8 0 16M27 5q5 11 0 22","M4 12l3-7 4 4h5l3 3-3 3 2 4-6 6H7l-3-6z"),"11R":Se("M3 28q3-5 8-5M21 23q5 0 8 5","M9 14l2-6 3 3h4l3-3 2 6-2 6-5 5-5-5zM3 9l2-4 2 3-1 3zM29 9l-2-4-2 3 1 3z"),"12Q":Se("M2 27q7-1 9-9t9-9 10-5M8 28q8-2 12-8t9-6","M10 20l-5-2 5-2zM17 12l-2-5 5 3zM21 19l5 1-3 4z"),"12E":Se("M3 16q13-14 26 0-13 14-26 0zM5 27L27 5","M16 12a4 4 0 1 0 .01 0z"),"12R":Se("M2 29h28","M5 28l2-13 3 13zM12 28l4-25 4 25zM22 28l3-15 3 15z"),A6:Se("M6 28l9-10","M12 9l8-6 8 9-7 7z"),A7:Se("M5 27l5-5M9 28l3-5","M9 22Q11 9 25 3q-2 14-14 20zM16 25q3-6 11-9-2 8-9 11z"),A8:Se("M5 29L22 9","M20 3l8 1-1 6-4 2 1 8q-7-3-6-12z"),A9:Se("M16 20v10","M16 7a5 5 0 1 0 .01 0zM16 1l2 4h-4zM26 12l-4 2v-4zM6 12l4-2v4zM23 4l-2 4-2-2zM9 4l4 2-2 2z"),A10:Se("M16 30v-6","M12 24L4 8l5-2 6 16zM14 22V3h5v19zM19 22l5-16 5 2-8 16z"),A11:Se("M4 28l5-5M7 19l6 6","M10 21L29 3 13 23z"),A12:Se("M3 29L23 9M4 24l4 4","M20 6l9-3-3 9-4 1z"),forge1:Se("M4 27h24M8 23h16","M6 9l14-3 6 4-6 3v6H11v-6z"),forge2:Se("M4 28h24M7 24h18M24 3l1 3 3 1-3 1-1 3-1-3-3-1 3-1z","M4 11l14-3 6 5-6 2v6H10v-6z"),armor1:Se("M9 4l7 3 7-3 5 6-4 4v14H8V14l-4-4z"),armor2:Se("M9 4l7 3 7-3 5 6-4 4v14H8V14l-4-4z","M11 11l5 2 5-2v13H11z"),core:Se("M5 29l6-6M27 29l-6-6M16 24v5","M16 2l5 8-5 13-5-13z"),use:Se("M10 16V8a2 2 0 0 1 4 0v6V5a2 2 0 0 1 4 0v9-7a2 2 0 0 1 4 0v12q0 10-9 10-5 0-9-9 2-3 6 1z"),B:Se("M16 3l11 4v8q0 9-11 14Q5 24 5 15V7z","M16 8l6 2v5q0 5-6 9z"),D:Se("M3 10h9M2 16h7M3 22h9","M14 6l14 10-14 10 4-10z"),J:Se("M7 28h18","M16 3l9 11h-6v9h-6v-9H7z"),F:Se("M5 28h22","M16 3l7 8-7 13-7-13z"),X:Se("M7 7l18 18M25 7L7 25"),career:Se("M9 28h14M16 22v6M7 6H3q0 8 6 9M25 6h4q0 8-6 9","M8 3h16v9q0 9-8 10-8-1-8-10z"),star:Se("","M16 2l4.300 9 9.700 1.200-7.200 6.700 1.900 9.700L16 23.800 7.300 28.600l1.900-9.700L2 12.200 11.700 11z"),riposte:Se("M16 5a11 11 0 1 0 .01 0M16 1v4M16 27v4M1 16h4M27 16h4","M16 10l5 2v4q0 4-5 6-5-2-5-6v-4z"),decoy:Se("M20 6a3 3 0 1 0 .01 0M15 28l3-9-3-6 6-1 4 5","M10 8a2.500 2.500 0 1 0 .01 0zM5 28l3-9-2-6h5l1 8-3 7z"),extract:Se("M16 4a12 12 0 1 0 .01 0","M17 8v7h5l-7 9v-7h-5z"),double:Se("M8 27h16","M16 2l7 8h-14zM16 12l7 8h-14z"),echo:Se("M5 16a11 11 0 1 1 4 8M5 28v-6h6","M16 10l5 6-5 6-5-6z"),leech:Se("M8 29L27 4","M12 5q7 8 7 12a7 7 0 0 1-14 0q0-4 7-12z"),overload:Se("M4 16h5M23 16h5M16 4v3M16 25v3","M18 5L9 18h6l-2 9 10-14h-6z"),aegis:Se("M16 3l11 4v8q0 9-11 14Q5 24 5 15V7z","M14 10h4v4h4v4h-4v4h-4v-4h-4v-4h4z"),magnet:Se("M7 6v10a9 9 0 0 0 18 0V6h-6v10a3 3 0 0 1-6 0V6zM7 11h6M19 11h6")},Ft=i=>`<svg viewBox="0 0 32 32" aria-hidden="true">${tm[i]??""}</svg>`,Si=(i,e=1)=>e?Math.round(100*i/e)+"%":"—",gt=i=>Math.round(i).toLocaleString("zh-TW"),jo=(i,e,t)=>((i+e)/Math.max(1,t)).toFixed(2),uc=i=>(i>0?"+":"")+i,Lo=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`;function Bf(i,e,t){const n=t?Ff(i).id:-1,s=h=>`<td>${h}</td>`,a=i.ps[e].team,r=i.r.core,o=t?["評分","擊倒","陣亡","助攻",r?"戰鬥分":"交付","傷害","承傷","治療","命中","爆頭","彈反",r?"裝拆":"攔截"]:["擊倒","陣亡","助攻",r?"金幣":"交付","傷害"],l=h=>{const d=h.st,u=[h.kills,d.deaths,d.assist,r&&!t?h.team===a?gt(h.gold):"—":gt(h.score),gt(d.dmg)];return`<tr class="${h.id===e?"me":""}"><th scope="row"><i style="background:${Ue[h.a].color}"></i>${Ue[h.a].name}<small>${lr(h.name)||(h.id===e?"你":"AI")}${h.id===n?" · 最有價值":""}</small></th>${t?s(`<b>${Es(h,i)}</b>`):""}${u.map(s).join("")}${t?[gt(d.taken),gt(d.heal),d.shot?Si(Math.min(1,d.hit/d.shot)):"—",d.head,d.parry,r?d.plant+d.defuse:d.stop].map(s).join(""):s(`<span class="mods">${r?h.team===a?(h.weapon?Ft("forge"+h.weapon):"")+(h.armor?Ft("armor1"):"")+(i.core.by===h.id&&i.core.st==="carry"?Ft("core"):""):"":h.mods.map(f=>Ft(bs[f].icon)).join("")}</span>`)}</tr>`},c=h=>`<tr class="cap ${h===a?"":"foe"}"><th>${h===a?"我方":"敵方"}　${gt(i.scores[h])}</th>${o.map(d=>`<td>${d}</td>`).join("")}${t?"":`<td>${r?"裝備":"改裝"}</td>`}</tr>${i.ps.filter(d=>d.team===h).sort((d,u)=>t?Es(u,i)-Es(d,i):u.score+u.kills*50-d.score-d.kills*50).map(l).join("")}`;return`<div class="wide"><table class="stat">${c(a)}${c(1-a)}</table></div>`}function Hf(i,e){const t=(a,r)=>{const o=a*Math.PI/3-Math.PI/2;return`${(110+Math.cos(o)*r).toFixed(1)},${(100+Math.sin(o)*r).toFixed(1)}`},n=a=>a.map((r,o)=>t(o,12+r*.66)).join(" "),s=a=>`<polygon points="${n(Array(6).fill(a))}" class="grid"/>`;return`<svg class="radar" viewBox="0 0 220 200" role="img" aria-label="${Ma.map((a,r)=>a+i[r]).join("，")}">${[25,50,75,99].map(s).join("")}${e?`<polygon points="${n(e)}" class="old"/>`:""}<polygon points="${n(i)}" class="now"/>${Ma.map((a,r)=>{const[o,l]=t(r,92).split(",");return`<text x="${o}" y="${l}">${a} ${i[r]}</text>`}).join("")}</svg>`}const Gf=(i,e,t=0)=>`<div class="tabs" role="tablist">${i.map((n,s)=>`<button role="tab" aria-selected="${s===t}" data-tab="${s}">${n}</button>`).join("")}</div>${e.map((n,s)=>`<div class="tab" data-pane="${s}" ${s===t?"":"hidden"}>${n}</div>`).join("")}`;function Vf(i,e){i.querySelectorAll("[data-tab]").forEach(t=>t.onclick=()=>{i.querySelectorAll("[data-tab]").forEach(n=>n.setAttribute("aria-selected",String(n===t))),i.querySelectorAll("[data-pane]").forEach(n=>n.hidden=n.dataset.pane!==t.dataset.tab),e==null||e(+t.dataset.tab)})}const nm=(i,e,t,n)=>`<div class="bar"><span>${i}</span><i><u style="width:${t?100*e/t:0}%"></u></i><b>${n}</b></div>`,Wf=i=>`<div class="facts">${i.map(([e,t])=>`<div><b>${t}</b><span>${e}</span></div>`).join("")}</div>`;function im(i,e,t,n,s){const a=i.ps[e],r=a.st,o=Ue[a.a],l=Math.max(.5,r.time/60),c=[o.weapon,"Q "+o.skills.Q.name,"E "+o.skills.E.name,"R "+o.skills.R.name,i.r.core?"反傷與其他":"改裝與反傷"],h=Math.max(...r.src,1),d=w=>i.ps.reduce((m,M)=>m+w(M),0)/i.ps.length,u=(w,m,M,x=0,b=!1)=>`<tr><th>${w}</th><td>${m.toFixed(x)}</td><td>${M.toFixed(x)}</td><td class="${m>=M!==b?"up":"dn"}">${uc(Math.round(M?100*(m-M)/M:0))}%</td></tr>`,f=s&&Of(s,i,e),g=[0,1].map(w=>w===a.team?0:1),y=`${f?`<ul class="goals"><li class="${f.flags[0]?"ok":""}">${Ft("star")}獲勝</li>${s.goals.map((w,m)=>`<li class="${f.flags[m+1]?"ok":""}">${Ft("star")}${w.text}</li>`).join("")}</ul>`:""}
<div class="split"><div><h3>傷害來源</h3>${r.src.map((w,m)=>nm(c[m],w,h,`${gt(w)}　${Si(w,r.dmg)}`)).join("")}<h3>與全場平均比較</h3><table class="cmp"><tr><td></td><td>你</td><td>平均</td><td>差距</td></tr>${u("每分鐘傷害",r.dmg/l,d(w=>w.st.dmg/Math.max(30,w.st.time)*60))}${u("每分鐘擊倒",a.kills/l,d(w=>w.kills/Math.max(30,w.st.time)*60),2)}${u(i.r.core?"戰鬥分":"交付分數",a.score,d(w=>w.score))}${u("承受傷害",r.taken,d(w=>w.st.taken),0,!0)}</table></div>
<div>${Hf(t.after,t.before)}<p class="note">能力值 ${Io(t.before)} → ${Io(t.after)}</p>${Wf([["存活時間",Lo(r.time)],["移動距離",gt(r.move)+" m"],["最高連殺",r.best],["命中率",r.shot?Si(Math.min(1,r.hit/r.shot)):"—"],["爆頭",r.head],["完美彈反",r.parry],...i.r.core?[["安裝核心",r.plant],["拆除核心",r.defuse],["勝局存活",r.save]]:[["攔下攜寶者",r.stop],["取得寶物",r.loot],["回收掉落",r.save]],["護盾吸收",gt(r.soak)],["治療隊友",gt(r.heal)],["施放 Q／E／R",r.cast.join("／")]])}</div></div>`,_=Math.max(1,...i.legs.flatMap(w=>w.s));let p=[0,0];const v=`<div class="wide"><table class="stat"><tr class="cap"><th>局</th><td>你方</td><td>敵方</td><td>得分對比</td><td>擊倒</td><td>累計</td>${i.r.core?"<td>結束方式</td>":""}<td>用時</td></tr>${i.legs.map((w,m)=>{p=[p[0]+w.s[g[0]?1:0],p[1]+w.s[g[0]?0:1]];const[M,x]=g[0]?[1,0]:[0,1];return`<tr><th>第 ${m+1} ${i.r.core?"回合":"局"}　${i.r.core?w.a===a.team?"進攻":"防守":m%2===a.team?"奪寶":"防守"}</th><td>${w.s[M]}</td><td>${w.s[x]}</td><td><span class="duel"><i style="width:${100*w.s[M]/_}%"></i><i class="foe" style="width:${100*w.s[x]/_}%"></i></span></td><td>${w.k[M]} : ${w.k[x]}</td><td>${p[0]} : ${p[1]}</td>${i.r.core?`<td>${w.why}</td>`:""}<td>${Lo(w.t)}</td></tr>`}).join("")}</table></div>`;return`<div class="sum"><div class="big">${t.grade}<span>本場評分${t.mvp?"　最有價值":""}</span></div><div>${i.r.std?`<b class="${t.dr>=0?"up":"dn"}">${uc(t.dr)}</b><span>積分 ${n.rating}　${ph(n.rating)}</span>`:`<b>${s?"關卡":"自訂"}</b><span>不計積分</span>`}</div><div><b>+${t.xp}</b><span>經驗${t.up?"　升級":""}</span></div>${f?`<div class="stars">${[0,1,2].map(w=>`<s class="${w<f.stars?"ok":""}">${Ft("star")}</s>`).join("")}</div>`:""}<div id="sync"></div></div>`+Gf(["總覽","我的表現",i.r.core?"逐回合":"逐局"],[Bf(i,e,!0),y,v])}const sm=220,am={0:{g:168,w:96,k:789,d:836,s:314684,m:219058},1:{g:172,w:92,k:761,d:789,s:303925,m:196436},2:{g:178,w:83,k:715,d:775,s:305444,m:205174},3:{g:166,w:93,k:793,d:669,s:326392,m:218688},4:{g:171,w:85,k:775,d:734,s:333914,m:229321},5:{g:167,w:72,k:693,d:704,s:287205,m:186577},6:{g:150,w:76,k:723,d:729,s:280388,m:195424},7:{g:175,w:79,k:775,d:774,s:317442,m:211878},8:{g:161,w:83,k:726,d:793,s:293060,m:203835},9:{g:169,w:86,k:704,d:724,s:298046,m:195539},10:{g:185,w:92,k:844,d:791,s:353250,m:235347},11:{g:160,w:82,k:700,d:742,s:279429,m:189711},12:{g:178,w:81,k:794,d:751,s:315835,m:212589}},Pd={n:sm,heroes:am},Pn=i=>document.getElementById(i),mh=i=>`<i style="background:${Ue[i].color}"></i>${Ue[i].name}`,rm=i=>{const e=Math.max(1,i.t/60);return Wf([["場次",i.g],["勝率",Si(i.w,i.g)],["KDA",jo(i.k,i.as,i.d)],["擊倒",gt(i.k)],["每分鐘傷害",gt(i.dmg/e)],["命中率",Si(i.hit,i.shot)],["爆頭率",Si(i.head,i.hit)],["總得分",gt(i.sc)],["場均得分",gt(va(i.sc,i.g))],["助攻",gt(i.as)],["治療",gt(i.heal)],["彈反",gt(i.par)],["攔下攜寶者",gt(i.stop)],["最高連殺",i.best],["最有價值",i.mvp],["上場時間",Lo(i.t)]])};function om(i){const e=Po(i.all),t=Object.entries(i.heroes).sort((n,s)=>s[1].g-n[1].g);return`<div class="split"><div>${Hf(e)}<p class="note">綜合能力 ${Io(e)}${i.all.g<5?"　再打 "+(5-i.all.g)+" 場會更準":""}</p></div><div>${rm(i.all)}</div></div>${t.length?`<h3>常用英雄</h3><div class="wide"><table class="stat"><tr class="cap"><th>英雄</th><td>場次</td><td>勝率</td><td>KDA</td><td>場均傷害</td><td>場均得分</td><td>命中</td><td>能力</td></tr>${t.map(([n,s])=>`<tr><th>${mh(+n)}</th><td>${s.g}</td><td>${Si(s.w,s.g)}</td><td>${jo(s.k,s.as,s.d)}</td><td>${gt(s.dmg/s.g)}</td><td>${gt(s.sc/s.g)}</td><td>${Si(s.hit,s.shot)}</td><td>${Io(Po(s))}</td></tr>`).join("")}</table></div>`:"<p>打完第一場就會出現英雄數據。</p>"}`}const lm=i=>`<div class="ladder">${cr.map((e,t)=>{const n=i.stages[t]??0,s=!t||(i.stages[t-1]??0)>0;return`<button data-stage="${t}" ${s?"":"disabled"}><b>${t+1}　${e.name}</b><span>${e.brief}</span><small>${e.size} 對 ${e.size}　${_a[e.ai].name} AI　${e.rounds*2} 局 × ${e.duration} 秒</small><small>${e.goals.map(a=>a.text).join("　")}</small><em>${[0,1,2].map(a=>`<s class="${a<n?"ok":""}">${Ft("star")}</s>`).join("")}</em></button>`}).join("")}</div>`,cm=i=>i.log.length?`<div class="wide"><table class="stat"><tr class="cap"><th>英雄</th><td>結果</td><td>賽制</td><td>比分</td><td>擊倒／陣亡／助攻</td><td>傷害</td><td>命中</td><td>評分</td><td>積分</td><td>時間</td></tr>${i.log.map(e=>`<tr><th>${mh(e.hero)}</th><td class="${e.win===1?"up":e.win?"":"dn"}">${e.win===1?"勝":e.win?"平":"敗"}</td><td>${lr(e.mode)} ${e.size}v${e.size}${e.online?" 連線":" "+_a[e.ai].name}</td><td>${e.s.join(" : ")}</td><td>${e.k}／${e.d}／${e.as}</td><td>${gt(e.dmg)}</td><td>${e.acc}%</td><td>${e.grade}</td><td>${e.dr?uc(e.dr):"—"}</td><td>${new Date(e.at).toLocaleDateString("zh-TW",{month:"numeric",day:"numeric"})}</td></tr>`).join("")}</table></div>`:"<p>還沒有對戰紀錄。</p>",Ml={rating:["生涯積分",i=>i.rating,i=>gt(i.rating)],ov:["綜合能力",i=>i.ov,i=>String(i.ov)],win:["勝率（滿 5 場）",i=>i.all.g>=5?i.all.w/i.all.g:-1,i=>Si(i.all.w,i.all.g)],kda:["KDA（滿 5 場）",i=>i.all.g>=5?(i.all.k+i.all.as)/Math.max(1,i.all.d):-1,i=>jo(i.all.k,i.all.as,i.all.d)],k:["總擊倒",i=>i.all.k,i=>gt(i.all.k)],sc:["總得分",i=>i.all.sc,i=>gt(i.all.sc)],xp:["等級",i=>i.xp,i=>"Lv "+or(i.xp).n],...Object.fromEntries(Ma.map((i,e)=>["a"+e,["能力："+i,t=>t.ab[e]??0,t=>String(t.ab[e]??"—")]]))};function hm(i,e){if(e<30)return["樣本不足",""];const t=1.96,n=i/e,s=(n+t*t/(2*e))/(1+t*t/e),a=t*Math.sqrt(n*(1-n)/e+t*t/(4*e*e))/(1+t*t/e);return s-a>.52?["偏強","dn"]:s+a<.48?["偏弱","dn"]:["平衡","up"]}function dm(i){return`<div class="wide"><table class="stat"><tr class="cap"><th>英雄</th><td>勝率</td><td></td><td>場次</td><td>判定</td><td>場均擊倒</td><td>擊倒／陣亡</td><td>場均傷害</td><td>場均得分</td></tr>${Ue.map(({id:e})=>{const t=i[e]??{g:0,w:0,k:0,d:0,s:0,m:0},[n,s]=hm(t.w,t.g),a=va(t.w,t.g);return{q:t.g?a:-1,h:`<tr><th>${mh(e)}</th><td><b>${t.g?(100*a).toFixed(1)+"%":"—"}</b></td><td><span class="mid"><i style="left:${Math.max(0,Math.min(100,a*100))}%" ${t.g?"":"hidden"}></i></span></td><td>${gt(t.g)}</td><td class="${s}">${n}</td><td>${t.g?(t.k/t.g).toFixed(1):"—"}</td><td>${t.g?va(t.k,Math.max(1,t.d)).toFixed(2):"—"}</td><td>${t.g?gt(t.m/t.g):"—"}</td><td>${t.g?gt(t.s/t.g):"—"}</td></tr>`}}).sort((e,t)=>t.q-e.q).map(e=>e.h).join("")}</table></div>`}function um(i,e=0){const t=or(i.xp),n=Uf.find(s=>s[1]>i.rating);return`<div class="who2"><label>暱稱<input id="nick" maxlength="12" placeholder="填寫後加入排名" value="${lr(i.name)}"></label><div><b>${i.rating}</b><span>${ph(i.rating)}${n?`　距${n[0]} ${n[1]-i.rating}`:""}</span></div><div><b>Lv ${t.n}</b><span>${t.xp}／${t.need}</span></div><div><b>${i.stages.reduce((s,a)=>s+(a||0),0)}／${cr.length*3}</b><span>關卡星數</span></div></div>`+Gf(["關卡","我的數據","玩家排名","英雄勝率","對戰紀錄"],[lm(i),om(i),'<div id="ranks"></div>','<div id="meta"></div>',cm(i)],e)}function fm(i,e,t,n=0){const s=()=>Ro(()=>import("./cloud-BqNGW4aO.js").then(h=>h.e),[],import.meta.url),a=h=>Pn(h).innerHTML="<p>讀取中</p>",r=async(h,d)=>{const{explain:u}=await s();document.getElementById(h)&&(Pn(h).innerHTML=`<p>${lr(u(d))}</p><button>重試</button>`,Pn(h).querySelector("button").onclick=()=>l(2))},o=Pn("nick");o.onchange=async()=>{if(e.name=o.value=Q0(o.value),kf(e),e.name)try{await(await s()).publish(e),Pn("ranks").closest("[data-pane]").hidden||l(2)}catch{}},i.querySelectorAll("[data-stage]").forEach(h=>h.onclick=()=>t(+h.dataset.stage));const l=async h=>{if(h===2){a("ranks");try{const d=await s(),{uid:u,rows:f}=await d.ranking();document.getElementById("ranks")&&c(u,f)}catch(d){r("ranks",d)}}if(h===3){const d=await s().then(p=>p.heroes()).catch(p=>({err:p})),u=p=>p.reduce((v,S)=>{for(const[w,m]of Object.entries(S)){const M=v[w]??(v[w]={g:0,w:0,k:0,d:0,s:0,m:0});for(const x of Object.keys(M))M[x]+=m[x]||0}return v},{});if(!document.getElementById("meta"))return;const f=Object.fromEntries(Object.entries(e.heroes).map(([p,v])=>[p,{g:v.g,w:v.w,k:v.k,d:v.d,s:v.sc,m:v.dmg}])),g="err"in d,y=g?{}:d;Pn("meta").innerHTML=`<div class="pick"><select id="src" aria-label="資料來源"><option value="core">全服玩家　核心死鬥</option><option value="loot">全服玩家　奪寶</option>${["c","v"].flatMap(p=>[1,2,3,4,5].map(v=>`<option value="${v}${p}">${p==="c"?"核心死鬥":"奪寶"}　${v} 對 ${v}</option>`)).join("")}<option value="me">我的英雄</option><option value="ai">平衡基準（AI ${Pd.n} 場）</option></select></div><div id="mt"></div><p class="note" id="mn"></p>`;const _=Pn("src");_.onchange=()=>{const p=_.value;Pn("mt").innerHTML=dm(p==="me"?f:p==="ai"?Pd.heroes:p==="core"||p==="loot"?u(Object.entries(y).filter(([v])=>v.endsWith(p==="core"?"c":"v")).map(([,v])=>v)):y[p]??{}),Pn("mn").textContent=p==="ai"?"開發時以隨機陣容核心死鬥 5 對 5 模擬，用來調整數值。":g&&p!=="me"?"目前讀不到全服資料，可改看我的英雄或平衡基準。":"滿 30 場才判定強弱。只統計標準賽制。"},g&&(_.value="ai"),_.onchange(new Event("change"))}};function c(h,d){Pn("ranks").innerHTML=`<div class="pick"><select id="sort" aria-label="排序方式">${Object.entries(Ml).map(([f,g])=>`<option value="${f}">${g[0]}</option>`).join("")}</select><span id="self"></span></div><div id="rt"></div>`;const u=Pn("sort");u.onchange=()=>{const[,f,g]=Ml[u.value],y=[...d].sort((p,v)=>f(v)-f(p)),_=y.findIndex(p=>p.uid===h);Pn("self").textContent=_>=0?`你目前第 ${_+1} 名`:e.name?"完成一場標準賽制後上榜":"填寫暱稱即可加入排名",Pn("rt").innerHTML=y.length?`<div class="wide"><table class="stat"><tr class="cap"><th>名次</th><td>${Ml[u.value][0]}</td><td>積分</td><td>綜合</td>${Ma.map(p=>`<td>${p}</td>`).join("")}<td>勝率</td><td>KDA</td><td>場次</td><td>常用</td></tr>${y.map((p,v)=>`<tr class="${p.uid===h?"me":""}"><th>${v+1}　${lr(p.name)}<small>${ph(p.rating)}　Lv ${or(p.xp).n}</small></th><td><b>${g(p)}</b></td><td>${gt(p.rating)}</td><td>${p.ov}</td>${Ma.map((S,w)=>`<td>${p.ab[w]??"—"}</td>`).join("")}<td>${Si(p.all.w,p.all.g)}</td><td>${jo(p.all.k,p.all.as,p.all.d)}</td><td>${p.all.g}</td><td>${Ue[p.fav].name}</td></tr>`).join("")}</table></div>`:"<p>還沒有人上榜，填寫暱稱成為第一位。</p>"},u.onchange(new Event("change"))}Vf(i,l),(n===2||n===3)&&l(n)}const pm=[{x:0,z:33.75,w:9,h:.75,b:0,t:5,k:"billboard"},{x:0,z:-33.75,w:9,h:.75,b:0,t:5,k:"billboard"},{x:22,z:8,w:2,h:2,b:0,t:2.6,k:"container"},{x:22,z:-8,w:2,h:2,b:0,t:2.6,k:"container"},{x:30.5,z:19.25,w:1.5,h:2.75,b:0,t:2.7,k:"container"},{x:30.5,z:-19.25,w:1.5,h:2.75,b:0,t:2.7,k:"container"},{x:-41.9,z:15.7,w:.7,h:.7,b:0,t:1.2,k:"crate"},{x:-41.9,z:-15.7,w:.7,h:.7,b:0,t:1.2,k:"crate"},{x:-27.9,z:24.1,w:.7,h:.7,b:0,t:1.2,k:"crate"},{x:-27.9,z:-24.1,w:.7,h:.7,b:0,t:1.2,k:"crate"},{x:-22.9,z:15.5,w:.7,h:.7,b:0,t:1.2,k:"crate"},{x:-22.9,z:-15.5,w:.7,h:.7,b:0,t:1.2,k:"crate"},{x:-40.7,z:31.2,w:1.1,h:.8,b:0,t:1.25,k:"crate"},{x:-40.7,z:-31.2,w:1.1,h:.8,b:0,t:1.25,k:"crate"},{x:40,z:14.5,w:1,h:1.5,b:4,t:5.3,k:"crate"},{x:40,z:-14.5,w:1,h:1.5,b:4,t:5.3,k:"crate"},{x:46,z:21,w:2,h:1,b:4,t:5.3,k:"crate"},{x:46,z:-21,w:2,h:1,b:4,t:5.3,k:"crate"},{x:28.5,z:26.5,w:1.5,h:1.5,b:0,t:1.25,k:"crate"},{x:28.5,z:-26.5,w:1.5,h:1.5,b:0,t:1.25,k:"crate"},{x:-11.25,z:0,w:2.25,h:11.5,b:3.6,t:4,k:"deck"},{x:11.25,z:0,w:2.25,h:11.5,b:3.6,t:4,k:"deck"},{x:0,z:0,w:9,h:1.25,b:3.6,t:4,k:"deck"},{x:-17.25,z:0,w:2.75,h:1.5,b:3.6,t:4,k:"deck"},{x:-18.5,z:3.75,w:1.5,h:2.25,b:3.6,t:4,k:"deck"},{x:-18.5,z:-3.75,w:1.5,h:2.25,b:3.6,t:4,k:"deck"},{x:25.25,z:0,w:10.75,h:1.5,b:3.6,t:4,k:"deck"},{x:20,z:22.5,w:2,h:3.5,b:0,t:5,k:"east"},{x:20,z:-22.5,w:2,h:3.5,b:0,t:5,k:"east"},{x:-53,z:0,w:1,h:54,b:-3.6,t:14,k:"edge"},{x:53,z:0,w:1,h:54,b:-3.6,t:14,k:"edge"},{x:0,z:53,w:52,h:1,b:-3.6,t:14,k:"edge"},{x:0,z:-53,w:52,h:1,b:-3.6,t:14,k:"edge"},{x:0,z:27,w:52,h:25,b:-3.6,t:0,k:"ground"},{x:0,z:-27,w:52,h:25,b:-3.6,t:0,k:"ground"},{x:41.5,z:0,w:10.5,h:2,b:-3.6,t:0,k:"ground"},{x:-41.5,z:0,w:10.5,h:2,b:-3.6,t:0,k:"ground"},{x:-12.25,z:0,w:4.75,h:2,b:-.35,t:0,k:"ground"},{x:5.75,z:0,w:11.25,h:2,b:-.35,t:0,k:"ground"},{x:-14,z:7.75,w:.5,h:4.75,b:0,t:8,k:"hall"},{x:-14,z:-7.75,w:.5,h:4.75,b:0,t:8,k:"hall"},{x:-14,z:0,w:.5,h:3,b:7,t:8,k:"hall"},{x:-8.75,z:12,w:4.75,h:.5,b:0,t:8,k:"hall"},{x:-8.75,z:-12,w:4.75,h:.5,b:0,t:8,k:"hall"},{x:14,z:7.75,w:.5,h:4.75,b:0,t:8,k:"hall"},{x:14,z:-7.75,w:.5,h:4.75,b:0,t:8,k:"hall"},{x:14,z:0,w:.5,h:3,b:7,t:8,k:"hall"},{x:8.75,z:12,w:4.75,h:.5,b:0,t:8,k:"hall"},{x:8.75,z:-12,w:4.75,h:.5,b:0,t:8,k:"hall"},{x:0,z:12,w:4,h:.5,b:4.6,t:8,k:"hall"},{x:0,z:-12,w:4,h:.5,b:4.6,t:8,k:"hall"},{x:0,z:26.5,w:2.5,h:1.5,b:0,t:3.2,k:"kiosk"},{x:0,z:-26.5,w:2.5,h:1.5,b:0,t:3.2,k:"kiosk"},{x:43.25,z:0,w:.25,h:3.5,b:7,t:8,k:"parapet"},{x:36.25,z:6,w:.25,h:3,b:4,t:5,k:"parapet"},{x:36.25,z:-6,w:.25,h:3,b:4,t:5,k:"parapet"},{x:36.25,z:21.5,w:.25,h:6.5,b:4,t:5,k:"parapet"},{x:36.25,z:-21.5,w:.25,h:6.5,b:4,t:5,k:"parapet"},{x:0,z:16.35,w:3,h:.35,b:0,t:1.2,k:"parapet"},{x:0,z:-16.35,w:3,h:.35,b:0,t:1.2,k:"parapet"},{x:-19.5,z:36.5,w:4.5,h:.5,b:0,t:3.2,k:"parapet"},{x:-19.5,z:-36.5,w:4.5,h:.5,b:0,t:3.2,k:"parapet"},{x:19.5,z:36.5,w:4.5,h:.5,b:0,t:3.2,k:"parapet"},{x:19.5,z:-36.5,w:4.5,h:.5,b:0,t:3.2,k:"parapet"},{x:-9.3,z:5.3,w:.3,h:.3,b:0,t:3.6,k:"pillar"},{x:-9.3,z:-5.3,w:.3,h:.3,b:0,t:3.6,k:"pillar"},{x:9.3,z:5.3,w:.3,h:.3,b:0,t:3.6,k:"pillar"},{x:9.3,z:-5.3,w:.3,h:.3,b:0,t:3.6,k:"pillar"},{x:-9,z:19,w:2,h:1,b:0,t:1.2,k:"planter"},{x:-9,z:-19,w:2,h:1,b:0,t:1.2,k:"planter"},{x:8,z:23,w:2,h:1,b:0,t:1.2,k:"planter"},{x:8,z:-23,w:2,h:1,b:0,t:1.2,k:"planter"},{x:-23,z:9,w:3,h:4,b:0,t:4,k:"roof"},{x:-23,z:-9,w:3,h:4,b:0,t:4,k:"roof"},{x:44,z:0,w:8,h:30,b:0,t:4,k:"terrace"},{x:46.5,z:0,w:3.5,h:3.5,b:4,t:7,k:"tower"},{x:0,z:0,w:31,h:2,b:-3.8,t:-3.2,k:"tunnel"},{x:-36.5,z:7.5,w:3.5,h:3.5,b:0,t:6.5,k:"west"},{x:-36.5,z:-7.5,w:3.5,h:3.5,b:0,t:6.5,k:"west"},{x:-47.5,z:8.5,w:2.5,h:5.5,b:0,t:5.5,k:"west"},{x:-47.5,z:-8.5,w:2.5,h:5.5,b:0,t:5.5,k:"west"},{x:-35,z:19.5,w:5,h:2.5,b:0,t:5,k:"west"},{x:-35,z:-19.5,w:5,h:2.5,b:0,t:5,k:"west"},{x:-21.5,z:21.5,w:3.5,h:3.5,b:0,t:5.5,k:"west"},{x:-21.5,z:-21.5,w:3.5,h:3.5,b:0,t:5.5,k:"west"},{x:-46,z:24.5,w:3,h:4.5,b:0,t:7,k:"west"},{x:-46,z:-24.5,w:3,h:4.5,b:0,t:7,k:"west"},{x:-32,z:30.5,w:5,h:3.5,b:0,t:5.5,k:"west"},{x:-32,z:-30.5,w:5,h:3.5,b:0,t:5.5,k:"west"}],mm=[{x:-5.75,z:9.5,w:3.25,h:1.5,b:0,t:4,dx:-1,dz:0},{x:-5.75,z:-9.5,w:3.25,h:1.5,b:0,t:4,dx:-1,dz:0},{x:5.75,z:9.5,w:3.25,h:1.5,b:0,t:4,dx:1,dz:0},{x:5.75,z:-9.5,w:3.25,h:1.5,b:0,t:4,dx:1,dz:0},{x:32.5,z:11.75,w:3.5,h:1.75,b:0,t:4,dx:1,dz:0},{x:32.5,z:-11.75,w:3.5,h:1.75,b:0,t:4,dx:1,dz:0},{x:43,z:34,w:3,h:4,b:0,t:4,dx:0,dz:-1},{x:43,z:-34,w:3,h:4,b:0,t:4,dx:0,dz:1},{x:27.5,z:0,w:3.5,h:2,b:-3.2,t:0,dx:1,dz:0},{x:-27.5,z:0,w:3.5,h:2,b:-3.2,t:0,dx:-1,dz:0},{x:-27.5,z:9,w:1.5,h:4,b:0,t:4,dx:0,dz:-1},{x:-27.5,z:-9,w:1.5,h:4,b:0,t:4,dx:0,dz:1},{x:48.25,z:6.5,w:1.75,h:3,b:4,t:7,dx:0,dz:-1},{x:48.25,z:-6.5,w:1.75,h:3,b:4,t:7,dx:0,dz:1}],gm=[{x:-44,y:0,z:-37},{x:44,y:0,z:43},{x:-44,y:0,z:37},{x:44,y:0,z:-43}],xm=[{x:-23,y:4,z:9,hot:!1},{x:-23,y:4,z:-9,hot:!1},{x:-36,y:0,z:14,hot:!1},{x:-36,y:0,z:-14,hot:!1},{x:0,y:0,z:20.5,hot:!1},{x:0,y:0,z:-20.5,hot:!1},{x:26,y:0,z:21,hot:!1},{x:26,y:0,z:-21,hot:!1},{x:48,y:4,z:14,hot:!1},{x:48,y:4,z:-14,hot:!1},{x:-42.5,y:0,z:24,hot:!1},{x:-42.5,y:0,z:-24,hot:!1},{x:-48,y:0,z:0,hot:!1},{x:0,y:0,z:0,hot:!0},{x:0,y:-3.2,z:0,hot:!0},{x:46.4,y:7,z:0,hot:!0}],_m=[{x:-28,y:0,z:15},{x:-28,y:0,z:-15},{x:25.5,y:0,z:14},{x:25.5,y:0,z:-14}],vm=[[{x:0,y:0,z:46},{x:-4.5,y:0,z:46},{x:4.5,y:0,z:46},{x:-9,y:0,z:46},{x:9,y:0,z:46}],[{x:0,y:0,z:-46},{x:-4.5,y:0,z:-46},{x:4.5,y:0,z:-46},{x:-9,y:0,z:-46},{x:9,y:0,z:-46}]],Ns={solids:pm,ramps:mm,exits:gm,loot:xm,meds:_m,spawns:vm},Mm=[{x:0,z:0,w:38,h:40,b:-1,t:0,k:"ground"},{x:0,z:-39,w:38,h:1,b:0,t:10,k:"block"},{x:-25,z:-33,w:13,h:5,b:0,t:10,k:"block"},{x:25,z:-33,w:13,h:5,b:0,t:10,k:"block"},{x:-35.5,z:-23.5,w:2.5,h:4.5,b:0,t:10,k:"block"},{x:35.5,z:-24,w:2.5,h:4,b:0,t:10,k:"block"},{x:-25.5,z:-21,w:3.5,h:2,b:0,t:10,k:"block"},{x:-10,z:-21,w:7,h:2,b:0,t:10,k:"block"},{x:10,z:-21.5,w:7,h:1.5,b:0,t:10,k:"block"},{x:25.5,z:-21.5,w:3.5,h:1.5,b:0,t:10,k:"block"},{x:8,z:-17,w:5,h:3,b:0,t:10,k:"block"},{x:36,z:10,w:2,h:30,b:0,t:10,k:"block"},{x:-36,z:10.5,w:2,h:29.5,b:0,t:10,k:"block"},{x:-8,z:-16.5,w:5,h:2.5,b:0,t:10,k:"block"},{x:-8.5,z:-9.5,w:4.5,h:4.5,b:0,t:10,k:"block"},{x:8.5,z:-13.5,w:4.5,h:.5,b:0,t:10,k:"block"},{x:6,z:-8,w:7,h:1,b:0,t:10,k:"block"},{x:8.5,z:3.5,w:4.5,h:10.5,b:0,t:10,k:"block"},{x:20.5,z:0,w:7.5,h:3,b:0,t:10,k:"block"},{x:33.5,z:18.5,w:.5,h:21.5,b:0,t:10,k:"block"},{x:-29,z:1,w:5,h:2,b:0,t:10,k:"block"},{x:-11,z:5.5,w:7,h:6.5,b:0,t:10,k:"block"},{x:-33,z:21.5,w:1,h:18.5,b:0,t:10,k:"block"},{x:18,z:8.5,w:5,h:5.5,b:0,t:10,k:"block"},{x:-1.5,z:7,w:2.5,h:1,b:0,t:10,k:"block"},{x:-31,z:16,w:1,h:7,b:0,t:10,k:"block"},{x:-22.5,z:10.5,w:4.5,h:1.5,b:0,t:10,k:"block"},{x:29.5,z:10.5,w:3.5,h:1.5,b:0,t:10,k:"block"},{x:31,z:17.5,w:2,h:5.5,b:0,t:10,k:"block"},{x:-14.5,z:19.5,w:10.5,h:3.5,b:0,t:10,k:"block"},{x:13.5,z:20.5,w:9.5,h:2.5,b:0,t:10,k:"block"},{x:-31.5,z:31.5,w:.5,h:8.5,b:0,t:10,k:"block"},{x:31.5,z:31.5,w:1.5,h:8.5,b:0,t:10,k:"block"},{x:-21.5,z:34.5,w:9.5,h:5.5,b:0,t:10,k:"block"},{x:21,z:34.5,w:9,h:5.5,b:0,t:10,k:"block"},{x:0,z:39,w:12,h:1,b:0,t:10,k:"block"},{x:26,z:16,w:3,h:4,b:4.2,t:10,k:"ceil"},{x:24.5,z:10.5,w:1.5,h:1.5,b:4.2,t:10,k:"ceil"},{x:13.5,z:16,w:9.5,h:2,b:4.2,t:10,k:"ceil"},{x:8.5,z:-11,w:4.5,h:2,b:4.2,t:10,k:"ceil"},{x:-27.5,z:16.5,w:2.5,h:4.5,b:4.2,t:10,k:"ceil"},{x:-28.5,z:10.5,w:1.5,h:1.5,b:4.2,t:10,k:"ceil"},{x:-14.5,z:14,w:10.5,h:2,b:4.2,t:10,k:"ceil"},{x:-8.5,z:-3,w:4.5,h:2,b:4.2,t:10,k:"ceil"},{x:0,z:-19,w:3,h:3,b:4.2,t:10,k:"ceil"},{x:19.5,z:-21.5,w:2.5,h:1.5,b:4.2,t:10,k:"ceil"},{x:31,z:-21.5,w:2,h:1.5,b:4.2,t:10,k:"ceil"},{x:-19.5,z:-21,w:2.5,h:2,b:4.2,t:10,k:"ceil"},{x:-31,z:-21,w:2,h:2,b:4.2,t:10,k:"ceil"},{x:30.5,z:0,w:2.5,h:2.4,b:4.2,t:10,k:"ceil"},{x:-21,z:1,w:3,h:1.4,b:4.2,t:10,k:"ceil"},{x:17.2,z:-12.2,w:1.2,h:1.2,b:0,t:2.5,k:"container"},{x:25.75,z:-7.5,w:1.25,h:.9,b:0,t:1.25,k:"crate"},{x:22.5,z:-16.3,w:1.1,h:1.1,b:0,t:2.3,k:"crate"},{x:29.3,z:-13.3,w:1.3,h:.9,b:0,t:1.25,k:"crate"},{x:19.6,z:-6,w:.6,h:1.4,b:0,t:1.25,k:"barrier"},{x:13.7,z:-16.8,w:.7,h:1.2,b:0,t:2.3,k:"crate"},{x:-18.2,z:-5.4,w:1.2,h:1.2,b:0,t:2.5,k:"container"},{x:-25.3,z:-6.5,w:1.3,h:.9,b:0,t:1.25,k:"crate"},{x:-22.5,z:-15.3,w:1.1,h:1.1,b:0,t:2.3,k:"crate"},{x:-30.9,z:-6.6,w:1.1,h:1.4,b:0,t:2.3,k:"crate"},{x:-28.5,z:-12.7,w:1.1,h:.9,b:0,t:1.25,k:"crate"},{x:-17,z:-13.2,w:.6,h:1.4,b:0,t:1.25,k:"barrier"},{x:-2.8,z:9.3,w:1.2,h:1.1,b:0,t:2.4,k:"crate"},{x:0,z:-.6,w:1.3,h:1.2,b:0,t:3.2,k:"container"},{x:-3.1,z:-12.9,w:.9,h:.9,b:0,t:1.25,k:"crate"},{x:3.1,z:20,w:.9,h:1,b:0,t:1.25,k:"crate"},{x:28.1,z:12.9,w:.9,h:.9,b:0,t:1.25,k:"crate"},{x:28.3,z:19.5,w:.7,h:.9,b:0,t:2.3,k:"crate"},{x:32,z:7.9,w:1,h:1.1,b:0,t:2.3,k:"crate"},{x:23.7,z:3.8,w:.7,h:.8,b:0,t:1.25,k:"crate"},{x:-25.7,z:18.6,w:.7,h:1,b:0,t:1.25,k:"crate"},{x:-31,z:4,w:1,h:1,b:0,t:2.3,k:"crate"},{x:-19,z:8.2,w:1,h:.8,b:0,t:1.25,k:"crate"},{x:13,z:14.7,w:1,h:.7,b:0,t:1.25,k:"crate"},{x:-15.1,z:15.3,w:.9,h:.7,b:0,t:1.25,k:"crate"},{x:14,z:28.2,w:1,h:.8,b:0,t:1.25,k:"crate"},{x:-15,z:28.2,w:1,h:.8,b:0,t:1.25,k:"crate"},{x:8,z:-27.3,w:1,h:.7,b:0,t:1.25,k:"crate"},{x:-8,z:-23.7,w:1,h:.7,b:0,t:1.25,k:"crate"},{x:26,z:-27.2,w:1,h:.8,b:0,t:2.3,k:"crate"},{x:-26,z:-27.2,w:1,h:.8,b:0,t:2.3,k:"crate"},{x:32.3,z:-17.5,w:1.7,h:2.5,b:0,t:1.2,k:"terrace"},{x:-32.3,z:-17.3,w:1.7,h:1.7,b:0,t:1.2,k:"terrace"}],ym=[{x:28.9,z:-18.8,w:1.7,h:1.2,b:0,t:1.2,dx:1,dz:0},{x:-32.3,z:-13.9,w:1.7,h:1.7,b:0,t:1.2,dx:0,dz:-1}],bm=[{x:23.5,y:0,z:-11.75},{x:-23.5,y:0,z:-9.45},{x:23.5,y:0,z:-11.75},{x:-23.5,y:0,z:-9.45}],Sm=[],wm=[],Em=[[{x:-8,y:0,z:35},{x:-4,y:0,z:36},{x:0,y:0,z:35},{x:4,y:0,z:36},{x:8,y:0,z:35}],[{x:-8,y:0,z:-35},{x:-4,y:0,z:-36},{x:0,y:0,z:-35},{x:4,y:0,z:-36},{x:8,y:0,z:-35}]],Tm=[{x0:17,x1:30,z0:-17.5,z1:-6},{x0:-30,x1:-17,z0:-15.5,z1:-3.4}],Am=[{x0:23,x1:29,z0:21.6,z1:22,side:0},{x0:-4,x1:4,z0:21.6,z1:22,side:0},{x0:-30,x1:-25,z0:21.6,z1:22,side:0},{x0:28,x1:33,z0:2.4,z1:2.8,side:1},{x0:-4,x1:-1,z0:-8.2,z1:-7.8,side:1},{x0:-24,x1:-18,z0:2.4,z1:2.8,side:1},{x0:-9,x1:-8.6,z0:-5,z1:-1,side:1}],Rm=[{x:23,y:0,z:-18.4,tag:"A",lx:30.5,lz:0},{x:15,y:0,z:-9.4,tag:"A",lx:28,lz:-3},{x:32.4,y:1.2,z:-17,tag:"A",lx:30.5,lz:1},{x:25.5,y:0,z:-9.8,tag:"A",lx:30.5,lz:2},{x:31.2,y:0,z:-10,tag:"A",lx:30,lz:2},{x:16.8,y:0,z:-15,tag:"A",lx:28,lz:-3},{x:-22.4,y:0,z:-17.6,tag:"B",lx:-21,lz:1},{x:-32.6,y:1.2,z:-17,tag:"B",lx:-21,lz:2},{x:-15,y:0,z:-9.6,tag:"B",lx:-20,lz:-1},{x:-25.4,y:0,z:-8.6,tag:"B",lx:-21,lz:2},{x:-31,y:0,z:-9.4,tag:"B",lx:-22,lz:1},{x:-18.2,y:0,z:-8,tag:"B",lx:-21,lz:2},{x:0,y:0,z:-16,tag:"M",lx:-2.5,lz:-8},{x:2.8,y:0,z:-10.4,tag:"M",lx:-2.5,lz:-7},{x:-7,y:0,z:-3,tag:"M",lx:3,lz:-3},{x:8.5,y:0,z:-11,tag:"M",lx:0,lz:-11},{x:-1.4,y:0,z:-11.6,tag:"M",lx:-2.6,lz:-4},{x:28.6,y:0,z:4.6,tag:"a",lx:24,lz:-11},{x:32.4,y:0,z:-6,tag:"a",lx:24,lz:-12},{x:15,y:0,z:-5,tag:"a",lx:23,lz:-12},{x:25.8,y:0,z:-5.4,tag:"a",lx:20,lz:-20},{x:9,y:0,z:-11,tag:"a",lx:22,lz:-12},{x:31.8,y:1.2,z:-16.6,tag:"a",lx:22,lz:-12},{x:-21,y:0,z:5,tag:"b",lx:-23,lz:-9},{x:-14.6,y:0,z:-3,tag:"b",lx:-23,lz:-9},{x:-32.4,y:0,z:-3.4,tag:"b",lx:-24,lz:-10},{x:-25.4,y:0,z:-4.4,tag:"b",lx:-20,lz:-20},{x:-8,y:0,z:-3,tag:"b",lx:-22,lz:-9},{x:-32.4,y:1.2,z:-17,tag:"b",lx:-23,lz:-9}],Cm=40.5,Pm={solids:Mm,ramps:ym,exits:bm,loot:Sm,meds:wm,spawns:Em,sites:Tm,gates:Am,holds:Rm,limit:Cm},Id={arena:Ns,forge:Pm};let li="arena",el=Ns.solids,tl=Ns.ramps,ls=Ns.exits,Xf=Ns.meds,$f=Ns.loot,qf=Ns.spawns,fc=51.5,zi=[],gh=[],na=[];const Yf=[],Kf=i=>{Yf.push(i),i()};function Do(i){if(i===li||!Id[i])return;const e=Id[i];li=i,el=e.solids,tl=e.ramps,ls=e.exits,Xf=e.meds,$f=e.loot,qf=e.spawns,fc=e.limit??51.5,zi=e.sites??[],gh=e.gates??[],na=e.holds??[],Yf.forEach(t=>t())}const Im=(i,e)=>i.x>=e.x0&&i.x<=e.x1&&i.z>=e.z0&&i.z<=e.z1,ii=i=>Math.abs(i.y)<2.2?zi.findIndex(e=>Im(i,e)):-1,Lm=i=>ii(i)>=0?"AB"[ii(i)]+" 區核心座":i.z>23?"進攻集結":i.z<-23?"防守基地":Math.abs(i.x)<4.6?"中路":i.x>0?i.z>3?"A 主道":i.x<14?"A 連廊":"A 區":i.z>3?"B 主道":i.x>-14?"B 連廊":"B 區",Ld=i=>li==="forge"?Lm(i):i.y<-1?"地下捷徑":Math.abs(i.x)<14.5&&Math.abs(i.z)<12.5?i.y>3?"中庭夾層":"中庭主廳":i.x<-16?i.y>3?"西巷屋頂":"西巷夜市":i.x>35?i.y>6?"東塔":i.y>3?"東廊高台":"東側坡道":i.x>14.5?i.y>3?"東側天橋":"東廊通道":i.z>0?"南廣場":"北廣場",gS=["A","B","D","F","Q","E","R"],Dd=(i=0)=>({x:0,z:0,yaw:i,pitch:0}),Qf=1.55,Dm=()=>({dmg:0,taken:0,soak:0,heal:0,deaths:0,assist:0,shot:0,hit:0,head:0,parry:0,stop:0,loot:0,save:0,streak:0,best:0,time:0,move:0,plant:0,defuse:0,lone:0,src:[0,0,0,0,0],cast:[0,0,0]});function zd(i,e,t,n=!0){const s=i%2,a=Ue[e].hp;return{id:i,team:s,a:e,gold:t,bot:n,hp:a,max:a,x:0,y:0,z:s?-46:46,vx:0,vy:0,vz:0,ground:!0,jumps:0,yaw:s?Math.PI:0,pitch:0,dead:0,deaths:0,kills:0,score:0,bag:0,bar:0,history:[],mods:[],offer:[],free:1,combo:0,stage:0,ack:0,name:"",st:Dm(),cd:{A:0,B:0,D:0,Q:0,E:0,R:Ue[e].skills.R.cd,aegis:0},t:{safe:0,jam:0,lock:0,block:0,counter:0,dodge:0,air:0,mute:0,weak:0,bleed:0,shield:0,speed:0,slow:0,buff:0,root:0,blind:0,mark:0,cloak:0,seal:0,rush:0,hit:0,combat:0,charge:0,coyote:0,chain:0},shield:0,armor:0,weapon:0,load:0,orb:0,use:!1,bleed:0,buffer:"",ttl:0,anim:"",intent:"",assist:{}}}const Ee=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z),xt=(i,e)=>Math.hypot(e.x-i.x,e.y-i.y,e.z-i.z),mt=(i,e)=>Math.atan2(e.x-i.x,i.z-e.z),On=i=>Math.atan2(Math.sin(i),Math.cos(i)),ct=(i,e=0)=>({x:Math.sin(i)*Math.cos(e),y:Math.sin(e),z:-Math.cos(i)*Math.cos(e)}),gi=(i,e,t,n=0)=>{const s=ct(e,n);return{x:i.x+s.x*t,y:i.y+s.y*t,z:i.z+s.z*t}},Tn=i=>({x:i.x,y:i.y+Qf,z:i.z}),Ni=i=>({x:i.x,y:i.y+1.1,z:i.z}),Rs=(i,e)=>Math.atan2(e.y-i.y,Ee(i,e)),Zf=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z,e.y-Math.max(i.y+.3,Math.min(i.y+1.55,e.y))),Cs=(i,e)=>e.reduce((t,n)=>!t||xt(i,n)<xt(i,t)?n:t,void 0),zm=1.78,Nm=.42,Jf=.5,km=4,nr=28;let pc=[],mc=[];const ra=i=>Math.max(0,Math.min(nr-1,Math.floor((i+56)/km)));Kf(()=>{pc=[...el,...tl],mc=Array.from({length:nr*nr},()=>[]);for(const i of pc)for(let e=ra(i.x-i.w-1);e<=ra(i.x+i.w+1);e++)for(let t=ra(i.z-i.h-1);t<=ra(i.z+i.h+1);t++)mc[e*nr+t].push(i)});const Nd=[],xh=i=>{let e=Nd;for(const t of i)(t.kind==="wall"||t.kind==="gate")&&t.life>0&&(e===Nd?e=[]:e).push(t.kind==="wall"?{x:t.x,z:t.z,w:.6,h:.6,b:t.y-.4,t:t.y+2.3}:{x:t.x,z:t.z,w:t.r,h:t.vy,b:-1,t:9});return e},kd=(i,e)=>Math.max(-e,Math.min(e,i));function nl(i,e,t){if(i.dx===void 0)return i.t;const n=i.dx?kd(e-i.x,i.w)*i.dx/i.w:kd(t-i.z,i.h)*i.dz/i.h;return i.b+(i.t-i.b)*(n+1)/2}const _h=(i,e)=>mc[ra(i)*nr+ra(e)];function Oi(i,e,t,n=[],s=Jf,a=.24){let r=-3.2;const o=l=>{if(Math.abs(i-l.x)>l.w+a||Math.abs(e-l.z)>l.h+a)return;const c=nl(l,i,e);c<=t+s&&c>r&&(r=c)};return _h(i,e).forEach(o),xh(n).forEach(o),r}function Bn(i,e,t,n=[],s=Nm,a=zm,r=Jf){if(Math.abs(i)>fc||Math.abs(t)>fc)return!0;const o=l=>{const c=i-l.x,h=t-l.z;return Math.hypot(Math.max(0,Math.abs(c)-l.w),Math.max(0,Math.abs(h)-l.h))>=s?!1:l.b<e+a&&nl(l,i,t)>e+r};return _h(i,t).some(o)||xh(n).some(o)}function fa(i,e,t,n=[]){let s=t,a={x:0,y:1,z:0};const r=o=>{let l=0,c=s,h=0,d=0;const u=(g,y,_,p,v)=>{if(Math.abs(y)<1e-9)return g>=_&&g<=p;let S=(_-g)/y,w=(p-g)/y,m=-1;return S>w&&([S,w]=[w,S],m=1),S>l&&(l=S,h=v,d=m),w<c&&(c=w),l<=c};if(!u(i.x,e.x,o.x-o.w,o.x+o.w,0)||!u(i.z,e.z,o.z-o.h,o.z+o.h,2)||!u(i.y,e.y,o.b,o.t,1))return;let f={x:h===0?d:0,y:h===1?d:0,z:h===2?d:0};if(o.dx!==void 0){const g=o.dx*(o.t-o.b)/(2*o.w),y=o.dz*(o.t-o.b)/(2*o.h),_=(o.b+o.t)/2,p=i.y-_-(i.x-o.x)*g-(i.z-o.z)*y,v=e.y-e.x*g-e.z*y;if(p>0){if(v>=0)return;const S=-p/v;if(S>l){l=S;const w=Math.hypot(g,1,y);f={x:-g/w,y:1/w,z:-y/w}}}else v>0&&(c=Math.min(c,-p/v));if(l>c)return}l<s&&l>0&&(s=l,a=f)};return pc.forEach(r),xh(n).forEach(r),{t:s,n:a,hit:s<t}}function fn(i,e,t=[]){const n=e.x-i.x,s=e.y-i.y,a=e.z-i.z,r=Math.hypot(n,s,a);return r<.05||!fa(i,{x:n/r,y:s/r,z:a/r},r-.02,t).hit}function Um(i,e,t){for(const n of t){if(n.kind!=="smoke"||n.wait>0)continue;const s=e.x-i.x,a=e.y-i.y,r=e.z-i.z,o=s*s+a*a+r*r||1,l={x:n.x,y:n.y+1.3,z:n.z},c=Math.max(0,Math.min(1,((l.x-i.x)*s+(l.y-i.y)*a+(l.z-i.z)*r)/o));if(Math.hypot(i.x+s*c-l.x,i.y+a*c-l.y,i.z+r*c-l.z)<n.r*.88)return!0}return!1}const Ps=(i,e,t=[])=>{const n={x:i.x,y:i.y+1.55,z:i.z};return Um(n,{x:e.x,y:e.y+1.2,z:e.z},t)?!1:fn(n,{x:e.x,y:e.y+1.05,z:e.z},t)||fn(n,{x:e.x,y:e.y+1.62,z:e.z},t)};function Ud(i,e,t){let n="stone",s=-9;for(const a of _h(i,e))if(Math.abs(i-a.x)<=a.w+.2&&Math.abs(e-a.z)<=a.h+.2){const r=nl(a,i,e);r<=t+.3&&r>s&&(s=r,n=a.k??"ramp")}return["deck","container","crate","ramp"].includes(n)?"metal":n==="tunnel"?"wet":n==="planter"?"soft":"stone"}function vh(i,e,t,n){const s=Math.max(1,Math.ceil(Math.hypot(e,t)/.2));for(let a=0;a<s;a++){for(const r of["x","z"]){const o=i[r]+(r==="x"?e:t)/s,l=r==="x"?o:i.x,c=r==="z"?o:i.z;Bn(l,i.y,c,n)||(i[r]=o)}if(i.ground){const r=Oi(i.x,i.z,i.y,n);r>=i.y-.4&&(i.y=r)}}}function Fm(i,e){if(!Bn(i.x,i.y,i.z,e))return!1;for(let t=.04;t<.9;t+=.04)for(let n=0;n<16;n++){const s=i.x+Math.cos(n*.3927)*t,a=i.z+Math.sin(n*.3927)*t;if(!Bn(s,i.y,a,e))return i.x=s,i.z=a,!0}for(let t=.1;t<2.6;t+=.1)if(!Bn(i.x,i.y+t,i.z,e))return i.y+=t,i.ground=!1,i.vy=0,!0;for(let t=.9;t<3;t+=.1)for(let n=0;n<16;n++){const s=i.x+Math.cos(n*.3927)*t,a=i.z+Math.sin(n*.3927)*t;if(!Bn(s,i.y,a,e))return i.x=s,i.z=a,!0}return!1}function jf(i,e){const t=ct(i.yaw);return!i.t.combat&&i.ground&&(!i.bag||Yn(i,"magnet"))&&e.x*t.x+e.z*t.z>.7}function Fd(i,e,t,n,s){const a=i.t,r=a.air>0||a.mute>0;if(r||(i.yaw=e.yaw,i.pitch=Math.max(-1.45,Math.min(1.45,e.pitch))),!r&&!a.dodge&&!a.rush){const h=Math.max(1,Math.hypot(e.x,e.z)),d=Ue[i.a].speed*(a.speed?1.18:1)*(a.slow?.52:1)*(a.root?.12:1)*(i.a===11&&i.st.lone?1.06:1)*(a.block?.55:1)*(a.lock>.12?.82:1)*(jf(i,e)?n.sprint:1)/h,u=d*e.x-i.vx,f=d*e.z-i.vz,g=Math.hypot(u,f),y=Math.hypot(e.x,e.z)<.05,_=i.ground?!y&&e.x*i.vx+e.z*i.vz<0?150:y?88:64:16,p=g?Math.min(1,_*s/g):0;i.vx+=u*p,i.vz+=f*p,e.jump&&(i.ground||a.coyote?(i.vy=n.jump,i.ground=!1,a.coyote=0,i.jumps=1):Yn(i,"double")&&i.jumps<2&&(i.vy=n.jump*.95,i.jumps=2))}else r&&(i.vx*=.9,i.vz*=.9);const o=i.x,l=i.z;vh(i,i.vx*s,i.vz*s,t),Math.abs(i.vx)>1&&Math.abs(i.x-o)<Math.abs(i.vx)*s*.1&&(i.vx=0),Math.abs(i.vz)>1&&Math.abs(i.z-l)<Math.abs(i.vz)*s*.1&&(i.vz=0);const c=Oi(i.x,i.z,i.y,t);if(i.ground&&c<i.y-.4&&(i.ground=!1,i.vy=0,a.coyote=.1),!i.ground){i.vy=Math.max(-26,i.vy-n.gravity*s);const h=i.y+i.vy*s;i.vy>0&&Bn(i.x,h,i.z,t,.3)?i.vy=0:i.y=h,i.vy<=0&&i.y<=c&&(i.y=c,i.vy=0,i.ground=!0,i.jumps=0)}Fm(i,t)}const Om={ember:1,wave:1,seal:1,charge:1,bramble:1,slam:2,surge:2,erupt:3,flock:3,tide:3,sunfall:3,bagua:3,wolf:3,roots:3,basic:0,splash:0,whip:1,reflect:1,bolt:1,spike:1,net:1,ring:2,ram:2,blast:2,meteor:2,shard:2,sound:2,chime:2,moon:3,quake:3,dragon:3,spikes:3,void:3,stasis:3};function Ts(i,e,t,n){if(e.dead||t<=0)return;i.ps.some(a=>!a.dead&&a.team===e.team&&a.a===5&&Ee(a,e)<=7)&&(t+=12,e.t.speed=2);const s=e.hp;e.hp=Math.min(e.max,e.hp+t),n&&(n.st.heal+=e.hp-s)}const ep=(i,e)=>e.a===3&&(Ee(e,ls[i.exit])<=i.r.radius||i.fx.some(t=>t.owner===e.id&&["wall","fire","spikes"].includes(t.kind)&&Ee(e,t)<t.r+1));function pa(i,e,t,n){ep(i,e)&&(n*=.5);const s=ct(mt(t,e));vh(e,s.x*n,s.z*n,i.fx)}const Bm=(i,e)=>{const t=mt(i,e)-i.yaw;return i.t.block>0&&(Ee(e,i)<.4||Math.cos(t)>-.1)};function $n(i,e,t,n,s,a,r=!1){var f;if(t.t.safe||t.dead||t.team===e.team||t.t.dodge&&a!=="spike")return!1;const o=t.t,l=a==="basic",c=a==="thorn";if(s&&Bm(t,e))return o.block=0,o.counter=i.r.counter,t.cd.B*=.4,t.cd.Q=Math.max(0,t.cd.Q-.8),t.a===1&&!l&&(t.shield=25,o.shield=2,t.cd.E=Math.max(0,t.cd.E-1.5)),Yn(t,"riposte")&&Tt(i,t,"riposte",t,4.2,.16,32),Ee(e,t)<5&&(e.t.lock=Math.max(e.t.lock,.55),e.t.combat=i.r.combat),t.st.parry++,i.emit("parry",t,e,0,a),!1;let h=r?"head":"hit";if(r&&(n*=i.r.core?((f=Df[e.a])==null?void 0:f.head)??i.r.head:i.r.head),a==="whip"&&t.bleed&&(n+=18*t.bleed,Ts(i,e,12*t.bleed),t.bleed=o.bleed=0,h="burst"),!c){l&&e.t.charge&&(n*=2,e.t.charge=0,h="crit"),e.t.counter?(n*=1.4,e.t.counter=0,h="counter"):e.t.buff&&i.rand()<.24&&(n*=1.5,h="crit"),i.r.core&&(n*=V0[e.a]),e.a===6&&(n*=1+.22*(1-e.hp/e.max)),e.a===11&&e.st.lone&&(n*=1.08),o.mark&&(n*=1.08),n*=(l||a==="splash"?i.r.ttk*W0[e.weapon]:i.r.power)*(o.weak?1.12:1)*(ep(i,t)?.88:1),e.a===0&&((l||a==="ring")&&(t.bleed=Math.min(3,t.bleed+1),o.bleed=6),l||(o.weak=2)),n>0&&!["fire","net"].includes(a)&&pa(i,t,e,Math.min(.24,n*.003));const g={quake:1.1,ram:.55,riposte:.7,slam:.5,tide:.8,charge:.6,roots:.45}[a];g&&(o.air=g,t.vy=g*9.5,t.ground=!1,pa(i,t,e,1.6)),a==="chime"&&(o.mute=1.2,o.weak=2),(a==="decoy"||a==="wolf")&&(o.slow=1.6),a==="wave"&&pa(i,t,e,2),a==="surge"&&Ts(i,e,14),a==="spike"&&(o.dodge=0,t.vx=t.vz=0,o.lock=.3);for(const y of i.fx)y.kind==="stasis"&&i.ps[y.owner].team===t.team&&Ee(y,t)<y.r&&(y.damage+=n,n*=.45)}const d=Math.min(n,t.shield);t.shield-=d,t.st.soak+=d,n-=d;const u=Math.min(n,t.armor);if(t.armor-=u,t.st.soak+=u,n=Math.min(t.hp,n-u),o.cloak=0,t.hp-=n,e.st.dmg+=n,t.st.taken+=n,e.st.src[a==="fire"?2:Om[a]??4]+=n,l&&(e.st.hit++,r&&e.st.head++),o.hit=.16,o.combat=e.t.combat=i.r.combat,t.assist[e.id]=i.tick,i.r.core||(e.cd.R=Math.max(0,e.cd.R-n*i.r.chargePerDamage)),a==="moon"&&Ts(i,e,n*.2),l&&Yn(e,"leech")&&(e.hp=Math.min(e.max,e.hp+n*.2)),t.hp>0&&t.hp<t.max*.3&&(Yn(t,"aegis")||t.a===10)&&!t.cd.aegis&&(t.shield=Yn(t,"aegis")?80:45,o.shield=4,t.cd.aegis=25,i.emit("aegis",t)),i.emit(h,e,t,Math.round(n),a),t.history=t.history.filter(g=>i.tick-g.tick<=i.r.hz*3).slice(-11),t.history.push({from:e.id,key:a,n:Math.round(n),tick:i.tick}),t.hp<=0){t.deaths++,t.dead=i.r.core?-1:t.team===i.attack?i.r.quick&&i.time>i.r.suddenDeath?i.r.attackRevive:-1:H0(t.deaths,i.r),e.kills++,e.gold+=i.r.bounty,e.orb++,t.orb++,t.st.deaths++,t.st.streak=0,e.st.best=Math.max(e.st.best,++e.st.streak),t.bag&&e.st.stop++;for(const g of i.ps)g!==e&&g.team===e.team&&t.assist[g.id]!==void 0&&i.tick-t.assist[g.id]<6*i.r.hz&&g.st.assist++;Yn(e,"echo")&&(e.cd.Q=e.cd.E=0),i.emit("kill",e,t,Math.round(n),a),t.bag&&i.loot.push({x:t.x,y:t.y,z:t.z,value:t.bag,drop:!0}),t.bag=t.bar=0;for(const g of i.ps)if(g.a===0&&i.tick-t.assist[g.id]<5*i.r.hz)for(const y of["Q","E"])g.cd[y]=Math.max(0,g.cd[y]-2)}return l&&!hn[e.a].speed&&t.a===2&&$n(i,t,e,14,!1,"thorn"),!0}let Dn=[];const Od=new Map,gc=(i,e)=>(i+60)*128+e+60;let tp,np,ip,Qi;function sp(i,e,t=!1,n=.45){const s=Math.hypot(e.x-i.x,e.z-i.z),a=Math.max(1,Math.ceil(s/.25));let r=i.y;for(let o=1;o<=a;o++){const l=i.x+(e.x-i.x)*o/a,c=i.z+(e.z-i.z)*o/a;if(Bn(l,r,c,[],n,void 0,.46))return;const h=Oi(l,c,r,[],.46);if(h<r-.4){if(!t)return;if(o===a)return h}else r=h}return r}function Hm(){const i=[],e=new Map;for(let s=-51;s<=51;s++)for(let a=-51;a<=51;a++){const r=new Set;for(const l of[...el,...tl])Math.abs(s-l.x)<=l.w+.2&&Math.abs(a-l.z)<=l.h+.2&&l.t<9&&r.add(Math.round(nl(l,s,a)*100)/100);const o=[];for(const l of r)Math.abs(Oi(s,a,l,[],.02)-l)<.02&&!Bn(s,l,a,[],.44)&&(o.push(i.length),i.push({x:s,y:l,z:a}));o.length&&e.set(gc(s,a),o)}const t=i.map(()=>[]),n=i.map(()=>[]);return i.forEach((s,a)=>{for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++)if(!(!r&&!o))for(const l of e.get(gc(s.x+r,s.z+o))??[]){const c=i[l],h=c.y-s.y,d=Math.hypot(r,o);if(h>.75||h<-4.6)continue;const u=h<-.75;if(u&&r&&o)continue;const f=sp(s,c,u);if(f===void 0||Math.abs(f-c.y)>.3)continue;const g=d+(u?2.5:Math.abs(h)*.3);n[a].push({to:l,cost:g}),t[l].push({to:a,cost:g})}}),{nodes:i,columns:e,back:t,next:n,fields:new Map}}Kf(()=>{let i=Od.get(li);i||Od.set(li,i=Hm()),{nodes:Dn,columns:tp,back:np,next:ip,fields:Qi}=i});function ss(i){let e=-1,t=1/0;for(let n=Math.round(i.x)-1;n<=Math.round(i.x)+1;n++)for(let s=Math.round(i.z)-1;s<=Math.round(i.z)+1;s++)for(const a of tp.get(gc(n,s))??[]){const r=Dn[a],o=Math.hypot(r.x-i.x,r.z-i.z)+Math.abs(r.y-i.y)*2.5;o<t&&(t=o,e=a)}return e}function ap(i){let e=Qi.get(i);if(e)return Qi.delete(i),Qi.set(i,e),e;e=new Float32Array(Dn.length).fill(1e6),e[i]=0;let t=[i];for(;t.length;){const n=[];for(const s of t)for(const a of np[s]){const r=e[s]+a.cost;r<e[a.to]-1e-4&&(e[a.to]=r,n.push(a.to))}t=n}return Qi.set(i,e),Qi.size>40&&Qi.delete(Qi.keys().next().value),e}const vi=(i,e)=>{const t=ss(i),n=ss(e);return t<0||n<0?xt(i,e):ap(n)[t]};function Mh(i,e,t=24){const n=ss(e),s=[];let a=ss(i);if(n<0||a<0)return[e];const r=ap(n);for(let o=0;o<t&&a!==n;o++){let l=a;for(const c of ip[a])r[c.to]+c.cost*.001<r[l]&&(l=c.to);if(l===a)break;a=l,s.push(Dn[a])}return a===n&&s.push(e),s}function rp(i,e){const t=Mh(i,e,5);let n=t[0]??e;for(const s of t){const a=sp(i,s);if(a!==void 0&&Math.abs(a-s.y)<.5)n=s;else if(s!==t[0])break}return mt(i,n)}function Tt(i,e,t,n,s,a,r=0,o=!1,l=0,c=e.yaw,h=0,d=0){const u={kind:t,x:n.x,y:n.y,z:n.z,yaw:c,pitch:d,r:s,life:a,damage:r,b:o,speed:l,owner:e.id,hp:0,hits:[],stage:0,time:0,wait:h,period:0,vy:0};return i.fx.push(u),u}function op(i,e,t,n=i.yaw,s=i.pitch){const a=is[e]??0,r=Tn(i),o=ct(n,s),l=Math.max(.05,Math.hypot(o.x,o.z)),c=fa(r,o,a/l,t),h=c.hit?c.n.y>.5?0:.5:0,d=Math.max(0,c.t-h/l),u={x:r.x+o.x*d,y:r.y+o.y*d,z:r.z+o.z*d};return(!c.hit||c.n.y<=.5)&&(u.y=Oi(u.x,u.z,u.y,t,.05,.05)),u}function Gm(i,e,t){var o;const n=e.t;if(n.safe=0,n.cloak=0,n.combat=i.r.combat,t==="A"){const l=hn[e.a],c=n.chain?e.combo%l.chain.length:0,h=l.chain[c],d=n.buff?.8:1;e.cd.A=h.gap*d*(i.r.core?((o=Df[e.a])==null?void 0:o.gap)??1:1),n.lock=h.wind+.05,n.chain=h.gap+.45,e.stage=c,e.combo=c+1,e.anim="Attack_"+((l.chain.length>1?c:0)+1),i.emit("swing",e,e,c,t);const u=Tt(i,e,"castA",e,.3,h.wind,h.damage,h.block);u.stage=c;return}const s=Ue[e.a].skills[t];e.st.cast["QER".indexOf(t)]++,i.r.core?t==="Q"?(e.load--,e.cd.Q=1):t==="E"?e.cd.E=40:e.orb=0:e.cd[t]=s.cd,n.lock=s.wind+.12,e.anim={Q:"Skill_Q",E:"Skill_E",R:"Ult_Cast"}[t],Yn(e,"overload")&&(n.charge=4,e.cd.A=0),i.emit(t==="R"?"ult":"warn",e,e,0,t);const a=e.a+t,r=a in is;Tt(i,e,"cast"+t,r?op(e,a,i.fx):e,da[a]??1,s.wind,s.damage,s.blockable).stage=e.a}function Vm(i,e,t){const n=t.kind.slice(-1),s=e.yaw,a=e.pitch,r=t.damage,o=t.b,l=Tn(e);l.y-=.08;const c=(f,g,y,_,p=r,v=o,S=s,w=a,m=0)=>Tt(i,e,f,l,g,_/y,p,v,y,S,m,w),h=(f,g,y,_,p=r,v=o)=>Tt(i,e,f,g,y,_,p,v,0,s,0,a),d=f=>({...f,y:Oi(f.x,f.z,e.y+.3,i.fx,.5)});if(n==="A"){e.st.shot++;const f=hn[e.a],g="basic";if(!f.speed)h(g,e,f.range,.12).stage=t.stage;else{const y=c(g,f.r,f.speed,f.range);y.stage=t.stage,e.a===3&&(y.vy=2.2)}return}const u=(f,g,y,_,p,v,S,w,m)=>{for(let M=0;M<_;M++){const x=d(gi(e,g,y+M*p));if(!m&&!fn({...l,y:e.y+.9},{...x,y:x.y+.9},i.fx))break;const b=h(f,x,S,w);b.wait=.001+M*v,b.yaw=g,b.stage=M}};switch(e.a+n){case"6Q":h("ember",e,1,.55);break;case"6E":e.vy=8.2,e.ground=!1,e.t.rush=.7;{const f=ct(s);e.vx=f.x*10.5,e.vz=f.z*10.5}h("leap",e,.8,1.6);break;case"6R":for(let f=0;f<4;f++)u("erupt",s+f*Math.PI/2,2,5,2.5,.15,1.9,.34,!1);break;case"7Q":c("hawk",.6,17,42);break;case"7E":h("smoke",t,3.8,9.5);break;case"7R":h("flock",t,5.5,3.2);break;case"8Q":Tt(i,e,"wave",d(gi(e,s,1)),1.9,18/15,r,o,15);break;case"8E":{const f=ct(s);e.vx=f.x*25,e.vz=f.z*25,e.t.rush=.36,h("surge",e,1.7,.36);break}case"8R":Tt(i,e,"tide",d(gi(e,s,2)),3.4,30/13,r,o,13);break;case"9Q":c("flare",.2,22,15).vy=3;break;case"9E":for(const f of i.ps)!f.dead&&f.team===e.team&&Ee(e,f)<8&&(f.shield=Math.max(f.shield,60),f.t.shield=6,e.st.heal+=20,i.emit("aegis",f));h("corona",e,8,.8);break;case"9R":h("sunfall",t,4.6,4.6);break;case"10Q":{const f=i.fx.filter(g=>g.owner===e.id&&g.kind==="seal");f.length>1&&(f[0].life=0),h("seal",t,2.2,60).hp=30;break}case"10E":{const f={x:e.x,y:e.y,z:e.z};let g=t;for(let y=0;y<12&&Bn(g.x,g.y,g.z,i.fx,.45);y++){const _=1-(y+1)/12;g={x:e.x+(t.x-e.x)*_,y:t.y,z:e.z+(t.z-e.z)*_},g.y=Oi(g.x,g.z,Math.max(t.y,e.y)+.3,i.fx)}h("glyph",f,1.4,.8),Bn(g.x,g.y,g.z,i.fx,.42)||(e.x=g.x,e.y=g.y,e.z=g.z,e.vy=0,e.ground=!1),h("glyph",e,1.4,.8),i.emit("blink",e);break}case"10R":h("bagua",t,6.5,5);break;case"11Q":{const f=ct(s);e.vx=f.x*23,e.vz=f.z*23,e.t.rush=.5,h("charge",e,1.6,.5);break}case"11E":h("howl",e,9,.8);for(const f of i.ps)!f.dead&&Ee(e,f)<9&&Math.abs(f.y-e.y)<3&&(f.team===e.team?(f.t.speed=5,f.t.buff=5):Ps(e,f,i.fx)&&(f.t.slow=1.8));break;case"11R":for(const f of[-1,0,1]){const g=Tt(i,e,"wolf",d(gi(e,s+f*.6,1.4)),.9,4.5,r,o,12,s+f*.4);g.stage=f+1}break;case"12Q":h("bramble",t,3.6,10);break;case"12E":e.t.cloak=6,h("glade",e,1.6,.8);break;case"12R":u("roots",s,3,13,2.5,.07,1.7,.42,!0);break;case"0Q":h("whip",e,6.4,.24);break;case"0E":c("ring",.55,24,70,r,!0);break;case"0R":for(let f=0;f<2;f++)c("moon",1.5,32,46,r/2,!f,s+(f?-.04:.04),a,f*.24).stage=f;break;case"1Q":h("swords",e,3.4,2.6);break;case"1E":Object.assign(Tt(i,e,"ram",d(gi(e,s,1)),2.1,24/17,r,o,17),{});break;case"1R":for(const f of[-1,1])h("quake",d(gi(e,s,f*4.6)),4.7,.38);break;case"2Q":{for(const g of i.fx)g.owner===e.id&&g.kind==="tower"&&(g.life=0);const f=d(gi(e,s,1.5));h("tower",Bn(f.x,f.y,f.z,i.fx,.4,1,.3)?{...e}:f,.7,30).hp=120;break}case"2E":h("barrel",t,.6,1.2).hp=35;break;case"2R":for(let f=0;f<3;f++)c("dragon",.7,62,75,40,!f,s,a,f*.22).stage=f;break;case"3Q":h("spike",e,5.4,.2);for(let f=-2;f<=2;f++){const g=d(gi(e,s+f*.36,3.1));!Bn(g.x,g.y,g.z,i.fx,.5,2,.5)&&!i.ps.some(y=>!y.dead&&xt(y,g)<1.2)&&h("wall",g,.6,5.5)}break;case"3E":Tt(i,e,"meteor",d(gi(e,s,1)),.95,34/17,r,o,17);break;case"3R":h("spikes",t,5.4,2.6);break;case"4Q":h("net",t,4.2,2.2);break;case"4E":for(let f=0;f<3;f++)c(f===2?"chime":"sound",1+f*.45,26,34,[15,20,30][f],o,s,a,f*.24).stage=f;break;case"4R":h("void",t,1,3.5);break;case"5Q":h("flag",e,6,5);break;case"5E":h("sanctum",t,5.4,4.5);break;case"5R":h("stasis",t,5.4,3.5)}}const Wm=["wave","tide","ram","moon","dragon","sound","chime"];function lp(i,e,t,n,s,a){e.hp-=s,a&&e.kind==="tower"&&$n(i,n,t,14,!1,"thorn"),e.hp<=0&&(e.life=0)}function Xm(i,e,t,n){const s=gi(t,t.yaw,t.speed*n);if(t.kind==="ram")for(const r of i.fx)r.kind==="wall"&&Ee(r,s)<2.7&&(r.life=0);if(Bn(s.x,t.y,s.z,i.fx,.35,.9,.65))return!1;const a=Oi(s.x,s.z,t.y,i.fx,.65);return t.x=s.x,t.z=s.z,t.y=Math.max(a,t.y-9*n),!0}function $m(i,e,t,n){const s=["ram","meteor","wave","tide","wolf"].includes(t.kind),a=s?1:Math.max(1,Math.ceil(t.speed*n/.7)),r=n/a;for(let o=0;o<a&&t.life>0;o++){if(t.kind==="wolf"&&t.period<=0){const l=Cs(t,i.ps.filter(c=>!c.dead&&c.team!==e.team&&!c.t.cloak&&Ee(c,t)<30));if(t.period=.1,l){const c=rp(t,l)-t.yaw,h=Math.atan2(Math.sin(c),Math.cos(c));t.yaw+=Math.max(-.5,Math.min(.5,h))}}if(t.kind==="hawk"&&t.period<=0){t.period=.2;for(const l of i.ps)!l.dead&&l.team!==e.team&&xt(l,t)<12&&fn(t,Ni(l),i.fx)&&(l.t.mark||i.emit("mark",e,l),l.t.mark=4,l.t.cloak=0)}if(s)Xm(i,e,t,r)||(t.kind==="wolf"?t.yaw+=.7:t.life=0);else{const l=ct(t.yaw,t.pitch),c={x:l.x*t.speed,y:l.y*t.speed+t.vy,z:l.z*t.speed},h=Math.hypot(c.x,c.y,c.z);t.kind==="basic"&&e.a===3||t.kind==="flare"?t.vy-=11*r:t.kind==="basic"&&e.a===12&&(t.vy-=4*r);const d=fa(t,{x:c.x/h,y:c.y/h,z:c.z/h},h*r,i.fx);if(t.x+=c.x/h*d.t,t.y+=c.y/h*d.t,t.z+=c.z/h*d.t,d.hit){if(t.kind==="ring"&&t.stage++<5){const u=2*(l.x*d.n.x+l.y*d.n.y+l.z*d.n.z),f={x:l.x-u*d.n.x,y:l.y-u*d.n.y,z:l.z-u*d.n.z};t.yaw=Math.atan2(f.x,-f.z),t.pitch=Math.asin(Math.max(-1,Math.min(1,f.y))),t.damage*=1.2,t.hits=[],t.x+=d.n.x*.05,t.y+=d.n.y*.05,t.z+=d.n.z*.05,i.emit("ricochet",e,e,0,t.kind,t);continue}t.life=0,i.emit("impact",e,e,0,t.kind,t)}}qm(i,e,t)}if(t.kind==="meteor"&&t.period<=0&&t.life>0&&(Tt(i,e,"fire",t,1,1.4,5),t.period=.13),t.life<=0){if(t.kind==="flare"){i.emit("flash",e,e,0,"Q",t),Tt(i,e,"dazzle",t,3,.3);for(const o of i.ps){if(o.dead||o.a===9||o.team===e.team&&o!==e)continue;const l=xt(Tn(o),t),c=ct(o.yaw,o.pitch),h=Tn(o),d=((t.x-h.x)*c.x+(t.y-h.y)*c.y+(t.z-h.z)*c.z)/(l||1);l<28&&d>.2&&fn(h,{...t,y:t.y+.05},i.fx)&&(o.t.blind=1.9*(1-l/60),o!==e&&(o.assist[e.id]=i.tick,i.emit("blinded",e,o)))}}if(t.kind==="meteor")for(const o of[-.65,0,.65])Tt(i,e,"shard",{...t,y:t.y+.7},.35,.6,16,!0,15,t.yaw+Math.PI+o);t.kind==="basic"&&e.a===3&&Tt(i,e,"splash",t,2.6,.14,27,!1).hits.push(...t.hits)}}function qm(i,e,t){if(t.kind==="hawk"||t.kind==="flare")return;const n=["ram","meteor","wave","tide","wolf"].includes(t.kind),s=n?{...t,y:t.y+.8}:t;for(const a of i.fx){const r=i.ps[a.owner];if(!(a.life<=0||a===t||r.team===e.team)){if(["swords","void"].includes(a.kind)&&xt(s,{...a,y:a.y+1.1})<a.r){if(a.kind==="swords"&&t.kind!=="reflect"){const o=Ni(e);Tt(i,r,"reflect",s,.4,1.6,26,!0,34,mt(s,o),0,Rs(s,o)),i.emit("ricochet",r,r,0,"reflect",s)}t.life=0;return}if(a.hp>0&&xt(s,{...a,y:a.y+.7})<a.r+t.r+.2){lp(i,a,e,r,t.damage,!1),t.life=0,i.emit("impact",e,e,0,t.kind,s);return}}}for(const a of i.ps){if(a.dead||a.team===e.team||t.hits.includes(a.id)||Zf(a,s)>t.r+.4)continue;const r=$n(i,e,a,t.damage,t.b,t.kind,t.kind==="basic"&&e.a!==3&&s.y>a.y+1.42);if(t.hits.push(a.id),t.kind==="bolt"||t.kind==="dragon"&&t.stage===2){const o=Tt(i,e,"blast",a,2.2,.14,t.kind==="bolt"?7:30);(!r||t.kind==="bolt")&&o.hits.push(a.id)}if(t.kind==="ring"&&r&&t.stage++<5){const o=Cs(t,i.ps.filter(l=>!l.dead&&l.team!==e.team&&l!==a&&Ee(l,t)<16));o?(t.yaw=mt(t,o),t.pitch=Rs(t,Ni(o))):t.yaw+=Math.PI,t.damage*=1.2,t.hits=[a.id];break}if(!Wm.includes(t.kind)){t.life=0;break}}}const Bd=(i,e,t=2.5)=>Ee(i,e)<=i.r&&e.y>i.y-1.5&&e.y<i.y+t;function Ym(i,e){for(const t of[...i.fx]){if(t.life<=0)continue;if(t.wait>0){if(t.wait-=e,t.wait<=0&&t.speed){const o=i.ps[t.owner];o.dead?t.life=0:(Object.assign(t,Tn(o)),t.y-=.08,t.yaw=o.yaw,t.pitch=o.pitch,i.emit("shot",o,o,t.stage,t.kind))}continue}const n=i.ps[t.owner],s=t.kind;if(t.life-=e,t.time+=e,t.period-=e,s.startsWith("cast")){if(n.dead||n.t.mute||n.t.air){t.life=0;continue}n.a+s.slice(-1)in is||(t.x=n.x,t.y=n.y,t.z=n.z,t.yaw=n.yaw),t.life<=0&&(Vm(i,n,t),i.emit("release",n,n,t.stage,s.slice(-1)));continue}if(t.speed){$m(i,n,t,e);continue}if(s==="wall"||s==="gate"||s==="smoke"||s==="dazzle"||s==="glyph")continue;if(["corona","howl","glade","leap","surge","charge"].includes(s)){if(n.dead){t.life=0;continue}t.x=n.x,t.y=n.y,t.z=n.z}if(s==="corona"||s==="howl"||s==="glade")continue;if(s==="leap"){n.ground&&t.time>.15&&(t.life=0,n.t.rush=0,n.vx=n.vz=0,Tt(i,n,"slam",n,4.4,.2,t.damage),i.emit("slam",n));continue}if(s==="seal"){const o=t.time>.8&&i.ps.find(l=>!l.dead&&l.team!==n.team&&!l.t.dodge&&Bd(t,l)&&Ee(t,l)<t.r);if(o){t.life=0;const l=Tt(i,n,"snare",t,3,1.7);l.hits=[o.id],$n(i,n,o,t.damage,!1,"seal"),o.t.mark=3,o.t.root=1.5,i.emit("snare",n,o)}continue}if(s==="flag"||s==="swords"){if(n.dead){t.life=0;continue}t.x=n.x,t.y=n.y,t.z=n.z}if(s==="swords")continue;if(s==="tower"){const o={...t,y:t.y+1.3},l=Cs(t,i.ps.filter(c=>!c.dead&&c.team!==n.team&&xt(c,t)<20&&fn(o,Ni(c),i.fx)));if(l&&t.period<=0){for(let c=0;c<3;c++)Tt(i,n,"bolt",o,.22,.8,13,!0,30,mt(t,l),.02+c*.13,Rs(o,Ni(l))).hits=[];t.yaw=mt(t,l),t.period=2.4}continue}if(s==="barrel"){if(t.life<=0){Tt(i,n,"blast",t,4,.16,65),Tt(i,n,"fire",t,3.6,3,12),i.emit("boom",n,n,0,s,t);for(const o of i.fx)o.kind==="barrel"&&o!==t&&xt(t,o)<4.2&&(o.life=Math.min(o.life,.02))}continue}if(s==="decoy"){t.life<=0&&(Tt(i,n,"decoyburst",t,3.2,.14,34),i.emit("boom",n,n,0,s,t));continue}if(s==="ember"&&(t.r=1+t.time*10),s==="sunfall"){const o=Cs(t,i.ps.filter(l=>!l.dead&&l.team!==n.team&&Ee(l,t)<9));if(o&&t.time>.9){const l=mt(t,o),c=Math.min(Ee(t,o),1.7*e);t.x+=Math.sin(l)*c,t.z-=Math.cos(l)*c}}s==="ember"&&t.life<=0&&Tt(i,n,"fire",t,2.6,2.4,10),s==="void"&&(t.r=1.1+t.time*1.45),s==="spikes"&&(t.r=t.stage%2?3.2:5.4-t.time*.57);const a=t.period<=0;a&&(t.period={fire:.5,spikes:.5,flock:.4,sunfall:.45,bramble:.5}[s]??1,t.stage+=["basic","whip","quake","spike","erupt","roots"].includes(s)?0:1);const r=s==="basic"||s==="whip"||s==="spike";if(r&&(t.x=n.x,t.y=n.y,t.z=n.z,a))for(const o of i.fx)o.hp>0&&i.ps[o.owner].team!==n.team&&xt(o,t)<t.r&&lp(i,o,n,i.ps[o.owner],t.damage,!0);for(const o of i.ps){if(o.dead||!Bd(t,o,s==="void"?5:s==="basic"?3:2.6))continue;const l=o.team===n.team;if(s==="flag"){l?(a&&Ts(i,o,20,n),o.t.buff=.15):o.t.weak=.15;continue}if(s==="stasis"){t.life<=0&&(l?Ts(i,o,t.damage*.55,n):$n(i,n,o,t.damage*.7,!1,s));continue}if(!l){if(s==="snare"){o.t.slow=.2,t.hits.includes(o.id)||(t.hits.push(o.id),o.t.root=Math.max(o.t.root,.7));continue}if(s==="flock"){o.t.slow=.2,o.t.mark=1,a&&$n(i,n,o,t.damage/8,!1,s);continue}if(s==="bagua"){o.t.seal=.15,a&&$n(i,n,o,t.damage/5,!1,s);continue}if(s==="sunfall"){a&&t.time>.9&&$n(i,n,o,t.damage/8,!1,s);continue}if(s==="bramble"){o.t.slow=.2,a&&o.y-t.y<.9&&$n(i,n,o,t.damage/10,!1,s);continue}if(s==="sanctum"){o.t.slow=.2,a&&pa(i,o,t,1.7);continue}if(s==="void"){o.t.jam=.06,pa(i,o,t,-e*2.4),t.life<=0&&$n(i,n,o,t.damage*Math.max(.5,1-Ee(t,o)/t.r*.5),!1,s);continue}if(s==="fire"||s==="spikes"){a&&o.y-t.y<.9&&(s==="fire"||t.stage<=5)&&$n(i,n,o,s==="fire"?t.damage:t.damage/5,!1,s);continue}if(s==="net"&&t.hits.includes(o.id)){pa(i,o,t,-e*2.2),o.t.slow=.12;continue}if(!(t.hits.includes(o.id)||t.hits.includes(-10-o.id))){if(r){const c={x:n.x,y:n.y+Qf,z:n.z},h=ct(n.yaw,s==="basic"?n.pitch:0),d={x:o.x,y:Math.max(o.y+.4,Math.min(o.y+1.6,c.y+h.y*Ee(c,o))),z:o.z},u=xt(c,d)||1,f=((d.x-c.x)*h.x+(d.y-c.y)*h.y+(d.z-c.z)*h.z)/u;if(s!=="whip"&&Ee(c,o)>.6&&f<(s==="basic"?.5:.2)||s==="basic"&&u>t.r+.4)continue;if(s==="whip"){const g=mt(t,o)-n.yaw;if(Math.min(Math.abs(Math.sin(g)),Math.abs(Math.cos(g)))*Ee(t,o)>1.25)continue}if(!Ps(n,o,i.fx))continue}else{if(s==="ember"&&(Ee(t,o)<t.r-1.6||!fn({...t,y:t.y+.9},Ni(o),i.fx)))continue;if(["slam","blast","splash","riposte","decoyburst"].includes(s)&&!fn({...t,y:t.y+.6},Ni(o),i.fx)&&Ee(t,o)>.8)continue}t.hits.push($n(i,n,o,t.damage,t.b,s==="decoyburst"?"decoy":s)?o.id:-10-o.id),s==="charge"&&(n.t.rush=0,n.vx*=.2,n.vz*=.2,t.life=Math.min(t.life,.08))}}}}i.fx=i.fx.filter(t=>t.life>0)}const Km=()=>({st:"",by:-1,x:0,y:0,z:0,t:0,site:-1,half:0,plan:0,loss:[0,0],won:-1,why:"",ace:-1}),cp=17;function Qm(i){const e=i.core,t=i.r;if(Do(t.map),i.attack=Math.floor(i.leg/t.swap)%2,i.leg%t.swap===0){e.loss=[0,0];for(const s of i.ps)s.gold=t.gold,s.weapon=s.armor=s.load=0,s.dead=-1}if(i.scores[0]===t.win-1&&i.scores[1]===t.win-1)for(const s of i.ps)s.gold=ua.last;Object.assign(e,{st:"carry",t:0,site:-1,half:0,won:-1,why:"",ace:-1,plan:Math.floor(i.rand()*2)});for(const s of i.ps)s.dead&&(s.weapon=s.armor=s.load=0);i.ps.forEach(s=>i.respawn(s,!0));const n=i.ps.filter(s=>s.team===i.attack);e.by=(n.find(s=>!s.bot)&&n.length>1?n[Math.floor(i.rand()*n.length)]:n[0]).id;for(const s of gh)Tt(i,i.ps[0],"gate",{x:(s.x0+s.x1)/2,y:0,z:(s.z0+s.z1)/2},(s.x1-s.x0)/2,999).vy=(s.z1-s.z0)/2;for(const s of i.ps)s.bot&&Zm(i,s)}const zo=(i,e)=>e===4?G0[i.a]:Co[e].cost;function hp(i,e){return e<2?i.weapon>e:e<4?i.armor>=zf[e-1]:i.load>=2}function xi(i,e,t){return i.phase!=="prep"||!Co[t]||hp(e,t)||e.gold<zo(e,t)?!1:(e.gold-=zo(e,t),t<2?e.weapon=t+1:t<4?e.armor=zf[t-1]:e.load++,!0)}function Zm(i,e){const t=i.leg%i.r.swap===0,n=i.ps.filter(r=>r.team===e.team),s=n.reduce((r,o)=>r+o.gold,0)/n.length,a=i.leg%i.r.swap===i.r.swap-1||i.scores[1-e.team]===i.r.win-1;if(t){xi(i,e,e.id%4<2?2:4),xi(i,e,4);return}if(s<2600&&!a){e.gold>2800&&xi(i,e,2);return}e.gold>=4100&&xi(i,e,1),xi(i,e,3),xi(i,e,0),xi(i,e,2),xi(i,e,4),xi(i,e,4)}function Jm(i,e,t,n){const s=i.core,a=xt(e,s)<2;s.st==="drop"&&e.team===i.attack&&a&&(s.st="carry",s.by=e.id,i.emit("loot",e));const r=s.st==="carry"&&s.by===e.id&&ii(e)>=0,o=s.st==="live"&&e.team!==i.attack&&a;if(!t.use||!r&&!o||!e.ground||e.t.air||e.t.mute)return e.bar=0,e.use=!1,!1;if(e.bar||(i.emit(r?"planting":"defusing",e),o&&(e.bar=s.half)),e.use=!0,e.bar+=n,e.t.cloak=0,e.t.combat=i.r.combat,o&&e.bar>i.r.defuse/2&&(s.half=i.r.defuse/2),r&&e.bar>=i.r.plant){Object.assign(s,{st:"live",x:e.x,y:e.y,z:e.z,t:i.r.fuse,site:ii(e),by:e.id}),i.time=i.r.fuse,e.bar=0,e.st.plant++,e.orb++;for(const l of i.ps)l.team===e.team&&(l.gold=Math.min(ua.cap,l.gold+ua.plant));i.emit("plant",e)}else o&&e.bar>=i.r.defuse&&(s.st="off",e.bar=0,e.st.defuse++,e.orb++,i.emit("defuse",e),ia(i,e.team,"核心已拆除"));return!0}function ia(i,e,t){const n=i.core,s=i.r;if(n.won>=0)return;n.won=e,n.why=t,i.scores[e]++,n.loss[e]=0;const a=Math.min(2,n.loss[1-e]++),r=i.legs.reduce((l,c)=>[l[0]+c.k[0],l[1]+c.k[1]],[0,0]),o=[0,1].map(l=>i.ps.reduce((c,h)=>c+(h.team===l?h.kills:0),0)-r[l]);for(const l of i.ps)l.gold=Math.min(ua.cap,l.gold+(l.team===e?ua.win:ua.loss[a])),l.score=Math.round(l.kills*180+l.st.assist*60+l.st.dmg*.6+(l.st.plant+l.st.defuse)*120),!l.dead&&l.team===e&&l.st.save++;i.legs.push({s:[e===0?1:0,e===1?1:0],k:o,t:Math.round(s.duration-Math.max(0,n.st==="carry"||n.st==="drop"?i.time:0)),a:i.attack,why:t}),i.phase=i.scores[e]>=s.win?"end":"break",i.time=s.break;for(const l of i.ps)l.bar=0;i.emit("over",i.ps[0])}function jm(i,e){const t=i.core,n=i.ps.filter(a=>a.team===i.attack&&!a.dead),s=i.ps.filter(a=>a.team!==i.attack&&!a.dead);if(t.st==="carry"){const a=i.ps[t.by];a.dead?(Object.assign(t,{st:"drop",x:a.x,y:a.y,z:a.z,by:-1}),i.emit("drop",a)):(t.x=a.x,t.y=a.y,t.z=a.z)}if(t.st==="live"){if(t.t-=e,i.time=t.t,t.t<=0){t.st="boom",i.emit("coreboom",i.ps[t.by<0?0:t.by],void 0,0,"",t);for(const a of i.ps)!a.dead&&Ee(a,t)<cp&&(Ee(a,t)<7||fn({...t,y:t.y+1.4},Ni(a),[]))&&(a.hp=0,a.dead=-1,a.st.deaths++,a.deaths++,a.weapon=a.armor=0);return ia(i,i.attack,"核心引爆")}s.length||ia(i,i.attack,"全數殲滅");return}n.length?s.length?i.time<=0&&ia(i,1-i.attack,"時間結束"):ia(i,i.attack,"全數殲滅"):ia(i,1-i.attack,"全數殲滅")}const yh=(i,e,t)=>i.r.core&&(t==="Q"&&e.load<=0||t==="R"&&e.orb<fo[e.a]),Hd=new WeakMap;function bh(i){let e=Hd.get(i);return(!e||e.leg!==i.leg)&&Hd.set(i,e={leg:i.leg,go:!1,turn:!1,seen:[new Map,new Map],spot:new Map,post:new Map}),e}const eg=(i,e,t)=>{bh(i).seen[e].set(t.id,{v:{x:t.x,y:t.y,z:t.z},t:i.tick})},yl=[[{x:29.4,y:0,z:6.4},{x:25.6,y:0,z:8},{x:30.6,y:0,z:4.6},{x:.5,y:0,z:4},{x:-2,y:0,z:1.5}],[{x:-21,y:0,z:6},{x:-26,y:0,z:7.4},{x:-23,y:0,z:4.4},{x:-.5,y:0,z:4},{x:2,y:0,z:2.6}]],Cr=[[{x:25.8,y:0,z:-10.4},{x:21,y:0,z:-13},{x:28.6,y:0,z:-9}],[{x:-25,y:0,z:-9},{x:-21,y:0,z:-11.6},{x:-28.4,y:0,z:-9.6}]],tg=[[{x:19.4,y:0,z:-18.4},{x:31,y:0,z:-17},{x:15.4,y:0,z:-10.4}],[{x:-19.6,y:0,z:-17.4},{x:-31,y:0,z:-17},{x:-14.6,y:0,z:-7.4}]];function ng(i,e){const t=bh(i),n=dp(i,e,void 0),s=Math.floor(e.id/2),a=i.r.prep>8?1.2+(s*7+i.leg*3)%5*1.1:0;let r=t.post.get(e.id);if(!r){const o=[{x:e.x,y:e.y,z:e.z},...Mh(e,n.goal,160)],l=o.findIndex(h=>gh.some(d=>h.x>d.x0-.8&&h.x<d.x1+.8&&h.z>d.z0-.8&&h.z<d.z1+.8)),c=[...t.post.values()];if(l<0)r={x:n.goal.x,y:n.goal.y,z:n.goal.z};else{r=o[0];for(let h=Math.max(0,l-3-s%2);h>0;h--)if(c.every(d=>Ee(d,o[h])>1.7)){r=o[h];break}}t.post.set(e.id,r)}return{goal:r,plan:"備戰",face:n.face??n.goal,stop:.6,hold:Ee(e,r)<.8||i.r.prep-i.time<a,pace:.62}}function dp(i,e,t){const n=i.core,s=bh(i),a=e.team===i.attack,r=i.ps.filter(m=>m.team===e.team),o=r.filter(m=>!m.dead),l=r.indexOf(e),c=[...s.seen[e.team].entries()].filter(([m,M])=>!i.ps[m].dead&&i.tick-M.t<420).map(([,m])=>m.v),h=(m,M=0)=>{const x=na.filter(E=>E.tag===m),b=o.filter(E=>E!==e).map(E=>s.spot.get(E.id));let R=s.spot.get(e.id);if(R===void 0||na[R].tag!==m){const E=x.filter(z=>!b.includes(na.indexOf(z))),C=E[(l*5+i.leg*3+M)%E.length]??x[0];R=na.indexOf(C),s.spot.set(e.id,R)}return na[R]},d=(m,M)=>({goal:m,plan:M,face:{x:m.lx,y:m.y,z:m.lz},hold:Ee(e,m)<1.2,stop:.5});if(a){const m=n.st==="live"?n.site:n.plan,M="ab"[m];if(n.st==="live"){if(i.ps.some(V=>!V.dead&&V.team!==e.team&&V.bar>0)&&Ee(e,n)>3)return{goal:n,plan:"阻止拆除",face:n,stop:2.5};const k=h(M);return{...d(k,"守住核心"),face:n}}if(n.st==="drop"&&o.reduce((V,Y)=>vi(Y,n)<vi(V,n)?Y:V)===e)return{goal:n,plan:"拾回核心",stop:.3};const x=o.indexOf(e),b=yl[m][n.by===e.id?1:(x+(m?1:0))%Math.min(5,Math.max(3,o.length))],R=o.filter(k=>k.bot),E=R.filter(k=>i.time<i.r.duration-6&&Ee(k,yl[m][0])<12).length,C=o.find(k=>!k.bot);if(!s.go&&i.phase==="play"&&(i.time<i.r.duration-26||E>=Math.ceil(R.length*.6)||C&&ii(C)>=0)&&(s.go=!0),!s.turn&&s.go&&n.st==="carry"&&o.length<=3&&i.time>42&&c.filter(k=>ii(k)===m).length>=2&&i.rand()<.02&&(s.turn=!0,s.go=!1,n.plan=1-m,s.spot.clear()),!s.go)return{goal:b,plan:"集結",face:{x:Cr[m][0].x,y:0,z:Cr[m][0].z},hold:Ee(e,b)<1,stop:.6};if(n.by===e.id){const k=Cr[m][i.leg%3],V=ii(e)===m;return{goal:k,plan:"安裝",stop:.4,use:V&&(Ee(e,k)<.9||i.time<9&&ii(e)>=0)&&(!t||e.bar>2)}}const z=e.a===7&&!e.cd.E?{k:"E",v:tg[m][i.leg%3]}:e.a===9&&!e.cd.Q&&e.load>0&&Ee(e,yl[m][2])<7?{k:"Q",v:{...Cr[m][0],y:3}}:void 0,L=c.filter(k=>Ee(k,e)<16).sort((k,V)=>Ee(k,e)-Ee(V,e))[0];return L&&!t&&x%2===0?{goal:L,plan:"清點",toss:z}:{...d(h(M),"推進"),toss:z}}if(n.st==="live"){const m=o.reduce((E,C)=>vi(C,n)<vi(E,n)?C:E),M=o.filter(E=>vi(E,n)<17).length,x=M>=o.length||n.t<21,b=o.find(E=>E.bar>0);if(!x){const E=h("AB"[n.site]);return Ee(e,E)<14&&vi(e,n)<17?{goal:e,plan:"集結回防",face:n,hold:!0}:{goal:n,plan:"回防"}}if(m===e&&!b||b===e)return{goal:n,plan:"拆除",stop:.9,use:xt(e,n)<1.6&&(!t||e.bar>4.2||n.t<i.r.defuse+1.5),face:c[0]};const R=c.sort((E,C)=>Ee(E,e)-Ee(C,e))[0];return R&&Ee(R,n)<24?{goal:R,plan:"清點"}:{goal:Ee(e,n)>6?n:e,plan:"掩護拆除",face:c[0]??n,hold:Ee(e,n)<=6}}const u=["A","B","M","B","A"],f=["A","B","M"],g=(o.length>3?u:f)[(o.indexOf(e)+i.leg)%(o.length>3?5:3)],y=[0,1].map(m=>c.filter(M=>Ee(M,{x:(zi[m].x0+zi[m].x1)/2,z:(zi[m].z0+zi[m].z1)/2})<21).length+(n.st==="carry"&&ii(i.ps[n.by])===m&&c.length?1:0)),_=y[0]>=2&&y[0]>y[1]?"A":y[1]>=2&&y[1]>y[0]?"B":g==="M"&&y[0]!==y[1]&&Math.max(...y)>=1?y[0]>y[1]?"A":"B":"",p=o.indexOf(e)===(i.leg+1)%o.length,v=_&&!(p&&g!==_&&g!=="M")?_:g,S=h(v),w=i.phase==="play"&&[10,12].includes(e.a)&&!e.cd.Q&&e.load>0&&Ee(e,S)<2.5&&i.time>60?{k:"Q",v:{x:e.x+(S.lx-e.x)*.55,y:0,z:e.z+(S.lz-e.z)*.55}}:void 0;return{...d(S,v===_?"回防":"架點"),toss:w}}const ig=(i,e)=>i.ps.filter(t=>!t.dead&&t.team!==e.team&&t.a!==7&&!t.t.cloak&&Math.hypot(t.vx,t.vz)>4&&Ee(e,t)<13).sort((t,n)=>Ee(t,e)-Ee(n,e))[0],bl=new WeakMap,Gd=new WeakMap;function sg(i,e){const t=Gd.get(e);return Gd.set(e,{x:i.x,y:i.y,z:i.z}),!!t&&Ee(t,i)<.012}const Sl=new Map;function ag(i){const e=ss(i)+(li==="arena"?0:1e6);if(!Sl.has(e)){let t,n=-1e9;const s={...i,y:i.y+1.2};for(let a=0;a<Dn.length;a+=3){const r=Dn[a],o=Ee(r,i);if(r.y<i.y+2.8||o<7||o>34)continue;const l=-Math.abs(o-18);l>n&&fn(Tn(r),s)&&(n=l,t=r)}Sl.set(e,t)}return Sl.get(e)}function Vd(i,e,t){let n,s=11;const a=Tn(e);for(let r=0;r<26;r++){const o=r*2.4,l=1.6+r*.24,c=ss({x:i.x+Math.cos(o)*l,y:i.y,z:i.z+Math.sin(o)*l});if(c<0)continue;const h=Dn[c],d=Ee(i,h)+Math.abs(h.y-i.y)*2;d<s&&!fn(a,Ni(h),t.fx)&&Ee(h,e)>4&&(s=d,n=h)}return n}const rg=(i,e)=>e?{...i,react:i.react*.87,sway:i.sway*.91,duty:Math.min(.9,i.duty+.05)}:i;function Wd(i,e){let t=bl.get(e);(!t||t.leg!==i.leg||Math.abs(On(t.yaw-e.yaw))>2.4)&&bl.set(e,t={yaw:e.yaw,pitch:0,seen:0,foe:-1,think:e.id%5,hide:0,side:e.id%2?1:-1,plan:"",leg:i.leg,wait:0,stall:0,look:e.id%5,view:[],cast:1,rest:0,drift:0,off:0,toss:0,noise:0});const n=i.ps.find(C=>!C.bot),s=rg(_a[n&&n.team===e.team?1:i.r.ai]??_a[1],i.r.core&&i.r.ai>0),a=1/i.r.hz,r=i.ps.filter(C=>!C.dead&&C.team!==e.team),o=e.team===i.attack,l=ls[i.exit],c=i.r.core,h=hn[e.a],d=!h.speed;if(--t.look<=0&&(t.look=5,t.view=e.t.blind>.3?[]:r.filter(C=>{const z=xt(e,C);return z>60||C.t.cloak&&z>5||c&&z>4&&!C.t.mark&&i.tick-(e.assist[C.id]??-999)>50&&Math.cos(mt(e,C)-e.yaw)<.42?!1:Ps(e,C,i.fx)}),c))for(const C of t.view)eg(i,e.team,C);const f=t.view.filter(C=>!C.dead).reduce((C,z)=>{const L=k=>xt(e,k)-(k.bag?14:0)-(k.hp<k.max*.35?5:0);return!C||L(z)<L(C)?z:C},void 0);f&&f.id===t.foe?t.seen+=a:(t.seen=0,t.foe=(f==null?void 0:f.id)??-1),t.hide=Math.max(0,t.hide-a),t.wait=Math.max(0,t.wait-a);const g=f?xt(e,f):99,y=e.hp/e.max;if(c)--t.think<=0&&(t.think=12+e.id%3,t.order=i.phase==="prep"?ng(i,e):dp(i,e,f),t.goal=t.order.goal,t.plan=t.order.plan,i.phase==="play"&&f&&i.rand()<s.cover&&y<.5&&!t.hide&&!t.wait&&e.cd.A>.25&&!t.order.use&&(t.cover=Vd(e,f,i),t.cover&&(t.hide=1.1,t.wait=5)),i.rand()<.3&&(t.side*=-1),f?t.lost={x:f.x,y:f.y,z:f.z}:i.rand()<.08&&(t.lost=void 0));else if(--t.think<=0){t.think=12+e.id%3;const C=i.ps.find(ne=>!ne.bot&&!ne.dead&&ne.team===e.team),z=C&&!C.bag&&o&&i.time>i.r.duration-14?Cs(C,i.loot):void 0,L=i.ps.filter(ne=>ne!==e&&!ne.dead&&ne.team===e.team),k=L.find(ne=>ne.bag),V=r.find(ne=>ne.bag),Y=ne=>vi(e,ne),W=(ne,xe=Xe=>0)=>ne.reduce((Xe,Z)=>!Xe||Y(Z)-xe(Z)<Y(Xe)-xe(Xe)?Z:Xe,void 0),te=y<.5&&!e.bag||y<.25?W(i.packs.filter(ne=>!ne.cd)):void 0,q=ne=>L.some(xe=>{var Xe;return xe.bot&&((Xe=bl.get(xe))==null?void 0:Xe.goal)===ne&&Y(ne)>1}),ee=W(i.loot.filter(ne=>ne!==z&&(o||ne.drop)&&!q(ne)),ne=>ne.value/14);if(te&&Y(te)<34)t.goal=te,t.plan="治療";else if(o)if(e.bag>=350||e.bag&&(!ee||Y(ee)>16||i.time<32)||e.bag&&i.time<25)t.goal=l,t.plan="撤離";else if(k&&(!ee||Y(ee)>26)){const xe=ct(mt(k,l));t.goal={x:k.x+xe.x*3,y:k.y,z:k.z+xe.z*3},t.plan="護送"}else t.goal=ee??l,t.plan="拾取";else{const ne=ee&&Y(ee)<22?ee:void 0;if(ne)t.goal=ne,t.plan="回收";else if(V){const xe=vi(V,l)*.55>Y(V)||Ee(V,l)<10;t.goal=xe?V:l,t.plan="截擊"}else{const xe=i.loot[Math.min(i.loot.length-1,Math.floor(e.id/2)%Math.max(1,i.loot.length))]??l;t.goal=!d&&ag(xe)||xe,t.plan=d?"巡守":"架點"}}!f&&t.lost&&!e.bag&&Ee(e,t.lost)>2&&t.plan!=="拾取"?t.goal=t.lost:f||(t.lost=void 0),f&&(t.lost={x:f.x,y:f.y,z:f.z}),f&&!e.bag&&i.rand()<s.cover&&y<.55&&!t.hide&&!t.wait&&(e.cd.A>.25||e.cd.Q>1)&&(!d||g>6)&&(t.cover=Vd(e,f,i),t.cover&&(t.hide=1.3+e.id%3*.3,t.wait=5)),i.rand()<.22&&(t.side*=-1)}e.intent=t.hide?"掩護":t.plan;const _=t.goal??l,p={x:0,z:0,yaw:e.yaw,pitch:0},v=(C,z=.6)=>{if(Ee(e,C)>z||Math.abs(e.y-C.y)>1.2){const L=rp(e,C);return p.x=Math.sin(L),p.z=-Math.cos(L),L}return t.yaw};let S=t.yaw,w=0;const m=t.order;if(c&&m){if(t.hide&&t.cover)S=v(t.cover,.5);else if(f&&!m.use&&(d?g<16:g<h.range*.95)){const C=d?h.range*.62:0;if(d&&g>C+1)S=v(f);else{const z=d||e.cd.A>.12?t.side:0,L=mt(e,f)+Math.PI/2*(z||1),k=ss({x:e.x+Math.sin(L)*1.3,y:e.y,z:e.z-Math.cos(L)*1.3});z&&k>=0&&Math.abs(Dn[k].y-e.y)<.8&&fn({...e,y:e.y+.8},{...Dn[k],y:Dn[k].y+.8},i.fx)?(p.x=Math.sin(L),p.z=-Math.cos(L)):z&&(t.side*=-1)}}else!m.hold&&!(m.use&&Ee(e,_)<1.6)&&(S=v(_,m.stop??.7));if(!f){const C=ig(i,e);C&&s.react<.8&&(t.noise=1.2),t.noise=Math.max(0,t.noise-a);const z=C&&t.noise?C:t.lost&&Ee(e,t.lost)<26&&fn(Tn(e),{...t.lost,y:t.lost.y+1.2})?t.lost:m.hold?m.face:void 0;z&&(S=mt(e,z)+Math.sin(i.tick*.011+e.id*2)*.13)}if(i.phase==="prep"){t.stall=0;const C=m.pace??0;p.x*=C,p.z*=C,Math.hypot(p.x,p.z)<.05&&(S=(m.face?mt(e,m.face):t.yaw)+Math.sin(i.time*.55+e.id*1.9)*.3)}}else if(t.hide&&t.cover)S=v(t.cover,.5);else if(f&&!e.bag&&t.plan!=="治療"&&(d?g<13:g<h.range*.8&&(t.plan!=="拾取"||g<22))){const C=d?h.range*.62:Math.min(20,h.range*.4);if(g>C+1.5)S=v(f);else{const z=mt(e,f)+(g<C-3&&!d?Math.PI*.72:Math.PI/2)*t.side,L=ss({x:e.x+Math.sin(z)*1.4,y:e.y,z:e.z-Math.cos(z)*1.4});L>=0&&Math.abs(Dn[L].y-e.y)<.8&&fn({...e,y:e.y+.8},{...Dn[L],y:Dn[L].y+.8})?(p.x=Math.sin(z)*.8,p.z=-Math.cos(z)*.8):t.side*=-1}}else S=v(_,t.plan==="截擊"?1.6:.7);if(t.stall=i.phase==="play"&&Math.hypot(p.x,p.z)>.5&&!e.t.mute&&!e.t.air&&!e.t.lock&&sg(e,t)?t.stall+a:Math.max(0,t.stall-a*3),t.stall>.35){const C=Math.atan2(p.x,-p.z)+t.side*(t.stall>.8?1.5:.5);p.x=Math.sin(C),p.z=-Math.cos(C),p.jump=t.stall<.8,t.stall>1.5&&(t.stall=0,t.side*=-1)}if(f){const C=h.speed?Math.min(.7,g/h.speed):0,z=s.sway*(c&&(m!=null&&m.hold)&&!o?.86:1)*(e.a===2?1.08:1)*(.5+1/(1+t.seen*1.1))*(1+Math.min(.6,Math.hypot(f.vx,f.vz)/14)),L={x:f.x+f.vx*C*s.lead,y:f.y+1.05,z:f.z+f.vz*C*s.lead};(t.drift-=a)<=0&&(t.drift=.4+i.rand()*.6,t.off=(i.rand()+i.rand()-1)*1.1),S=mt(e,L)+(Math.sin(i.tick*.051+e.id*9)*.6+t.off)*z,w=Rs(Tn(e),L)+Math.sin(i.tick*.067+e.id*5)*z*.5+(e.a===3?g*.0017:0)}const M=c&&i.phase==="play"&&!f?m==null?void 0:m.toss:void 0;M&&fn(Tn(e),{...M.v,y:M.v.y+.3},i.fx)&&Ee(e,M.v)<(is[e.a+M.k]??20)?(S=mt(e,M.v),w=Rs(Tn(e),M.v),t.toss+=a,p.x=p.z=0):t.toss=0;const x=s.turn*a,b=On(S-t.yaw);if(t.yaw=On(t.yaw+Math.max(-x,Math.min(x,b*.24))),t.pitch+=Math.max(-x,Math.min(x,(w-t.pitch)*.2)),p.yaw=t.yaw,p.pitch=t.pitch,c){if(i.phase==="prep"||m!=null&&m.use&&(p.use=!0,e.use))return p;if(M&&t.toss>.35&&Math.abs(On(S-t.yaw))<.03&&Math.abs(w-t.pitch)<.03&&!e.t.lock)return t.toss=0,t.think=0,p.act=M.k,p;if(e.t.blind>.3)return p}if(e.bag&&!e.cd.D&&!e.t.lock&&f&&g<14)return p.act="D",p;const R=i.reach(e);if(!c&&R&&Ee(R,e)<i.r.pickup*.9)return p.act="F",p;if(t.cast=Math.max(0,t.cast-a),t.rest-=a,t.rest<-1.6*s.duty&&(t.rest=1.6*(1-s.duty)*(.6+i.rand()*.8)),!f||t.hide||t.seen<s.react*(m!=null&&m.hold?o?.8:.58:1))return p;if(!e.cd.B&&(i.tick+e.id*7)%7===0&&i.fx.some(C=>C.b&&i.ps[C.owner].team!==e.team&&xt(C,e)<(C.speed?5:4.5)&&(C.speed||C.kind.startsWith("cast"))))return i.rand()<s.block&&(p.act="B"),p;if(!e.cd.D&&i.fx.some(C=>!C.b&&C.kind.startsWith("cast")&&C.kind!=="castA"&&i.ps[C.owner].team!==e.team&&xt(C,e)<C.r+.6)&&i.rand()<s.dodge){p.act="D";const C=mt(e,f)+t.side*1.6;return p.x=Math.sin(C),p.z=-Math.cos(C),p}if(d&&g>h.range+1.2&&g<12&&!e.cd.D&&!e.t.lock&&i.rand()<.03+s.dodge*.15)return p.act="D",p;if(Math.abs(b)>.2||e.t.lock)return p;const E=t.cast?void 0:og(i,e,f,g,r,y);return E&&(t.cast=s.skill*(.7+i.rand()*.6)),!E&&t.rest>0||(p.act=E??(g<h.range+(d?0:-4)?"A":void 0)),p}function og(i,e,t,n,s,a){const r=i.ps.filter(g=>g.team===e.team&&!g.dead&&xt(g,e)<8),o=s.filter(g=>Ee(g,t)<6).length,l=t.bag>0||i.r.core&&(t.bar>0||s.length>=2)||o>1||t.hp<t.max*.55&&t.hp>45||i.time<25&&a<.7,c=ls[i.exit],h=Ee(t,c)<7,d=g=>n<is[e.a+g]&&Math.abs(t.y-e.y)<7,u=g=>!e.cd[g]&&!yh(i,e,g)&&!e.t.seal;if(u("R")&&l&&(e.a===6&&n<9||e.a===8&&n<22||e.a===11&&n<28||e.a===12&&n<32||(e.a===7||e.a===9||e.a===10)&&d("R")&&(h||o>1||i.r.core)||e.a===0&&n<22||e.a===1&&n<7||e.a===2&&n<45||e.a===3&&d("R")&&(h||o>1||t.t.slow)||e.a===4&&d("R")&&(h||o>1)||e.a===5&&n<15&&a<.75))return"R";const f=(i.tick+e.id*11)%40===0;if(u("Q")&&[t.bleed>=2&&n<5.6,n<16&&t.a>1&&f,n<18&&f,n<5,d("Q")&&(h||f),(a<.7||r.some(g=>g.hp<g.max*.6))&&n<25,n<6,n<30&&f,n<14&&f,n>6&&n<18&&f,d("Q")&&f,n>3.5&&n<11,d("Q")&&(h||f)][e.a])return"Q";if(u("E")&&[n<24&&n>4&&f,n<14&&n>3&&f,d("E")&&(h||f),n<20&&f,n<20&&f,d("E")&&(n<6||h),n>3.5&&n<9,!1,n>3&&n<9,a<.7||f&&r.length>1,a<.35&&f,n<14&&f,a<.4&&f][e.a])return"E"}class Ca{constructor(e={...zs},t=[2],n=t.length){F(this,"tick",0);F(this,"leg",0);F(this,"phase","prep");F(this,"time");F(this,"attack",0);F(this,"exit",0);F(this,"rotate",0);F(this,"spawn",0);F(this,"seed");F(this,"seq",0);F(this,"scores",[0,0]);F(this,"ps",[]);F(this,"fx",[]);F(this,"events",[]);F(this,"loot",[]);F(this,"packs",[]);F(this,"core",Km());F(this,"legs",[]);this.r=e,Do(e.map),this.packs=Xf.map(s=>({...s,cd:0})),this.time=e.prep,this.seed=e.seed;for(let s=0;s<Math.min(e.size*2,t.length+e.bots);s++)this.ps.push(zd(s,t[s]>=0?t[s]:this.draft(s),e.gold,!(t[s]>=0)||s>=n));this.reset()}draft(e){const t=this.ps.filter(s=>s.team===e%2).map(s=>s.a),n=Ue.map(s=>s.id).filter(s=>!t.includes(s));return n[Math.floor(this.rand()*n.length)]}rand(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}emit(e,t,n=t,s=0,a="",r=n){this.events.push({kind:e,id:t.id,target:n.id,x:r.x,y:r.y,z:r.z,n:s,tick:this.tick,source:a,seq:++this.seq}),this.events.length>48&&this.events.shift()}addLoot(e=!1){const t=$f.filter(r=>(!e||r.hot)&&!this.loot.some(o=>xt(r,o)<1));if(!t.length||this.loot.length>=this.r.maxLoot)return;const n=t[Math.floor(this.rand()*t.length)],s=this.rand(),a=this.r.weights;this.loot.push({x:n.x,y:n.y,z:n.z,value:this.r.tiers[n.hot?2:s<a[0]?0:s<a[1]?1:2],drop:!1})}reset(){if(this.attack=this.leg%2,this.fx=[],this.loot=[],this.phase="prep",this.time=this.r.prep,this.rotate=this.r.rotate,this.spawn=this.r.lootEvery,this.exit=Math.floor(this.rand()*4),this.r.core)return Qm(this);this.addLoot(!0);for(let e=1;e<this.r.firstLoot;e++)this.addLoot();this.packs.forEach(e=>e.cd=0),this.ps.forEach(e=>{this.respawn(e,!0),e.free=1;const t=bs.map((n,s)=>s).filter(n=>!e.mods.includes(n));e.offer=Array.from({length:Math.min(3,t.length)},()=>t.splice(Math.floor(this.rand()*t.length),1)[0]),e.bot&&this.purchase(e,Math.floor(this.rand()*3))})}purchase(e,t){const n=e.offer[t];return this.phase!=="prep"||n===void 0||n<0||e.mods.includes(n)||e.mods.length>=this.r.maxMods||!e.free&&e.gold<this.r.extra?!1:(e.free?e.free=0:e.gold-=this.r.extra,e.mods.push(n),e.offer[t]=-1,!0)}respawn(e,t=!1){const{id:n,a:s,gold:a,mods:r,offer:o,free:l,bot:c,kills:h,score:d,deaths:u,ack:f,name:g,st:y,weapon:_,armor:p,load:v,orb:S}=e,w=e.cd.R;if(Object.assign(e,zd(n,s,a,c),{mods:r,offer:o,free:l,kills:h,score:d,ack:f,name:g,st:y,weapon:_,armor:p,load:v,orb:S,deaths:t&&!this.r.core?0:u},qf[this.r.core?e.team===this.attack?0:1:n%2][Math.floor(n/2)%5]),this.r.core){e.yaw=e.team===this.attack?0:Math.PI,e.cd.R=0,e.offer=[],e.free=0;return}t||(e.cd.R=w),this.r.quick&&(e.t.safe=this.r.protection),this.r.size===1&&(e.x=0)}extractTime(e){return this.r.core?this.core.st==="live"?this.r.defuse:this.r.plant:this.r.extract*(Yn(e,"extract")?.6:1)}inExit(e){const t=ls[this.exit];return Ee(e,t)<=this.r.radius&&Math.abs(e.y-t.y)<2}objective(e,t){!e.bag||e.team!==this.attack||(this.inExit(e)?!e.t.air&&!e.t.mute&&!e.t.jam&&(e.bar+=t):Yn(e,"extract")||(e.bar=Math.max(0,e.bar-t*this.r.decay)),e.bar+1e-8>=this.extractTime(e)&&(this.scores[e.team]+=e.bag,e.score+=e.bag,e.gold+=e.bag,this.emit("bank",e,e,e.bag),e.bar=e.bag=0))}reach(e){return Cs(e,this.loot.filter(t=>(e.team===this.attack||this.r.recoverDrops&&t.drop)&&Math.abs(t.y-e.y)<1.6))}collect(e,t){const n=this.reach(e);!n||Ee(n,e)>=t*(Yn(e,"magnet")?2:1)||!fn({x:e.x,y:e.y+1.2,z:e.z},{...n,y:n.y+.7},this.fx)||(this.loot.splice(this.loot.indexOf(n),1),e.t.safe=0,e.team===this.attack?(e.bag+=n.value,e.st.loot++):(e.gold+=this.r.salvage,e.st.save++),this.emit(n.value>=350?"rare":"loot",e,e,n.value))}action(e,t,n){const s=e.t;t.act&&(!e.ttl||t.act!=="A")&&(e.buffer=t.act,e.ttl=this.r.buffer);const a=e.ttl>0?e.buffer:"";if(e.ttl=Math.max(0,e.ttl-n),(a==="D"||a==="B")&&!e.cd[a]&&s.lock<=.12&&!this.fx.some(r=>r.owner===e.id&&r.kind.startsWith("cast"))&&(s.lock=0),!(s.rush&&a!=="A")&&!(!a||s.lock||s.mute||s.air||s.dodge||s.block)){if(a==="F")this.collect(e,this.r.pickup);else{if(e.cd[a]>0||yh(this,e,a)||s.seal&&a!=="A"&&a!=="B")return;if(a==="D"){Yn(e,"decoy")&&Tt(this,e,"decoy",e,.6,.8),this.emit("dash",e),e.a===7&&(s.speed=Math.max(s.speed,1.6)),s.dodge=this.r.dodge,e.cd.D=this.r.dodgeCD;const r=ct(Math.hypot(t.x,t.z)>.1?mt({x:0,z:0},t):e.yaw);e.vx=r.x*this.r.dodgeSpeed,e.vz=r.z*this.r.dodgeSpeed,e.ground||(e.vy=Math.max(e.vy,.5))}else a==="B"?(s.block=this.r.block,e.cd.B=this.r.blockCD,s.combat=this.r.combat,this.emit("guard",e)):Gm(this,e,a)}e.ttl=0,e.buffer=""}}part(e,t){if(e!==t&&!t.dead&&Math.abs(e.y-t.y)<1.6&&Ee(e,t)<.87){const n=ct(mt(t,e)),s=.5*(.87-Ee(e,t));vh(e,n.x*s,n.z*s,this.fx)}}muster(e,t){for(const n of this.ps){const s=n.bot?Wd(this,n):e[n.id]||Dd(n.yaw);!n.bot&&s.buy!=null&&xi(this,n,s.buy);for(const a of Object.keys(n.t))n.t[a]=Math.max(0,n.t[a]-t);Fd(n,s,this.fx,this.r,t);for(const a of this.ps)this.part(n,a)}this.time<=0&&(this.fx=this.fx.filter(n=>n.kind!=="gate"),this.time=this.r.duration,this.phase="play",this.emit("start",this.ps[0]))}step(e={}){if(this.phase==="end")return;Do(this.r.map);const t=1/this.r.hz;if(this.tick++,this.time-=t,this.phase==="break"){this.time<=0&&(this.leg++,this.reset());return}if(this.phase==="prep"&&this.r.core)return this.muster(e,t);if(this.phase==="prep"){for(const n of this.ps){const s=e[n.id];(s==null?void 0:s.buy)!=null&&this.purchase(n,s.buy),s&&(n.yaw=s.yaw,n.pitch=s.pitch)}if(this.time<=0){for(const n of this.ps)n.free&&this.purchase(n,n.offer.findIndex(s=>s>=0));this.time=this.r.duration,this.phase="play",this.emit("start",this.ps[0])}return}!this.r.core&&(this.rotate-=t)<=0&&(this.exit=(this.exit+1+Math.floor(this.rand()*3))%4,this.rotate=this.r.rotate,this.emit("rotate",this.ps[0])),!this.r.core&&(this.spawn-=t)<=0&&(this.addLoot(this.rand()<.3),this.spawn=this.r.lootEvery);for(const n of this.packs)n.cd=Math.max(0,n.cd-t);for(const n of this.ps){if(n.dead){n.dead>0&&(n.cd.R=Math.max(0,n.cd.R-t),(n.dead-=t)<=0&&this.respawn(n));continue}const s=n.t;n.st.time+=t,n.st.move+=Math.hypot(n.vx,n.vz)*t;for(const r of Object.keys(s))s[r]=Math.max(0,s[r]-t);for(const r of Object.keys(n.cd))n.cd[r]=Math.max(0,n.cd[r]-t);s.shield||(n.shield=0),s.bleed||(n.bleed=0),n.st.lone=n.a===11&&!this.ps.some(r=>r!==n&&!r.dead&&r.team===n.team&&Ee(n,r)<10)?1:0,n.a===12&&!s.combat&&n.hp<n.max&&Math.hypot(n.vx,n.vz)<.5&&Ts(this,n,6*t);let a=n.bot?Wd(this,n):e[n.id]||Dd(n.yaw);this.r.core&&Jm(this,n,a,t)&&(a={...a,x:0,z:0,act:void 0,jump:!1}),Fd(n,a,this.fx,this.r,t),this.r.quick&&!n.bot&&!n.t.mute&&!n.t.air&&!n.t.dodge&&this.collect(n,this.r.magnet),this.action(n,a,t);for(const r of this.ps)this.part(n,r);for(const r of this.packs)!r.cd&&n.hp<n.max&&Zf(n,{...r,y:r.y+.6})<1.3&&(Ts(this,n,this.r.med),r.cd=this.r.medEvery,this.emit("med",n))}if(Ym(this,t),this.r.core)return jm(this,t);for(const n of this.ps)n.dead||this.objective(n,t);if(this.time<=0||this.ps.some(n=>n.team===this.attack)&&!this.ps.some(n=>n.team===this.attack&&n.dead>=0)||this.r.goal>0&&this.scores[this.attack]>=this.r.goal){this.phase=this.leg+1>=this.r.rounds*2?"end":"break";const n=this.legs.reduce((a,r)=>({s:[a.s[0]+r.s[0],a.s[1]+r.s[1]],k:[a.k[0]+r.k[0],a.k[1]+r.k[1]]}),{s:[0,0],k:[0,0]}),s=[0,1].map(a=>this.ps.reduce((r,o)=>r+(o.team===a?o.kills:0),0));this.legs.push({s:this.scores.map((a,r)=>a-n.s[r]),k:s.map((a,r)=>a-n.k[r]),t:Math.round(this.r.duration-Math.max(0,this.time))}),this.time=this.r.break,this.emit("over",this.ps[0])}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sh="188",lg=0,Xd=1,cg=2,ir=1,hg=2,Za=3,as=0,yn=1,zn=2,As=0,sr=1,No=2,$d=3,qd=4,up=5,sa=100,dg=101,ug=102,fg=103,pg=104,mg=200,fp=201,gg=202,xg=203,pp=204,wh=205,_g=206,vg=207,Mg=208,yg=209,bg=210,Sg=211,wg=212,Eg=213,Tg=214,xc=0,_c=1,vc=2,hr=3,Mc=4,yc=5,bc=6,Sc=7,Eh=0,Ag=1,Rg=2,Ui=0,Th=1,Ah=2,Rh=3,Ch=4,Ph=5,Ih=6,il=7,Yd="attached",Cg="detached",mp=300,rs=301,Is=302,po=303,mo=304,ya=1e3,yi=1001,ko=1002,It=1003,go=1004,wc=1005,sn=1006,gp=1007,os=1008,Nn=1009,xp=1010,_p=1011,dr=1012,Lh=1013,wi=1014,kn=1015,bn=1016,Dh=1017,zh=1018,ba=1020,vp=35902,Mp=35899,yp=1021,bp=1022,si=1023,Bi=1026,Di=1027,Nh=1028,kh=1029,Ls=1030,Uh=1031,Fh=1033,xo=33776,_o=33777,vo=33778,Mo=33779,Ec=35840,Tc=35841,Ac=35842,Rc=35843,Cc=36196,Pc=37492,Ic=37496,Lc=37488,Dc=37489,Uo=37490,zc=37491,Nc=37808,kc=37809,Uc=37810,Fc=37811,Oc=37812,Bc=37813,Hc=37814,Gc=37815,Vc=37816,Wc=37817,Xc=37818,$c=37819,qc=37820,Yc=37821,Kc=36492,Qc=36494,Zc=36495,Jc=36283,jc=36284,Fo=36285,eh=36286,Pg=2200,Ig=2201,Lg=2202,ur=2300,fr=2301,wl=2302,Kd=2303,oa=2400,la=2401,Oo=2402,Oh=2500,Dg=2501,zg=0,Sp=1,th=2,Ng=3200,Bo=0,kg=1,ji="",Vt="srgb",Rn="srgb-linear",Ho="linear",dt="srgb",El=7680,Ug=519,Fg=512,Og=513,Bg=514,wp=515,Hg=516,Gg=517,Ep=518,Tp=519,Ap=35044,nh=35048,Qd="300 es",ai=2e3,pr=2001;function Vg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xg(){const i=mr("canvas");return i.style.display="block",i}const Zd={};function Go(...i){const e="THREE."+i.shift();console.log(e,...i)}function Rp(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=Rp(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=Rp(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ri(...i){const e=i.join(" ");e in Zd||(Zd[e]=!0,Ne(...i))}function $g(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const qg={[xc]:xc,[vc]:bc,[Mc]:Mc,[hr]:yc,[_c]:_c,[bc]:vc,[Sc]:Sc,[yc]:hr};class cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jd=1234567;const ar=Math.PI/180,Sa=180/Math.PI;function Ei(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Bh(i,e){return(i%e+e)%e}function Yg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Kg(i,e,t){return i!==e?(t-i)/(e-i):0}function rr(i,e,t){return(1-t)*i+t*e}function Qg(i,e,t,n){return rr(i,e,1-Math.exp(-t*n))}function Zg(i,e=1){return e-Math.abs(Bh(i,e*2)-e)}function Jg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function e1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function t1(i,e){return i+Math.random()*(e-i)}function n1(i){return i*(.5-Math.random())}function i1(i){i!==void 0&&(Jd=i);let e=Jd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function s1(i){return i*ar}function a1(i){return i*Sa}function r1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function o1(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Vo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function l1(i,e,t,n,s){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),h=r((e+n)/2),d=a((e-n)/2),u=r((e-n)/2),f=a((n-e)/2),g=r((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const c1={DEG2RAD:ar,RAD2DEG:Sa,generateUUID:Ei,clamp:nt,euclideanModulo:Bh,mapLinear:Yg,inverseLerp:Kg,lerp:rr,damp:Qg,pingpong:Zg,smoothstep:Jg,smootherstep:jg,randInt:e1,randFloat:t1,randFloatSpread:n1,seededRandom:i1,degToRad:s1,radToDeg:a1,isPowerOfTwo:r1,ceilPowerOfTwo:o1,floorPowerOfTwo:Vo,setQuaternionFromProperEuler:l1,normalize:Gh,denormalize:Hh},cd=class cd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cd.prototype.isVector2=!0;let ze=cd;class Sn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=a[r+0],f=a[r+1],g=a[r+2],y=a[r+3];if(d!==y||l!==u||c!==f||h!==g){let _=l*u+c*f+h*g+d*y;_<0&&(u=-u,f=-f,g=-g,y=-y,_=-_);let p=1-o;if(_<.9995){const v=Math.acos(_),S=Math.sin(v);p=Math.sin(p*v)/S,o=Math.sin(o*v)/S,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+y*o;const v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=a[r],u=a[r+1],f=a[r+2],g=a[r+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(a/2),u=l(n/2),f=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hd=class hd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),h=2*(o*t-a*s),d=2*(a*n-r*t);return this.x=t+l*c+r*d-o*h,this.y=n+l*h+o*c-a*d,this.z=s+l*d+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hd.prototype.isVector3=!0;let D=hd;const Tl=new D,jd=new Sn,dd=class dd{constructor(e,t,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],_=s[3],p=s[6],v=s[1],S=s[4],w=s[7],m=s[2],M=s[5],x=s[8];return a[0]=r*y+o*v+l*m,a[3]=r*_+o*S+l*M,a[6]=r*p+o*w+l*x,a[1]=c*y+h*v+d*m,a[4]=c*_+h*S+d*M,a[7]=c*p+h*w+d*x,a[2]=u*y+f*v+g*m,a[5]=u*_+f*S+g*M,a[8]=u*p+f*w+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,u=o*l-h*a,f=c*a-r*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*r)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*a-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(r*t-n*a)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dd.prototype.isMatrix3=!0;let qe=dd;const Al=new qe,eu=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h1(){const i={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===dt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===dt&&(s.r=ma(s.r),s.g=ma(s.g),s.b=ma(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rn]:{primaries:e,whitePoint:n,transfer:Ho,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}const je=h1();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ma(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Fs;class d1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fs===void 0&&(Fs=mr("canvas")),Fs.width=e.width,Fs.height=e.height;const s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Fi(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let u1=0;class Vh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Rl(s[r].image)):a.push(Rl(s[r]))}else a=Rl(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function Rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?d1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let f1=0;const Cl=new D;class jt extends cs{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,n=yi,s=yi,a=sn,r=os,o=si,l=Nn,c=jt.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=Ei(),this.name="",this.source=new Vh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ya:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ya:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=mp;jt.DEFAULT_ANISOTROPY=1;const ud=class ud{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=nt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],_=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-_)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+_)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,w=(f+1)/2,m=(p+1)/2,M=(h+u)/4,x=(d+y)/4,b=(g+_)/4;return S>w&&S>m?S<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(S),s=M/n,a=x/n):w>m?w<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(w),n=M/s,a=b/s):m<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(m),n=x/a,s=b/a),this.set(n,s,a,t),this}let v=Math.sqrt((_-g)*(_-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(_-g)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ud.prototype.isVector4=!0;let ht=ud;class p1 extends cs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new jt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vh(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends p1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Cp extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class m1 extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Jo=class Jo{constructor(e,t,n,s,a,r,o,l,c,h,d,u,f,g,y,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,h,d,u,f,g,y,_)}set(e,t,n,s,a,r,o,l,c,h,d,u,f,g,y,_){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jo().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),a=1/Os.setFromMatrixColumn(e,1).length(),r=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const u=r*h,f=r*d,g=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*o,t[4]=g*o-f,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*o,t[4]=-r*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*h,t[9]=y-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,f=r*d,g=o*h,y=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,f=r*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){const u=r*l,f=r*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=r*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g1,e,x1)}lookAt(e,t,n){const s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Xi.crossVectors(n,In),Xi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Xi.crossVectors(n,In)),Xi.normalize(),Pr.crossVectors(In,Xi),s[0]=Xi.x,s[4]=Pr.x,s[8]=In.x,s[1]=Xi.y,s[5]=Pr.y,s[9]=In.y,s[2]=Xi.z,s[6]=Pr.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],_=n[10],p=n[14],v=n[3],S=n[7],w=n[11],m=n[15],M=s[0],x=s[4],b=s[8],R=s[12],E=s[1],C=s[5],z=s[9],L=s[13],k=s[2],V=s[6],Y=s[10],W=s[14],te=s[3],q=s[7],ee=s[11],ne=s[15];return a[0]=r*M+o*E+l*k+c*te,a[4]=r*x+o*C+l*V+c*q,a[8]=r*b+o*z+l*Y+c*ee,a[12]=r*R+o*L+l*W+c*ne,a[1]=h*M+d*E+u*k+f*te,a[5]=h*x+d*C+u*V+f*q,a[9]=h*b+d*z+u*Y+f*ee,a[13]=h*R+d*L+u*W+f*ne,a[2]=g*M+y*E+_*k+p*te,a[6]=g*x+y*C+_*V+p*q,a[10]=g*b+y*z+_*Y+p*ee,a[14]=g*R+y*L+_*W+p*ne,a[3]=v*M+S*E+w*k+m*te,a[7]=v*x+S*C+w*V+m*q,a[11]=v*b+S*z+w*Y+m*ee,a[15]=v*R+S*L+w*W+m*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],_=e[11],p=e[15],v=l*f-c*u,S=o*f-c*d,w=o*u-l*d,m=r*f-c*h,M=r*u-l*h,x=r*d-o*h;return t*(y*v-_*S+p*w)-n*(g*v-_*m+p*M)+s*(g*S-y*m+p*x)-a*(g*w-y*M+_*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-n*(a*h-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],_=e[14],p=e[15],v=t*o-n*r,S=t*l-s*r,w=t*c-a*r,m=n*l-s*o,M=n*c-a*o,x=s*c-a*l,b=h*y-d*g,R=h*_-u*g,E=h*p-f*g,C=d*_-u*y,z=d*p-f*y,L=u*p-f*_,k=v*L-S*z+w*C+m*E-M*R+x*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/k;return e[0]=(o*L-l*z+c*C)*V,e[1]=(s*z-n*L-a*C)*V,e[2]=(y*x-_*M+p*m)*V,e[3]=(u*M-d*x-f*m)*V,e[4]=(l*E-r*L-c*R)*V,e[5]=(t*L-s*E+a*R)*V,e[6]=(_*w-g*x-p*S)*V,e[7]=(h*x-u*w+f*S)*V,e[8]=(r*z-o*E+c*b)*V,e[9]=(n*E-t*z-a*b)*V,e[10]=(g*M-y*w+p*v)*V,e[11]=(d*w-h*M-f*v)*V,e[12]=(o*R-r*C-l*b)*V,e[13]=(t*C-n*R+s*b)*V,e[14]=(y*S-g*m-_*v)*V,e[15]=(h*m-d*S+u*v)*V,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,d=o+o,u=a*c,f=a*h,g=a*d,y=r*h,_=r*d,p=o*d,v=l*c,S=l*h,w=l*d,m=n.x,M=n.y,x=n.z;return s[0]=(1-(y+p))*m,s[1]=(f+w)*m,s[2]=(g-S)*m,s[3]=0,s[4]=(f-w)*M,s[5]=(1-(u+p))*M,s[6]=(_+v)*M,s[7]=0,s[8]=(g+S)*x,s[9]=(_-v)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=Os.set(s[0],s[1],s[2]).length();const o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();a<0&&(r=-r),jn.copy(this);const c=1/r,h=1/o,d=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,t.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=ai,l=!1){const c=this.elements,h=2*a/(t-e),d=2*a/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let g,y;if(l)g=a/(r-a),y=r*a/(r-a);else if(o===ai)g=-(r+a)/(r-a),y=-2*r*a/(r-a);else if(o===pr)g=-r/(r-a),y=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=ai,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,y;if(l)g=1/(r-a),y=r/(r-a);else if(o===ai)g=-2/(r-a),y=-(r+a)/(r-a);else if(o===pr)g=-1/(r-a),y=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Jo.prototype.isMatrix4=!0;let Je=Jo;const Os=new D,jn=new Je,g1=new D(0,0,0),x1=new D(1,1,1),Xi=new D,Pr=new D,In=new D,nu=new Je,iu=new Sn;class Hi{constructor(e=0,t=0,n=0,s=Hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return iu.setFromEuler(this),this.setFromQuaternion(iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hi.DEFAULT_ORDER="XYZ";class Pp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _1=0;const su=new D,Bs=new Sn,Ai=new Je,Ir=new D,Fa=new D,v1=new D,M1=new Sn,au=new D(1,0,0),ru=new D(0,1,0),ou=new D(0,0,1),lu={type:"added"},y1={type:"removed"},Hs={type:"childadded",child:null},Pl={type:"childremoved",child:null};let Il=!0,Ll=!0;class Xt extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new D,t=new Hi,n=new Sn,s=new D(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new qe}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Il,this.matrixWorldAutoUpdate=Ll,this.matrixWorldNeedsUpdate=!1,this.layers=new Pp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(au,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return su.copy(e).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(au,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ir.copy(e):Ir.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Fa,Ir,this.up):Ai.lookAt(Ir,Fa,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(y1),Pl.child=e,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,e,v1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,M1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Il}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Il=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ll}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ll=e}}Xt.DEFAULT_UP=new D(0,1,0);class oi extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const b1={type:"move"};class Dl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const y of e.hand.values()){const _=t.getJointPose(y,n),p=this._getHandJoint(c,y);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(b1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},ps={h:0,s:0,l:0};function zl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Te{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Bh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=zl(r,a,e+1/3),this.g=zl(r,a,e),this.b=zl(r,a,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(a){a!==void 0&&parseFloat(a)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=Ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return je.workingToColorSpace(ln.copy(this),e),Math.round(nt(ln.r*255,0,255))*65536+Math.round(nt(ln.g*255,0,255))*256+Math.round(nt(ln.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(ln.copy(this),t);const n=ln.r,s=ln.g,a=ln.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case n:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-n)/d+2;break;case a:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Vt){je.workingToColorSpace(ln.copy(this),e);const t=ln.r,n=ln.g,s=ln.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(ps),ei.s===0&&(ei.h=ps.h),ps.s===0&&(ps.h=ei.h);const n=rr(ei.h,ps.h,t),s=rr(ei.s,ps.s,t),a=rr(ei.l,ps.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Te;Te.NAMES=Ip;class Wh{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new Wh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Nl extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ti=new D,Ri=new D,kl=new D,Ci=new D,Gs=new D,Vs=new D,cu=new D,Ul=new D,Fl=new D,Ol=new D,Bl=new ht,Hl=new ht,Gl=new ht;class es{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){ti.subVectors(s,t),Ri.subVectors(n,t),kl.subVectors(e,t);const r=ti.dot(ti),o=ti.dot(Ri),l=ti.dot(kl),c=Ri.dot(Ri),h=Ri.dot(kl),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(r*h-o*l)*u;return a.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ci.x),l.addScaledVector(r,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return Bl.setScalar(0),Hl.setScalar(0),Gl.setScalar(0),Bl.fromBufferAttribute(e,t),Hl.fromBufferAttribute(e,n),Gl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Bl,a.x),r.addScaledVector(Hl,a.y),r.addScaledVector(Gl,a.z),r}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Ri.subVectors(e,t),ti.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ti.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return es.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return es.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return es.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return es.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return es.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;Gs.subVectors(s,n),Vs.subVectors(a,n),Ul.subVectors(e,n);const l=Gs.dot(Ul),c=Vs.dot(Ul);if(l<=0&&c<=0)return t.copy(n);Fl.subVectors(e,s);const h=Gs.dot(Fl),d=Vs.dot(Fl);if(h>=0&&d<=h)return t.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(n).addScaledVector(Gs,r);Ol.subVectors(e,a);const f=Gs.dot(Ol),g=Vs.dot(Ol);if(g>=0&&f<=g)return t.copy(a);const y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Vs,o);const _=h*g-f*d;if(_<=0&&d-h>=0&&f-g>=0)return cu.subVectors(a,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(cu,o);const p=1/(_+y+u);return r=y*p,o=u*p,t.copy(n).addScaledVector(Gs,r).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ti{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ni):ni.fromBufferAttribute(a,r),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(e.matrixWorld),this.union(Lr)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Oa),Dr.subVectors(this.max,Oa),Ws.subVectors(e.a,Oa),Xs.subVectors(e.b,Oa),$s.subVectors(e.c,Oa),!Vl(S1,Ws,Xs,$s,Dr)))return!1;$i.subVectors(Xs,Ws),qi.subVectors($s,Xs),ms.subVectors(Ws,$s);let t=[0,-$i.z,$i.y,0,-qi.z,qi.y,0,-ms.z,ms.y,$i.z,0,-$i.x,qi.z,0,-qi.x,ms.z,0,-ms.x,-$i.y,$i.x,0,-qi.y,qi.x,0,-ms.y,ms.x,0];return Vl(t,Ws,Xs,$s,Dr)?(zr.crossVectors($i,qi),t=[zr.x,zr.y,zr.z],Vl(t,Ws,Xs,$s,Dr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Pi=[new D,new D,new D,new D,new D,new D,new D,new D],ni=new D,Lr=new Ti,Ws=new D,Xs=new D,$s=new D,$i=new D,qi=new D,ms=new D,Oa=new D,Dr=new D,zr=new D,gs=new D,S1=[1,0,0,0,1,0,0,0,1];function Vl(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){gs.fromArray(i,a);const o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Gt=new D,Nr=new ze;let w1=0;class pn extends cs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ap,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gh(e,this.array)}}class Lp extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Dp extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Mt extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const E1=new Ti,Ba=new D,Wl=new D;class Kn{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):E1.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ba.subVectors(e,this.center);const t=Ba.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ba,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ba.copy(e.center).add(Wl)),this.expandByPoint(Ba.copy(e.center).sub(Wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let T1=0;const Xn=new Je,Xl=new Xt,qs=new D,Ln=new Ti,Ha=new Ti,fi=new D,kr=new D,Ur=new D;class Ot extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vg(e)?Dp:Lp)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new qe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Mt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];Ln.setFromBufferAttribute(a),this.morphTargetsRelative?(kr.addVectors(this.boundingBox.min,Ln.min),Ur.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(kr),this.boundingBox.expandByPoint(Ur)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(kr.addVectors(Ln.min,Ha.min),Ur.addVectors(Ln.max,Ha.max),Ln.expandByPoint(kr),Ln.expandByPoint(Ur)):(Ln.expandByPoint(Ha.min),Ln.expandByPoint(Ha.max))}Ln.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)fi.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(fi));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fi.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(e,c),fi.add(qs)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;const h=new D,d=new D,u=new D,f=new ze,g=new ze,y=new ze,_=new D,p=new D;function v(R,E,C){c[R]=c[E]=c[C]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,C),f.fromBufferAttribute(a,R),g.fromBufferAttribute(a,E),y.fromBufferAttribute(a,C),d.sub(h),u.sub(h),g.sub(f),y.sub(f);const z=1/(g.x*y.y-y.x*g.y);isFinite(z)&&(_.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(z),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(z),o[R].add(_),o[E].add(_),o[C].add(_),l[R].add(p),l[E].add(p),l[C].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,E=S.length;R<E;++R){const C=S[R],z=C.start,L=C.count;for(let k=z,V=Math.min(e.count,z+L);k<V;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const w=new D,m=new D,M=new D,x=new D;function b(R){M.fromBufferAttribute(s,R),x.copy(M);const E=o[R];w.copy(E),w.sub(M.multiplyScalar(M.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),m.crossVectors(x,E);const z=m.dot(l[R])<0?-1:1;r.setXYZW(R,w.x,w.y,w.z,z)}for(let R=0,E=n.count;R<E;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new D,a=new D,r=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),y=e.getX(u+1),_=e.getX(u+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,y),r.fromBufferAttribute(t,_),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,_),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let y=0,_=l.length;y<_;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new pn(u,h,d)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],d=a[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ap,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=hu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=hu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function hu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const gn=new D;class al{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?sl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new al(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hh(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gh(e,this.data.array)}}const $l=new D,A1=new D,R1=new qe;class Zi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=$l.subVectors(n,t).cross(A1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta($l),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||R1.getNormalMatrix(e),s=this.coplanarPoint($l).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let C1=0;class ci extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=sr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pp,this.blendDst=wh,this.blendEquation=sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ug,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=El,this.stencilZFail=El,this.stencilZPass=El,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ii=new D,ql=new D,Fr=new D,Or=new D;class rl{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ql.copy(e).add(t).multiplyScalar(.5),Fr.copy(t).sub(e).normalize(),Or.copy(this.origin).sub(ql);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Fr),o=Or.dot(this.direction),l=-Or.dot(Fr),c=Or.lengthSq(),h=Math.abs(1-r*r);let d,u,f,g;if(h>0)if(d=r*l-o,u=r*o-l,g=a*h,d>=0)if(u>=-g)if(u<=g){const y=1/h;d*=y,u*=y,f=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ql).addScaledVector(Fr,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);const n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-r.x,u=e.y-r.y,f=e.z-r.z,g=t.x-r.x,y=t.y-r.y,_=t.z-r.z,p=n.x-r.x,v=n.y-r.y,S=n.z-r.z,w=Math.abs(l),m=Math.abs(c),M=Math.abs(h);let x,b,R,E,C,z,L,k,V,Y,W,te;if(w>=m&&w>=M?(R=l,z=d,V=g,te=p,l>=0?(x=c,b=h,E=u,C=f,L=y,k=_,Y=v,W=S):(x=h,b=c,E=f,C=u,L=_,k=y,Y=S,W=v)):m>=M?(R=c,z=u,V=y,te=v,c>=0?(x=h,b=l,E=f,C=d,L=_,k=g,Y=S,W=p):(x=l,b=h,E=d,C=f,L=g,k=_,Y=p,W=S)):(R=h,z=f,V=_,te=S,h>=0?(x=l,b=c,E=d,C=u,L=g,k=y,Y=p,W=v):(x=c,b=l,E=u,C=d,L=y,k=g,Y=v,W=p)),R===0)return null;const q=x/R,ee=b/R,ne=1/R,xe=E-q*z,Xe=C-ee*z,Z=L-q*V,ye=k-ee*V,Re=Y-q*te,Fe=W-ee*te,be=Re*ye-Fe*Z,Ye=xe*Fe-Xe*Re,Bt=Z*Xe-ye*xe;if(s){if(be<0||Ye<0||Bt<0)return null}else if((be<0||Ye<0||Bt<0)&&(be>0||Ye>0||Bt>0))return null;const Be=be+Ye+Bt;if(Be===0)return null;const pt=ne*(be*z+Ye*V+Bt*te);return(Be>0?pt<0:pt>0)?null:this.at(pt/Be,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bi extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const du=new Je,xs=new rl,Br=new Kn,uu=new D,Hr=new D,Gr=new D,Vr=new D,fu=new D,pu=new D,mu=new D,Wr=new ze,Xr=new ze,$r=new ze,Yl=new ht,qr=new ht,gu=new D,Yr=new D;class vt extends Xt{constructor(e=new Ot,t=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(a,t);const l=this.morphTargetInfluences;if(r&&l){qr.setScalar(0);for(let c=0,h=r.length;c<h;c++){const d=l[c];d!==0&&(Yl.fromBufferAttribute(r[c],t),o?qr.addScaledVector(Yl,d):qr.addScaledVector(Yl.sub(n),d))}n.add(qr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(a),xs.copy(e.ray).recast(e.near),!(Br.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Br,uu)===null||xs.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(du.copy(a).invert(),xs.copy(e.ray).applyMatrix4(du),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,y=u.length;g<y;g++){const _=u[g],p=r[_.materialIndex],v=Math.max(_.start,f.start),S=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let w=v,m=S;w<m;w+=3){const M=o.getX(w),x=o.getX(w+1),b=o.getX(w+2);s=Kr(this,p,e,n,c,h,d,M,x,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let _=g,p=y;_<p;_+=3){const v=o.getX(_),S=o.getX(_+1),w=o.getX(_+2);s=Kr(this,r,e,n,c,h,d,v,S,w),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,y=u.length;g<y;g++){const _=u[g],p=r[_.materialIndex],v=Math.max(_.start,f.start),S=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let w=v,m=S;w<m;w+=3){const M=w,x=w+1,b=w+2;s=Kr(this,p,e,n,c,h,d,M,x,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let _=g,p=y;_<p;_+=3){const v=_,S=_+1,w=_+2;s=Kr(this,r,e,n,c,h,d,v,S,w),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}}function P1(i,e,t,n,s,a,r,o){let l;if(e.side===yn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===as,o),l===null)return null;Yr.copy(o),Yr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Yr);return c<t.near||c>t.far?null:{distance:c,point:Yr.clone(),object:i}}function Kr(i,e,t,n,s,a,r,o,l,c){i.getVertexAttribute("position",o,Hr),i.getVertexAttribute("position",l,Gr),i.getVertexAttribute("position",c,Vr);const h=P1(i,e,t,n,Hr,Gr,Vr,gu);if(h){const d=new D;es.getBarycoord(gu,Hr,Gr,Vr,d),s&&(i.getVertexAttribute("uv",o,Wr),i.getVertexAttribute("uv",l,Xr),i.getVertexAttribute("uv",c,$r),h.uv=new ze().addScaledVector(Wr,d.x).addScaledVector(Xr,d.y).addScaledVector($r,d.z)),a&&(i.getVertexAttribute("uv1",o,Wr),i.getVertexAttribute("uv1",l,Xr),i.getVertexAttribute("uv1",c,$r),h.uv1=new ze().addScaledVector(Wr,d.x).addScaledVector(Xr,d.y).addScaledVector($r,d.z)),r&&(i.getVertexAttribute("normal",o,fu),i.getVertexAttribute("normal",l,pu),i.getVertexAttribute("normal",c,mu),h.normal=new D().addScaledVector(fu,d.x).addScaledVector(pu,d.y).addScaledVector(mu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new D,materialIndex:0};es.getNormal(Hr,Gr,Vr,u.normal),h.face=u,h.barycoord=d}return h}const Ga=new ht,xu=new ht,_u=new ht,vu=new ht,Va=new ht,Qr=new D,Kl=new Kn,Mu=new Je,Ql=new rl;class ol extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yd,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qr),this.boundingBox.expandByPoint(Qr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qr),this.boundingSphere.expandByPoint(Qr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kl.copy(this.boundingSphere),Kl.applyMatrix4(s),e.ray.intersectsSphere(Kl)!==!1&&(Mu.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(Mu),!(this.boundingBox!==null&&Ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ql)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Va.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Va),n.x=Va.x,n.y=Va.y,n.z=Va.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;xu.fromBufferAttribute(s.attributes.skinIndex,e),_u.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ga.copy(t),t.set(0,0,0,0)):(Ga.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ga.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const r=_u.getComponent(a);if(r!==0){const o=xu.getComponent(a);vu.copy(Ga).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(vu,r)}}return t.isVector4&&(t.w=Ga.w),t.applyMatrix4(this.bindMatrixInverse)}}class Np extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Xh extends jt{constructor(e=null,t=1,n=1,s,a,r,o,l,c=It,h=It,d,u){super(null,r,o,l,c,h,s,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const yu=new Je,I1=new Je;class $h{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:I1;yu.multiplyMatrices(o,t[a]),yu.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new $h(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Xh(t,e,e,si,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const a=e.bones[n];let r=t[a];r===void 0&&(Ne("Skeleton: No bone found with UUID:",a),r=new Np),this.bones.push(r),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const r=t[s];e.bones.push(r.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class gr extends pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ys=new Je,bu=new Je,Zr=[],Su=new Ti,L1=new Je,Wa=new vt,Xa=new Kn;class kp extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,L1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),Su.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Su)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),Xa.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(n),e.ray.intersectsSphere(Xa)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Ys),bu.multiplyMatrices(n,Ys),Wa.matrixWorld=bu,Wa.raycast(e,Zr);for(let r=0,o=Zr.length;r<o;r++){const l=Zr[r];l.instanceId=a,l.object=this,t.push(l)}Zr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xh(new Float32Array(s*this.count),s,this.count,Nh,kn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const _s=new Kn,D1=new ze(.5,.5),Jr=new D;class xr{constructor(e=new Zi,t=new Zi,n=new Zi,s=new Zi,a=new Zi,r=new Zi){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],u=a[6],f=a[7],g=a[8],y=a[9],_=a[10],p=a[11],v=a[12],S=a[13],w=a[14],m=a[15];if(s[0].setComponents(c-r,f-h,p-g,m-v).normalize(),s[1].setComponents(c+r,f+h,p+g,m+v).normalize(),s[2].setComponents(c+o,f+d,p+y,m+S).normalize(),s[3].setComponents(c-o,f-d,p-y,m-S).normalize(),n)s[4].setComponents(l,u,_,w).normalize(),s[5].setComponents(c-l,f-u,p-_,m-w).normalize();else if(s[4].setComponents(c-l,f-u,p-_,m-w).normalize(),t===ai)s[5].setComponents(c+l,f+u,p+_,m+w).normalize();else if(t===pr)s[5].setComponents(l,u,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);const t=D1.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Jr.x=s.normal.x>0?e.max.x:e.min.x,Jr.y=s.normal.y>0?e.max.y:e.min.y,Jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const wu=new Je;class qh{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];wu.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new xr),n[s].setFromProjectionMatrix(wu,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new xr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new qh().copy(this)}}class Up extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wo=new D,Xo=new D,Eu=new Je,$a=new rl,jr=new Kn,Zl=new D,Tu=new D;class Yh extends Xt{constructor(e=new Ot,t=new Up){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Wo.fromBufferAttribute(t,s-1),Xo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wo.distanceTo(Xo);e.setAttribute("lineDistance",new Mt(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),jr.radius+=a,e.ray.intersectsSphere(jr)===!1)return;Eu.copy(s).invert(),$a.copy(e.ray).applyMatrix4(Eu);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let y=f,_=g-1;y<_;y+=c){const p=h.getX(y),v=h.getX(y+1),S=eo(this,e,$a,l,p,v,y);S&&t.push(S)}if(this.isLineLoop){const y=h.getX(g-1),_=h.getX(f),p=eo(this,e,$a,l,y,_,g-1);p&&t.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let y=f,_=g-1;y<_;y+=c){const p=eo(this,e,$a,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){const y=eo(this,e,$a,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function eo(i,e,t,n,s,a,r){const o=i.geometry.attributes.position;if(Wo.fromBufferAttribute(o,s),Xo.fromBufferAttribute(o,a),t.distanceSqToSegment(Wo,Xo,Zl,Tu)>n)return;Zl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Zl);if(!(c<e.near||c>e.far))return{distance:c,point:Tu.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Au=new D,Ru=new D;class z1 extends Yh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)Au.fromBufferAttribute(t,s),Ru.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Au.distanceTo(Ru);e.setAttribute("lineDistance",new Mt(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class N1 extends Yh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Fp extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cu=new Je,ih=new rl,to=new Kn,no=new D;class k1 extends Xt{constructor(e=new Ot,t=new Fp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(s),to.radius+=a,e.ray.intersectsSphere(to)===!1)return;Cu.copy(s).invert(),ih.copy(e.ray).applyMatrix4(Cu);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=u,y=f;g<y;g++){const _=c.getX(g);no.fromBufferAttribute(d,_),Pu(no,_,l,s,e,t,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let g=u,y=f;g<y;g++)no.fromBufferAttribute(d,g),Pu(no,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Pu(i,e,t,n,s,a,r){const o=ih.distanceSqToPoint(i);if(o<t){const l=new D;ih.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Op extends jt{constructor(e=[],t=rs,n,s,a,r,o,l,c,h){super(e,t,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wa extends jt{constructor(e,t,n=wi,s,a,r,o=It,l=It,c,h=Bi,d=1){if(h!==Bi&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Bp extends wa{constructor(e,t=wi,n=rs,s,a,r=It,o=It,l,c=Bi){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,a,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Hp extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Sr extends Ot{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,a,4),g("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function g(y,_,p,v,S,w,m,M,x,b,R){const E=w/x,C=m/b,z=w/2,L=m/2,k=M/2,V=x+1,Y=b+1;let W=0,te=0;const q=new D;for(let ee=0;ee<Y;ee++){const ne=ee*C-L;for(let xe=0;xe<V;xe++){const Xe=xe*E-z;q[y]=Xe*v,q[_]=ne*S,q[p]=k,c.push(q.x,q.y,q.z),q[y]=0,q[_]=0,q[p]=M>0?1:-1,h.push(q.x,q.y,q.z),d.push(xe/x),d.push(1-ee/b),W+=1}}for(let ee=0;ee<b;ee++)for(let ne=0;ne<x;ne++){const xe=u+ne+V*ee,Xe=u+ne+V*(ee+1),Z=u+(ne+1)+V*(ee+1),ye=u+(ne+1)+V*ee;l.push(xe,Xe,ye),l.push(Xe,Z,ye),te+=6}o.addGroup(f,te,R),f+=te,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Kh extends Ot{constructor(e=1,t=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const r=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=n*2+a,y=s+1,_=new D,p=new D;for(let v=0;v<=g;v++){let S=0,w=0,m=0,M=0;if(v<=n){const R=v/n,E=R*Math.PI/2;w=-h-e*Math.cos(E),m=e*Math.sin(E),M=-e*Math.cos(E),S=R*d}else if(v<=n+a){const R=(v-n)/a;w=-h+R*t,m=e,M=0,S=d+R*u}else{const R=(v-n-a)/n,E=R*Math.PI/2;w=h+e*Math.sin(E),m=e*Math.cos(E),M=e*Math.sin(E),S=d+u+R*d}const x=Math.max(0,Math.min(1,S/f));let b=0;v===0?b=-.5/s:v===g&&(b=.5/s);for(let R=0;R<=s;R++){const E=R/s,C=E*Math.PI*2,z=Math.sin(C),L=Math.cos(C);p.x=-m*L,p.y=w,p.z=m*z,o.push(p.x,p.y,p.z),_.set(-m*L,M,m*z),_.normalize(),l.push(_.x,_.y,_.z),c.push(E+b,x)}if(v>0){const R=(v-1)*y;for(let E=0;E<s;E++){const C=R+E,z=R+E+1,L=v*y+E,k=v*y+E+1;r.push(C,z,L),r.push(z,k,L)}}}this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kh(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ll extends Ot{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],u=[],f=[];let g=0;const y=[],_=n/2;let p=0;v(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function v(){const w=new D,m=new D;let M=0;const x=(t-e)/n;for(let b=0;b<=a;b++){const R=[],E=b/a,C=E*(t-e)+e;for(let z=0;z<=s;z++){const L=z/s,k=L*l+o,V=Math.sin(k),Y=Math.cos(k);m.x=C*V,m.y=-E*n+_,m.z=C*Y,d.push(m.x,m.y,m.z),w.set(V,x,Y).normalize(),u.push(w.x,w.y,w.z),f.push(L,1-E),R.push(g++)}y.push(R)}for(let b=0;b<s;b++)for(let R=0;R<a;R++){const E=y[R][b],C=y[R+1][b],z=y[R+1][b+1],L=y[R][b+1];(e>0||R!==0)&&(h.push(E,C,L),M+=3),(t>0||R!==a-1)&&(h.push(C,z,L),M+=3)}c.addGroup(p,M,0),p+=M}function S(w){const m=g,M=new ze,x=new D;let b=0;const R=w===!0?e:t,E=w===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,_*E,0),u.push(0,E,0),f.push(.5,.5),g++;const C=g;for(let z=0;z<=s;z++){const k=z/s*l+o,V=Math.cos(k),Y=Math.sin(k);x.x=R*Y,x.y=_*E,x.z=R*V,d.push(x.x,x.y,x.z),u.push(0,E,0),M.x=V*.5+.5,M.y=Y*.5*E+.5,f.push(M.x,M.y),g++}for(let z=0;z<s;z++){const L=m+z,k=C+z;w===!0?h.push(k,k+1,L):h.push(k+1,k,L),b+=3}c.addGroup(p,b,w===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qh extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),c(n),h(),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(a.slice(),3)),this.setAttribute("uv",new Mt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const S=new D,w=new D,m=new D;for(let M=0;M<t.length;M+=3)f(t[M+0],S),f(t[M+1],w),f(t[M+2],m),l(S,w,m,v)}function l(v,S,w,m){const M=m+1,x=[];for(let b=0;b<=M;b++){x[b]=[];const R=v.clone().lerp(w,b/M),E=S.clone().lerp(w,b/M),C=M-b;for(let z=0;z<=C;z++)z===0&&b===M?x[b][z]=R:x[b][z]=R.clone().lerp(E,z/C)}for(let b=0;b<M;b++)for(let R=0;R<2*(M-b)-1;R++){const E=Math.floor(R/2);R%2===0?(u(x[b][E+1]),u(x[b+1][E]),u(x[b][E])):(u(x[b][E+1]),u(x[b+1][E+1]),u(x[b+1][E]))}}function c(v){const S=new D;for(let w=0;w<a.length;w+=3)S.x=a[w+0],S.y=a[w+1],S.z=a[w+2],S.normalize().multiplyScalar(v),a[w+0]=S.x,a[w+1]=S.y,a[w+2]=S.z}function h(){const v=new D;for(let S=0;S<a.length;S+=3){v.x=a[S+0],v.y=a[S+1],v.z=a[S+2];const w=_(v)/2/Math.PI+.5,m=p(v)/Math.PI+.5;r.push(w,1-m)}g(),d()}function d(){for(let v=0;v<r.length;v+=6){const S=r[v+0],w=r[v+2],m=r[v+4],M=Math.max(S,w,m),x=Math.min(S,w,m);M>.9&&x<.1&&(S<.2&&(r[v+0]+=1),w<.2&&(r[v+2]+=1),m<.2&&(r[v+4]+=1))}}function u(v){a.push(v.x,v.y,v.z)}function f(v,S){const w=v*3;S.x=e[w+0],S.y=e[w+1],S.z=e[w+2]}function g(){const v=new D,S=new D,w=new D,m=new D,M=new ze,x=new ze,b=new ze;for(let R=0,E=0;R<a.length;R+=9,E+=6){v.set(a[R+0],a[R+1],a[R+2]),S.set(a[R+3],a[R+4],a[R+5]),w.set(a[R+6],a[R+7],a[R+8]),M.set(r[E+0],r[E+1]),x.set(r[E+2],r[E+3]),b.set(r[E+4],r[E+5]),m.copy(v).add(S).add(w).divideScalar(3);const C=_(m);y(M,E+0,v,C),y(x,E+2,S,C),y(b,E+4,w,C)}}function y(v,S,w,m){m<0&&v.x===1&&(r[S]=v.x-1),w.x===0&&w.z===0&&(r[S]=m/2/Math.PI+.5)}function _(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qh(e.vertices,e.indices,e.radius,e.detail)}}class Ds extends Qh{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ds(e.radius,e.detail)}}class Gi extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],y=[],_=[];for(let p=0;p<h;p++){const v=p*u-r;for(let S=0;S<c;S++){const w=S*d-a;g.push(w,-v,0),y.push(0,0,1),_.push(S/o),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const S=v+c*p,w=v+c*(p+1),m=v+1+c*(p+1),M=v+1+c*p;f.push(S,w,M),f.push(w,m,M)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.width,e.height,e.widthSegments,e.heightSegments)}}class cl extends Ot{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new D,u=new D,f=[],g=[],y=[],_=[];for(let p=0;p<=n;p++){const v=[],S=p/n,w=r+S*o,m=e*Math.cos(w),M=Math.sqrt(e*e-m*m);let x=0;p===0&&r===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){const R=b/t,E=s+R*a;d.x=-M*Math.cos(E),d.y=m,d.z=M*Math.sin(E),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),_.push(R+x,1-S),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const S=h[p][v+1],w=h[p][v],m=h[p+1][v],M=h[p+1][v+1];(p!==0||r>0)&&f.push(S,w,M),(p!==n-1||l<Math.PI)&&f.push(w,m,M)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zh extends Ot{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],d=[],u=new D,f=new D,g=new D;for(let y=0;y<=n;y++){const _=r+y/n*o;for(let p=0;p<=s;p++){const v=p/s*a;f.x=(e+t*Math.cos(_))*Math.cos(v),f.y=(e+t*Math.cos(_))*Math.sin(v),f.z=t*Math.sin(_),c.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let _=1;_<=s;_++){const p=(s+1)*y+_-1,v=(s+1)*(y-1)+_-1,S=(s+1)*(y-1)+_,w=(s+1)*y+_;l.push(p,v,w),l.push(v,S,w)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ea(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Iu(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Iu(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function _n(i){const e={};for(let t=0;t<i.length;t++){const n=Ea(i[t]);for(const s in n)e[s]=n[s]}return e}function Iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function U1(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const _r={clone:Ea,merge:_n};var F1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kt extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F1,this.fragmentShader=O1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ea(e.uniforms),this.uniformsGroups=U1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Vp extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jh extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hi extends Jh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class B1 extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Eh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class H1 extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class G1 extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ji(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ja(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function V1(i){function e(s,a){return i[s]-i[a]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Lu(i,e,t){const n=i.length,s=new i.constructor(n);for(let a=0,r=0;r!==n;++a){const o=t[a]*e;for(let l=0;l!==e;++l)s[r++]=i[o+l]}return s}function W1(i,e,t,n){let s=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[s++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(e.push(a.time),t.push(...r)),a=i[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=i[s++];while(a!==void 0);else do r=a[n],r!==void 0&&(e.push(a.time),t.push(r)),a=i[s++];while(a!==void 0)}class Pa{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],a=t[n-1];e:{t:{let r;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break t}r=t.length;break n}if(!(e>=a)){const o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break t}r=n,n=0;break n}break e}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class X1 extends Pa{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oa,endingEnd:oa}}intervalChanged_(e,t,n){const s=this.parameterPositions;let a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case la:a=e,o=2*t-n;break;case Oo:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case la:r=e,l=2*n-t;break;case Oo:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,_=y*g,p=-u*_+2*u*y-u*g,v=(1+u)*_+(-1.5-2*u)*y+(-.5+u)*g+1,S=(-1-f)*_+(1.5+f)*y+.5*g,w=f*_-f*y;for(let m=0;m!==o;++m)a[m]=p*r[h+m]+v*r[c+m]+S*r[l+m]+w*r[d+m];return a}}class Wp extends Pa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)a[u]=r[c+u]*d+r[l+u]*h;return a}}class $1 extends Pa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class q1 extends Pa{interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){const g=(n-t)/(s-t),y=1-g;for(let _=0;_!==o;++_)a[_]=r[c+_]*y+r[l+_]*g;return a}const u=o*2,f=e-1;for(let g=0;g!==o;++g){const y=r[c+g],_=r[l+g],p=f*u+g*2,v=d[p],S=d[p+1],w=e*u+g*2,m=h[w],M=h[w+1],x=K1(n,t,v,m,s);a[g]=Xp(x,y,S,M,_)}return a}}function Xp(i,e,t,n,s){const a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*s}function Y1(i,e,t,n,s){const a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(s-n)}function K1(i,e,t,n,s){let a=(i-e)/(s-e);for(let r=0;r<8;r++){const o=Xp(a,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=Y1(a,e,t,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class di{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ji(t,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ji(e.times,Array),values:Ji(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ja(e.settings)&&(n.settings={inTangents:Ji(e.settings.inTangents,Array),outTangents:Ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new X1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new q1(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case wl:t=this.InterpolantFactoryMethodSmooth;break;case Kd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return Kd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ja(this.settings)&&(Du(this.settings.inTangents,e),Du(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ja(this.settings)&&(zu(this.settings.inTangents,e),zu(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,a=n.length;a===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){We("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Wg(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wl,a=e.length-1;let r=1;for(let o=1;o<a;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){const y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const d=o*n,u=r*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Du(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=fr;class Ia extends di{constructor(e,t,n){super(e,t,n)}}Ia.prototype.ValueTypeName="bool";Ia.prototype.ValueBufferType=Array;Ia.prototype.DefaultInterpolation=ur;Ia.prototype.InterpolantFactoryMethodLinear=void 0;Ia.prototype.InterpolantFactoryMethodSmooth=void 0;class $p extends di{constructor(e,t,n,s){super(e,t,n,s)}}$p.prototype.ValueTypeName="color";class vr extends di{constructor(e,t,n,s){super(e,t,n,s)}}vr.prototype.ValueTypeName="number";class Q1 extends Pa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Sn.slerpFlat(a,0,r,c-o,r,c,l);return a}}class Mr extends di{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Q1(this.times,this.values,this.getValueSize(),e)}}Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;class La extends di{constructor(e,t,n){super(e,t,n)}}La.prototype.ValueTypeName="string";La.prototype.ValueBufferType=Array;La.prototype.DefaultInterpolation=ur;La.prototype.InterpolantFactoryMethodLinear=void 0;La.prototype.InterpolantFactoryMethodSmooth=void 0;class $o extends di{constructor(e,t,n,s){super(e,t,n,s)}}$o.prototype.ValueTypeName="vector";class qo{constructor(e="",t=-1,n=[],s=Oh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(J1(n[r]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=n.length;a!==r;++a)t.push(di.toJSON(n[a]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const a=t.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const h=V1(l);l=Lu(l,1,h),c=Lu(c,1,h),!s&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new vr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(a);if(h&&h.length>1){const d=h[1];let u=s[d];u||(s[d]=u=[]),u.push(c)}}const r=[];for(const o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return r}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Z1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vr;case"vector":case"vector2":case"vector3":case"vector4":return $o;case"color":return $p;case"quaternion":return Mr;case"bool":case"boolean":return Ia;case"string":return La}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function J1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Z1(i.type);if(i.times===void 0){const n=[],s=[];W1(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ja(i.settings)&&(t.settings={inTangents:Ji(i.settings.inTangents,Float32Array),outTangents:Ji(i.settings.outTangents,Float32Array)}),t}const ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Nu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Nu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Nu(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class j1{constructor(e,t,n){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const ex=new j1;class ks{constructor(e){this.manager=e!==void 0?e:ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ks.DEFAULT_MATERIAL_NAME="__DEFAULT";const Li={};class tx extends Error{constructor(e,t){super(e),this.response=t}}class Yo extends ks{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=ki.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:s});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:s});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Li[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let y=0;const _=new ReadableStream({start(p){v();function v(){d.read().then(({done:S,value:w})=>{if(S)p.close();else{y+=w.byteLength;const m=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let M=0,x=h.length;M<x;M++){const b=h[M];b.onProgress&&b.onProgress(m)}p.enqueue(w),v()}},S=>{p.error(S)})}}});return new Response(_)}else throw new tx(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ki.add(`file:${e}`,c);const h=Li[e];delete Li[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Li[e];if(h===void 0)throw this.manager.itemError(e),c;delete Li[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ks=new WeakMap;class nx extends ks{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=ki.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let d=Ks.get(r);d===void 0&&(d=[],Ks.set(r,d)),d.push({onLoad:t,onError:s})}return r}const o=mr("img");function l(){h(),t&&t(this);const d=Ks.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}Ks.delete(this),a.manager.itemEnd(e)}function c(d){h(),s&&s(d),ki.remove(`image:${e}`);const u=Ks.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(d)}Ks.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ki.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class ix extends ks{constructor(e){super(e)}load(e,t,n,s){const a=new jt,r=new nx(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}}class hl extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ku extends hl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Jl=new Je,Uu=new D,Fu=new D;class jh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uu),Fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jl,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===pr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const io=new D,so=new Sn,pi=new D;class qp extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(io,so,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(io,so,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Yi=new D,Ou=new ze,Bu=new ze;class Mn extends qp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Ou,Bu),t.subVectors(Bu,Ou)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class sx extends jh{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Sa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class ax extends hl{constructor(e,t,n=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new sx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class rx extends jh{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}}class Yp extends hl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class dl extends qp{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ox extends jh{constructor(){super(new dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yo extends hl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new ox}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ns{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class lx extends Ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const jl=new WeakMap;class cx extends ks{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=ki.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(c=>{jl.has(r)===!0?(s&&s(jl.get(r)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return ki.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){s&&s(c),jl.set(l,c),ki.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});ki.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Qs=-90,Zs=1;class ed extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(Qs,Zs,e,t);s.layers=this.layers,this.add(s);const a=new Mn(Qs,Zs,e,t);a.layers=this.layers,this.add(a);const r=new Mn(Qs,Zs,e,t);r.layers=this.layers,this.add(r);const o=new Mn(Qs,Zs,e,t);o.layers=this.layers,this.add(o);const l=new Mn(Qs,Zs,e,t);l.layers=this.layers,this.add(l);const c=new Mn(Qs,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hx extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class dx{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ux.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function ux(){this._document.hidden===!1&&this.reset()}class fx{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,a,r;switch(t){case"quaternion":s=this._slerp,a=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,a=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,a=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=a,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,a=e*s+s;let r=this.cumulativeWeight;if(r===0){for(let o=0;o!==s;++o)n[a+o]=n[o];r=t}else{r+=t;const o=t/r;this._mixBufferRegion(n,a,0,o,s)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,a=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-a,t)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let a=n,r=s;a!==r;++a)t[a]=t[s+a%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,a){if(s>=.5)for(let r=0;r!==a;++r)e[t+r]=e[n+r]}_slerp(e,t,n,s){Sn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,a){const r=this._workIndex*a;Sn.multiplyQuaternionsFlat(e,r,e,t,e,n),Sn.slerpFlat(e,t,e,t,e,r,s)}_lerp(e,t,n,s,a){const r=1-s;for(let o=0;o!==a;++o){const l=t+o;e[l]=e[l]*r+e[n+o]*s}}_lerpAdditive(e,t,n,s,a){for(let r=0;r!==a;++r){const o=t+r;e[o]=e[o]+e[n+r]*s}}}const td="\\[\\]\\.:\\/",px=new RegExp("["+td+"]","g"),nd="[^"+td+"]",mx="[^"+td.replace("\\.","")+"]",gx=/((?:WC+[\/:])*)/.source.replace("WC",nd),xx=/(WCOD+)?/.source.replace("WCOD",mx),_x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nd),vx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nd),Mx=new RegExp("^"+gx+xx+_x+vx+"$"),yx=["material","materials","bones","map"],ao=["__proto__","constructor","prototype"];class bx{constructor(e,t,n){const s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ut{constructor(e,t,n){this.path=t,this.parsedPath=n||ut.parseTrackName(t),this.node=ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ut.Composite(e,t,n):new ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(px,"")}static parseTrackName(e){const t=Mx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=n.nodeName.substring(s+1);yx.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(ao.includes(n)||ao.includes(t.objectIndex)||ao.includes(s)||ao.includes(a)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[s];if(r===void 0){const c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ut.Composite=bx;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Sx{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const a=t.tracks,r=a.length,o=new Array(r),l={endingStart:oa,endingEnd:oa};for(let c=0;c!==r;++c){const h=a[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Ig,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,a=e._clip.duration,r=a/s,o=s/a;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,a=s.time,r=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=a,l[1]=a+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const a=this._startTime;if(a!==null){const l=(e-a)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const r=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Dg:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(r),c[h].accumulateAdditive(o);break;case Oh:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(r),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,a=this._loopCount;const r=n===Lg;if(e===0)return a===-1?s:r&&(a&1)===1?t-s:s;if(n===Pg){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,a+=Math.abs(o);const l=this.repetitions-a;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=a,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=a,this.time=s;if(r&&(a&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings,a=s.endingStart,r=s.endingEnd;if(n?(s.endingStart=la,s.endingEnd=la):(e?s.endingStart=this.zeroSlopeAtStart?la:oa:s.endingStart=Oo,t?s.endingEnd=this.zeroSlopeAtEnd?la:oa:s.endingEnd=Oo),s.endingStart!==a||s.endingEnd!==r){const o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){const s=this._mixer,a=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const o=r.parameterPositions,l=r.sampleValues;return o[0]=a,l[0]=t,o[1]=a+e,l[1]=n,this}}const wx=new Float32Array(1);class Kp extends cs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,a=s.length,r=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let d=0;d!==a;++d){const u=s[d],f=u.name;let g=h.get(f);if(g!==void 0)++g.referenceCount,r[d]=g;else{if(g=r[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const y=t&&t._propertyBindings[d].binding.parsedPath;g=new fx(ut.create(n,f,y),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),r[d]=g}o[d].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,a=this._actionsByClip.get(s);this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const a=t[n];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const a=t[n];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,a=this._actionsByClip;let r=a.get(t);if(r===void 0)r={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,a.set(t,r);else{const o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),r.actionByRoot.set(n,e)}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const a=e._clip.uuid,r=this._actionsByClip,o=r.get(a),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const d=o.actionByRoot,u=(e._localRoot||this._root).uuid;d.delete(u),l.length===0&&r.delete(a),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const a=t[n];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=n,t[n]=a}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=n,t[n]=a}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,a=this._bindings;let r=s.get(t);r===void 0&&(r=new Map,s.set(t,r)),r.set(n,e),e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,a=n.path,r=this._bindingsByRootAndName,o=r.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(a),o.size===0&&r.delete(s)}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=n,t[n]=a}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=n,t[n]=a}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Wp(new Float32Array(2),new Float32Array(2),1,wx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,a=t[s];e.__cacheIndex=s,t[s]=e,a.__cacheIndex=n,t[n]=a}clipAction(e,t,n){const s=t||this._root,a=s.uuid;let r=typeof e=="string"?qo.findByName(s,e):e;const o=r!==null?r.uuid:e,l=this._actionsByClip.get(o);let c=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Oh),l!==void 0){const d=l.actionByRoot.get(a);if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const h=new Sx(this,r,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,a),h}existingAction(e,t){const n=t||this._root,s=n.uuid,a=typeof e=="string"?qo.findByName(n,e):e,r=a?a.uuid:e,o=this._actionsByClip.get(r);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,a=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,a,r);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,a=s.get(n);if(a!==void 0){const r=a.knownActions;for(let o=0,l=r.length;o!==l;++o){const c=r[o];this._deactivateAction(c);const h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const r of n.values()){const o=r.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}const s=this._bindingsByRootAndName,a=s.get(t);if(a!==void 0)for(const r of a.values())r.restoreOriginalState(),this._removeInactiveBinding(r)}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function Hu(i,e,t,n){const s=Ex(n);switch(t){case yp:return i*e;case Nh:return i*e/s.components*s.byteLength;case kh:return i*e/s.components*s.byteLength;case Ls:return i*e*2/s.components*s.byteLength;case Uh:return i*e*2/s.components*s.byteLength;case bp:return i*e*3/s.components*s.byteLength;case si:return i*e*4/s.components*s.byteLength;case Fh:return i*e*4/s.components*s.byteLength;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Rc:return Math.max(i,16)*Math.max(e,8)/4;case Ec:case Ac:return Math.max(i,8)*Math.max(e,8)/2;case Cc:case Pc:case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ic:case Uo:case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kc:case Qc:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fo:case eh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ex(i){switch(i){case Nn:case xp:return{byteLength:1,components:1};case dr:case _p:case bn:return{byteLength:2,components:1};case Dh:case zh:return{byteLength:2,components:4};case wi:case Lh:case kn:return{byteLength:4,components:1};case vp:case Mp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sh}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qp(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Tx(i){const e=new WeakMap;function t(l,c){const h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){const y=u[f],_=u[g];_.start<=y.start+y.count+1?y.count=Math.max(y.count,_.start+_.count-y.start):(++f,u[f]=_)}u.length=f+1;for(let g=0,y=u.length;g<y;g++){const _=u[g];i.bufferSubData(h,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:a,remove:r,update:o}}var Ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Px=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ox=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Bx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Qx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n_="gl_FragColor = linearToOutputTexel( gl_FragColor );",i_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,o_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,c_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,p_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,__=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,v_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,w_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,E_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,T_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,A_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,k_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,V_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,X_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,K_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Q_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,dv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Av=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Dv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Nv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ov=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$v=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,aM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:Ax,alphahash_pars_fragment:Rx,alphamap_fragment:Cx,alphamap_pars_fragment:Px,alphatest_fragment:Ix,alphatest_pars_fragment:Lx,aomap_fragment:Dx,aomap_pars_fragment:zx,batching_pars_vertex:Nx,batching_vertex:kx,begin_vertex:Ux,beginnormal_vertex:Fx,bsdfs:Ox,iridescence_fragment:Bx,bumpmap_pars_fragment:Hx,clipping_planes_fragment:Gx,clipping_planes_pars_fragment:Vx,clipping_planes_pars_vertex:Wx,clipping_planes_vertex:Xx,color_fragment:$x,color_pars_fragment:qx,color_pars_vertex:Yx,color_vertex:Kx,common:Qx,defaultnormal_vertex:Zx,displacementmap_pars_vertex:Jx,displacementmap_vertex:jx,emissivemap_fragment:e_,emissivemap_pars_fragment:t_,colorspace_fragment:n_,colorspace_pars_fragment:i_,envmap_fragment:s_,envmap_common_pars_fragment:a_,envmap_pars_fragment:r_,envmap_pars_vertex:o_,envmap_physical_pars_fragment:__,envmap_vertex:l_,fog_vertex:c_,fog_pars_vertex:h_,fog_fragment:d_,fog_pars_fragment:u_,gradientmap_pars_fragment:f_,lightmap_pars_fragment:p_,lights_lambert_fragment:m_,lights_lambert_pars_fragment:g_,lights_pars_begin:x_,lights_toon_fragment:v_,lights_toon_pars_fragment:M_,lights_phong_fragment:y_,lights_phong_pars_fragment:b_,lights_physical_fragment:S_,lights_physical_pars_fragment:w_,lights_fragment_begin:E_,lights_fragment_maps:T_,lights_fragment_end:A_,lightprobes_pars_fragment:R_,logdepthbuf_fragment:C_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:I_,logdepthbuf_vertex:L_,map_fragment:D_,map_pars_fragment:z_,map_particle_fragment:N_,map_particle_pars_fragment:k_,metalnessmap_fragment:U_,metalnessmap_pars_fragment:F_,morphinstance_vertex:O_,morphcolor_vertex:B_,morphnormal_vertex:H_,morphtarget_pars_vertex:G_,morphtarget_vertex:V_,normal_fragment_begin:W_,normal_fragment_maps:X_,normal_pars_fragment:$_,normal_pars_vertex:q_,normal_vertex:Y_,normalmap_pars_fragment:K_,clearcoat_normal_fragment_begin:Q_,clearcoat_normal_fragment_maps:Z_,clearcoat_pars_fragment:J_,iridescence_pars_fragment:j_,opaque_fragment:ev,packing:tv,premultiplied_alpha_fragment:nv,project_vertex:iv,dithering_fragment:sv,dithering_pars_fragment:av,roughnessmap_fragment:rv,roughnessmap_pars_fragment:ov,shadowmap_pars_fragment:lv,shadowmap_pars_vertex:cv,shadowmap_vertex:hv,shadowmask_pars_fragment:dv,skinbase_vertex:uv,skinning_pars_vertex:fv,skinning_vertex:pv,skinnormal_vertex:mv,specularmap_fragment:gv,specularmap_pars_fragment:xv,tonemapping_fragment:_v,tonemapping_pars_fragment:vv,transmission_fragment:Mv,transmission_pars_fragment:yv,uv_pars_fragment:bv,uv_pars_vertex:Sv,uv_vertex:wv,worldpos_vertex:Ev,background_vert:Tv,background_frag:Av,backgroundCube_vert:Rv,backgroundCube_frag:Cv,cube_vert:Pv,cube_frag:Iv,depth_vert:Lv,depth_frag:Dv,distance_vert:zv,distance_frag:Nv,equirect_vert:kv,equirect_frag:Uv,linedashed_vert:Fv,linedashed_frag:Ov,meshbasic_vert:Bv,meshbasic_frag:Hv,meshlambert_vert:Gv,meshlambert_frag:Vv,meshmatcap_vert:Wv,meshmatcap_frag:Xv,meshnormal_vert:$v,meshnormal_frag:qv,meshphong_vert:Yv,meshphong_frag:Kv,meshphysical_vert:Qv,meshphysical_frag:Zv,meshtoon_vert:Jv,meshtoon_frag:jv,points_vert:eM,points_frag:tM,shadow_vert:nM,shadow_frag:iM,sprite_vert:sM,sprite_frag:aM};class id extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Op(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Sr(5,5,5),a=new Kt({name:"CubemapFromEquirect",uniforms:Ea(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:As});a.uniforms.tEquirect.value=t;const r=new vt(s,a),o=t.minFilter;return t.minFilter===os&&(t.minFilter=sn),new ed(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}class Zp{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ed(1,10,null),this._boxMesh=new vt(new Sr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===rs||e.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ko(i,e,t){return new id(i,{minFilter:os,generateMipmaps:e,type:bn,colorSpace:Rn,depthBuffer:t})}function Da(i,e,t){return new Kt({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:yn,blending:As,depthTest:!1,depthWrite:!1})}function Gu(i){return Da(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vu(i){return Da(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const rM=256,Wu=256,oM=512;class lM{constructor(e){this._cubeMapGenerator=new Zp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Vo(6/a),16),rM),o=Math.min(2*r,Wu),l=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Ko(r,!1,!1),n.texture.minFilter=sn);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cM());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===rs||e.mapping===Is?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Vo(s),Wu),oM);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ko(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function cM(){return Da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Me={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Mi={basic:{uniforms:_n([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:_n([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:_n([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:_n([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:_n([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:_n([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:_n([Me.points,Me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:_n([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:_n([Me.common,Me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:_n([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:_n([Me.sprite,Me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:_n([Me.common,Me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:_n([Me.lights,Me.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Mi.physical={uniforms:_n([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const ro={r:0,b:0,g:0},hM=new Je,Jp=new qe;Jp.set(-1,0,0,0,1,0,0,0,1);function dM(i,e,t,n,s,a){const r=new Te(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function y(m){let M=m.isScene===!0?m.background:null;if(M&&M.isTexture){const x=M.mapping;(x===rs||x===Is||x===po||x===mo)&&m.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=_(m):M=e.get(M)}return M}function _(m){const M=m.background;let x=f.get(m);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(m,x));const b=m.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==b){const R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new lM(i)),x.renderTarget=g.fromTexture(M,b,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function p(m){let M=!1;const x=y(m);x===null?S(r,o):x&&x.isColor&&(S(x,1),M=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(m,M){const x=y(M);x&&x.isCubeTexture?(c===void 0&&(c=new vt(new Sr(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Ea(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hM.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jp),c.material.toneMapped=je.getTransfer(x.colorSpace)!==dt,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new vt(new Gi(2,2),new Kt({name:"BackgroundMaterial",uniforms:Ea(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=je.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function S(m,M){m.getRGB(ro,Gp(i)),t.buffers.color.setClear(ro.r,ro.g,ro.b,M,a)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return r},setClearColor:function(m,M=1){r.set(m),o=M,S(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,S(r,o)},render:p,addToRenderList:v,dispose:w}}function uM(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(C,z,L,k,V){let Y=!1;const W=d(C,k,L,z);a!==W&&(a=W,c(a.object)),Y=f(C,k,L,V),Y&&g(C,k,L,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,w(C,z,L,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,z,L,k){const V=k.wireframe===!0;let Y=n[z.id];Y===void 0&&(Y={},n[z.id]=Y);const W=C.isInstancedMesh===!0?C.id:0;let te=Y[W];te===void 0&&(te={},Y[W]=te);let q=te[L.id];q===void 0&&(q={},te[L.id]=q);let ee=q[V];return ee===void 0&&(ee=u(l()),q[V]=ee),ee}function u(C){const z=[],L=[],k=[];for(let V=0;V<t;V++)z[V]=0,L[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:L,attributeDivisors:k,object:C,attributes:{},index:null}}function f(C,z,L,k){const V=a.attributes,Y=z.attributes;let W=0;const te=L.getAttributes();for(const q in te)if(te[q].location>=0){const ne=V[q];let xe=Y[q];if(xe===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(xe=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(xe=C.instanceColor)),ne===void 0||ne.attribute!==xe||xe&&ne.data!==xe.data)return!0;W++}return a.attributesNum!==W||a.index!==k}function g(C,z,L,k){const V={},Y=z.attributes;let W=0;const te=L.getAttributes();for(const q in te)if(te[q].location>=0){let ne=Y[q];ne===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(ne=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(ne=C.instanceColor));const xe={};xe.attribute=ne,ne&&ne.data&&(xe.data=ne.data),V[q]=xe,W++}a.attributes=V,a.attributesNum=W,a.index=k}function y(){const C=a.newAttributes;for(let z=0,L=C.length;z<L;z++)C[z]=0}function _(C){p(C,0)}function p(C,z){const L=a.newAttributes,k=a.enabledAttributes,V=a.attributeDivisors;L[C]=1,k[C]===0&&(i.enableVertexAttribArray(C),k[C]=1),V[C]!==z&&(i.vertexAttribDivisor(C,z),V[C]=z)}function v(){const C=a.newAttributes,z=a.enabledAttributes;for(let L=0,k=z.length;L<k;L++)z[L]!==C[L]&&(i.disableVertexAttribArray(L),z[L]=0)}function S(C,z,L,k,V,Y,W){W===!0?i.vertexAttribIPointer(C,z,L,V,Y):i.vertexAttribPointer(C,z,L,k,V,Y)}function w(C,z,L,k){y();const V=k.attributes,Y=L.getAttributes(),W=z.defaultAttributeValues;for(const te in Y){const q=Y[te];if(q.location>=0){let ee=V[te];if(ee===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(ee=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(ee=C.instanceColor)),ee!==void 0){const ne=ee.normalized,xe=ee.itemSize,Xe=e.get(ee);if(Xe===void 0)continue;const Z=Xe.buffer,ye=Xe.type,Re=Xe.bytesPerElement,Fe=ye===i.INT||ye===i.UNSIGNED_INT||ee.gpuType===Lh;if(ee.isInterleavedBufferAttribute){const be=ee.data,Ye=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Bt=ee.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Be=0;Be<q.locationSize;Be++)p(q.location+Be,be.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Be=0;Be<q.locationSize;Be++)_(q.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Be=0;Be<q.locationSize;Be++)S(q.location+Be,xe/q.locationSize,ye,ne,Ye*Re,(Bt+xe/q.locationSize*Be)*Re,Fe)}else{if(ee.isInstancedBufferAttribute){for(let be=0;be<q.locationSize;be++)p(q.location+be,ee.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let be=0;be<q.locationSize;be++)_(q.location+be);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let be=0;be<q.locationSize;be++)S(q.location+be,xe/q.locationSize,ye,ne,xe*Re,xe/q.locationSize*be*Re,Fe)}}else if(W!==void 0){const ne=W[te];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(q.location,ne);break;case 3:i.vertexAttrib3fv(q.location,ne);break;case 4:i.vertexAttrib4fv(q.location,ne);break;default:i.vertexAttrib1fv(q.location,ne)}}}}v()}function m(){R();for(const C in n){const z=n[C];for(const L in z){const k=z[L];for(const V in k){const Y=k[V];for(const W in Y)h(Y[W].object),delete Y[W];delete k[V]}}delete n[C]}}function M(C){if(n[C.id]===void 0)return;const z=n[C.id];for(const L in z){const k=z[L];for(const V in k){const Y=k[V];for(const W in Y)h(Y[W].object),delete Y[W];delete k[V]}}delete n[C.id]}function x(C){for(const z in n){const L=n[z];for(const k in L){const V=L[k];if(V[C.id]===void 0)continue;const Y=V[C.id];for(const W in Y)h(Y[W].object),delete Y[W];delete V[C.id]}}}function b(C){for(const z in n){const L=n[z],k=C.isInstancedMesh===!0?C.id:0,V=L[k];if(V!==void 0){for(const Y in V){const W=V[Y];for(const te in W)h(W[te].object),delete W[te];delete V[Y]}delete L[k],Object.keys(L).length===0&&delete n[z]}}}function R(){E(),r=!0,a!==s&&(a=s,c(a.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:m,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:_,disableUnusedAttributes:v}}function fM(i,e,t){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function pM(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(x){return!(x!==si&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const b=x===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Nn&&x!==kn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),m=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:w,maxSamples:m,samples:M}}function mM(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new Zi,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,y=d.clipIntersection,_=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||a&&!_)a?h(null):c();else{const v=a?0:n,S=v*4;let w=p.clippingState||null;l.value=w,w=h(g,u,S,f);for(let m=0;m!==S;++m)w[m]=t[m];p.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const y=d!==null?d.length:0;let _=null;if(y!==0){if(_=l.value,g!==!0||_===null){const p=f+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<p)&&(_=new Float32Array(p));for(let S=0,w=f;S!==y;++S,w+=4)r.copy(d[S]).applyMatrix4(v,o),r.normal.toArray(_,w),_[w+3]=r.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,_}}const Xu=256,gM=3,xM=20,jp=256,e0=16,_M=3,vM=new D,MM=new Te;class yr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){const{size:r=256,position:o=vM}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(MM));const _=new ed(n,s,h);return _.position.copy(o),_.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xu,Vo(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===Is?this._setSize(e.image.length===0?Xu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ko(e,!1,!1),n=Math.log2(e)-gM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ko(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yM(),this._integrationMaterial=bM());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/e0);for(let r=0;r<=n;r++){const o=yr.lodToRoughness(r,n);if(r>n-_M)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(jp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=SM());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}}function yM(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bM(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function SM(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function wM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===po||f===mo)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const y=new id(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===po||f===mo,y=f===rs||f===Is;if(g||y){let _=t.get(u);const p=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new yr(i)),_=g?n.fromEquirectangular(u,_):n.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,t.set(u,_),_.texture;if(_!==void 0)return _.texture;{const v=u.image;return g&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new yr(i)),_=g?n.fromEquirectangular(u):n.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,t.set(u,_),u.addEventListener("dispose",h),_.texture):null}}}return u}function o(u,f){return f===po?u.mapping=rs:f===mo&&(u.mapping=Is),u}function l(u){let f=0;const g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function EM(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function TM(i,e,t,n){const s={},a=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",o),delete s[g.id],r.unregister(g);const y=a.get(g);y&&(e.remove(y),a.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),r.register(y,y.id,y),t.memory.geometries++),y}function h(g){const y=g.attributes;for(const _ in y)e.update(y[_],i.ARRAY_BUFFER)}function d(g){const y=g.index,_=g.attributes.position;let p=0;if(_===void 0)return;const v=y!==null?y.count:_.count-1,S=_.count>=65535?Dp:Lp,w=new S(Math.ceil(v/3)*6,1),m=w.array;if(y!==null){const x=y.array;p=y.version;for(let b=0,R=0;b<v;b+=3){const E=x[b+0],C=x[b+1],z=x[b+2];m[R++]=E,m[R++]=C,m[R++]=C,m[R++]=z,m[R++]=z,m[R++]=E}}else{p=_.version;for(let x=0,b=0;x<v;x+=3){const R=x+0,E=x+1,C=x+2;m[b++]=R,m[b++]=E,m[b++]=E,m[b++]=C,m[b++]=C,m[b++]=R}}w.version=p;const M=a.get(g);M&&e.remove(M),a.set(g,w)}function u(g){const y=a.get(g);if(y){const _=g.index;_!==null&&y.version<_.version&&d(g)}else d(g);return a.get(g)}function f(){for(const g in s){const y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function AM(i,e,t){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){i.drawElements(n,u,a,d*r),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,a,d*r,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,d,0,f);let y=0;for(let _=0;_<f;_++)y+=u[_];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function RM(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:We("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function CM(i,e,t){const n=new WeakMap,s=new ht;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let S=0;f===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let w=o.attributes.position.count*S,m=1;w>e.maxTextureSize&&(m=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const M=new Float32Array(w*m*4*d),x=new Cp(M,w,m,d);x.type=kn,x.needsUpdate=!0;const b=S*4;for(let E=0;E<d;E++){const C=_[E],z=p[E],L=v[E],k=w*m*4*E;for(let V=0;V<C.count;V++){const Y=V*b;f===!0&&(s.fromBufferAttribute(C,V),M[k+Y+0]=s.x,M[k+Y+1]=s.y,M[k+Y+2]=s.z,M[k+Y+3]=0),g===!0&&(s.fromBufferAttribute(z,V),M[k+Y+4]=s.x,M[k+Y+5]=s.y,M[k+Y+6]=s.z,M[k+Y+7]=0),y===!0&&(s.fromBufferAttribute(L,V),M[k+Y+8]=s.x,M[k+Y+9]=s.y,M[k+Y+10]=s.z,M[k+Y+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new ze(w,m)},n.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function PM(i,e,t,n,s){let a=new WeakMap;function r(c){const h=s.render.frame,d=c.geometry,u=e.get(c,d);if(a.get(u)!==h&&(e.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return u}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const IM={[Th]:"LINEAR_TONE_MAPPING",[Ah]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[Ch]:"ACES_FILMIC_TONE_MAPPING",[Ih]:"AGX_TONE_MAPPING",[il]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function LM(i,e,t,n,s,a){const r=new wn(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ot;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));const d=new Vp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new vt(h,d),f=new dl(-1,1,1,-1,0,1);let g=null,y=null,_=!1,p,v=null,S=[],w=!1,m=performance.now();this.setSize=function(M,x){r.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let b=0;b<S.length;b++){const R=S[b];R.setSize&&R.setSize(M,x)}},this.setEffects=function(M){S=M,w=S.length>0&&S[0].isRenderPass===!0;const x=r.width,b=r.height;S.length>0&&o===null&&(o=new wn(x,b,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(x,b,{type:bn,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&S.some(E=>E.needsDepthTexture===!0);R!==(r.depthTexture!==null)&&(R===!0&&c===null&&(c=new wa(x,b),a===!0&&(c.format=Di,c.type=ba)),r.dispose(),r.depthTexture=R?c:null,r.resolveDepthBuffer=R,r.storeMultisampledDepthBuffer=R);for(let E=0;E<S.length;E++){const C=S[E];C.setSize&&C.setSize(x,b),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,x){if(_||M.toneMapping===Ui&&S.length===0)return!1;if(v=x,x!==null){const b=x.width,R=x.height;(r.width!==b||r.height!==R)&&this.setSize(b,R)}return w===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=Ui,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=p,_=!0;const x=performance.now(),b=(x-m)/1e3;m=x;let R=r,E=o;for(let C=0;C<S.length;C++){const z=S[C];z.enabled!==!1&&(z.render(M,E,R,b),z.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(g!==M.outputColorSpace||y!==M.toneMapping){g=M.outputColorSpace,y=M.toneMapping,d.defines={},je.getTransfer(g)===dt&&(d.defines.SRGB_TRANSFER="");const C=IM[y];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(v),M.render(u,f),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const t0=new jt,n0=new wa(1,1),i0=new Bp(1),s0=new Cp,a0=new m1,r0=new Op,$u=[],qu=[],Yu=new Float32Array(16),Ku=new Float32Array(9),Qu=new Float32Array(4);function za(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=$u[s];if(a===void 0&&(a=new Float32Array(s),$u[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ul(i,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function DM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function NM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function kM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function UM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Qt(t,n))return;Qu.set(n),i.uniformMatrix2fv(this.addr,!1,Qu),Zt(t,n)}}function FM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Qt(t,n))return;Ku.set(n),i.uniformMatrix3fv(this.addr,!1,Ku),Zt(t,n)}}function OM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Qt(t,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),Zt(t,n)}}function BM(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function HM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function GM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function VM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function WM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function XM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function $M(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function qM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function fl(i){return i.version===0&&(i.compareFunction=Tp,i.needsUpdate=!0),i}function YM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=fl(n0):a=t0,t.setTexture2D(e||a,s)}function KM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||a0,s)}function QM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fl(i0):a=r0,t.setTextureCube(e||a,s)}function ZM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||s0,s)}function JM(i){switch(i){case 5126:return DM;case 35664:return zM;case 35665:return NM;case 35666:return kM;case 35674:return UM;case 35675:return FM;case 35676:return OM;case 5124:case 35670:return BM;case 35667:case 35671:return HM;case 35668:case 35672:return GM;case 35669:case 35673:return VM;case 5125:return WM;case 36294:return XM;case 36295:return $M;case 36296:return qM;case 35678:case 36198:case 36298:case 36306:case 35682:return YM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return QM;case 36289:case 36303:case 36311:case 36292:return ZM}}function jM(i,e){i.uniform1fv(this.addr,e)}function ey(i,e){const t=za(e,this.size,2);i.uniform2fv(this.addr,t)}function ty(i,e){const t=za(e,this.size,3);i.uniform3fv(this.addr,t)}function ny(i,e){const t=za(e,this.size,4);i.uniform4fv(this.addr,t)}function iy(i,e){const t=za(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sy(i,e){const t=za(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ay(i,e){const t=za(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ry(i,e){i.uniform1iv(this.addr,e)}function oy(i,e){i.uniform2iv(this.addr,e)}function ly(i,e){i.uniform3iv(this.addr,e)}function cy(i,e){i.uniform4iv(this.addr,e)}function hy(i,e){i.uniform1uiv(this.addr,e)}function dy(i,e){i.uniform2uiv(this.addr,e)}function uy(i,e){i.uniform3uiv(this.addr,e)}function fy(i,e){i.uniform4uiv(this.addr,e)}function py(i,e,t){const n=this.cache,s=e.length,a=ul(t,s);Qt(n,a)||(i.uniform1iv(this.addr,a),Zt(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=fl(n0):r=t0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function my(i,e,t){const n=this.cache,s=e.length,a=ul(t,s);Qt(n,a)||(i.uniform1iv(this.addr,a),Zt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||a0,a[r])}function gy(i,e,t){const n=this.cache,s=e.length,a=ul(t,s);Qt(n,a)||(i.uniform1iv(this.addr,a),Zt(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fl(i0):r=r0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function xy(i,e,t){const n=this.cache,s=e.length,a=ul(t,s);Qt(n,a)||(i.uniform1iv(this.addr,a),Zt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||s0,a[r])}function _y(i){switch(i){case 5126:return jM;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ay;case 5124:case 35670:return ry;case 35667:case 35671:return oy;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return hy;case 36294:return dy;case 36295:return uy;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return xy}}class vy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=JM(t.type)}}class My{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_y(t.type)}}class yy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const ec=/(\w+)(\])?(\[|\.)?/g;function Zu(i,e){i.seq.push(e),i.map[e.id]=e}function by(i,e,t){const n=i.name,s=n.length;for(ec.lastIndex=0;;){const a=ec.exec(n),r=ec.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Zu(t,c===void 0?new vy(o,i,e):new My(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new yy(o),Zu(t,d)),t=d}}}class bo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);by(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Ju(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Sy=37297;let wy=0;function Ey(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const ju=new qe;function Ty(i){je._getMatrix(ju,je.workingColorSpace,i);const e=`mat3( ${ju.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case Ho:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ef(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Ey(i.getShaderSource(e),o)}else return a}function Ay(i,e){const t=Ty(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ry={[Th]:"Linear",[Ah]:"Reinhard",[Rh]:"Cineon",[Ch]:"ACESFilmic",[Ih]:"AgX",[il]:"Neutral",[Ph]:"Custom"};function Cy(i,e){const t=Ry[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oo=new D;function Py(){je.getLuminanceCoefficients(oo);const i=oo.x.toFixed(4),e=oo.y.toFixed(4),t=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function Ly(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dy(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function ja(i){return i!==""}function tf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(zy,Ny)}function Ny(i,e){const t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sh(t)}const ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace(ky,Uy)}function Uy(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function af(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Fy={[ir]:"SHADOWMAP_TYPE_PCF",[Za]:"SHADOWMAP_TYPE_VSM"};function Oy(i){return Fy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const By={[Is]:"ENVMAP_MODE_REFRACTION"};function Hy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":By[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Gy={[Eh]:"ENVMAP_BLENDING_MULTIPLY",[Ag]:"ENVMAP_BLENDING_MIX",[Rg]:"ENVMAP_BLENDING_ADD"};function Vy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gy[i.combine]||"ENVMAP_BLENDING_NONE"}function Wy(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=Oy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Hy(t),d=Vy(t),u=Iy(t),f=Ly(a),g=s.createProgram();let y,_,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ja).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ja).join(`
`),_.length>0&&(_+=`
`)):(y=[af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),_=[af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ui?Cy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Ay("linearToOutputTexel",t.outputColorSpace),Py(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),r=sh(r),r=tf(r,t),r=nf(r,t),o=sh(o),o=tf(o,t),o=nf(o,t),r=sf(r),o=sf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",t.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const v=p+y+r,S=p+_+o,w=Ju(s,s.VERTEX_SHADER,v),m=Ju(s,s.FRAGMENT_SHADER,S);s.attachShader(g,w),s.attachShader(g,m),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(E){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(m)||"",k=C.trim(),V=z.trim(),Y=L.trim();let W=!0,te=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,m);else{const q=ef(s,w,"vertex"),ee=ef(s,m,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+q+`
`+ee)}else k!==""?Ne("WebGLProgram: Program Info Log:",k):(V===""||Y==="")&&(te=!1);te&&(E.diagnostics={runnable:W,programLog:k,vertexShader:{log:V,prefix:y},fragmentShader:{log:Y,prefix:_}})}s.deleteShader(w),s.deleteShader(m),x=new bo(s,g),b=Dy(s,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,Sy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=m,this}let Xy=0;class $y{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new qy(e),t.set(e,n)),n}}class qy{constructor(e){this.id=Xy++,this.code=e,this.usedTimes=0}}function Yy(i){return i===Ls||i===Uo||i===Fo}function Ky(i,e,t,n,s,a){const r=new Pp,o=new $y,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,R,E,C,z){const L=E.fog,k=C.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||V,Y),te=u[x.type];let q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Ne("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));const ee=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ne=ee!==void 0?ee.length:0;let xe=0;k.morphAttributes.position!==void 0&&(xe=1),k.morphAttributes.normal!==void 0&&(xe=2),k.morphAttributes.color!==void 0&&(xe=3);let Xe,Z,ye,Re;if(te){const ve=Mi[te];Xe=ve.vertexShader,Z=ve.fragmentShader}else{Xe=x.vertexShader,Z=x.fragmentShader;const ve=o.getVertexShaderStage(x),Qe=o.getFragmentShaderStage(x);o.update(x,ve,Qe),ye=ve.id,Re=Qe.id}const Fe=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ye=C.isInstancedMesh===!0,Bt=C.isBatchedMesh===!0,Be=!!x.map,pt=!!x.matcap,At=!!W,st=At&&W.isPMREMTexture===!0,en=!!x.aoMap,zt=!!x.lightMap,Hn=!!x.bumpMap&&x.wireframe===!1,Rt=!!x.normalMap,Qn=!!x.displacementMap,tn=!!x.emissiveMap,Cn=!!x.metalnessMap,Gn=!!x.roughnessMap,Vn=x.anisotropy>0,U=x.clearcoat>0,Wn=x.diffuseRoughness>0,Ct=x.dispersion>0,Pt=x.retroreflectivity>0,he=x.iridescence>0,$t=x.sheen>0,He=x.transmission>0,$e=Vn&&!!x.anisotropyMap,P=U&&!!x.clearcoatMap,T=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,se=Wn&&!!x.diffuseRoughnessMap,j=he&&!!x.iridescenceMap,le=he&&!!x.iridescenceThicknessMap,de=$t&&!!x.sheenColorMap,Q=$t&&!!x.sheenRoughnessMap,J=!!x.specularMap,ce=!!x.specularColorMap,Ae=!!x.specularIntensityMap,I=He&&!!x.transmissionMap,K=He&&!!x.thicknessMap,ae=!!x.gradientMap,oe=!!x.alphaMap,pe=x.alphaTest>0,_e=!!x.alphaHash,Ge=!!x.extensions;let re=Ui;x.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(re=i.toneMapping);const Ke=st?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,De={shaderID:te,shaderType:x.type,shaderName:x.name,vertexShader:Xe,fragmentShader:Z,defines:x.defines,customVertexShaderID:ye,customFragmentShaderID:Re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Bt,batchingColor:Bt&&C._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&C.instanceColor!==null,instancingMorph:Ye&&C.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:pt,envMap:At,envMapMode:At&&W.mapping,envMapPMREM:st,envMapMaxLod:st?Ke.length-1:null,envMapSize:st?Ke[0].width:null,aoMap:en,lightMap:zt,bumpMap:Hn,normalMap:Rt,displacementMap:Qn,emissiveMap:tn,normalMapObjectSpace:Rt&&x.normalMapType===kg,normalMapTangentSpace:Rt&&x.normalMapType===Bo,packedNormalMap:Rt&&x.normalMapType===Bo&&Yy(x.normalMap.format),metalnessMap:Cn,roughnessMap:Gn,anisotropy:Vn,anisotropyMap:$e,clearcoat:U,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:B,diffuseRoughness:Wn,diffuseRoughnessMap:se,dispersion:Ct,retroreflection:Pt,iridescence:he,iridescenceMap:j,iridescenceThicknessMap:le,sheen:$t,sheenColorMap:de,sheenRoughnessMap:Q,specularMap:J,specularColorMap:ce,specularIntensityMap:Ae,transmission:He,transmissionMap:I,thicknessMap:K,gradientMap:ae,opaque:x.transparent===!1&&x.blending===sr&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:pe,alphaHash:_e,combine:x.combine,mapUv:Be&&f(x.map.channel),aoMapUv:en&&f(x.aoMap.channel),lightMapUv:zt&&f(x.lightMap.channel),bumpMapUv:Hn&&f(x.bumpMap.channel),normalMapUv:Rt&&f(x.normalMap.channel),displacementMapUv:Qn&&f(x.displacementMap.channel),emissiveMapUv:tn&&f(x.emissiveMap.channel),metalnessMapUv:Cn&&f(x.metalnessMap.channel),roughnessMapUv:Gn&&f(x.roughnessMap.channel),anisotropyMapUv:$e&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ce&&f(x.specularColorMap.channel),specularIntensityMapUv:Ae&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:K&&f(x.thicknessMap.channel),alphaMapUv:oe&&f(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Rt||Vn),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!k.attributes.uv&&(Be||oe),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&Rt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:xe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ve=>ve.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&je.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:tn&&x.emissiveMap.isVideoTexture===!0&&je.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===zn,flipSided:x.side===yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ge&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&x.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function y(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(_(b,x),p(b,x)),b.push(x.customProgramCacheKey),b.join()}function _(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function v(x){const b=u[x.type];let R;if(b){const E=Mi[b];R=_r.clone(E.uniforms)}else R=x.uniforms;return R}function S(x,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new Wy(i,b,x,s),c.push(R),h.set(b,R)),R}function w(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function m(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:m,programs:c,dispose:M}}function Qy(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function Zy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function of(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,_,p){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:r(u),groupOrder:y,renderOrder:u.renderOrder,z:_,group:p},i[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=r(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=_,v.group=p),e++,v}function l(u,f,g,y,_,p,v){v.reversedDepth===!0&&(_=-_);const S=o(u,f,g,y,_,p);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(u,f,g,y,_,p){const v=o(u,f,g,y,_,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||Zy),n.length>1&&n.sort(f||rf),s.length>1&&s.sort(f||rf)}function d(){for(let u=e,f=i.length;u<f;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:d,sort:h}}function Jy(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new of,i.set(n,[r])):s>=a.length?(r=new of,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function jy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Te};break;case"SpotLight":t={position:new D,direction:new D,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function eb(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let tb=0;function nb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ib(i){const e=new jy,t=eb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,a=new Je,r=new Je;function o(c){let h=0,d=0,u=0,f=0,g=0,y=0,_=0,p=0,v=0,S=0,w=0,m=0,M=0,x=0,b=0,R=0;c.sort(nb);for(let C=0,z=c.length;C<z;C++){const L=c[C],k=L.color,V=L.intensity,Y=L.distance;let W=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ls?W=L.shadow.map.texture:W=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*V,d+=k.g*V,u+=k.b*V;else if(L.isSunLight){const te=e.get(L);if(te.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const q=L.shadow,ee=t.get(L);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=W;const ne=q.getViewportCount();for(let xe=0;xe<ne;xe++)n.sunShadowMatrix[y+xe]=q.getMatrix(xe),n.sunShadowCascade[y+xe]=q._cascadeData[xe];y+=ne,g++}n.sun[f]=te,f++}else if(L.isDirectionalLight){const te=e.get(L);if(te.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const q=L.shadow,ee=t.get(L);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.directionalShadow[_]=ee,n.directionalShadowMap[_]=W,n.directionalShadowMatrix[_]=L.shadow.matrix,m++}n.directional[_]=te,_++}else if(L.isSpotLight){const te=e.get(L);te.position.setFromMatrixPosition(L.matrixWorld),te.color.copy(k).multiplyScalar(V),te.distance=Y,te.coneCos=Math.cos(L.angle),te.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),te.decay=L.decay,n.spot[v]=te;const q=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,q.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=q.matrix,L.castShadow){const ee=t.get(L);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=W,x++}v++}else if(L.isRectAreaLight){const te=e.get(L);te.color.copy(k).multiplyScalar(V),te.halfWidth.set(L.width*.5,0,0),te.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=te,S++}else if(L.isPointLight){const te=e.get(L);if(te.color.copy(L.color).multiplyScalar(L.intensity),te.distance=L.distance,te.decay=L.decay,L.castShadow){const q=L.shadow,ee=t.get(L);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,n.pointShadow[p]=ee,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=L.shadow.matrix,M++}n.point[p]=te,p++}else if(L.isHemisphereLight){const te=e.get(L);te.skyColor.copy(L.color).multiplyScalar(V),te.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[w]=te,w++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const E=n.hash;(E.sunLength!==f||E.directionalLength!==_||E.pointLength!==p||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==w||E.numSunShadows!==g||E.numDirectionalShadows!==m||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=_,n.spot.length=v,n.rectArea.length=S,n.point.length=p,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.directionalShadowMatrix.length=m,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=_,E.pointLength=p,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=w,E.numSunShadows=g,E.numDirectionalShadows=m,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=b,n.version=tb++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,_=0;const p=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){const w=c[v];if(w.isSunLight){const m=n.sun[d];m.direction.setFromMatrixPosition(w.matrixWorld),m.direction.transformDirection(p),d++}else if(w.isDirectionalLight){const m=n.directional[u];m.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(p),u++}else if(w.isSpotLight){const m=n.spot[g];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(p),m.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(p),g++}else if(w.isRectAreaLight){const m=n.rectArea[y];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(p),r.identity(),a.copy(w.matrixWorld),a.premultiply(p),r.extractRotation(a),m.halfWidth.set(w.width*.5,0,0),m.halfHeight.set(0,w.height*.5,0),m.halfWidth.applyMatrix4(r),m.halfHeight.applyMatrix4(r),y++}else if(w.isPointLight){const m=n.point[f];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){const m=n.hemi[_];m.direction.setFromMatrixPosition(w.matrixWorld),m.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function lf(i){const e=new ib(i),t=[],n=[],s=[];function a(d){h.camera=d,t.length=0,n.length=0,s.length=0}function r(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function sb(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new lf(i),e.set(s,[o])):a>=r.length?(o=new lf(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ob=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],lb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],cf=new Je,qa=new D,tc=new D;function cb(i,e,t){let n=new xr;const s=new ze,a=new ze,r=new ht,o=new H1,l=new G1,c={},h=t.maxTextureSize,d={[as]:yn,[yn]:as,[zn]:zn},u=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:ab,fragmentShader:rb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ot;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new vt(g,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let p=this.type;this.render=function(M,x,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||M.length===0)return;this.type===hg&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);const R=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),z=i.state;z.setBlending(As),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const L=p!==this.type;L&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=M.length;k<V;k++){const Y=M[k],W=Y.shadow;if(W===void 0){Ne("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const te=W.getFrameExtents();s.multiply(te),a.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/te.x),s.x=a.x*te.x,W.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/te.y),s.y=a.y*te.y,W.mapSize.y=a.y));const q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||L===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Za){if(Y.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new wn(s.x,s.y,{format:Ls,type:bn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new wa(s.x,s.y,kn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=Bi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=It,W.map.depthTexture.magFilter=It}else Y.isPointLight?(W.map=new id(s.x),W.map.depthTexture=new Bp(s.x,wi)):(W.map=new wn(s.x,s.y),W.map.depthTexture=new wa(s.x,s.y,wi)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=Bi,this.type===ir?(W.map.depthTexture.compareFunction=q?Ep:wp,W.map.depthTexture.minFilter=sn,W.map.depthTexture.magFilter=sn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=It,W.map.depthTexture.magFilter=It);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const ee=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,b);const ne=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let xe=0;xe<ee;xe++){const Xe=W.getCamera(xe);if(Y.isPointLight){const Z=W.camera,ye=W.matrix,Re=Y.distance||Z.far;Re!==Z.far&&(Z.far=Re,Z.updateProjectionMatrix()),qa.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(qa),tc.copy(Z.position),tc.add(ob[xe]),Z.up.copy(lb[xe]),Z.lookAt(tc),Z.updateMatrixWorld(),ye.makeTranslation(-qa.x,-qa.y,-qa.z),cf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(cf,Z.coordinateSystem,Z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(W.map),i.clear());const Z=W.getViewport(xe);r.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),z.viewport(r)}n=W.getFrustum(xe),w(x,b,Xe,Y,ne,this.type)}W.isPointLightShadow!==!0&&this.type===Za&&v(W,b),W.needsUpdate=!1}p=this.type,_.needsUpdate=!1,i.setRenderTarget(R,E,C)};function v(M,x){const b=e.update(y);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new wn(s.x,s.y,{format:Ls,type:bn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,b,f,y,null)}function S(M,x,b,R){let E=null;const C=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)E=C;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const z=E.uuid,L=x.uuid;let k=c[z];k===void 0&&(k={},c[z]=k);let V=k[L];V===void 0&&(V=E.clone(),k[L]=V,x.addEventListener("dispose",m)),E=V}if(E.visible=x.visible,E.wireframe=x.wireframe,R===Za?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const z=i.properties.get(E);z.light=b}return E}function w(M,x,b,R,E,C){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Za)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);const k=e.update(M),V=M.material;if(Array.isArray(V)){const Y=k.groups;for(let W=0,te=Y.length;W<te;W++){const q=Y[W],ee=V[q.materialIndex];if(ee&&ee.visible){const ne=S(M,ee,R,C);M.onBeforeShadow(i,M,x,b,k,ne,q),i.renderBufferDirect(b,null,k,ne,M,q),M.onAfterShadow(i,M,x,b,k,ne,q)}}}else if(V.visible){const Y=S(M,V,R,C);M.onBeforeShadow(i,M,x,b,k,Y,null),i.renderBufferDirect(b,null,k,Y,M,null),M.onAfterShadow(i,M,x,b,k,Y,null)}}const L=M.children;for(let k=0,V=L.length;k<V;k++)w(L[k],x,b,R,E,C)}function m(M){M.target.removeEventListener("dispose",m);for(const b in c){const R=c[b],E=M.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function hb(i,e){function t(){let I=!1;const K=new ht;let ae=null;const oe=new ht(0,0,0,0);return{setMask:function(pe){ae!==pe&&!I&&(i.colorMask(pe,pe,pe,pe),ae=pe)},setLocked:function(pe){I=pe},setClear:function(pe,_e,Ge,re,Ke){Ke===!0&&(pe*=re,_e*=re,Ge*=re),K.set(pe,_e,Ge,re),oe.equals(K)===!1&&(i.clearColor(pe,_e,Ge,re),oe.copy(K))},reset:function(){I=!1,ae=null,oe.set(-1,0,0,0)}}}function n(){let I=!1,K=!1,ae=null,oe=null,pe=null;return{setReversed:function(_e){if(K!==_e){const Ge=e.get("EXT_clip_control");_e?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),K=_e;const re=pe;pe=null,this.setClear(re)}},getReversed:function(){return K},setTest:function(_e){_e?be(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(_e){ae!==_e&&!I&&(i.depthMask(_e),ae=_e)},setFunc:function(_e){if(K&&(_e=qg[_e]),oe!==_e){switch(_e){case xc:i.depthFunc(i.NEVER);break;case _c:i.depthFunc(i.ALWAYS);break;case vc:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Mc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case bc:i.depthFunc(i.GREATER);break;case Sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=_e}},setLocked:function(_e){I=_e},setClear:function(_e){pe!==_e&&(pe=_e,K&&(_e=1-_e),i.clearDepth(_e))},reset:function(){I=!1,ae=null,oe=null,pe=null,K=!1}}}function s(){let I=!1,K=null,ae=null,oe=null,pe=null,_e=null,Ge=null,re=null,Ke=null;return{setTest:function(De){I||(De?be(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(De){K!==De&&!I&&(i.stencilMask(De),K=De)},setFunc:function(De,ve,Qe){(ae!==De||oe!==ve||pe!==Qe)&&(i.stencilFunc(De,ve,Qe),ae=De,oe=ve,pe=Qe)},setOp:function(De,ve,Qe){(_e!==De||Ge!==ve||re!==Qe)&&(i.stencilOp(De,ve,Qe),_e=De,Ge=ve,re=Qe)},setLocked:function(De){I=De},setClear:function(De){Ke!==De&&(i.clearStencil(De),Ke=De)},reset:function(){I=!1,K=null,ae=null,oe=null,pe=null,_e=null,Ge=null,re=null,Ke=null}}}const a=new t,r=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,g=[],y=null,_=!1,p=null,v=null,S=null,w=null,m=null,M=null,x=null,b=new Te(0,0,0),R=0,E=!1,C=null,z=null,L=null,k=null,V=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,te=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=te>=1):q.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=te>=2);let ee=null,ne={};const xe=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),Z=new ht().fromArray(xe),ye=new ht().fromArray(Xe);function Re(I,K,ae,oe){const pe=new Uint8Array(4),_e=i.createTexture();i.bindTexture(I,_e),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<ae;Ge++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(K+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return _e}const Fe={};Fe[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),be(i.DEPTH_TEST),r.setFunc(hr),Rt(!1),Qn(Xd),be(i.CULL_FACE),zt(As);function be(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ye(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Bt(I,K){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[I]===K?!1:(i.bindFramebuffer(I,K),u[I]=K,!0)}function Be(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function pt(I,K){let ae=g,oe=!1;if(I){ae=f.get(K),ae===void 0&&(ae=[],f.set(K,ae));const pe=I.textures;if(ae.length!==pe.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ge=pe.length;_e<Ge;_e++)ae[_e]=i.COLOR_ATTACHMENT0+_e;ae.length=pe.length,oe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ae)}function At(I){return y!==I?(i.useProgram(I),y=I,!0):!1}const st={[sa]:i.FUNC_ADD,[dg]:i.FUNC_SUBTRACT,[ug]:i.FUNC_REVERSE_SUBTRACT};st[fg]=i.MIN,st[pg]=i.MAX;const en={[mg]:i.ZERO,[fp]:i.ONE,[gg]:i.SRC_COLOR,[pp]:i.SRC_ALPHA,[bg]:i.SRC_ALPHA_SATURATE,[Mg]:i.DST_COLOR,[_g]:i.DST_ALPHA,[xg]:i.ONE_MINUS_SRC_COLOR,[wh]:i.ONE_MINUS_SRC_ALPHA,[yg]:i.ONE_MINUS_DST_COLOR,[vg]:i.ONE_MINUS_DST_ALPHA,[Sg]:i.CONSTANT_COLOR,[wg]:i.ONE_MINUS_CONSTANT_COLOR,[Eg]:i.CONSTANT_ALPHA,[Tg]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(I,K,ae,oe,pe,_e,Ge,re,Ke,De){if(I===As){_===!0&&(Ye(i.BLEND),_=!1);return}if(_===!1&&(be(i.BLEND),_=!0),I!==up){if(I!==p||De!==E){if((v!==sa||m!==sa)&&(i.blendEquation(i.FUNC_ADD),v=sa,m=sa),De)switch(I){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case No:i.blendFunc(i.ONE,i.ONE);break;case $d:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",I);break}else switch(I){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case No:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $d:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qd:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",I);break}S=null,w=null,M=null,x=null,b.set(0,0,0),R=0,p=I,E=De}return}pe=pe||K,_e=_e||ae,Ge=Ge||oe,(K!==v||pe!==m)&&(i.blendEquationSeparate(st[K],st[pe]),v=K,m=pe),(ae!==S||oe!==w||_e!==M||Ge!==x)&&(i.blendFuncSeparate(en[ae],en[oe],en[_e],en[Ge]),S=ae,w=oe,M=_e,x=Ge),(re.equals(b)===!1||Ke!==R)&&(i.blendColor(re.r,re.g,re.b,Ke),b.copy(re),R=Ke),p=I,E=!1}function Hn(I,K){I.side===zn?Ye(i.CULL_FACE):be(i.CULL_FACE);let ae=I.side===yn;K&&(ae=!ae),Rt(ae),I.blending===sr&&I.transparent===!1?zt(As):zt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);const oe=I.stencilWrite;o.setTest(oe),oe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Cn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(I){C!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),C=I)}function Qn(I){I!==lg?(be(i.CULL_FACE),I!==z&&(I===Xd?i.cullFace(i.BACK):I===cg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),z=I}function tn(I){I!==L&&(W&&i.lineWidth(I),L=I)}function Cn(I,K,ae){I?(be(i.POLYGON_OFFSET_FILL),(k!==K||V!==ae)&&(k=K,V=ae,r.getReversed()&&(K=-K,ae=-ae),i.polygonOffset(K,ae))):Ye(i.POLYGON_OFFSET_FILL)}function Gn(I){I?be(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function Vn(I){I===void 0&&(I=i.TEXTURE0+Y-1),ee!==I&&(i.activeTexture(I),ee=I)}function U(I,K,ae){ae===void 0&&(ee===null?ae=i.TEXTURE0+Y-1:ae=ee);let oe=ne[ae];oe===void 0&&(oe={type:void 0,texture:void 0},ne[ae]=oe),(oe.type!==I||oe.texture!==K)&&(ee!==ae&&(i.activeTexture(ae),ee=ae),i.bindTexture(I,K||Fe[I]),oe.type=I,oe.texture=K)}function Wn(){const I=ne[ee];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ct(){try{i.compressedTexImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function he(){try{i.texSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function $t(){try{i.texSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function P(){try{i.texStorage2D(...arguments)}catch(I){We("WebGLState:",I)}}function T(){try{i.texStorage3D(...arguments)}catch(I){We("WebGLState:",I)}}function B(){try{i.texImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function se(){try{i.texImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function j(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function le(I,K){d[I]!==K&&(i.pixelStorei(I,K),d[I]=K)}function de(I){Z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function Q(I){ye.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ye.copy(I))}function J(I,K){let ae=c.get(K);ae===void 0&&(ae=new WeakMap,c.set(K,ae));let oe=ae.get(I);oe===void 0&&(oe=i.getUniformBlockIndex(K,I.name),i.uniformBlockBinding(K,oe,oe),ae.set(I,oe))}function ce(I,K,ae){const pe=c.get(K).get(I);l[pe]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,ae),l[pe]=ae)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ee=null,ne={},u={},l={},f=new WeakMap,g=[],y=null,_=!1,p=null,v=null,S=null,w=null,m=null,M=null,x=null,b=new Te(0,0,0),R=0,E=!1,C=null,z=null,L=null,k=null,V=null,Z.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:be,disable:Ye,bindFramebuffer:Bt,getBoundFramebuffer:Be,drawBuffers:pt,useProgram:At,setBlending:zt,setMaterial:Hn,setFlipSided:Rt,setCullFace:Qn,setLineWidth:tn,setPolygonOffset:Cn,setScissorTest:Gn,activeTexture:Vn,bindTexture:U,unbindTexture:Wn,compressedTexImage2D:Ct,compressedTexImage3D:Pt,texImage2D:B,texImage3D:se,pixelStorei:le,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ce,texStorage2D:P,texStorage3D:T,texSubImage2D:he,texSubImage3D:$t,compressedTexSubImage2D:He,compressedTexSubImage3D:$e,scissor:de,viewport:Q,reset:Ae}}function db(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap,d=new Set;let u;const f=new WeakMap,g=new Set,y=new FinalizationRegistry(P=>g.delete(P));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return _?new OffscreenCanvas(P,T):mr("canvas")}function v(P,T,B){let se=1;const j=$e(P);if((j.width>B||j.height>B)&&(se=B/Math.max(j.width,j.height)),se<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const le=Math.floor(se*j.width),de=Math.floor(se*j.height);u===void 0&&(u=p(le,de));const Q=T?p(le,de):u;return Q.width=le,Q.height=de,Q.getContext("2d").drawImage(P,0,0,le,de),Ne("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+de+")."),Q}else return"data"in P&&Ne("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function S(P){return P.type===kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function w(P){i.generateMipmap(P)}function m(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,T,B,se,j,le=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let de;se&&(de=e.get("EXT_texture_norm16"),de||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(B===i.FLOAT&&(Q=i.R32F),B===i.HALF_FLOAT&&(Q=i.R16F),B===i.UNSIGNED_BYTE&&(Q=i.R8),B===i.UNSIGNED_SHORT&&de&&(Q=de.R16_EXT),B===i.SHORT&&de&&(Q=de.R16_SNORM_EXT)),T===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.R8UI),B===i.UNSIGNED_SHORT&&(Q=i.R16UI),B===i.UNSIGNED_INT&&(Q=i.R32UI),B===i.BYTE&&(Q=i.R8I),B===i.SHORT&&(Q=i.R16I),B===i.INT&&(Q=i.R32I)),T===i.RG&&(B===i.FLOAT&&(Q=i.RG32F),B===i.HALF_FLOAT&&(Q=i.RG16F),B===i.UNSIGNED_BYTE&&(Q=i.RG8),B===i.UNSIGNED_SHORT&&de&&(Q=de.RG16_EXT),B===i.SHORT&&de&&(Q=de.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RG8UI),B===i.UNSIGNED_SHORT&&(Q=i.RG16UI),B===i.UNSIGNED_INT&&(Q=i.RG32UI),B===i.BYTE&&(Q=i.RG8I),B===i.SHORT&&(Q=i.RG16I),B===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),B===i.UNSIGNED_INT&&(Q=i.RGB32UI),B===i.BYTE&&(Q=i.RGB8I),B===i.SHORT&&(Q=i.RGB16I),B===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),B===i.UNSIGNED_INT&&(Q=i.RGBA32UI),B===i.BYTE&&(Q=i.RGBA8I),B===i.SHORT&&(Q=i.RGBA16I),B===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(B===i.UNSIGNED_SHORT&&de&&(Q=de.RGB16_EXT),B===i.SHORT&&de&&(Q=de.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){const J=le?Ho:je.getTransfer(j);B===i.FLOAT&&(Q=i.RGBA32F),B===i.HALF_FLOAT&&(Q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Q=J===dt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&de&&(Q=de.RGBA16_EXT),B===i.SHORT&&de&&(Q=de.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(P,T){let B;return P?T===null||T===wi||T===ba?B=i.DEPTH24_STENCIL8:T===kn?B=i.DEPTH32F_STENCIL8:T===dr&&(B=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===wi||T===ba?B=i.DEPTH_COMPONENT24:T===kn?B=i.DEPTH_COMPONENT32F:T===dr&&(B=i.DEPTH_COMPONENT16),B}function b(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==It&&P.minFilter!==sn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){const T=new WeakRef(P);n.get(P).__ref=T,g.add(T),y.register(P,T,T)}function E(P){const T=n.get(P).__ref;T!==void 0&&(g.delete(T),y.unregister(T))}function C(P){L(P.target)}function z(P){k(P.target)}function L(P){P.removeEventListener("dispose",C),E(P),Y(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function k(P){P.removeEventListener("dispose",z),E(P),te(P)}function V(){for(const P of g){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):L(T))}g.clear(),d.clear()}function Y(P){const T=n.get(P);if(T.__webglInit===void 0)return;const B=P.source,se=f.get(B);if(se){const j=se[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&W(P),Object.keys(se).length===0&&f.delete(B)}n.remove(P)}function W(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const B=P.source,se=f.get(B);delete se[T.__cacheKey],r.memory.textures--}function te(P){const T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const B=P.depthTexture;if(B&&B.renderTarget===P&&L(B),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let le=0;le<T.__webglFramebuffer[j].length;le++)i.deleteFramebuffer(T.__webglFramebuffer[j][le]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const se=P.textures;for(let j=0,le=se.length;j<le;j++){const de=n.get(se[j]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),r.memory.textures--),n.remove(se[j])}n.remove(P)}let q=0;function ee(){q=0}function ne(){return q}function xe(P){q=P}function Xe(){const P=q;return P>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,P}function Z(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ye(P,T){const B=n.get(P);if(P.isVideoTexture&&$t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){const se=P.image;if(se===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(B,P,T);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+T)}function Re(P,T){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){zt(B,P,T);return}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+T)}function Fe(P,T){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){zt(B,P,T);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+T)}function be(P,T){const B=n.get(P);if(P.version>0&&B.__version!==P.version){Hn(B,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+T)}const Ye={[ya]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},Bt={[It]:i.NEAREST,[go]:i.NEAREST_MIPMAP_NEAREST,[wc]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[gp]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},Be={[Fg]:i.NEVER,[Tp]:i.ALWAYS,[Og]:i.LESS,[wp]:i.LEQUAL,[Bg]:i.EQUAL,[Ep]:i.GEQUAL,[Hg]:i.GREATER,[Gg]:i.NOTEQUAL};function pt(P,T){let B=T.magFilter,se=T.minFilter;if(T.type===kn&&T.format!==Bi&&T.format!==Di&&e.has("OES_texture_float_linear")===!1&&((B!==It||se!==It&&se!==go)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=It,se=se!==It&&se!==sn&&T.mipmaps.length>0?go:It),i.texParameteri(P,i.TEXTURE_WRAP_S,Ye[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ye[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ye[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Bt[B]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Bt[se]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===It||T.minFilter!==wc&&T.minFilter!==os||T.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function At(P,T){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C),R(T));const se=T.source;let j=f.get(se);j===void 0&&(j={},f.set(se,j));const le=Z(T);if(le!==P.__cacheKey){j[le]===void 0&&(j[le]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,B=!0),j[le].usedTimes++;const de=j[P.__cacheKey];de!==void 0&&(j[P.__cacheKey].usedTimes--,de.usedTimes===0&&W(T)),P.__cacheKey=le,P.__webglTexture=j[le].texture}return B}function st(P,T,B){return Math.floor(Math.floor(P/B)/T)}function en(P,T,B,se){const le=P.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,B,se,T.data);else{le.sort((Ae,I)=>Ae.start-I.start);let de=0;for(let Ae=1;Ae<le.length;Ae++){const I=le[de],K=le[Ae],ae=I.start+I.count,oe=st(K.start,T.width,4),pe=st(I.start,T.width,4);K.start<=ae+1&&oe===pe&&st(K.start+K.count-1,T.width,4)===oe?I.count=Math.max(I.count,K.start+K.count-I.start):(++de,le[de]=K)}le.length=de+1;const Q=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ae=0,I=le.length;Ae<I;Ae++){const K=le[Ae],ae=Math.floor(K.start/4),oe=Math.ceil(K.count/4),pe=ae%T.width,_e=Math.floor(ae/T.width),Ge=oe,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(i.TEXTURE_2D,0,pe,_e,Ge,re,B,se,T.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function zt(P,T,B){let se=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=i.TEXTURE_3D);const j=At(P,T),le=T.source;t.bindTexture(se,P.__webglTexture,i.TEXTURE0+B);const de=n.get(le);if(le.version!==de.__version||j===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const re=je.getPrimaries(je.workingColorSpace),Ke=T.colorSpace===ji?null:je.getPrimaries(T.colorSpace),De=T.colorSpace===ji||re===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let J=v(T.image,!1,s.maxTextureSize);J=He(T,J);const ce=a.convert(T.format,T.colorSpace),Ae=a.convert(T.type);let I=M(T.internalFormat,ce,Ae,T.normalized,T.colorSpace,T.isVideoTexture);pt(se,T);let K;const ae=T.mipmaps,oe=T.isVideoTexture!==!0,pe=de.__version===void 0||j===!0,_e=le.dataReady,Ge=b(T,J);if(T.isDepthTexture)I=x(T.format===Di,T.type),pe&&(oe?t.texStorage2D(i.TEXTURE_2D,1,I,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,ce,Ae,null));else if(T.isDataTexture)if(ae.length>0){oe&&pe&&t.texStorage2D(i.TEXTURE_2D,Ge,I,ae[0].width,ae[0].height);for(let re=0,Ke=ae.length;re<Ke;re++)K=ae[re],oe?_e&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,ce,Ae,K.data):t.texImage2D(i.TEXTURE_2D,re,I,K.width,K.height,0,ce,Ae,K.data);T.generateMipmaps=!1}else oe?(pe&&t.texStorage2D(i.TEXTURE_2D,Ge,I,J.width,J.height),_e&&en(T,J,ce,Ae)):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,ce,Ae,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,I,ae[0].width,ae[0].height,J.depth);for(let re=0,Ke=ae.length;re<Ke;re++)if(K=ae[re],T.format!==si)if(ce!==null)if(oe){if(_e)if(T.layerUpdates.size>0){const De=Hu(K.width,K.height,T.format,T.type);for(const ve of T.layerUpdates){const Qe=K.data.subarray(ve*De/K.data.BYTES_PER_ELEMENT,(ve+1)*De/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,ve,K.width,K.height,1,ce,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,J.depth,ce,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,I,K.width,K.height,J.depth,0,K.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,J.depth,ce,Ae,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,I,K.width,K.height,J.depth,0,ce,Ae,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{oe&&pe&&t.texStorage2D(i.TEXTURE_2D,Ge,I,ae[0].width,ae[0].height);for(let re=0,Ke=ae.length;re<Ke;re++)K=ae[re],T.format!==si?ce!==null?oe?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,ce,K.data):t.compressedTexImage2D(i.TEXTURE_2D,re,I,K.width,K.height,0,K.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?_e&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,ce,Ae,K.data):t.texImage2D(i.TEXTURE_2D,re,I,K.width,K.height,0,ce,Ae,K.data)}else if(T.isDataArrayTexture)if(oe){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,I,J.width,J.height,J.depth),_e)if(T.layerUpdates.size>0){const re=Hu(J.width,J.height,T.format,T.type);for(const Ke of T.layerUpdates){const De=J.data.subarray(Ke*re/J.data.BYTES_PER_ELEMENT,(Ke+1)*re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,J.width,J.height,1,ce,Ae,De)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,Ae,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,ce,Ae,J.data);else if(T.isData3DTexture)oe?(pe&&t.texStorage3D(i.TEXTURE_3D,Ge,I,J.width,J.height,J.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,Ae,J.data)):t.texImage3D(i.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,ce,Ae,J.data);else if(T.isFramebufferTexture){if(pe)if(oe)t.texStorage2D(i.TEXTURE_2D,Ge,I,J.width,J.height);else{let re=J.width,Ke=J.height;for(let De=0;De<Ge;De++)t.texImage2D(i.TEXTURE_2D,De,I,re,Ke,0,ce,Ae,null),re>>=1,Ke>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==re){re.appendChild(J),d.add(T),re.onpaint=Qe=>{const Ht=Qe.changedElements;for(const Zn of d)Ht.includes(Zn.image)&&(Zn.needsUpdate=!0)},re.requestPaint();return}let Ke;try{Ke=re.getElementImageDefaultSize(J)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;re.requestPaint();return}const De=Math.ceil(Ke.width),ve=Math.ceil(Ke.height);if(De===0||ve===0)return;(pe||P.__width!==De||P.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,De,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=De,P.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:De,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(oe&&pe){const re=$e(ae[0]);t.texStorage2D(i.TEXTURE_2D,Ge,I,re.width,re.height)}for(let re=0,Ke=ae.length;re<Ke;re++)K=ae[re],oe?_e&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ce,Ae,K):t.texImage2D(i.TEXTURE_2D,re,I,ce,Ae,K);T.generateMipmaps=!1}else if(oe){if(pe){const re=$e(J);t.texStorage2D(i.TEXTURE_2D,Ge,I,re.width,re.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Ae,J)}else t.texImage2D(i.TEXTURE_2D,0,I,ce,Ae,J);S(T)&&T.mipmapsAutoUpdate===!0&&w(se),de.__version=le.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Hn(P,T,B){if(T.image.length!==6)return;const se=At(P,T),j=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);const le=n.get(j);if(j.version!==le.__version||se===!0){t.activeTexture(i.TEXTURE0+B);const de=je.getPrimaries(je.workingColorSpace),Q=T.colorSpace===ji?null:je.getPrimaries(T.colorSpace),J=T.colorSpace===ji||de===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ce=T.isCompressedTexture||T.image[0].isCompressedTexture,Ae=T.image[0]&&T.image[0].isDataTexture,I=[];for(let ve=0;ve<6;ve++)!ce&&!Ae?I[ve]=v(T.image[ve],!0,s.maxCubemapSize):I[ve]=Ae?T.image[ve].image:T.image[ve],I[ve]=He(T,I[ve]);const K=I[0],ae=a.convert(T.format,T.colorSpace),oe=a.convert(T.type);let pe=M(T.internalFormat,ae,oe,T.normalized,T.colorSpace);const _e=T.isVideoTexture!==!0,Ge=le.__version===void 0||se===!0,re=j.dataReady;let Ke=b(T,K);pt(i.TEXTURE_CUBE_MAP,T);let De;if(T.isDepthTexture){if(pe=x(T.format===Di,T.type),Ge)if(_e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,K.width,K.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pe,K.width,K.height,0,ae,oe,null)}else if(ce){_e&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,pe,K.width,K.height);for(let ve=0;ve<6;ve++){De=I[ve].mipmaps;for(let Qe=0;Qe<De.length;Qe++){const Ht=De[Qe];T.format!==si?ae!==null?_e?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,0,0,Ht.width,Ht.height,ae,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,pe,Ht.width,Ht.height,0,Ht.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,0,0,Ht.width,Ht.height,ae,oe,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,pe,Ht.width,Ht.height,0,ae,oe,Ht.data)}}}else{if(De=T.mipmaps,_e&&Ge){De.length>0&&Ke++;const ve=$e(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,pe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ae){_e?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,I[ve].width,I[ve].height,ae,oe,I[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pe,I[ve].width,I[ve].height,0,ae,oe,I[ve].data);for(let Qe=0;Qe<De.length;Qe++){const Zn=De[Qe].image[ve].image;_e?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,0,0,Zn.width,Zn.height,ae,oe,Zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,pe,Zn.width,Zn.height,0,ae,oe,Zn.data)}}else{_e?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ae,oe,I[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pe,ae,oe,I[ve]);for(let Qe=0;Qe<De.length;Qe++){const Ht=De[Qe];_e?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,0,0,ae,oe,Ht.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,pe,ae,oe,Ht.image[ve])}}}S(T)&&T.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),le.__version=j.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Rt(P,T,B,se,j,le){const de=a.convert(B.format,B.colorSpace),Q=a.convert(B.type),J=M(B.internalFormat,de,Q,B.normalized,B.colorSpace),ce=n.get(T),Ae=n.get(B);if(Ae.__renderTarget=T,!ce.__hasExternalTextures){const I=Math.max(1,T.width>>le),K=Math.max(1,T.height>>le);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,le,J,I,K,T.depth,0,de,Q,null):t.texImage2D(j,le,J,I,K,0,de,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),he(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,j,Ae.__webglTexture,0,Pt(T)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,j,Ae.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qn(P,T,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const se=T.depthTexture,j=se&&se.isDepthTexture?se.type:null,le=x(T.stencilBuffer,j),de=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(T),le,T.width,T.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(T),le,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,le,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,P)}else{const se=T.textures;for(let j=0;j<se.length;j++){const le=se[j],de=a.convert(le.format,le.colorSpace),Q=a.convert(le.type),J=M(le.internalFormat,de,Q,le.normalized,le.colorSpace);he(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(T),J,T.width,T.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(T),J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tn(P,T,B){const se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(T.depthTexture);j.__renderTarget=T;const le=se?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||le.width!==T.width||le.height!==T.height)&&(le.width=T.width,le.height=T.height,T.depthTexture.needsUpdate=!0),se?be(T.depthTexture,0):ye(T.depthTexture,0);const de=j.__webglTexture,Q=Pt(T),J=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ce=T.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Bi)he(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,de,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,de,0);else if(T.depthTexture.format===Di)he(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,de,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Cn(P){const T=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const se=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){const j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",j)};se.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=se}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(B)for(let se=0;se<6;se++)tn(T.__webglFramebuffer[se],P,se);else P.texture.mipmaps.length>0?tn(T.__webglFramebuffer[0],P,0):tn(T.__webglFramebuffer,P,0);else if(B){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=i.createRenderbuffer(),Qn(T.__webglDepthbuffer[se],P,!1);else{const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Qn(T.__webglDepthbuffer,P,!1);else{const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Gn(P,T,B){const se=n.get(P);T!==void 0&&Rt(se.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Cn(P)}function Vn(P){const T=P.texture,B=n.get(P),se=n.get(T);P.addEventListener("dispose",z),R(P);const j=P.textures,le=P.isWebGLCubeRenderTarget===!0,de=j.length>1;if(de||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=T.version,r.memory.textures++),le){B.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){B.__webglFramebuffer[Q]=[];for(let J=0;J<T.mipmaps.length;J++)B.__webglFramebuffer[Q][J]=i.createFramebuffer()}else B.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){B.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)B.__webglFramebuffer[Q]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(de)for(let Q=0,J=j.length;Q<J;Q++){const ce=n.get(j[Q]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),r.memory.textures++)}if(P.samples>0&&he(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Q=0;Q<j.length;Q++){const J=j[Q];B.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Q]);const ce=a.convert(J.format,J.colorSpace),Ae=a.convert(J.type),I=M(J.internalFormat,ce,Ae,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),K=Pt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,I,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,B.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Qn(B.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),pt(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Rt(B.__webglFramebuffer[Q][J],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,J);else Rt(B.__webglFramebuffer[Q],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(T)?w(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Q=0,J=j.length;Q<J;Q++){const ce=j[Q],Ae=n.get(ce);let I=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(I=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Ae.__webglTexture),pt(I,ce),Rt(B.__webglFramebuffer,P,ce,i.COLOR_ATTACHMENT0+Q,I,0),S(ce)&&w(I)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,se.__webglTexture),pt(Q,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Rt(B.__webglFramebuffer[J],P,T,i.COLOR_ATTACHMENT0,Q,J);else Rt(B.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,Q,0);S(T)?w(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Cn(P)}function U(P){const T=P.textures;for(let B=0,se=T.length;B<se;B++){const j=T[B];if(S(j)&&j.mipmapsAutoUpdate===!0){const le=m(P),de=n.get(j).__webglTexture;t.bindTexture(le,de),w(le),t.unbindTexture()}}}const Wn=[];function Ct(P){if(P.samples>0){if(he(P)===!1){const T=P.textures,B=P.width,se=P.height;let j=i.COLOR_BUFFER_BIT;const le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(P),Q=T.length>1;if(Q)for(let ce=0;ce<T.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ce=0;ce<T.length;ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);const Ae=n.get(T[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,B,se,0,0,B,se,j,i.NEAREST),l===!0&&(Wn.length=0,Wn.push(i.COLOR_ATTACHMENT0+ce),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Wn.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ce=0;ce<T.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);const Ae=n.get(T[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Pt(P){return Math.min(s.maxSamples,P.samples)}function he(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $t(P){const T=r.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function He(P,T){const B=P.colorSpace,se=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Rn&&B!==ji&&(je.getTransfer(B)===dt?(se!==si||j!==Nn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",B)),T}function $e(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Xe,this.resetTextureUnits=ee,this.getTextureUnits=ne,this.setTextureUnits=xe,this.setTexture2D=ye,this.setTexture2DArray=Re,this.setTexture3D=Fe,this.setTextureCube=be,this.rebindTextures=Gn,this.setupRenderTarget=Vn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Cn,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=he,this.dispose=V}function ub(i,e){function t(n,s=ji){let a;const r=je.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xp)return i.BYTE;if(n===_p)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Lh)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===yp)return i.ALPHA;if(n===bp)return i.RGB;if(n===si)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===Nh)return i.RED;if(n===kh)return i.RED_INTEGER;if(n===Ls)return i.RG;if(n===Uh)return i.RG_INTEGER;if(n===Fh)return i.RGBA_INTEGER;if(n===xo||n===_o||n===vo||n===Mo)if(r===dt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===xo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===xo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Ec)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uo||n===zc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Cc||n===Pc)return r===dt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ic)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lc)return a.COMPRESSED_R11_EAC;if(n===Dc)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Uo)return a.COMPRESSED_RG11_EAC;if(n===zc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nc||n===kc||n===Uc||n===Fc||n===Oc||n===Bc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===$c||n===qc||n===Yc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Nc)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bc)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qc)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kc||n===Qc||n===Zc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Kc)return r===dt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===jc||n===Fo||n===eh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Jc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ba?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class mb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Hp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Kt({vertexShader:fb,fragmentShader:pb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gb extends cs{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const y=typeof XRWebGLBinding<"u",_=new mb,p={},v=t.getContextAttributes();let S=null,w=null;const m=[],M=[],x=new ze;let b=null,R=null;const E=new Mn;E.viewport=new ht;const C=new Mn;C.viewport=new ht;const z=[E,C],L=new hx;let k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ye=m[Z];return ye===void 0&&(ye=new Dl,m[Z]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Z){let ye=m[Z];return ye===void 0&&(ye=new Dl,m[Z]=ye),ye.getGripSpace()},this.getHand=function(Z){let ye=m[Z];return ye===void 0&&(ye=new Dl,m[Z]=ye),ye.getHandSpace()};function Y(Z){const ye=M.indexOf(Z.inputSource);if(ye===-1)return;const Re=m[ye];Re!==void 0&&(Re.update(Z.inputSource,Z.frame,c||r),Re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",te);for(let Z=0;Z<m.length;Z++){const ye=M[Z];ye!==null&&(M[Z]=null,m[Z].disconnect(ye))}k=null,V=null,_.reset();for(const Z in p)delete p[Z];if(e.setRenderTarget(S),f=null,u=null,d=null,s=null,w=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),R!==null){const Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Fe=null,be=null;v.depth&&(be=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=v.stencil?Di:Bi,Fe=v.stencil?ba:wi);const Ye={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Ye),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new wn(u.textureWidth,u.textureHeight,{format:si,type:Nn,depthTexture:new wa(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new wn(f.framebufferWidth,f.framebufferHeight,{format:si,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(Z){for(let ye=0;ye<Z.removed.length;ye++){const Re=Z.removed[ye],Fe=M.indexOf(Re);Fe>=0&&(M[Fe]=null,m[Fe].disconnect(Re))}for(let ye=0;ye<Z.added.length;ye++){const Re=Z.added[ye];let Fe=M.indexOf(Re);if(Fe===-1){for(let Ye=0;Ye<m.length;Ye++)if(Ye>=M.length){M.push(Re),Fe=Ye;break}else if(M[Ye]===null){M[Ye]=Re,Fe=Ye;break}if(Fe===-1)break}const be=m[Fe];be&&be.connect(Re)}}function q(Z,ye){ye===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ye.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ye=Z.near,Re=Z.far;_.texture!==null&&(_.depthNear>0&&(ye=_.depthNear),_.depthFar>0&&(Re=_.depthFar)),L.near=C.near=E.near=ye,L.far=C.far=E.far=Re,(k!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,V=L.far),L.layers.mask=Z.layers.mask|6,E.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;const Fe=Z.parent,be=L.cameras;q(L,Fe);for(let Ye=0;Ye<be.length;Ye++)q(be[Ye],Fe);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,L,Fe)};function ee(Z,ye,Re){Re===null?Z.matrix.copy(ye.matrixWorld):(Z.matrix.copy(Re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ye.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ye.projectionMatrix),Z.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Sa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let ne=null;function xe(Z,ye){if(h=ye.getViewerPose(c||r),g=ye,h!==null){const Re=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Fe=!1;Re.length!==L.cameras.length&&(L.cameras.length=0,Fe=!0);for(let Be=0;Be<Re.length;Be++){const pt=Re[Be];let At=null;if(f!==null)At=f.getViewport(pt);else{const en=d.getViewSubImage(u,pt);At=en.viewport,Be===0&&(e.setRenderTargetTextures(w,en.colorTexture,en.depthStencilTexture),e.setRenderTarget(w))}let st=z[Be];st===void 0&&(st=new Mn,st.layers.enable(Be),st.viewport=new ht,z[Be]=st),st.matrix.fromArray(pt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(pt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(At.x,At.y,At.width,At.height),Be===0&&(L.matrix.copy(st.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Fe===!0&&L.cameras.push(st)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();const Be=d.getDepthInformation(Re[0]);Be&&Be.isValid&&Be.texture&&_.init(Be,s.renderState)}if(be&&be.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Be=0;Be<Re.length;Be++){const pt=Re[Be].camera;if(pt){let At=p[pt];At||(At=new Hp,p[pt]=At);const st=d.getCameraImage(pt);At.sourceTexture=st}}}}for(let Re=0;Re<m.length;Re++){const Fe=M[Re],be=m[Re];Fe!==null&&be!==void 0&&be.update(Fe,ye,c||r)}ne&&ne(Z,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),g=null}const Xe=new Qp;Xe.setAnimationLoop(xe),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}}const xb=new Je,o0=new qe;o0.set(-1,0,0,0,1,0,0,0,1);function _b(i,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,Gp(i)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,v,S,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(_,p):p.isMeshLambertMaterial?(a(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(_,p),d(_,p)):p.isMeshPhongMaterial?(a(_,p),h(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(_,p),u(_,p),p.isMeshPhysicalMaterial&&f(_,p,w)):p.isMeshMatcapMaterial?(a(_,p),g(_,p)):p.isMeshDepthMaterial?a(_,p):p.isMeshDistanceMaterial?(a(_,p),y(_,p)):p.isMeshNormalMaterial?a(_,p):p.isLineBasicMaterial?(r(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?l(_,p,v,S):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===yn&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===yn&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const v=e.get(p),S=v.envMap,w=v.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(xb.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(o0),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function r(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,v,S){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*v,_.scale.value=S*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function d(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function u(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function f(_,p,v){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function y(_,p){const v=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vb(i,e,t,n){let s={},a={};function r(v,S){const w=S.program;n.uniformBlockBinding(v,w,s[v.id])}function o(v,S){let w=s[v.id];w===void 0&&(g(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",_));const m=S.program;n.updateUBOMapping(v,m);const M=e.render.frame;a[v.id]!==M&&(c(v),a[v.id]=M)}function l(v){const S=i.createBuffer(),w=v.__size,m=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,m),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){const S=s[v.id],w=v.uniforms,m=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,x=w.length;M<x;M++){const b=w[M];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)h(b[R],M,R,m);else h(b,M,0,m)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,w,m){if(u(v,S,w,m)===!0){const M=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){const E=x[R],C=y(E,!0);d(E,v.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function d(v,S,w){typeof v=="number"||typeof v=="boolean"?S[w]=v:v.isMatrix3?(S[w]=v.elements[0],S[w+1]=v.elements[1],S[w+2]=v.elements[2],S[w+3]=0,S[w+4]=v.elements[3],S[w+5]=v.elements[4],S[w+6]=v.elements[5],S[w+7]=0,S[w+8]=v.elements[6],S[w+9]=v.elements[7],S[w+10]=v.elements[8],S[w+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-w),w):v.toArray(S,w)}function u(v,S,w,m){const M=v.value,x=S+"_"+w;if(Array.isArray(M)){m[x]===void 0&&(m[x]=[]);const b=m[x];let R=!1;for(let E=0;E<M.length;E++)f(M[E],b,E)===!0&&(R=!0);return R}return f(M,m,x)}function f(v,S,w){if(S[w]===void 0)return typeof v=="number"||typeof v=="boolean"?S[w]=v:ArrayBuffer.isView(v)?S[w]=v.slice():S[w]=v.clone(),!0;{const m=S[w];if(typeof v=="number"||typeof v=="boolean"){if(m!==v)return S[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(m.equals(v)===!1)return m.copy(v),!0}}return!1}function g(v){const S=v.uniforms;let w=0;const m=16;for(let x=0,b=S.length;x<b;x++){const R=Array.isArray(S[x])?S[x]:[S[x]];for(let E=0,C=R.length;E<C;E++){const z=R[E],L=Array.isArray(z.value)?z.value:[z.value],k=Array.isArray(S[x])||Array.isArray(z.value);let V=w;for(let W=0,te=L.length;W<te;W++){const q=L[W],ee=y(q,k),ne=w%m,xe=ne%ee.boundary,Xe=ne+xe;w+=xe,Xe!==0&&m-Xe<ee.storage&&(w+=m-Xe),W===0&&(V=w),w+=ee.storage}const Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((w-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}const M=w%m;return M>0&&(w+=m-M),v.__size=w,v.__cache={},this}function y(v,S){const w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function _(v){const S=v.target;S.removeEventListener("dispose",_),i.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);s={},a={}}return{bind:r,update:o,dispose:p}}const Mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mi=null;function yb(){return mi===null&&(mi=new Xh(Mb,16,16,Ls,bn),mi.name="DFG_LUT",mi.minFilter=sn,mi.magFilter=sn,mi.wrapS=yi,mi.wrapT=yi,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}class bb{constructor(e={}){const{canvas:t=Xg(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Nn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const y=f,_=new Set([Fh,Uh,kh]),p=new Set([Nn,wi,dr,ba,Dh,zh]),v=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let m=null,M=null;const x=[],b=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,z=null,L=null,k=null,V=null;this._outputColorSpace=Vt;let Y=0,W=0,te=null,q=-1,ee=null;const ne=new ht,xe=new ht;let Xe=null;const Z=new Te(0);let ye=0,Re=t.width,Fe=t.height,be=1,Ye=null,Bt=null;const Be=new ht(0,0,Re,Fe),pt=new ht(0,0,Re,Fe);let At=!1;const st=new xr,en=new qh;let zt=!1,Hn=!1;const Rt=new Je,Qn=new D,tn=new ht,Cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gn=!1;function Vn(){return te===null?be:1}let U=n;function Wn(A,N){return t.getContext(A,N)}let Ct,Pt,he,$t,He,$e,P,T,B,se,j,le,de,Q,J,ce,Ae,I,K,ae,oe,pe,_e;try{const A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sh}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ve,!1),U===null){const N="webgl2";if(U=Wn(N,A),U===null)throw Wn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(A){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),We("WebGLRenderer: "+A.message),A}function Ge(){Ct=new EM(U),Ct.init(),oe=new ub(U,Ct),Pt=new pM(U,Ct,e,oe),he=new hb(U,Ct),Pt.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),L=U.createFramebuffer(),k=U.createFramebuffer(),V=U.createFramebuffer(),$t=new RM(U),He=new Qy,$e=new db(U,Ct,he,He,Pt,oe,$t),P=new wM(E),T=new Tx(U),pe=new uM(U,T),B=new TM(U,T,$t,pe),se=new PM(U,B,T,pe,$t),I=new CM(U,Pt,$e),J=new mM(He),j=new Ky(E,P,Ct,Pt,pe,J),le=new _b(E,He),de=new Jy,Q=new sb(Ct),Ae=new dM(E,P,he,se,g,l),ce=new cb(E,se,Pt),_e=new vb(U,$t,Pt,he),K=new fM(U,Ct,$t),ae=new AM(U,Ct,$t),$t.programs=j.programs,E.capabilities=Pt,E.extensions=Ct,E.properties=He,E.renderLists=de,E.shadowMap=ce,E.state=he,E.info=$t}y!==Nn&&(R=new LM(y,t.width,t.height,o,s,a));const re=new gb(E,U);this.xr=re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=Ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(A){A===void 0||A===be||(be=A,this.setSize(Re,Fe,!1))},this.getSize=function(A){return A.set(Re,Fe)},this.setSize=function(A,N,X=!0){if(re.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=A,Fe=N,t.width=Math.floor(A*be),t.height=Math.floor(N*be),X===!0&&(t.style.width=A+"px",t.style.height=N+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(Re*be,Fe*be).floor()},this.setDrawingBufferSize=function(A,N,X){Re=A,Fe=N,be=X,t.width=Math.floor(A*X),t.height=Math.floor(N*X),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,N)},this.setEffects=function(A){if(y===Nn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let N=0;N<A.length;N++)if(A[N].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ne)},this.getViewport=function(A){return A.copy(Be)},this.setViewport=function(A,N,X,H){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,N,X,H),he.viewport(ne.copy(Be).multiplyScalar(Vn()).round())},this.getScissor=function(A){return A.copy(pt)},this.setScissor=function(A,N,X,H){A.isVector4?pt.set(A.x,A.y,A.z,A.w):pt.set(A,N,X,H),he.scissor(xe.copy(pt).multiplyScalar(Vn()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(A){he.setScissorTest(At=A)},this.setOpaqueSort=function(A){Ye=A},this.setTransparentSort=function(A){Bt=A},this.getClearColor=function(A){return A.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,X=!0){let H=0;if(A){let G=!1;if(te!==null){const ue=te.texture.format;G=_.has(ue)}if(G){const ue=te.texture.type,Ce=p.has(ue),fe=Ae.getClearColor(),we=Ae.getClearAlpha(),ke=fe.r,Ve=fe.g,at=fe.b;Ce?(v[0]=ke,v[1]=Ve,v[2]=at,v[3]=we,U.clearBufferuiv(U.COLOR,0,v)):(S[0]=ke,S[1]=Ve,S[2]=at,S[3]=we,U.clearBufferiv(U.COLOR,0,S))}else H|=U.COLOR_BUFFER_BIT}N&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),R!==null&&R.dispose(),Ae.dispose(),de.dispose(),Q.dispose(),$e.dispose(),He.dispose(),P.dispose(),se.dispose(),B.dispose(),pe.dispose(),_e.dispose(),j.dispose(),re.dispose(),re.removeEventListener("sessionstart",pd),re.removeEventListener("sessionend",md),hs.stop()};function Ke(A){A.preventDefault(),Go("WebGLRenderer: Context Lost."),C=!0}function De(){Go("WebGLRenderer: Context Restored."),C=!1;const A=$t.autoReset,N=ce.enabled,X=ce.autoUpdate,H=ce.needsUpdate,G=ce.type;Ge(),$t.autoReset=A,ce.enabled=N,ce.autoUpdate=X,ce.needsUpdate=H,ce.type=G}function ve(A){We("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qe(A){const N=A.target;N.removeEventListener("dispose",Qe),Ht(N)}function Ht(A){Zn(A),He.remove(A)}function Zn(A){const N=He.get(A).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,X,H,G,ue){N===null&&(N=Cn);const Ce=G.isMesh&&G.matrixWorld.determinantAffine()<0,fe=P0(A,N,X,H,G);he.setMaterial(H,Ce);let we=X.index,ke=1;if(H.wireframe===!0){if(we=B.getWireframeAttribute(X),we===void 0)return;ke=2}const Ve=X.drawRange,at=X.attributes.position;let Ie=Ve.start*ke,tt=(Ve.start+Ve.count)*ke;ue!==null&&(Ie=Math.max(Ie,ue.start*ke),tt=Math.min(tt,(ue.start+ue.count)*ke)),we!==null?(Ie=Math.max(Ie,0),tt=Math.min(tt,we.count)):at!=null&&(Ie=Math.max(Ie,0),tt=Math.min(tt,at.count));const Nt=tt-Ie;if(Nt<0||Nt===1/0)return;pe.setup(G,H,fe,X,we);let St,yt=K;if(we!==null&&(St=T.get(we),yt=ae,yt.setIndex(St)),G.isMesh)H.wireframe===!0?(he.setLineWidth(H.wireframeLinewidth*Vn()),yt.setMode(U.LINES)):yt.setMode(U.TRIANGLES);else if(G.isLine){let an=H.linewidth;an===void 0&&(an=1),he.setLineWidth(an*Vn()),G.isLineSegments?yt.setMode(U.LINES):G.isLineLoop?yt.setMode(U.LINE_LOOP):yt.setMode(U.LINE_STRIP)}else G.isPoints?yt.setMode(U.POINTS):G.isSprite&&yt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))yt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const an=G._multiDrawStarts,Pe=G._multiDrawCounts,mn=G._multiDrawCount,lt=we?T.get(we).bytesPerElement:1,ds=He.get(H).currentProgram.getUniforms();for(let rn=0;rn<mn;rn++)ds.setValue(U,"_gl_DrawID",rn),yt.render(an[rn]/lt,Pe[rn])}else if(G.isInstancedMesh)yt.renderInstances(Ie,Nt,G.count);else if(X.isInstancedBufferGeometry){const an=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Pe=Math.min(X.instanceCount,an);yt.renderInstances(Ie,Nt,Pe)}else yt.render(Ie,Nt)};function fd(A,N,X,H){z!==null&&A.isNodeMaterial&&z.setObject(H,A),zt===!0&&J.setState(A,X,!1),A.transparent===!0&&A.side===zn&&A.forceSinglePass===!1?(A.side=yn,A.needsUpdate=!0,Ua(A,N,H),A.side=as,A.needsUpdate=!0,Ua(A,N,H),A.side=zn):Ua(A,N,H)}this.compile=function(A,N,X=null){X===null&&(X=A),z!==null&&z.renderStart(A,N,X),M=Q.get(X),M.init(N),b.push(M),X.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),A!==X&&A.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),Hn=this.localClippingEnabled,zt=J.init(this.clippingPlanes,Hn),zt===!0&&J.setGlobalState(this.clippingPlanes,N),z!==null&&ce.render(M.state.shadowsArray,X,N);const H=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ue=G.material;if(ue)if(Array.isArray(ue))for(let Ce=0;Ce<ue.length;Ce++){const fe=ue[Ce];fd(fe,X,N,G),H.add(fe)}else fd(ue,X,N,G),H.add(ue)}),M=b.pop(),z!==null&&z.renderEnd(),H},this.compileAsync=function(A,N,X=null){const H=this.compile(A,N,X);return new Promise(G=>{function ue(){if(H.forEach(function(Ce){const we=He.get(Ce).currentProgram;(we===void 0||we.isReady())&&H.delete(Ce)}),H.size===0){G(A);return}setTimeout(ue,10)}Ct.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let xl=null;function R0(A){xl&&xl(A)}function pd(){hs.stop()}function md(){hs.start()}const hs=new Qp;hs.setAnimationLoop(R0),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(A){xl=A,re.setAnimationLoop(A),A===null?hs.stop():hs.start()},re.addEventListener("sessionstart",pd),re.addEventListener("sessionend",md),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;z!==null&&z.renderStart(A,N);const X=re.enabled===!0&&re.isPresenting===!0,H=R!==null&&(te===null||X)&&R.begin(E,te);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(N),N=re.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,N,te),M=Q.get(A,b.length),M.init(N),M.state.textureUnits=$e.getTextureUnits(),b.push(M),Rt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?en.setFromArrayCamera(N):st.setFromProjectionMatrix(Rt,ai,N.reversedDepth),Hn=this.localClippingEnabled,zt=J.init(this.clippingPlanes,Hn),m=de.get(A,x.length),m.init(),x.push(m),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){const Ce=E.xr.getDepthSensingMesh();Ce!==null&&_l(Ce,N,-1/0,E.sortObjects)}_l(A,N,0,E.sortObjects),m.finish(),z!==null&&z.updateLights(M.state.lightsArray),E.sortObjects===!0&&m.sort(Ye,Bt),Gn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Gn&&Ae.addToRenderList(m,A),this.info.autoReset===!0&&this.info.reset(),zt===!0&&J.beginShadows();const G=M.state.shadowsArray;if(ce.render(G,A,N),zt===!0&&J.endShadows(),(H&&R.hasRenderPass())===!1){const Ce=m.opaque,fe=m.transmissive;if(M.setupLights(),N.isArrayCamera){const we=N.cameras;if(fe.length>0)for(let ke=0,Ve=we.length;ke<Ve;ke++){const at=we[ke];xd(Ce,fe,A,at)}Gn&&Ae.render(A);for(let ke=0,Ve=we.length;ke<Ve;ke++){const at=we[ke];gd(m,A,at,at.viewport)}}else fe.length>0&&xd(Ce,fe,A,N),Gn&&Ae.render(A),gd(m,A,N)}te!==null&&W===0&&($e.updateMultisampleRenderTarget(te),$e.updateRenderTargetMipmap(te)),H&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,N),pe.resetDefaultState(),q=-1,ee=null,b.pop(),b.length>0?(M=b[b.length-1],$e.setTextureUnits(M.state.textureUnits),zt===!0&&J.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?m=x[x.length-1]:m=null,z!==null&&z.renderEnd()};function _l(A,N,X,H){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){const Ce=N.isArrayCamera?en:st;if(!A.frustumCulled||A.intersectsFrustum(Ce)){H&&tn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Rt);const fe=se.update(A),we=A.material;we.visible&&m.push(A,fe,we,X,tn.z,null,N)}}else if(A.isMesh||A.isLine||A.isPoints){const Ce=N.isArrayCamera?en:st;if(!A.frustumCulled||A.intersectsFrustum(Ce)){const fe=se.update(A),we=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),tn.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),tn.copy(fe.boundingSphere.center)),tn.applyMatrix4(A.matrixWorld).applyMatrix4(Rt)),Array.isArray(we)){const ke=fe.groups;for(let Ve=0,at=ke.length;Ve<at;Ve++){const Ie=ke[Ve],tt=we[Ie.materialIndex];tt&&tt.visible&&m.push(A,fe,tt,X,tn.z,Ie,N)}}else we.visible&&m.push(A,fe,we,X,tn.z,null,N)}}}const ue=A.children;for(let Ce=0,fe=ue.length;Ce<fe;Ce++)_l(ue[Ce],N,X,H)}function gd(A,N,X,H){const{opaque:G,transmissive:ue,transparent:Ce}=A;M.setupLightsView(X),zt===!0&&J.setGlobalState(E.clippingPlanes,X),H&&he.viewport(ne.copy(H)),G.length>0&&Tr(G,N,X),ue.length>0&&Tr(ue,N,X),Ce.length>0&&Tr(Ce,N,X),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function xd(A,N,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){const Ie=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new wn(1,1,{generateMipmaps:!0,type:Ie?bn:Nn,minFilter:os,samples:Math.max(4,Pt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}const ue=M.state.transmissionRenderTarget[H.id],Ce=H.viewport||ne;ue.setSize(Ce.z*E.transmissionResolutionScale,Ce.w*E.transmissionResolutionScale);const fe=E.getRenderTarget(),we=E.getActiveCubeFace(),ke=E.getActiveMipmapLevel();E.setRenderTarget(ue),E.getClearColor(Z),ye=E.getClearAlpha(),ye<1&&E.setClearColor(16777215,.5),E.clear(),Gn&&Ae.render(X);const Ve=E.toneMapping;E.toneMapping=Ui;const at=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),zt===!0&&J.setGlobalState(E.clippingPlanes,H),Tr(A,X,H),$e.updateMultisampleRenderTarget(ue),$e.updateRenderTargetMipmap(ue),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let tt=0,Nt=N.length;tt<Nt;tt++){const St=N[tt],{object:yt,geometry:an,material:Pe,group:mn}=St;if(Pe.side===zn&&yt.layers.test(H.layers)){const lt=Pe.side;Pe.side=yn,Pe.needsUpdate=!0,_d(yt,X,H,an,Pe,mn),Pe.side=lt,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&($e.updateMultisampleRenderTarget(ue),$e.updateRenderTargetMipmap(ue))}E.setRenderTarget(fe,we,ke),E.setClearColor(Z,ye),at!==void 0&&(H.viewport=at),E.toneMapping=Ve}function Tr(A,N,X){const H=N.isScene===!0?N.overrideMaterial:null;for(let G=0,ue=A.length;G<ue;G++){const Ce=A[G],{object:fe,geometry:we,group:ke}=Ce;let Ve=Ce.material;Ve.allowOverride===!0&&H!==null&&(Ve=H),fe.layers.test(X.layers)&&_d(fe,N,X,we,Ve,ke)}}function _d(A,N,X,H,G,ue){z!==null&&G.isNodeMaterial&&z.setObject(A,G),A.onBeforeRender(E,N,X,H,G,ue),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(E,N,X,H,A,ue),G.transparent===!0&&G.side===zn&&G.forceSinglePass===!1?(G.side=yn,G.needsUpdate=!0,E.renderBufferDirect(X,N,H,G,A,ue),G.side=as,G.needsUpdate=!0,E.renderBufferDirect(X,N,H,G,A,ue),G.side=zn):E.renderBufferDirect(X,N,H,G,A,ue),A.onAfterRender(E,N,X,H,G,ue)}function vd(A){let N=0;for(const X of A)X.texture!==null&&N++;return N}function Ua(A,N,X){N.isScene!==!0&&(N=Cn);const H=He.get(A),G=M.state.lights,ue=M.state.shadowsArray,Ce=G.state.version,fe=j.getParameters(A,G.state,ue,N,X,M.state.lightProbeGridArray),we=j.getProgramCacheKey(fe);let ke=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;const Ve=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=P.get(A.envMap||H.environment,Ve),H.envMapRotation=H.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",Qe),ke=new Map,H.programs=ke,H.programVariants=new Map);let at=ke.get(we);if(at!==void 0){if(H.currentProgram===at&&H.lightsStateVersion===Ce)return yd(A,fe),at}else fe.uniforms=j.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,X,fe),A.onBeforeCompile(fe,E),at=j.acquireProgram(fe,we),ke.set(we,at),H.uniforms=fe.uniforms;const Ie=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=J.uniform),yd(A,fe),H.needsLights=L0(A),H.lightsStateVersion=Ce,H.needsLights&&(Ie.ambientLightColor.value=G.state.ambient,Ie.sunLights.value=G.state.sun,Ie.sunLightShadows.value=G.state.sunShadow,Ie.directionalLights.value=G.state.directional,Ie.directionalLightShadows.value=G.state.directionalShadow,Ie.spotLights.value=G.state.spot,Ie.spotLightShadows.value=G.state.spotShadow,Ie.rectAreaLights.value=G.state.rectArea,Ie.ltc_1.value=G.state.rectAreaLTC1,Ie.ltc_2.value=G.state.rectAreaLTC2,Ie.pointLights.value=G.state.point,Ie.pointLightShadows.value=G.state.pointShadow,Ie.hemisphereLights.value=G.state.hemi,Ie.sunShadowMatrix.value=G.state.sunShadowMatrix,Ie.sunShadowCascade.value=G.state.sunShadowCascade,Ie.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ie.spotLightMatrix.value=G.state.spotLightMatrix,Ie.spotLightMap.value=G.state.spotLightMap,Ie.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=vd(M.state.lightProbeGridArray),H.currentProgram=at,H.uniformsList=null,at}function C0(A,N,X,H,G){const ue=He.get(A),Ce=ue.currentProgram.id+","+H+","+G;let fe=ue.programVariants.get(Ce);return fe===void 0?(fe=Ua(A,N,X),ue.programVariants.set(Ce,fe)):(ue.currentProgram=fe,ue.uniformsList=null,ue.outputColorSpace=H,ue.toneMapping=G),fe}function Md(A){if(A.uniformsList===null){const N=A.currentProgram.getUniforms();A.uniformsList=bo.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function yd(A,N){const X=He.get(A);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function P0(A,N,X,H,G){N.isScene!==!0&&(N=Cn),$e.resetTextureUnits();const ue=N.fog,Ce=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,fe=te===null?E.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:je.workingColorSpace,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ke=P.get(H.envMap||Ce,we),Ve=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,at=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!X.morphAttributes.position,tt=!!X.morphAttributes.normal,Nt=!!X.morphAttributes.color;let St=Ui;H.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(St=E.toneMapping);const yt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,an=yt!==void 0?yt.length:0,Pe=He.get(H),mn=M.state.lights;if(zt===!0&&(Hn===!0||A!==ee)){const wt=A===ee&&H.id===q;J.setState(H,A,wt)}let lt=!1,ds=!1;H.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==mn.state.version||G.isBatchedMesh&&Pe.batching===!1||!G.isBatchedMesh&&Pe.batching===!0||G.isBatchedMesh&&Pe.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Pe.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Pe.instancing===!1||!G.isInstancedMesh&&Pe.instancing===!0||G.isSkinnedMesh&&Pe.skinning===!1||!G.isSkinnedMesh&&Pe.skinning===!0||G.isInstancedMesh&&Pe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pe.instancingMorph===!1&&G.morphTexture!==null||Pe.envMap!==ke||H.fog===!0&&Pe.fog!==ue||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==J.numPlanes||Pe.numIntersection!==J.numIntersection)||Pe.vertexAlphas!==Ve||Pe.vertexTangents!==at||Pe.morphTargets!==Ie||Pe.morphNormals!==tt||Pe.morphColors!==Nt||Pe.morphTargetsCount!==an||Pe.numLightProbeGrids!==vd(M.state.lightProbeGridArray)?lt=!0:(Pe.outputColorSpace!==fe||Pe.toneMapping!==St)&&(ds=!0):(lt=!0,Pe.__version=H.version);let rn=Pe.currentProgram;(lt===!0||ds===!0)&&(rn=ds===!0?C0(H,N,G,fe,St):Ua(H,N,G),z&&H.isNodeMaterial&&z.onUpdateProgram(H,rn,Pe));let Ar=!1,Vi=!1,us=!1;const ot=rn.getUniforms(),Jt=Pe.uniforms;if(he.useProgram(rn.program)&&(Ar=!0,Vi=!0,us=!0),H.id!==q&&(q=H.id,Vi=!0),Ar||ee!==A){he.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ot.setValue(U,"projectionMatrix",A.projectionMatrix),ot.setValue(U,"viewMatrix",A.matrixWorldInverse);const qt=ot.map.cameraPosition;qt!==void 0&&qt.setValue(U,Qn.setFromMatrixPosition(A.matrixWorld)),Pt.logarithmicDepthBuffer&&ot.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ot.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,Vi=!0,us=!0)}if(Pe.needsLights&&(mn.state.sunShadowMap.length>0&&ot.setValue(U,"sunShadowMap",mn.state.sunShadowMap,$e),mn.state.directionalShadowMap.length>0&&ot.setValue(U,"directionalShadowMap",mn.state.directionalShadowMap,$e),mn.state.spotShadowMap.length>0&&ot.setValue(U,"spotShadowMap",mn.state.spotShadowMap,$e),mn.state.pointShadowMap.length>0&&ot.setValue(U,"pointShadowMap",mn.state.pointShadowMap,$e)),G.isSkinnedMesh){ot.setOptional(U,G,"bindMatrix"),ot.setOptional(U,G,"bindMatrixInverse");const wt=G.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),ot.setValue(U,"boneTexture",wt.boneTexture,$e))}G.isBatchedMesh&&(ot.setOptional(U,G,"batchingTexture"),ot.setValue(U,"batchingTexture",G._matricesTexture,$e),ot.setOptional(U,G,"batchingIdTexture"),ot.setValue(U,"batchingIdTexture",G._indirectTexture,$e),ot.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&ot.setValue(U,"batchingColorTexture",G._colorsTexture,$e));const Jn=X.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&I.update(G,X,rn),(Vi||Pe.receiveShadow!==G.receiveShadow)&&(Pe.receiveShadow=G.receiveShadow,ot.setValue(U,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Jt.envMapIntensity.value=N.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=yb()),Vi){if(ot.setValue(U,"toneMappingExposure",E.toneMappingExposure),Pe.needsLights&&I0(Jt,us),ue&&H.fog===!0&&le.refreshFogUniforms(Jt,ue),le.refreshMaterialUniforms(Jt,H,be,Fe,M.state.transmissionRenderTarget[A.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){const wt=w;let qt=0;for(const ui of M.state.lightProbeGridArray)ui.texture!==null&&(wt.textures[qt]=ui.texture,wt.min[qt]=ui.boundingBox.min,wt.max[qt]=ui.boundingBox.max,wt.resolution[qt]=ui.resolution,wt.intensity[qt]=ui.intensity,qt++);for(const ui in wt)wt[ui].length=qt;Jt.probesSH.value=wt.textures,Jt.probesMin.value=wt.min,Jt.probesMax.value=wt.max,Jt.probesResolution.value=wt.resolution,Jt.probesIntensity.value=wt.intensity}bo.upload(U,Md(Pe),Jt,$e)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(bo.upload(U,Md(Pe),Jt,$e),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ot.setValue(U,"center",G.center),ot.setValue(U,"modelViewMatrix",G.modelViewMatrix),ot.setValue(U,"normalMatrix",G.normalMatrix),ot.setValue(U,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){const wt=H.uniformsGroups;for(let qt=0,ui=wt.length;qt<ui;qt++){const Sd=wt[qt];_e.update(Sd,rn),_e.bind(Sd,rn)}}return rn}function I0(A,N){A.ambientLightColor.needsUpdate=N,A.sunLights.needsUpdate=N,A.sunLightShadows.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function L0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(A,N,X){const H=He.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),He.get(A.texture).__webglTexture=N,He.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){const X=He.get(A);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,X=0){te=A,Y=N,W=X;let H=null,G=!1,ue=!1;if(A){const fe=He.get(A);if(fe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(U.FRAMEBUFFER,fe.__webglFramebuffer),ne.copy(A.viewport),xe.copy(A.scissor),Xe=A.scissorTest,he.viewport(ne),he.scissor(xe),he.setScissorTest(Xe),q=-1;return}else if(fe.__webglFramebuffer===void 0)$e.setupRenderTarget(A);else if(fe.__hasExternalTextures)$e.rebindTextures(A,He.get(A.texture).__webglTexture,He.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ve=A.depthTexture;if(fe.__boundDepthTexture!==Ve){if(Ve!==null&&He.has(Ve)&&(A.width!==Ve.image.width||A.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(A)}}const we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ue=!0);const ke=He.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?H=ke[N][X]:H=ke[N],G=!0):A.samples>0&&$e.useMultisampledRTT(A)===!1?H=He.get(A).__webglMultisampledFramebuffer:Array.isArray(ke)?H=ke[X]:H=ke,ne.copy(A.viewport),xe.copy(A.scissor),Xe=A.scissorTest}else ne.copy(Be).multiplyScalar(be).round(),xe.copy(pt).multiplyScalar(be).round(),Xe=At;if(X!==0&&(H=L),he.bindFramebuffer(U.FRAMEBUFFER,H)&&he.drawBuffers(A,H),he.viewport(ne),he.scissor(xe),he.setScissorTest(Xe),G){const fe=He.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,fe.__webglTexture,X)}else if(ue){const fe=N;for(let we=0;we<A.textures.length;we++){const ke=He.get(A.textures[we]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+we,ke.__webglTexture,X,fe)}}else if(A!==null&&X!==0){const fe=He.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fe.__webglTexture,X)}q=-1};function bd(A){const N=He.get(A);return(N.__readFormat!==A.format||N.__readType!==A.type)&&(N.__readFormat=A.format,N.__readType=A.type,N.__formatReadable=Pt.textureFormatReadable(A.format),N.__typeReadable=Pt.textureTypeReadable(A.type)),N}this.readRenderTargetPixels=function(A,N,X,H,G,ue,Ce,fe=0){if(!(A&&A.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce]),Array.isArray(we)&&(we=we[0]),we){const ke=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,we);try{const Ve=A.textures[fe],at=Ve.format,Ie=Ve.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);const tt=bd(Ve);if(tt.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-H&&X>=0&&X<=A.height-G&&U.readPixels(N,X,H,G,oe.convert(at),oe.convert(Ie),ue)}finally{he.bindFramebuffer(U.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,N,X,H,G,ue,Ce,fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce]),Array.isArray(we)&&(we=we[0]),we)if(N>=0&&N<=A.width-H&&X>=0&&X<=A.height-G){const ke=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,we);const Ve=A.textures[fe],at=Ve.format,Ie=Ve.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);const tt=bd(Ve);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Nt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Nt),U.bufferData(U.PIXEL_PACK_BUFFER,ue.byteLength,U.STREAM_READ),U.readPixels(N,X,H,G,oe.convert(at),oe.convert(Ie),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(U.READ_FRAMEBUFFER,ke);const St=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await $g(U,St,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Nt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ue),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Nt),U.deleteSync(St),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,X=0){const H=Math.pow(2,-X),G=Math.floor(A.image.width*H),ue=Math.floor(A.image.height*H),Ce=N!==null?N.x:0,fe=N!==null?N.y:0;$e.setTexture2D(A,0),he.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Ce,fe,G,ue),he.unbindTexture()},this.copyTextureToTexture=function(A,N,X=null,H=null,G=0,ue=0){let Ce,fe,we,ke,Ve,at,Ie,tt,Nt;const St=A.isCompressedTexture?A.mipmaps[ue]:A.image;if(X!==null)Ce=X.max.x-X.min.x,fe=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,ke=X.min.x,Ve=X.min.y,at=X.isBox3?X.min.z:0;else{const ot=Math.pow(2,-G);Ce=Math.floor(A.width*ot),fe=Math.floor(A.height*ot),A.isDataArrayTexture?we=St.depth:A.isData3DTexture?we=Math.floor(St.depth*ot):we=1,ke=0,Ve=0,at=0}H!==null?(Ie=H.x,tt=H.y,Nt=H.z):(Ie=0,tt=0,Nt=0);const yt=oe.convert(N.format),an=oe.convert(N.type);let Pe;N.isData3DTexture?($e.setTexture3D(N,0),Pe=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($e.setTexture2DArray(N,0),Pe=U.TEXTURE_2D_ARRAY):($e.setTexture2D(N,0),Pe=U.TEXTURE_2D),he.activeTexture(U.TEXTURE0),he.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),he.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),he.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);const mn=he.getParameter(U.UNPACK_ROW_LENGTH),lt=he.getParameter(U.UNPACK_IMAGE_HEIGHT),ds=he.getParameter(U.UNPACK_SKIP_PIXELS),rn=he.getParameter(U.UNPACK_SKIP_ROWS),Ar=he.getParameter(U.UNPACK_SKIP_IMAGES);he.pixelStorei(U.UNPACK_ROW_LENGTH,St.width),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,St.height),he.pixelStorei(U.UNPACK_SKIP_PIXELS,ke),he.pixelStorei(U.UNPACK_SKIP_ROWS,Ve),he.pixelStorei(U.UNPACK_SKIP_IMAGES,at);const Vi=A.isDataArrayTexture||A.isData3DTexture,us=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){const ot=He.get(A),Jt=He.get(N),Jn=He.get(ot.__renderTarget),wt=He.get(Jt.__renderTarget);he.bindFramebuffer(U.READ_FRAMEBUFFER,Jn.__webglFramebuffer),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let qt=0;qt<we;qt++)Vi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(A).__webglTexture,G,at+qt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(N).__webglTexture,ue,Nt+qt)),U.blitFramebuffer(ke,Ve,ke+Ce,Ve+fe,Ie,tt,Ie+Ce,tt+fe,U.DEPTH_BUFFER_BIT,U.NEAREST);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||He.has(A)){const ot=He.get(A),Jt=He.get(N);he.bindFramebuffer(U.READ_FRAMEBUFFER,k),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Jn=0;Jn<we;Jn++)Vi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ot.__webglTexture,G,at+Jn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ot.__webglTexture,G),us?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Jt.__webglTexture,ue,Nt+Jn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Jt.__webglTexture,ue),G!==0?U.blitFramebuffer(ke,Ve,ke+Ce,Ve+fe,Ie,tt,Ie+Ce,tt+fe,U.COLOR_BUFFER_BIT,U.NEAREST):us?U.copyTexSubImage3D(Pe,ue,Ie,tt,Nt+Jn,ke,Ve,Ce,fe):U.copyTexSubImage2D(Pe,ue,Ie,tt,ke,Ve,Ce,fe);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else us?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Pe,ue,Ie,tt,Nt,Ce,fe,we,yt,an,St.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Pe,ue,Ie,tt,Nt,St.width,St.height,we,yt,St.data):U.texSubImage3D(Pe,ue,Ie,tt,Nt,Ce,fe,we,yt,an,St):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ue,Ie,tt,Ce,fe,yt,an,St.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ue,Ie,tt,St.width,St.height,yt,St.data):U.texSubImage2D(U.TEXTURE_2D,ue,Ie,tt,Ce,fe,yt,an,St);he.pixelStorei(U.UNPACK_ROW_LENGTH,mn),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,lt),he.pixelStorei(U.UNPACK_SKIP_PIXELS,ds),he.pixelStorei(U.UNPACK_SKIP_ROWS,rn),he.pixelStorei(U.UNPACK_SKIP_IMAGES,Ar),ue===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Pe),he.unbindTexture()},this.initRenderTarget=function(A){He.get(A).__webglFramebuffer===void 0&&$e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$e.setTextureCube(A,0):A.isData3DTexture?$e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$e.setTexture2DArray(A,0):$e.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){Y=0,W=0,te=null,he.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}const So={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Na{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Sb=new dl(-1,1,1,-1,0,1);class wb extends Ot{constructor(){super(),this.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Mt([0,2,0,0,2,0],2))}}const Eb=new wb;class sd{constructor(e){this._mesh=new vt(Eb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Sb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Tb extends Na{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_r.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new sd(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class hf extends Na{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class Ab extends Na{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Rb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ze);this._width=n.width,this._height=n.height,t=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tb(So),this.copyPass.material.blending=As,this.timer=new dx}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,a=this.passes.length;s<a;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}hf!==void 0&&(r instanceof hf?n=!0:r instanceof Ab&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class df extends Na{constructor(e,t,n=null,s=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Te}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const Cb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ta extends Na{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new Te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(a,r,{type:bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new wn(a,r,{type:bn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new wn(a,r,{type:bn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),r=Math.round(r/2)}const o=Cb;this.highPassUniforms=_r.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ze(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_r.clone(So.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:So.vertexShader,fragmentShader:So.fragmentShader,premultipliedAlpha:!0,blending:No,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Te,this._oldClearAlpha=1,this._basic=new bi,this._fsQuad=new sd(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,s),this.renderTargetsVertical[a].setSize(n,s),this.separableBlurMaterials[a].uniforms.invSize.value=new ze(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ta.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ta.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);const s=[],a=[];for(let r=1;r<e;r+=2){const o=t[r],l=r+1<e?t[r+1]:0,c=o+l;s.push((r*o+(r+1)*l)/c),a.push(c)}return new Kt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:a}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Ta.BlurDirectionX=new ze(1,0);Ta.BlurDirectionY=new ze(0,1);const lo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Pb extends Na{constructor(){super(),this.isOutputPass=!0,this.uniforms=_r.clone(lo.uniforms),this.material=new Vp({name:lo.name,uniforms:this.uniforms,vertexShader:lo.vertexShader,fragmentShader:lo.fragmentShader}),this._fsQuad=new sd(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},je.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Th?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ah?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Rh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ch?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ih?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===il?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ph&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function ad(i,e){if(i.r.core)return{v:i.core,name:"核心",color:"#ffca4a"};const t=ls[i.exit],n=e.team===i.attack,s=Cs(e,i.ps.filter(o=>o.bag>0&&!o.dead&&o.team!==e.team)),a="#ffca4a";if(e.bag)return{v:t,name:"撤離點",color:a};if(s)return{v:s,name:"攔截 "+Ue[s.a].name,color:"#ff5a6e"};const r=i.loot.filter(o=>n||o.drop).reduce((o,l)=>{const c=vi(e,l)-l.value/16;return c<o.c?{l,c}:o},{c:1e9}).l;return r&&(n||vi(e,r)<24)?{v:r,name:n?"寶物 "+r.value:"回收掉落",color:a}:{v:t,name:n?"撤離點":"守住撤離點",color:n?a:"#7fe4ff"}}const Ib={whip:"Q",ring:"E",moon:"R",reflect:"Q",ram:"E",quake:"R",bolt:"Q",dragon:"R",spike:"Q",meteor:"E",shard:"E",spikes:"R",net:"Q",sound:"E",chime:"E",void:"R",stasis:"R",ember:"Q",wave:"Q",seal:"Q",charge:"Q",bramble:"Q",slam:"E",surge:"E",erupt:"R",flock:"R",tide:"R",sunfall:"R",bagua:"R",wolf:"R",roots:"R"};function l0(i,e){const t=Ue[i.a],n=Ib[e];return{basic:t.weapon,thorn:t.passive,fire:"灼燒",blast:"爆裂",splash:"碎岩",riposte:"裂空彈反",decoy:"殘影爆裂"}[e]??(n?t.skills[n].name:"衝擊")}function Lb(i,e){const t=e.history.at(-1);if(!t)return"";const n=new Map;for(const s of e.history){const a=Ue[i.ps[s.from].a].name+"　"+l0(i.ps[s.from],s.key);n.set(a,(n.get(a)||0)+s.n)}return"<b>遭 "+Ue[i.ps[t.from].a].name+" 擊倒</b>"+[...n].sort((s,a)=>a[1]-s[1]).slice(0,3).map(([s,a])=>"<div><span>"+s+"</span><strong>"+a+"</strong></div>").join("")+(i.r.core,"<em>")+(i.r.core?"先貼牆、急停再開火。":t.key==="basic"?"武器閃金光時格擋，可立即反擊。":"猩紅圈無法格擋，要用閃避離開。")+"</em>"}const Db=new Float64Array(1);new Int32Array(Db.buffer);function uf(i,e){if(e===zg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===th||e===Sp){let t=i.getIndex();if(t===null){const a=[],r=i.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)a.push(o);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===th)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function rd(i){const e=new Map,t=new Map,n=i.clone();return c0(i,n,function(s,a){e.set(a,s),t.set(s,a)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const a=s,r=e.get(s),o=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function c0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)c0(i.children[n],e.children[n],t)}class zb extends ks{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ob(t)}),this.register(function(t){return new Bb(t)}),this.register(function(t){return new Hb(t)}),this.register(function(t){return new Qb(t)}),this.register(function(t){return new Zb(t)}),this.register(function(t){return new Jb(t)}),this.register(function(t){return new Vb(t)}),this.register(function(t){return new Wb(t)}),this.register(function(t){return new Xb(t)}),this.register(function(t){return new $b(t)}),this.register(function(t){return new Fb(t)}),this.register(function(t){return new qb(t)}),this.register(function(t){return new Gb(t)}),this.register(function(t){return new Kb(t)}),this.register(function(t){return new Yb(t)}),this.register(function(t){return new kb(t)}),this.register(function(t){return new ff(t,et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ff(t,et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new jb(t)})}load(e,t,n,s){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=ns.extractUrlBase(e);r=ns.resolveURL(c,this.path)}else r=ns.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Yo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,r,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let a;const r={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===h0){try{r[et.KHR_BINARY_GLTF]=new e2(e)}catch(d){s&&s(d);return}a=JSON.parse(r[et.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new f2(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,r[d.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){const d=a.extensionsUsed[h],u=a.extensionsRequired||[];switch(d){case et.KHR_MATERIALS_UNLIT:r[d]=new Ub;break;case et.KHR_DRACO_MESH_COMPRESSION:r[d]=new t2(a,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:r[d]=new n2;break;case et.KHR_MESH_QUANTIZATION:r[d]=new i2;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,a){n.parse(e,t,s,a)})}}function Nb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Dt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class kb{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let c;const h=new Te(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Rn);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new yo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Yp(h),c.distance=d;break;case"spot":c=new ax(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),_i(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Ub{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return bi}extendParams(e,t,n){const s=[];e.color=new Te(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Rn),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",a.baseColorTexture,Vt))}return Promise.all(s)}}class Fb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Ob{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(a,a)}return Promise.all(s)}}class Bb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class Hb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Gb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class Vb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Rn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Vt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class Wb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class Xb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(a[0],a[1],a[2],Rn),Promise.all(s)}}class $b{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class qb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const a=n.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(a[0],a[1],a[2],Rn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Vt)),Promise.all(s)}}class Yb{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class Kb{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class Qb{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class Zb{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class Jb{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class ff{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*d);return r.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}}class jb{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==qn.TRIANGLES&&c.mode!==qn.TRIANGLE_STRIP&&c.mode!==qn.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(const g of d){const y=new Je,_=new D,p=new Sn,v=new D(1,1,1),S=new kp(g.geometry,g.material,u);for(let m=0;m<u;m++)l.TRANSLATION&&_.fromBufferAttribute(l.TRANSLATION,m),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,m),l.SCALE&&v.fromBufferAttribute(l.SCALE,m),S.setMatrixAt(m,y.compose(_,p,v));let w=null;for(const m in l)if(m==="_COLOR_0"){const M=l[m];S.instanceColor=new gr(M.array,M.itemSize,M.normalized)}else if(m!=="TRANSLATION"&&m!=="ROTATION"&&m!=="SCALE"){if(w===null){const x=S.geometry;w=new Ot,w.name=x.name;for(const b in x.attributes)w.setAttribute(b,x.attributes[b]);for(const b in x.morphAttributes)w.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&w.setIndex(x.index),w.morphTargetsRelative=x.morphTargetsRelative;for(const b of x.groups)w.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(w.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(w.boundingSphere=x.boundingSphere.clone()),w.drawRange.start=x.drawRange.start,w.drawRange.count=x.drawRange.count,w.userData=Object.assign({},x.userData),S.geometry=w}const M=l[m];w.setAttribute(m,new gr(M.array,M.itemSize,M.normalized))}Xt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const h0="glTF",Ya=12,pf={JSON:1313821514,BIN:5130562};class e2{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ya),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==h0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ya,a=new DataView(e,Ya);let r=0;for(;r<s;){const o=a.getUint32(r,!0);r+=4;const l=a.getUint32(r,!0);if(r+=4,l===pf.JSON){const c=new Uint8Array(e,Ya+r,o);this.content=n.decode(c)}else if(l===pf.BIN){const c=Ya+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class t2{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(const h in r){const d=ah[h]||h.toLowerCase();o[d]=r[h]}for(const h in e.attributes){const d=ah[h]||h.toLowerCase();if(r[h]!==void 0){const u=n.accessors[e.attributes[h]],f=ga[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(const g in f.attributes){const y=f.attributes[g],_=l[g];_!==void 0&&(y.normalized=_)}d(f)},o,c,Rn,u)})})}}class n2{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class i2{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class d0 extends Pa{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[a+r];return t}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,g=e*c,y=g-c,_=-2*f+3*u,p=f-u,v=1-_,S=p-u+d;for(let w=0;w!==o;w++){const m=r[y+w+o],M=r[y+w+l]*h,x=r[g+w+o],b=r[g+w]*h;a[w]=v*m+S*M+_*x+p*b}return a}}const s2=new Sn;class a2 extends d0{interpolate_(e,t,n,s){const a=super.interpolate_(e,t,n,s);return s2.fromArray(a).normalize().toArray(a),a}}const qn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ga={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mf={9728:It,9729:sn,9984:go,9985:gp,9986:wc,9987:os},gf={33071:yi,33648:ko,10497:ya},nc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},r2={CUBICSPLINE:void 0,LINEAR:fr,STEP:ur},ic={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function o2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Jh({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:as})),i.DefaultMaterial}function vs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _i(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function l2(i,e,t){let n=!1,s=!1,a=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(a=!0),n&&s&&a)break}if(!n&&!s&&!a)return Promise.resolve(i);const r=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;r.push(u)}if(s){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(a){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),a&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function c2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function h2(i){let e;const t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+sc(t.attributes):e=i.indices+":"+sc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+sc(i.targets[n]);return e}function sc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function rh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function d2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const u2=new Je;class f2{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Nb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||a&&r<98?(this.textureLoader=new ix(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new cx(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Yo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return vs(a,o,s),_i(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const r=t[s].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),a=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,h]of r.children.entries())a(h,o.children[c])};return a(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,r){n.load(ns.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=nc[s.type],o=ga[s.componentType],l=s.normalized===!0,c=new o(s.count*r);return Promise.resolve(new pn(c,r,l))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],l=nc[s.type],c=ga[s.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let y,_;if(f&&f!==d){const p=Math.floor(u/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let S=t.cache.get(v);S||(y=new c(o,p*f,s.count*f/h),S=new zp(y,f/h),t.cache.add(v,S)),_=new al(S,l,u%f/h,g)}else o===null?y=new c(s.count*l):y=new c(o,u,s.count*l),_=new pn(y,l,g);if(s.sparse!==void 0){const p=nc.SCALAR,v=ga[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,m=new v(r[1],S,s.sparse.count*p),M=new c(r[2],w,s.sparse.count*l);o!==null&&(_=new pn(_.array.slice(),_.itemSize,_.normalized)),_.normalized=!1;for(let x=0,b=m.length;x<b;x++){const R=m[x];if(_.setX(R,M[x*l]),l>=2&&_.setY(R,M[x*l+1]),l>=3&&_.setZ(R,M[x*l+2]),l>=4&&_.setW(R,M[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}_.normalized=g}return _})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){const s=this,a=this.json,r=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const u=(a.samplers||{})[r.sampler]||{};return h.magFilter=mf[u.magFilter]||sn,h.minFilter=mf[u.minFilter]||os,h.wrapS=gf[u.wrapS]||ya,h.wrapT=gf[u.wrapT]||ya,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==It&&h.minFilter!==sn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const r=s.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=n.getDependency("bufferView",r.bufferView).then(function(u){return new Promise(function(f,g){t.parse(u,f,g)})});else{if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:r.mimeType});return l=o.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(f,g){let y=f;t.isImageBitmapLoader===!0&&(y=function(_){const p=new jt(_);p.needsUpdate=!0,f(p)}),t.load(ns.resolveURL(u,a.path),y,void 0,g)})})}const d=h.then(function(u){return c===!0&&o.revokeObjectURL(l),_i(u,r),u.userData.mimeType=r.mimeType||d2(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[et.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=a.associations.get(r);r=a.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Fp,ci.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Up,ci.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||a||r){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Jh}loadMaterial(e){const t=this,n=this.json,s=this.extensions,a=n.materials[e];let r;const o={},l=a.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){const d=s[et.KHR_MATERIALS_UNLIT];r=d.getMaterialType(),c.push(d.extendParams(o,a,t))}else{const d=a.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Rn),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Vt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=zn);const h=a.alphaMode||ic.OPAQUE;if(h===ic.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ic.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==bi&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ze(1,1),a.normalTexture.scale!==void 0)){const d=a.normalTexture.scale;o.normalScale.set(d,d)}if(a.occlusionTexture!==void 0&&r!==bi&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==bi){const d=a.emissiveFactor;o.emissive=new Te().setRGB(d[0],d[1],d[2],Rn)}return a.emissiveTexture!==void 0&&r!==bi&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Vt)),Promise.all(c).then(function(){const d=new r(o);return a.name&&(d.name=a.name),_i(d,a),t.associations.set(d,{materials:e}),a.extensions&&vs(s,d,a),d})}createUniqueName(e){const t=ut.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){const n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function a(o){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return xf(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=h2(c),d=s[h];if(d)r.push(d.promise);else{let u;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?u=a(c):u=xf(new Ot,c,t),c.mode===qn.TRIANGLE_STRIP?u=u.then(f=>uf(f,Sp)):c.mode===qn.TRIANGLE_FAN&&(u=u.then(f=>uf(f,th))),s[h]={primitive:c,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,s=this.extensions,a=n.meshes[e],r=a.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?o2(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,g=h.length;f<g;f++){const y=h[f],_=r[f];let p;const v=c[f];if(_.mode===qn.TRIANGLES||_.mode===qn.TRIANGLE_STRIP||_.mode===qn.TRIANGLE_FAN||_.mode===void 0){const S=a.isSkinnedMesh===!0,w=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");S&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=S&&w?new ol(y,v):new vt(y,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(_.mode===qn.LINES)p=new z1(y,v);else if(_.mode===qn.LINE_STRIP)p=new Yh(y,v);else if(_.mode===qn.LINE_LOOP)p=new N1(y,v);else if(_.mode===qn.POINTS)p=new k1(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+_.mode);Object.keys(p.geometry.morphAttributes).length>0&&c2(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),_i(p,a),_.extensions&&vs(s,p,_),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return a.extensions&&vs(s,d[0],a),d[0];const u=new oi;a.extensions&&vs(s,u,a),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mn(c1.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new dl(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_i(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,a=t.joints.length;s<a;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const a=s.pop(),r=s,o=[],l=[];for(let c=0,h=r.length;c<h;c++){const d=r[c];if(d){o.push(d);const u=new Je;a!==null&&u.fromArray(a.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new $h(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],l=[],c=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){const f=s.channels[d],g=s.samplers[f.sampler],y=f.target,_=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(r.push(this.getDependency("node",_)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(y))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],g=d[2],y=d[3],_=d[4],p=[];for(let S=0,w=u.length;S<w;S++){const m=u[S],M=f[S],x=g[S],b=y[S],R=_[S];if(m===void 0)continue;m.updateMatrix&&m.updateMatrix();const E=n._createAnimationTracks(m,M,x,b,R);if(E)for(let C=0;C<E.length;C++)p.push(E[C])}const v=new qo(a,void 0,p);return _i(v,s),v})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(a){const r=n._getNodeRef(n.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],a=n._loadNodeShallow(e),r=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)r.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),l]).then(function(c){const h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,u2)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){const f=h.userData.pivot,g=d[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(c){return s._getNodeRef(s.cameraCache,a.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new Np:c.length>1?h=new oi:c.length===1?h=c[0]:h=new Xt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(a.name&&(h.userData.name=a.name,h.name=r),_i(h,a),a.extensions&&vs(n,h,a),a.matrix!==void 0){const d=new Je;d.fromArray(a.matrix),h.applyMatrix4(d)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(a.mesh!==void 0&&s.meshCache.refs[a.mesh]>1){const d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,a=new oi;n.name&&(a.name=s.createUniqueName(n.name)),_i(a,n),n.extensions&&vs(t,a,n);const r=n.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(s.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++){const u=l[h];u.parent!==null?a.add(rd(u)):a.add(u)}const c=h=>{const d=new Map;for(const[u,f]of s.associations)(u instanceof ci||u instanceof jt)&&d.set(u,f);return h.traverse(u=>{const f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=c(a),a})}_createAnimationTracks(e,t,n,s,a){const r=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ki[a.path]===Ki.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ki[a.path]){case Ki.weights:h=vr;break;case Ki.rotation:h=Mr;break;case Ki.translation:case Ki.scale:h=$o;break;default:switch(n.itemSize){case 1:h=vr;break;case 2:case 3:default:h=$o;break}break}const d=s.interpolation!==void 0?r2[s.interpolation]:fr,u=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){const y=new h(l[f]+"."+Ki[a.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),r.push(y)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=rh(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Mr?a2:d0;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function p2(i,e,t){const n=e.attributes,s=new Ti;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){const h=rh(ga[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new D,l=new D;for(let c=0,h=a.length;c<h;c++){const d=a[c];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const y=rh(ga[u.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const r=new Kn;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function xf(i,e,t){const n=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(l){i.setAttribute(o,l)})}for(const r in n){const o=ah[r]||r.toLowerCase();o in i.attributes||s.push(a(n[r],o))}if(e.indices!==void 0&&!i.index){const r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(r)}return je.workingColorSpace!==Rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),_i(i,e),p2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?l2(i,e.targets,t):i})}const ac=new WeakMap,m2=new URL(""+new URL("draco_decoder-C32yEggz.wasm",import.meta.url).href,import.meta.url).toString(),g2=new URL(""+new URL("draco_wasm_wrapper-DxJM36Ib.js",import.meta.url).href,import.meta.url).toString(),x2=new URL(""+new URL("draco_decoder-fzg4nYZr.js",import.meta.url).href,import.meta.url).toString();new URL(""+new URL("draco_wasm_wrapper-fZCQGLGb.js",import.meta.url).href,import.meta.url).toString(),new URL(""+new URL("draco_decoder-Z1_iN-Ht.wasm",import.meta.url).href,import.meta.url).toString();class _2 extends ks{constructor(e){super(e),this.decoderPaths={js:g2,wasm:m2,dep_js:x2},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){const{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=ns.resolveURL("draco_wasm_wrapper.js",e),t.wasm=ns.resolveURL("draco_decoder.wasm",e),t.dep_js=ns.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){const a=new Yo(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,r=>{this.parse(r,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Vt,n).catch(n)}decodeDracoFile(e,t,n,s,a=Rn,r=()=>{}){const o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:a};return this.decodeGeometry(e,o).then(t).catch(r)}decodeGeometry(e,t){const n=JSON.stringify(t);if(ac.has(e)){const l=ac.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s;const a=this.workerNextTaskID++,r=e.byteLength,o=this._getWorker(a,r).then(l=>(s=l,new Promise((c,h)=>{s._callbacks[a]={resolve:c,reject:h},s.postMessage({type:"decode",id:a,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{s&&a&&this._releaseTask(s,a)}),ac.set(e,{key:n,promise:o}),o}_createGeometry(e){const t=new Ot;e.index&&t.setIndex(new pn(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const{name:s,array:a,itemSize:r,stride:o,vertexColorSpace:l}=e.attributes[n];let c;if(r===o)c=new pn(a,r);else{const h=new zp(a,o);c=new al(h,r,0)}s==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(a instanceof Float32Array)),t.setAttribute(s,c)}return t}_assignVertexColorSpace(e,t){if(t!==Vt)return;const n=new Te;for(let s=0,a=e.count;s<a;s++)n.fromBufferAttribute(e,s),je.colorSpaceToWorking(n,Vt),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new Yo(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,a)=>{n.load(e,s,void 0,a)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(s=>{const a=s[0];e||(this.decoderConfig.wasmBinary=s[1]);const r=v2.toString(),o=["/* draco decoder */",a,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(a){const r=a.data;switch(r.type){case"decode":s._callbacks[r.id].resolve(r);break;case"error":s._callbacks[r.id].reject(r);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+r.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,a){return s._taskLoad>a._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function v2(){let i,e;onmessage=function(r){const o=r.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(h){i.onModuleLoaded=function(d){h({draco:d})},DracoDecoderModule(i)});break;case"decode":const l=o.buffer,c=o.taskConfig;e.then(h=>{const d=h.draco,u=new d.Decoder;try{const f=t(d,u,new Int8Array(l),c),g=f.attributes.map(y=>y.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{d.destroy(u)}});break}};function t(r,o,l,c){const h=c.attributeIDs,d=c.attributeTypes;let u,f;const g=o.GetEncodedGeometryType(l);if(g===r.TRIANGULAR_MESH)u=new r.Mesh,f=o.DecodeArrayToMesh(l,l.byteLength,u);else if(g===r.POINT_CLOUD)u=new r.PointCloud,f=o.DecodeArrayToPointCloud(l,l.byteLength,u);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||u.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const y={index:null,attributes:[]};for(const _ in h){const p=self[d[_]];let v,S;if(c.useUniqueIDs)S=h[_],v=o.GetAttributeByUniqueId(u,S);else{if(S=o.GetAttributeId(u,r[h[_]]),S===-1)continue;v=o.GetAttribute(u,S)}const w=s(r,o,u,_,p,v);_==="color"&&(w.vertexColorSpace=c.vertexColorSpace),y.attributes.push(w)}return g===r.TRIANGULAR_MESH&&(y.index=n(r,o,u)),r.destroy(u),y}function n(r,o,l){const h=l.num_faces()*3,d=h*4,u=r._malloc(d);o.GetTrianglesUInt32Array(l,d,u);const f=new Uint32Array(r.HEAPF32.buffer,u,h).slice();return r._free(u),{array:f,itemSize:1}}function s(r,o,l,c,h,d){const u=l.num_points(),f=d.num_components(),g=a(r,h),y=f*h.BYTES_PER_ELEMENT,_=Math.ceil(y/4)*4,p=_/h.BYTES_PER_ELEMENT,v=u*y,S=u*_,w=r._malloc(v);o.GetAttributeDataArrayForAllPoints(l,d,g,v,w);const m=new h(r.HEAPF32.buffer,w,v/h.BYTES_PER_ELEMENT);let M;if(y===_)M=m.slice();else{M=new h(S/h.BYTES_PER_ELEMENT);let x=0;for(let b=0;b<u;b++){for(let R=0;R<f;R++)M[x+R]=m[b*f+R];x+=p}}return r._free(w),{name:c,count:u,itemSize:f,array:M,stride:p}}function a(r,o){switch(o){case Float32Array:return r.DT_FLOAT32;case Int8Array:return r.DT_INT8;case Int16Array:return r.DT_INT16;case Int32Array:return r.DT_INT32;case Uint8Array:return r.DT_UINT8;case Uint16Array:return r.DT_UINT16;case Uint32Array:return r.DT_UINT32}}}const M2={arena:"urban_arena",forge:"forge"};function _f(i,e){i.userData.ghost!==e&&(i.userData.ghost=e,i.traverse(t=>{if(t instanceof ol){const n=t.material;n.transparent=e<1,n.opacity=e,n.depthWrite=e>.5,n.needsUpdate=!0}}))}const y2=/^(Root|pelvis|thigh|calf|foot|ball)/,rc={Run_F:3.33,Run_B:2,Strafe_L:2.22,Strafe_R:2.22},oc=["Idle","Run_F","Run_B","Strafe_L","Strafe_R","Jump_Air"],Un=(i,e,t,n)=>e+(i-e)*Math.exp(-t*n);function b2(i,e,t,n){i.onBeforeCompile=s=>{s.uniforms.rimC={value:e},s.uniforms.rimP=t,s.uniforms.hitF=n,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 rimC;uniform float rimP;uniform float hitF;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float rimK=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.);totalEmissiveRadiance+=rimC*rimK*rimP+vec3(1.,.82,.7)*hitF*(.35+rimK);`)},i.customProgramCacheKey=()=>"rim"}function S2(i,e=14){const t=[];i.traverse(n=>{n instanceof vt&&n.material.name!=="Skyline"&&t.push(n)});for(const n of t){const s=n.geometry,a=s.getAttribute("position"),r=s.getIndex();if(!r||r.count<600)continue;const o=new Map;for(let c=0;c<r.count;c+=3){const h=r.getX(c),d=r.getX(c+1),u=r.getX(c+2),f=Math.floor((a.getX(h)+a.getX(d)+a.getX(u))/3/e)*64+Math.floor((a.getZ(h)+a.getZ(d)+a.getZ(u))/3/e);let g=o.get(f);g||o.set(f,g=[]),g.push(h,d,u)}const l=new D;for(const c of o.values()){const h=new Ot;for(const[f,g]of Object.entries(s.attributes))h.setAttribute(f,g);h.setIndex(c);const d=new Ti;for(const f of c)d.expandByPoint(l.fromBufferAttribute(a,f));h.boundingBox=d,h.boundingSphere=d.getBoundingSphere(new Kn);const u=new vt(h,n.material);u.castShadow=n.castShadow,u.receiveShadow=n.receiveShadow,u.position.copy(n.position),u.quaternion.copy(n.quaternion),u.scale.copy(n.scale),u.renderOrder=n.renderOrder,u.matrixAutoUpdate=!1,u.updateMatrix(),n.parent.add(u)}n.removeFromParent()}}class w2{constructor(){F(this,"loader",new zb().setDRACOLoader(new _2().setDecoderPath("./draco/")));F(this,"cache",new Map);F(this,"props",new Map);F(this,"missing",[]);F(this,"maps",new Map);F(this,"mode",-1);F(this,"swap",new Map)}get(e){return this.cache.has(e)||this.cache.set(e,this.loader.loadAsync("./assets/models/"+e+".glb").catch(t=>{throw this.missing.push(e),t})),this.cache.get(e)}tune(e=this.mode){this.mode=e;for(const t of this.maps.values())t.traverse(n=>{var r;if(!(n instanceof vt))return;const s=(r=n.userData).full??(r.full=n.material);if(s.name.startsWith("Glow")||["Signs","Skyline","Glass"].includes(s.name))return;let a=this.swap.get(s);if(!a){const o=l=>{const c=new B1({map:s.map,normalMap:l?s.normalMap:null,color:s.color.clone().multiplyScalar(l?1.12:1.16),vertexColors:s.vertexColors,side:s.side});return c.name=s.name,s.normalScale&&c.normalScale.copy(s.normalScale),c.polygonOffset=s.polygonOffset,c.polygonOffsetFactor=s.polygonOffsetFactor,c.polygonOffsetUnits=s.polygonOffsetUnits,c};this.swap.set(s,a=[o(!1),o(!0),s])}n.material=a[e]??s})}map(e,t,n){return this.get("maps/"+M2[e]).then(s=>{this.maps.has(e)||(this.maps.set(e,s.scene),s.scene.traverse(a=>{if(!(a instanceof vt))return;const r=a.material,o=r.name.startsWith("Glow")||r.name==="Signs";a.castShadow=!o&&!["Paint","Skyline"].includes(r.name),a.receiveShadow=!o&&r.name!=="Skyline",(r.name==="Paint"||o)&&(r.polygonOffset=!0,r.polygonOffsetFactor=-4,r.polygonOffsetUnits=-4,r.name.startsWith("Glow")&&(r.emissiveIntensity*=.55),r.name==="Signs"&&(r.emissiveIntensity*=.8));for(const l of[r.map,r.normalMap,r.roughnessMap])l&&(l.anisotropy=4);r.name==="Skyline"&&(r.fog=!0)}),S2(s.scene),this.tune(),t.add(s.scene),n(s.scene))}).catch(console.warn)}loadProps(){this.get("props/props").then(e=>{for(const t of e.scene.children)this.props.set(t.name,t)}).catch(console.warn)}prop(e){const t=this.props.get(e),n=new oi,s=[];if(!t)return{g:n,glow:s};const a=t.clone(!0);return a.traverse(r=>{r instanceof vt&&(r.castShadow=!0,r.material.name.startsWith("Glow")&&(r.material=r.material.clone(),s.push(r.material),r.castShadow=!1))}),n.add(a),{g:n,glow:s}}actor(e){return new E2(this,e)}hands(e){return new T2(this,e)}}function u0(i){const e=new oi,t=new vt(new Kh(.36,1,4,12),new bi({color:16711935,wireframe:!0}));return t.position.y=.86,e.add(t),e.name="PLACEHOLDER_"+i,e}class E2{constructor(e,t){F(this,"root",new oi);F(this,"mixer");F(this,"clips",{});F(this,"bones",{});F(this,"sockets",{});F(this,"rimColor",new Te);F(this,"rimPower",{value:.5});F(this,"flash",{value:0});F(this,"phase",0);F(this,"idle",0);F(this,"shot","");F(this,"time",0);F(this,"weight",0);F(this,"air",0);F(this,"w",{Idle:1});F(this,"lean",0);F(this,"hold",!1);this.a=t;const n=u0(Ue[t].name);this.root.add(n),e.get("agents/"+t).then(s=>{const a=rd(s.scene);this.root.remove(n),this.root.add(a),a.traverse(r=>{if(this.bones[r.name]=r,/^(Weapon_|Muzzle|VFX_)/.test(r.name)&&(this.sockets[r.name]=r),r instanceof ol){r.castShadow=!0,r.receiveShadow=!0,r.boundingSphere=new Kn(new D(0,1,0),2.4);const o=r.material.clone();r.material=o,o.name.startsWith("Glow")||b2(o,this.rimColor,this.rimPower,this.flash)}}),this.mixer=new Kp(a);for(const r of s.animations){const o=l=>{const c=this.mixer.clipAction(new qo(r.name+(l?"_L":"_U"),r.duration,r.tracks.filter(h=>y2.test(h.name)===l)));return c.play(),c.setEffectiveWeight(0),c.setEffectiveTimeScale(0),c};this.clips[r.name]={low:o(!0),up:o(!1),len:r.duration}}}).catch(console.warn)}play(e,t=!1){this.clips[e]&&(this.shot&&this.shot!==e&&this.fade(this.shot),this.shot=e,this.time=0,this.hold=t)}fade(e){const t=this.clips[e];t.low.setEffectiveWeight(0),t.up.setEffectiveWeight(0)}twist(e,t){const n=this.bones[e];if(!n)return;const s=new Sn;for(let a=n.parent;a&&a!==this.root;a=a.parent)s.premultiply(a.quaternion);n.quaternion.premultiply(s.clone().invert().multiply(t).multiply(s))}update(e,t,n,s,a,r){if(!this.mixer)return;const o=Math.hypot(t,n),l=Math.min(1,o/1.6),c=Math.abs(t)+Math.abs(n)||1,h={Idle:1-l,Run_F:l*Math.max(0,t)/c,Run_B:l*Math.max(0,-t)/c,Strafe_R:l*Math.max(0,n)/c,Strafe_L:l*Math.max(0,-n)/c,Jump_Air:0};this.air=Un(this.air,s?0:1,14,e);let d=0,u=0;for(const x of oc){const b=this.w[x]??0;this.w[x]=Un(b,h[x]*(1-this.air)+(x==="Jump_Air"?this.air:0),13,e),rc[x]&&(d+=rc[x]*h[x],u+=h[x])}if(this.phase=(this.phase+o*e/(u>.01?d/u:2.4))%1,this.idle+=e,this.shot){this.time+=e;const x=this.clips[this.shot];!this.hold&&this.time>x.len&&(this.fade(this.shot),this.shot="",this.weight=0)}const f=this.shot?this.clips[this.shot]:void 0,g=f&&!this.hold?Math.min(1,(f.len-this.time)/.13):1;this.weight=f?Math.min(g,Un(this.weight,1,34,e)):0;const y=this.shot==="Death",_=this.weight,p=y?_:_*(1-l*(this.shot==="Dodge"?.35:1))*(1-this.air),v=this.shot==="Land"?_*(1-l)*.8:_;let S=0;for(const x of oc)S+=this.w[x];for(const x of oc){const b=this.clips[x];if(!b)continue;const R=this.w[x]/(S||1),E=rc[x]?this.phase*b.len:this.idle%b.len;b.low.time=b.up.time=E,b.low.setEffectiveWeight(R*(1-p)),b.up.setEffectiveWeight(R*(1-v))}if(f&&(f.low.time=f.up.time=Math.min(this.time,f.len-.001),f.low.setEffectiveWeight(p),f.up.setEffectiveWeight(v)),this.mixer.update(0),this.flash.value=Un(this.flash.value,0,12,e),r)return;this.lean=Un(this.lean,Math.max(-1.1,Math.min(1.1,a)),18,e);const w=new D(1,0,0),m=new D(0,1,0),M=(this.w.Strafe_L-this.w.Strafe_R)*-.36*_;for(const[x,b]of[["spine_01",.22],["spine_02",.3],["spine_03",.33]])this.twist(x,new Sn().setFromAxisAngle(w,-this.lean*b).multiply(new Sn().setFromAxisAngle(m,M*b)));this.root.updateMatrixWorld(!0)}at(e){const t=this.sockets[e];return t?t.getWorldPosition(new D):this.root.position.clone().add(new D(0,1.2,0))}}class T2{constructor(e,t){F(this,"root",new oi);F(this,"mixer");F(this,"clips",{});F(this,"sockets",{});F(this,"glow",[]);F(this,"shot","");F(this,"time",0);F(this,"idle",0);F(this,"sprint",0);F(this,"charge",0);F(this,"prev","");F(this,"mix",1);F(this,"hold",0);this.a=t,e.get("agents/"+t+"_fp").then(n=>{const s=rd(n.scene);s.rotation.y=Math.PI,this.root.add(s),s.traverse(a=>{if(a.name.startsWith("FP_")&&(this.sockets[a.name]=a),a instanceof ol){a.frustumCulled=!1;const r=a.material.clone();a.material=r,r.name.startsWith("Glow")&&(r.userData.base=r.emissiveIntensity,this.glow.push(r))}}),this.mixer=new Kp(s);for(const a of n.animations){const r=this.mixer.clipAction(a);r.play(),r.setEffectiveWeight(0),r.setEffectiveTimeScale(0),this.clips[a.name]=r}}).catch(n=>{console.warn(n);const s=u0("FP");s.scale.setScalar(.25),s.position.set(.25,-.45,-.6),this.root.add(s)})}len(e){var t;return((t=this.clips[e])==null?void 0:t.getClip().duration)??0}play(e){this.clips[e]&&(this.prev=this.shot,this.hold=this.time,this.mix=0,this.shot=e,this.time=0)}update(e,t){if(!this.mixer)return;this.idle+=e,this.time+=e,this.mix=Math.min(1,this.mix+e/.05),this.sprint=Un(this.sprint,t&&!this.shot?1:0,11,e);const n=this.len(this.shot);this.shot&&this.time>=n&&(this.shot="",this.prev="",this.mix=1);const s=this.shot?Math.min(1,(n-this.time)/.12)*this.mix:0,a=this.prev&&this.mix<1?1-this.mix:0;for(const[r,o]of Object.entries(this.clips)){const l=(1-s)*(1-a),c=r==="Idle"?l*(1-this.sprint):r==="Sprint"?l*this.sprint:r===this.shot?s:r===this.prev?a*(1-s):0;o.time=r===this.shot?Math.min(this.time,n-.001):r===this.prev?Math.min(this.hold,this.len(r)-.001):this.idle%o.getClip().duration,o.setEffectiveWeight(c)}this.mixer.update(0),this.charge=Un(this.charge,0,5,e);for(const r of this.glow)r.emissiveIntensity=r.userData.base*(this.a===5?.6:1)*(.42+Math.min(1.2,this.charge)*.5);this.root.updateMatrixWorld(!0)}at(e){var t;return((t=this.sockets[e])==null?void 0:t.getWorldPosition(new D))??new D(.2,-.2,-.6)}}const Ms=(i,e,t,n,s)=>{for(let a=0,r=s/3;a<3;a++)i.v+=((e-i.x)*t-i.v*n)*r,i.x+=i.v*r;return i.x};class A2{constructor(){F(this,"stride",0);F(this,"y",0);F(this,"roll",0);F(this,"fov",0);F(this,"bob",0);F(this,"amount",Number(localStorage.yhMotion??1));F(this,"dip",{x:0,v:0});F(this,"swayX",{x:0,v:0});F(this,"swayY",{x:0,v:0});F(this,"slide",{x:0,v:0});F(this,"push",{x:0,v:0});F(this,"kick",{x:0,v:0});F(this,"lift",{x:0,v:0});F(this,"ground",!0);F(this,"fall",0);F(this,"yaw",0);F(this,"pitch",0);F(this,"first",!0);F(this,"step",0);F(this,"steps",0);F(this,"shake",0);F(this,"ultT",0);F(this,"ultD",1);F(this,"cam",{x:0,y:0,roll:0,pitch:0,yaw:0,fov:0});F(this,"hand",{x:0,y:0,z:0,rx:0,ry:0,rz:0});F(this,"landed",0)}reset(e){this.y=e.y,this.first=!0}recoil(e){this.kick.v+=e*5.2,this.push.v+=e*1.5}update(e,t,n,s,a){const r=this.amount,o=Math.sin(t),l=Math.cos(t),c=e.vx*o-e.vz*l,h=e.vx*l+e.vz*o,d=Math.hypot(c,h),u=Math.min(1,d/5)*(e.ground?1:0);this.first&&(this.yaw=t,this.pitch=n,this.first=!1,this.ground=e.ground),this.landed=0,!this.ground&&e.ground&&(this.landed=Math.min(1,Math.abs(this.fall)/13),this.dip.v-=this.landed*2.6,this.lift.v-=this.landed*1.9),this.ground&&!e.ground&&e.vy>3&&(this.lift.v-=.7),this.ground=e.ground,this.fall=e.vy,this.y=e.ground&&Math.abs(this.y-e.y)<.7?Un(this.y,e.y,20,s):e.y,this.stride+=d*s*(e.ground?1:0)/(a?1.95:1.62),Math.floor(this.stride)!==this.steps&&(this.steps=Math.floor(this.stride),this.step++),this.bob=Un(this.bob,u*(a?1.35:1)*(e.t.dodge?0:1),12,s);const f=this.stride*Math.PI,g=Math.cos(f),y=Math.abs(Math.sin(f));this.roll=Un(this.roll,-h/7*.036*(e.ground?1:.4)+(e.t.dodge?-Math.sign(h)*.035*(Math.abs(h)>4?1:0):0),11,s);const _=Math.atan2(Math.sin(t-this.yaw),Math.cos(t-this.yaw))/s,p=(n-this.pitch)/s;this.yaw=t,this.pitch=n;const v=(b,R)=>Math.max(-R,Math.min(R,b));Ms(this.swayX,v(-_*.0105,.075),190,19,s),Ms(this.swayY,v(-p*.0095,.06),190,19,s),Ms(this.slide,v(-h*.0072,.055),230,17,s),Ms(this.push,v(-c*.0026,.024),210,20,s),Ms(this.dip,0,150,15,s),Ms(this.lift,e.ground?0:v(-e.vy*.006,.05),170,16,s),Ms(this.kick,0,260,24,s),this.shake=Un(this.shake,0,13,s),this.ultT=Math.max(0,this.ultT-s);const S=this.ultT?1-this.ultT/this.ultD:0,w=this.ultT?-9*Math.min(1,S*3)*(S<.86?1:(1-S)/.14):0;this.fov=Un(this.fov,(a?4.5:0)+(e.t.dodge?15:0)+w,e.t.dodge?26:9,s);const m=()=>(Math.random()-.5)*this.shake;this.cam.x=g*.017*this.bob*r+m()*.5,this.cam.y=(y*.034-.017)*this.bob*r+this.dip.x+m()*.5,this.cam.roll=(this.roll+g*.0035*this.bob)*r+m()*.25,this.cam.pitch=this.kick.x*.055+this.dip.x*.14*r+m()*.12+(this.ultT?.018*Math.sin(Math.min(1,S*1.2)*Math.PI):0),this.cam.yaw=m()*.12,this.cam.fov=this.fov;const M=this.bob*(.55+.45*r),x=Math.sin(performance.now()*.0017)*.0025;this.hand.x=this.swayX.x+this.slide.x+g*.02*M,this.hand.y=this.swayY.x+this.lift.x-Math.abs(g)*.021*M+.008*M+x+this.dip.x*.35,this.hand.z=this.push.x+this.kick.x*.055+(e.t.dodge?.035:0),this.hand.rx=-this.swayY.x*1.3+this.kick.x*.2+Math.sin(f*2)*.012*M-this.lift.x*.9,this.hand.ry=this.swayX.x*1.5+g*.018*M,this.hand.rz=-this.slide.x*2.1+this.roll*-.9+g*.022*M}}let _t,Ss,wo,Eo,oh,lh,ca=!1;const vf={},ch={};function hh(i){const e=i.sampleRate;Ss=i.createGain(),Ss.gain.value=.85;const t=i.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.002,t.release.value=.16,Ss.connect(t).connect(i.destination),oh=i.createBuffer(1,e*2,e);const n=oh.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=Math.random()*2-1;const s=i.createBuffer(2,e*1.5,e);for(const o of[0,1]){const l=s.getChannelData(o);let c=0;for(let h=0;h<l.length;h++)c+=(Math.random()*2-1-c)*.42,l[h]=c*Math.pow(1-h/l.length,3.4)*(h<e*.012?0:1)}const a=i.createConvolver();a.buffer=s,wo=i.createGain(),wo.gain.value=.42,wo.connect(a).connect(Ss),lh=i.createWaveShaper();const r=new Float32Array(512);for(let o=0;o<512;o++){const l=o/256-1;r[o]=Math.tanh(l*2.6)}lh.curve=r,Eo=i.createGain(),Eo.gain.value=.5,Eo.connect(Ss)}function wr(){_t||(_t=new AudioContext,hh(_t),fetch("./assets/audio/index.json").then(i=>i.ok?i.json():[]).then(i=>{for(const e of i)fetch("./assets/audio/"+e).then(t=>t.arrayBuffer()).then(t=>_t.decodeAudioData(t)).then(t=>ch[e.replace(/\.\w+$/,"")]=t)}).catch(()=>{})),_t.resume()}function O(i,e,t,n,s,a,r,o=0,l=.002){const c=_t.createBufferSource(),h=_t.createBiquadFilter(),d=_t.createGain(),u=i.t+o;c.buffer=oh,c.loop=!0,h.type=e,h.Q.value=s,h.frequency.setValueAtTime(t,u),h.frequency.exponentialRampToValueAtTime(Math.max(20,n),u+a),d.gain.setValueAtTime(1e-4,u),d.gain.exponentialRampToValueAtTime(r*i.g,u+l),d.gain.exponentialRampToValueAtTime(1e-4,u+a),c.connect(h).connect(d).connect(i.out),c.start(u,Math.random()),c.stop(u+a+.02)}function ie(i,e,t,n,s,a=0,r="sine"){const o=_t.createOscillator(),l=_t.createGain(),c=i.t+a,h=_t.createWaveShaper();h.curve=lh.curve,o.type=r,o.frequency.setValueAtTime(e,c),o.frequency.exponentialRampToValueAtTime(t,c+n*.7),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(s*i.g,c+.004),l.gain.exponentialRampToValueAtTime(1e-4,c+n),o.connect(h).connect(l).connect(i.out),o.start(c),o.stop(c+n+.02)}function $(i,e,t,n,s,a=0,r=0){t.forEach((o,l)=>{const c=_t.createOscillator(),h=_t.createGain(),d=i.t+a,u=n/(1+l*.45);c.type=l%2?"triangle":"sine",c.frequency.setValueAtTime(e*o*(1+(Math.random()-.5)*.012),d),r&&c.frequency.exponentialRampToValueAtTime(e*o*r,d+u),h.gain.setValueAtTime(1e-4,d),h.gain.exponentialRampToValueAtTime(s*i.g/(1+l*.7),d+.003),h.gain.exponentialRampToValueAtTime(1e-4,d+u),c.connect(h).connect(i.out),c.start(d),c.stop(d+u+.02)})}const rt=[1,2.76,5.4,8.93],Lt=[.5,1,1.19,1.56,2,2.74,3.76],xn=[1,2.32,4.25,6.63],En=[1,1.37,1.83],ka={swing_blade:i=>{O(i,"bandpass",700,3600,1.6,.17,.5,.03,.06),O(i,"highpass",5200,8200,.7,.11,.12,.06,.03),$(i,2100,[1,1.5],.18,.025,.05)},swing_mace:i=>{O(i,"bandpass",260,1100,1.2,.32,.75,.05,.12);for(let e=0;e<5;e++)$(i,1500+Math.random()*900,rt,.07,.035,e*.045);ie(i,90,60,.25,.2,.08)},swing_crossbow:i=>O(i,"bandpass",2400,1800,3,.03,.1),swing_boulder:i=>{O(i,"lowpass",300,900,1,.16,.4,0,.1),$(i,320,En,.12,.05)},swing_bell:i=>O(i,"bandpass",500,1300,1.4,.13,.3,0,.06),swing_halo:i=>O(i,"highpass",3e3,6e3,1,.05,.08),fire_crossbow:i=>{O(i,"highpass",2600,1200,.7,.07,.75),ie(i,210,48,.2,.75),$(i,880,rt,.16,.1),O(i,"bandpass",1500,420,1.5,.28,.3,.012),$(i,1900,[1,1.4],.04,.1,.42),O(i,"bandpass",1800,2600,4,.07,.22,.56)},fire_boulder:i=>{ie(i,150,34,.42,1),O(i,"lowpass",1400,130,.8,.4,.95),$(i,210,En,.25,.16),O(i,"highpass",3200,900,.5,.09,.3)},fire_bell:i=>{$(i,392,Lt,.7,.12),O(i,"bandpass",1900,700,2,.13,.25),ie(i,130,72,.2,.3)},fire_halo:i=>{$(i,1240,xn,.13,.08,0,1.4),O(i,"bandpass",4200,2100,2.5,.09,.3),ie(i,190,90,.07,.25)},fire_heavy:i=>{ie(i,180,30,.6,1.2),O(i,"lowpass",5200,160,.8,.55,1.1),O(i,"highpass",3800,1400,.7,.12,.7),$(i,520,rt,.5,.16,0,.7)},impact_blade:i=>{O(i,"highpass",3400,1600,.8,.09,.75),O(i,"lowpass",900,180,1,.14,.8),ie(i,170,52,.15,.7),$(i,1700,rt,.22,.08)},impact_mace:i=>{ie(i,130,32,.36,1.3),O(i,"lowpass",1600,140,.9,.26,1.1),$(i,430,rt,.42,.17),O(i,"highpass",2800,1500,.7,.06,.6)},impact_crossbow:i=>{O(i,"bandpass",2600,700,1.1,.1,.8),ie(i,190,55,.15,.7),$(i,1250,rt,.12,.08)},impact_boulder:i=>{ie(i,120,30,.4,1.2),O(i,"lowpass",2200,150,.7,.36,1.1);for(let e=0;e<5;e++)$(i,260+Math.random()*380,En,.08,.08,.03+e*.045)},impact_bell:i=>{$(i,330,Lt,.6,.12),O(i,"lowpass",1300,220,1,.13,.7),ie(i,150,60,.18,.6)},impact_halo:i=>{O(i,"highpass",3800,2200,.9,.06,.5),$(i,1500,xn,.12,.07),ie(i,220,90,.08,.45)},impact_energy:i=>{O(i,"bandpass",1700,320,.9,.22,.9),ie(i,150,40,.26,.9),$(i,620,xn,.28,.08,0,.6)},impact_wall:i=>{O(i,"bandpass",1500,520,.8,.11,.6),$(i,540,En,.07,.09),ie(i,120,60,.09,.3)},charge:i=>{O(i,"bandpass",300,2600,3,.4,.3,0,.3),$(i,180,[1,1.5,2.02],.42,.06,0,2.2)},cast_0Q:i=>{for(const e of[0,.05])O(i,"bandpass",900,5200,1.4,.16,.8,e,.04);O(i,"highpass",5e3,2400,.6,.1,.8,.09),ie(i,160,45,.24,.6,.07)},cast_0E:i=>{O(i,"bandpass",2600,1500,5,.6,.35,0,.03),$(i,1500,rt,.55,.08)},cast_0R:i=>{for(const e of[0,.24])O(i,"bandpass",500,4200,.9,.3,1.1,e,.05),ie(i,140,36,.4,.9,e+.03),$(i,760,rt,.6,.09,e)},cast_1Q:i=>{for(let e=0;e<6;e++)$(i,900+e*130,rt,.4,.06,e*.05),O(i,"highpass",4200,3e3,1,.05,.25,e*.05);ie(i,110,55,.4,.5)},cast_1E:i=>{ie(i,95,38,1.1,1),O(i,"lowpass",700,220,1.4,1.2,1.1,0,.05),$(i,250,rt,.5,.14)},cast_1R:i=>{ie(i,120,24,1.1,1.5),O(i,"lowpass",3400,90,.7,.9,1.4),O(i,"highpass",2600,900,.6,.1,.8),$(i,190,Lt,1.4,.16)},cast_2Q:i=>{for(let e=0;e<4;e++)$(i,700+e*160,rt,.09,.1,e*.07),O(i,"bandpass",2200,1400,3,.04,.4,e*.07);ie(i,140,60,.18,.7,.26)},cast_2E:i=>{O(i,"bandpass",420,900,1.2,.25,.5,0,.1),$(i,240,Lt,.3,.1,.16),ie(i,110,55,.2,.6,.18)},cast_2R:i=>ka.fire_heavy(i),cast_3Q:i=>{ie(i,100,28,.7,1.3),O(i,"lowpass",1700,130,.8,.7,1.2);for(let e=0;e<9;e++)$(i,180+Math.random()*320,En,.1,.09,.04+e*.05)},cast_3E:i=>{ie(i,80,34,1.6,.9),O(i,"lowpass",480,240,2.2,1.7,1,0,.04),O(i,"bandpass",1300,700,.8,1.3,.28)},cast_3R:i=>{for(let e=0;e<5;e++)$(i,1100+Math.random()*700,rt,.24,.07,e*.5),O(i,"highpass",3400,1800,.8,.09,.5,e*.5),ie(i,120,40,.28,.8,e*.5)},cast_4Q:i=>{for(let e=0;e<7;e++)$(i,1300+e%3*420,rt,.12,.06,e*.045);$(i,260,Lt,1,.08),O(i,"bandpass",2600,500,2,.5,.4)},cast_4E:i=>{for(const[e,t]of[262,294,392].entries())$(i,t,Lt,1.1,.13+e*.03,e*.24),O(i,"bandpass",900,300,1,.24,.5,e*.24),ie(i,130,58,.3,.6,e*.24)},cast_4R:i=>{ie(i,46,30,3.2,1.1,0,"triangle"),O(i,"lowpass",180,900,5,3.3,.7,0,2.6),$(i,110,[1,1.06,1.5],3,.09,0,.6),O(i,"lowpass",5e3,120,.7,.6,1.2,3.45),ie(i,150,26,.8,1.3,3.45)},cast_5Q:i=>{$(i,523,[1,1.26,1.5,2],1.3,.07),O(i,"bandpass",500,1500,1,.45,.45,0,.12),ie(i,120,70,.3,.4)},cast_5E:i=>{$(i,440,xn,.9,.08,0,1.12),O(i,"bandpass",3e3,600,1.4,.45,.6),ie(i,140,50,.35,.7)},cast_5R:i=>{$(i,330,[1,1.5,2.01,3.02],2.6,.07);for(let e=0;e<9;e++)O(i,"bandpass",3600,3200,8,.03,.5,e*.36),$(i,1800,[1,2.4],.05,.03,e*.36);ie(i,90,44,.6,.7)},fire_feather:i=>{O(i,"highpass",3600,6200,.9,.09,.55),$(i,2600,rt,.08,.04),O(i,"bandpass",1400,2600,2,.1,.25,.01,.02)},fire_sun:i=>{$(i,880,[1,1.5,2.01],.2,.08,0,1.3),O(i,"bandpass",2400,900,1.4,.13,.5),ie(i,200,80,.12,.45)},fire_paper:i=>{O(i,"highpass",5200,2600,.7,.07,.5),O(i,"bandpass",1700,3e3,3,.12,.3,.02,.03),$(i,660,Lt,.22,.05)},fire_spear:i=>{O(i,"bandpass",500,2400,1,.2,.75,0,.04),ie(i,160,55,.18,.7),$(i,340,En,.1,.08),O(i,"highpass",4200,2400,.8,.07,.35)},swing_feather:i=>O(i,"highpass",4200,7e3,.8,.06,.16),swing_sun:i=>O(i,"bandpass",900,1800,2,.08,.16),swing_paper:i=>O(i,"highpass",3800,5200,1,.06,.14),swing_spear:i=>O(i,"bandpass",420,1300,1.2,.14,.4,0,.06),impact_feather:i=>{O(i,"highpass",3800,1800,.9,.07,.65),ie(i,210,70,.1,.5),$(i,1900,rt,.12,.06)},impact_sun:i=>{O(i,"bandpass",2300,500,1,.14,.75),$(i,990,xn,.18,.08),ie(i,180,60,.14,.6)},impact_paper:i=>{O(i,"highpass",4600,2e3,.8,.08,.6),$(i,520,Lt,.3,.08),ie(i,170,60,.13,.55)},impact_spear:i=>{ie(i,150,44,.22,1),O(i,"lowpass",2200,260,.9,.17,.95),$(i,420,En,.12,.12)},cast_6Q:i=>{ie(i,130,34,.5,1.2),O(i,"lowpass",900,2600,1,.55,1,0,.12),O(i,"bandpass",1800,500,.8,.7,.4,.1)},cast_6E:i=>{ie(i,110,28,.6,1.3),O(i,"lowpass",3e3,150,.8,.5,1.2),$(i,240,rt,.4,.12)},cast_6R:i=>{for(let e=0;e<5;e++)ie(i,120-e*8,34,.35,1,e*.15),O(i,"lowpass",2600,200,.8,.34,.9,e*.15);O(i,"bandpass",900,400,.7,1.4,.4)},cast_7Q:i=>{for(const[e,t]of[[0,2100],[.13,2700],[.24,2300]])$(i,t,[1,1.02],.2,.09,e,.74);O(i,"bandpass",1100,2400,1.4,.3,.4,.05,.08)},cast_7E:i=>{O(i,"lowpass",1500,260,.8,.9,.9,0,.05);for(let e=0;e<6;e++)O(i,"highpass",3200,5200,1,.09,.2,e*.06)},cast_7R:i=>{for(let e=0;e<9;e++)$(i,1700+Math.random()*1200,[1,1.03],.16,.05,e*.3,.7),O(i,"bandpass",700,2300,1.2,.24,.45,e*.3,.1)},cast_8Q:i=>{O(i,"lowpass",500,2300,1.2,.6,1,0,.18),O(i,"highpass",3e3,1600,.7,.5,.35,.15),ie(i,110,48,.4,.7)},cast_8E:i=>{O(i,"bandpass",500,3200,1,.36,1,0,.05),$(i,1300,rt,.4,.07,.05),ie(i,140,60,.25,.6)},cast_8R:i=>{ie(i,60,32,2.2,1.2),O(i,"lowpass",420,1500,1.4,2.3,1.2,0,.5),O(i,"highpass",2200,3800,.6,2,.4,.2,.4)},cast_9Q:i=>{$(i,1320,[1,1.5,2],.5,.07,0,1.6),O(i,"bandpass",1400,3600,2,.4,.4,0,.2)},cast_9E:i=>{for(const[e,t]of[392,494,587,784].entries())$(i,t,[1,2,3.01],.9,.07,e*.05);O(i,"highpass",4e3,6500,.8,.5,.2,0,.2)},cast_9R:i=>{$(i,196,[1,1.5,2,3],3,.1),O(i,"bandpass",500,3200,.9,1,.7,0,.8),ie(i,70,60,3,.7,.9,"sawtooth"),O(i,"lowpass",2400,900,.8,2.8,.6,.9,.1)},cast_10Q:i=>{$(i,330,Lt,.9,.12),O(i,"highpass",4200,2200,.8,.16,.5),ie(i,120,60,.2,.6)},cast_10E:i=>{$(i,520,Lt,.5,.09,0,1.9),O(i,"bandpass",3600,500,1.4,.3,.8),O(i,"bandpass",500,3600,1.4,.22,.6,.16,.1)},cast_10R:i=>{for(let e=0;e<8;e++)$(i,262*[1,1.125,1.25,1.5,1.667,2,2.25,2.5][e],Lt,.9,.07,e*.055),O(i,"highpass",4600,3e3,1,.05,.3,e*.055);ie(i,65,40,1.6,1,.4)},cast_11Q:i=>{O(i,"bandpass",380,2300,1,.5,1.1,0,.08),ie(i,120,70,.5,.8);for(let e=0;e<4;e++)ie(i,90,50,.08,.7,e*.1)},cast_11E:i=>{for(const e of[1,1.005,1.5])$(i,310*e,[1,2.01],.4,.08,0,1.5),$(i,465*e,[1,2.01],1,.09,.3,.7);O(i,"bandpass",700,1300,2,1,.3,0,.3)},cast_11R:i=>{for(const e of[0,.22,.4])O(i,"bandpass",420,260,3,.26,1,e,.03),ie(i,120,70,.24,.8,e,"sawtooth");$(i,390,[1,1.5],1,.07,.1,.75)},cast_12Q:i=>{for(let e=0;e<9;e++)O(i,"bandpass",900+Math.random()*900,500,3,.08,.6,e*.06),$(i,200+Math.random()*180,En,.09,.07,e*.06);ie(i,90,48,.4,.6)},cast_12E:i=>{O(i,"highpass",5200,1800,.7,.7,.35,0,.1),$(i,660,xn,.7,.05,0,.6)},cast_12R:i=>{for(let e=0;e<12;e++)ie(i,110,40,.18,.8,e*.07),O(i,"lowpass",1500,240,1,.16,.8,e*.07),$(i,170+Math.random()*200,En,.1,.08,e*.07)},flash:i=>{O(i,"highpass",2400,6e3,.7,.22,1.1),$(i,2300,xn,.6,.1),ie(i,240,70,.16,.8)},blinded:i=>{$(i,3100,[1,1.01],1.8,.07),O(i,"lowpass",700,200,1,.5,.6)},mark:i=>{$(i,1480,[1,1.5],.16,.07),$(i,1110,[1,1.5],.24,.06,.09)},snare:i=>{$(i,440,Lt,.8,.13),O(i,"bandpass",3e3,600,2,.3,.8),ie(i,130,50,.3,.8)},planting:i=>{for(let e=0;e<5;e++)$(i,880+e*110,[1,2.01],.08,.06,e*.55),O(i,"bandpass",2400,1500,4,.05,.4,e*.55)},defusing:i=>{O(i,"bandpass",1500,2600,5,.9,.35,0,.3);for(let e=0;e<6;e++)$(i,700,[1,1.5],.05,.06,e*.7)},plant:i=>{ie(i,82,60,1.2,.9,0,"sawtooth");for(const e of[0,.2,.4])$(i,740,[1,1.5,2.01],.22,.09,e)},defuse:i=>{[523,659,784,1047].forEach((e,t)=>$(i,e,[1,2,3.01],.9,.08,t*.08)),O(i,"bandpass",2600,400,1,.5,.4)},beep:i=>{$(i,1244,[1,2.01],.11,.14),O(i,"bandpass",2500,2500,6,.03,.3)},coreboom:i=>{ie(i,120,18,2.4,2),O(i,"lowpass",7e3,60,.7,2.2,2),O(i,"highpass",2200,500,.6,.2,1),O(i,"bandpass",500,160,.7,2.8,.6,.2),$(i,90,Lt,2.4,.12)},buy:i=>{O(i,"bandpass",2600,1500,4,.05,.5),$(i,988,[1,1.5,2],.24,.07,.03),ie(i,190,90,.09,.4)},hit_bolt:i=>{O(i,"highpass",4200,2600,1,.045,.6),$(i,1560,rt,.09,.1),ie(i,260,110,.07,.45)},hit_blast:i=>{ie(i,140,30,.45,1.5),O(i,"lowpass",4200,140,.8,.4,1.3),O(i,"highpass",3e3,900,.6,.1,.9);for(let e=0;e<4;e++)$(i,500+Math.random()*900,En,.07,.07,.04+e*.05)},hit_fire:i=>{O(i,"bandpass",2600,1300,1.4,.16,.45,0,.02),O(i,"highpass",5200,3800,.8,.09,.22,.03)},hit_dragon:i=>{ie(i,170,26,.55,1.6),O(i,"bandpass",3400,380,.8,.3,1.2),$(i,620,rt,.6,.18,0,.62),$(i,1750,rt,.25,.09),O(i,"highpass",5200,2400,.7,.08,.8)},hit_thorn:i=>{$(i,2300,rt,.1,.09),O(i,"highpass",4800,3e3,1,.05,.4)},hit_whip:i=>{O(i,"highpass",5600,1900,.7,.08,1),ie(i,190,60,.13,.7)},hit_ring:i=>{O(i,"bandpass",3800,2400,5,.16,.7),$(i,2100,rt,.2,.09)},hit_moon:i=>{O(i,"bandpass",900,4200,1,.2,1),$(i,980,rt,.4,.11),ie(i,150,45,.26,.9)},hit_reflect:i=>{$(i,1700,rt,.3,.12,0,.8),O(i,"highpass",4e3,2600,1,.06,.6)},hit_ram:i=>{ie(i,105,32,.4,1.4),O(i,"lowpass",1300,160,1,.3,1.1),$(i,260,rt,.4,.15)},hit_quake:i=>{ie(i,90,22,.7,1.6),O(i,"lowpass",2200,100,.8,.5,1.2),$(i,170,Lt,.8,.14)},hit_spike:i=>{for(let e=0;e<4;e++)$(i,260+Math.random()*300,En,.1,.12,e*.025);ie(i,130,44,.24,1),O(i,"lowpass",1700,240,.9,.2,.9)},hit_meteor:i=>{ie(i,120,30,.4,1.3),O(i,"lowpass",2400,160,.8,.36,1.1),O(i,"bandpass",1900,700,.9,.3,.5)},hit_spikes:i=>{$(i,1300,rt,.16,.12),O(i,"highpass",3600,1900,.9,.08,.7),ie(i,150,60,.13,.6)},hit_net:i=>{for(let e=0;e<4;e++)$(i,1500+e*260,rt,.09,.07,e*.03);ie(i,140,70,.14,.5)},hit_sound:i=>{$(i,392,Lt,.6,.15),O(i,"bandpass",1200,400,1,.16,.6)},hit_chime:i=>{$(i,294,Lt,1.1,.2),ie(i,110,48,.35,.9)},hit_void:i=>{ie(i,160,20,.7,1.5),O(i,"lowpass",3800,90,.8,.5,1.2),$(i,140,[1,1.06,1.5],.7,.12,0,.5)},hit_stasis:i=>{$(i,1100,xn,.6,.12,0,.7),ie(i,120,50,.24,.7)},hit_riposte:i=>{$(i,1180,rt,.4,.13),ie(i,170,50,.2,.9)},hit_decoy:i=>{O(i,"bandpass",1600,400,1,.24,.9),ie(i,140,46,.24,.9)},hit_ember:i=>{O(i,"lowpass",2600,300,.9,.34,1.1),ie(i,130,42,.28,.9)},hit_slam:i=>{ie(i,96,24,.6,1.6),O(i,"lowpass",2400,120,.8,.42,1.2),$(i,210,rt,.4,.14)},hit_erupt:i=>{O(i,"lowpass",3600,260,.8,.36,1.2),ie(i,120,34,.34,1.1)},hit_flock:i=>{O(i,"highpass",4600,2600,1,.06,.6),$(i,2300,[1,1.03],.08,.06,0,.75)},hit_wave:i=>{O(i,"lowpass",2600,380,1,.34,1.1,0,.01),ie(i,120,55,.24,.7)},hit_surge:i=>{O(i,"bandpass",1500,3800,1.1,.16,.8),$(i,1250,rt,.24,.1),ie(i,160,60,.16,.7)},hit_tide:i=>{ie(i,80,30,.6,1.3),O(i,"lowpass",1900,260,1,.7,1.3)},hit_sunfall:i=>{$(i,1175,xn,.24,.1),O(i,"bandpass",3200,1400,1.2,.13,.6)},hit_seal:i=>{$(i,440,Lt,.6,.14),O(i,"highpass",4400,2200,.8,.1,.6)},hit_bagua:i=>{$(i,524,Lt,.4,.12),ie(i,130,62,.16,.5)},hit_charge:i=>{ie(i,115,30,.4,1.5),O(i,"lowpass",2e3,180,.9,.26,1.1),$(i,700,rt,.3,.12)},hit_wolf:i=>{O(i,"bandpass",700,260,2.4,.2,1.1),ie(i,130,58,.2,.9,0,"sawtooth")},hit_bramble:i=>{O(i,"bandpass",1500,800,3,.09,.6),$(i,330,En,.07,.08)},hit_roots:i=>{ie(i,120,36,.32,1.2);for(let e=0;e<4;e++)$(i,190+Math.random()*200,En,.12,.13,e*.03);O(i,"lowpass",1600,220,1,.24,.9)},head_flesh:i=>{O(i,"highpass",6200,3e3,.8,.05,1.1),$(i,2640,[1,1.5,2.76],.42,.15),$(i,1320,[1,2.01],.3,.09,.02),ie(i,320,70,.13,.95),O(i,"bandpass",1900,600,1.4,.11,.8,.012)},boom:i=>{ie(i,130,24,.95,1.6),O(i,"lowpass",6500,80,.7,.95,1.7),O(i,"highpass",2400,700,.6,.12,.9),O(i,"bandpass",700,240,.7,1.3,.4,.08)},ricochet:i=>{$(i,1900,rt,.4,.09,0,.72),O(i,"highpass",4200,2800,1,.05,.4)},parry:i=>{O(i,"highpass",3e3,6500,.8,.06,1),$(i,1180,[1,1.51,2.76,4.07,5.4],1.1,.15),$(i,1187,rt,.8,.09),ie(i,230,60,.2,.8)},guard:i=>{$(i,620,rt,.16,.09),O(i,"bandpass",1400,2300,1.6,.09,.3)},dash:i=>{O(i,"bandpass",420,1900,.9,.24,.8,0,.05),ie(i,120,62,.13,.35)},hurt:i=>{O(i,"lowpass",900,150,1,.18,1),ie(i,110,38,.24,1),$(i,340,En,.08,.07)},confirm:i=>{O(i,"bandpass",3200,2400,4,.035,.5),$(i,1500,[1,1.5],.05,.055)},headshot:i=>{$(i,2100,xn,.3,.1),O(i,"highpass",5e3,3500,1,.05,.5),ie(i,210,80,.09,.4)},kill:i=>{$(i,587,[1,1.5,2,3],.55,.08),$(i,880,[1,1.5,2],.7,.07,.09),ie(i,140,42,.36,.8),O(i,"highpass",4200,1800,.7,.13,.4)},kill_world:i=>{O(i,"bandpass",1300,200,1,.55,.5),$(i,480,xn,.6,.06,0,.4)},loot:i=>{$(i,784,xn,.35,.07),$(i,1175,xn,.4,.06,.07),O(i,"highpass",6e3,5e3,1,.07,.15)},rare:i=>[784,988,1175,1568].forEach((e,t)=>$(i,e,xn,.6,.07,t*.07)),bank:i=>{[392,494,587,784].forEach((e,t)=>$(i,e,[1,2,3.01],1,.075,t*.075)),ie(i,98,49,.6,.6),O(i,"highpass",5e3,7e3,.8,.5,.12,.1,.2)},med:i=>{$(i,523,[1,1.5,2],.5,.07),$(i,784,[1,2],.6,.06,.1)},alarm:i=>{for(const e of[0,.17])$(i,415,[1,1.41,2],.15,.09,e),O(i,"bandpass",830,830,8,.12,.3,e)},rotate:i=>{$(i,494,[1,1.5,2],.4,.06),$(i,370,[1,1.5,2],.6,.06,.15)},start:i=>{ie(i,65,62,1.2,.8,0,"sawtooth"),$(i,131,Lt,1.8,.12),O(i,"lowpass",2500,300,1,.6,.6)},over:i=>{$(i,196,Lt,2.2,.14),ie(i,98,49,1,.6)},ready:i=>{$(i,988,[1,2.01],.22,.045),$(i,1319,[1,2.01],.26,.04,.05)},ui:i=>{O(i,"bandpass",2600,1900,5,.03,.4),$(i,660,[1,2],.05,.04)},pick:i=>{$(i,659,[1,1.5,2],.4,.07),O(i,"highpass",4500,6500,1,.14,.18),ie(i,160,80,.12,.4)},step_stone:i=>{O(i,"bandpass",850+Math.random()*260,420,1.1,.075,.42),ie(i,95,55,.07,.3),O(i,"highpass",3600,2600,.8,.03,.09,.012)},step_metal:i=>{$(i,260+Math.random()*50,rt,.13,.055),O(i,"bandpass",1300,600,1.3,.06,.38),ie(i,110,62,.07,.28)},step_wet:i=>{O(i,"bandpass",620,1700,1.6,.11,.36),ie(i,90,55,.07,.3)},step_soft:i=>O(i,"lowpass",700,240,.8,.1,.42),land:i=>{ie(i,100,36,.2,.85),O(i,"lowpass",1100,170,.8,.17,.75)},jump:i=>O(i,"bandpass",340,760,1,.13,.3,0,.04)};for(let i=0;i<13;i++)ka["ult_"+i]=e=>{const t=[110,82,98,73,65,131,78,147,87,123,69,104,92][i];ie(e,t*.5,t*.75,.75,.9,0,"sawtooth"),O(e,"bandpass",220,4200,1.2,.72,.7,0,.62),$(e,t*2,i===4||i===10?Lt:[1,1.5,2.01,3],1,.1,0,1.5),O(e,"highpass",2800,5500,.8,.1,.5)};for(let i=1;i<=5;i++)ka["kill_"+i]=e=>{const t=392*[1,1.189,1.335,1.498,2][i-1];ie(e,150+i*14,40,.3+i*.06,.7+i*.12),O(e,"highpass",4800,2e3,.7,.1,.35+i*.06),$(e,t,[1,2,3.01],.5+i*.12,.1+i*.008),$(e,t*1.5,[1,2],.5+i*.12,.07,.07),i>1&&$(e,t*2,[1,1.5,2.01],.6,.05+i*.006,.13),i>2&&$(e,t*.5,Lt,.9,.08,.02),i>3&&($(e,t*2.52,xn,.8,.06,.2),O(e,"bandpass",900,5200,1,.5,.35,0,.35)),i>4&&([1,1.26,1.5,2,2.52,3].forEach((n,s)=>$(e,392*n,[1,2,3.01],1.9,.075,.16+s*.075)),$(e,98,Lt,2.6,.2,.16),ie(e,98,49,1.2,1,.16),O(e,"highpass",5200,7600,.8,1.3,.22,.2,.5))};const To={};function xa(i,e=1,t=0,n=0){var a;if((a=To.on)==null||a.call(To,i,e,t,n),!_t||ca||e<.02||!ka[i]||_t.currentTime-(vf[i]??-1)<.035)return;vf[i]=_t.currentTime;const s=f0(i,e,t,n,_t.currentTime);setTimeout(s,6e3)}function f0(i,e,t,n,s){const a=_t,r=a.createGain(),o=a.createBiquadFilter(),l=a.createStereoPanner(),c=a.createGain();r.gain.value=.62,o.type="lowpass",o.frequency.value=Math.max(900,17e3*Math.exp(-n/17)),l.pan.value=Math.max(-.92,Math.min(.92,t)),c.gain.value=Math.min(.75,.14+n/55),r.connect(o).connect(l),l.connect(Ss),l.connect(c).connect(wo);const h=s+.004+Math.min(.1,n/340);if(ch[i]){const d=a.createBufferSource(),u=a.createGain();d.buffer=ch[i],d.playbackRate.value=.96+Math.random()*.08,u.gain.value=e,d.connect(u).connect(r),d.start(h)}else ka[i]({t:h,g:e,out:r});return()=>{l.disconnect(),c.disconnect()}}async function R2(i,e){const t=_t,n=new OfflineAudioContext(2,Math.ceil(e*48e3),48e3),s={};_t=n,hh(n);for(const r of i)ka[r.k]&&r.gain>=.02&&r.t-(s[r.k]??-1)>=.035&&(s[r.k]=r.t,f0(r.k,r.gain,r.pan,r.distance,r.t));const a=await n.startRendering();return _t=t,t&&hh(t),a}const kt=(i,e=1)=>xa(i,e,0,0);let Ka=0,Qa=0;const C2=[55,55,65.4,49],P2=[1,1.2,1.5,1.8,2,2.4,3];function I2(i,e){if(!_t||_t.state!=="running"||ca)return;const t=_t.currentTime;Ka<t-.5&&(Ka=t+.05);const n=i?.3:.254-e*.03;for(;Ka<t+.12;){const s={t:Ka,g:i?.55:.34+e*.3,out:Eo},a=Qa%16,r=Math.floor(Qa/16),o=C2[r%4];if(a===0)for(const l of[1,1.5,2.4])L2(s,o*2*l,n*16,.05);(!i||r%2)&&(a%8===0&&ie(s,88,38,.24,.6),a%8===4&&O(s,"bandpass",1500,900,1,.09,.2),a%4===2&&O(s,"highpass",7e3,6e3,1,.03,.08)),e>.5&&(a%2===0&&O(s,"highpass",8e3,7e3,1,.025,.1),(a===6||a===11)&&ie(s,88,38,.2,.6),a%2&&ie(s,o*2,o*2,.1,.2,0,"sawtooth")),(Qa*7+r*3)%(i?5:7)===0&&$(s,o*8*P2[(Qa*5+r)%7],[1,2.01],.5,.022),a%4===0&&ie(s,o,o,n*2.6,.3,0,"triangle"),Qa++,Ka+=n}}function L2(i,e,t,n){for(const s of[.996,1.004]){const a=_t.createOscillator(),r=_t.createBiquadFilter(),o=_t.createGain();a.type="sawtooth",a.frequency.value=e*s,r.type="lowpass",r.frequency.setValueAtTime(260,i.t),r.frequency.linearRampToValueAtTime(760,i.t+t*.5),r.frequency.linearRampToValueAtTime(280,i.t+t),o.gain.setValueAtTime(1e-4,i.t),o.gain.linearRampToValueAtTime(n*i.g,i.t+t*.3),o.gain.linearRampToValueAtTime(1e-4,i.t+t*1.05),a.connect(r).connect(o).connect(i.out),a.start(i.t),a.stop(i.t+t*1.06)}}function D2(){return ca=!ca,_t&&(Ss.gain.value=ca?0:.85),ca}const Le={danger:"#ff1f3d",parry:"#ffc02e",control:"#a95bff",ally:"#2ff0c0",loot:"#ffca4a"},Aa=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
float line(float d,float w){return smoothstep(w,0.,abs(d));}
vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c)*p;}`,z2={parry:0,danger:1,net:2,fire:3,spikes:4,sanctum:5,stasis:6,flag:7,void:8,quake:9,exit:10,aim:11,swords:12,lane:13,bell:14,sun:15,bagua:16,water:17,thorn:18,howl:19},N2={vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec2 p;uniform vec3 color;uniform float t,k,a,size;uniform int mode;${Aa}
void main(){float r=length(p),an=atan(p.y,p.x),d=0.,px=.045/max(size*.25,.5);vec3 c=color;if(r>1.&&mode!=13)discard;
if(mode==0){d=line(r-.96,px)*1.4+line(r-k*.96,px*2.)*1.2+.1*smoothstep(.3,1.,r)+.3*step(.5,fract(an*3.8197+t))*smoothstep(.86,.9,r)*step(r,.95);}
else if(mode==1){float s=step(.5,fract((an*9.549)+t*1.4));d=line(r-.965,px*1.4)*1.8+s*smoothstep(.8,.82,r)*step(r,.94)*1.1+(.16+.2*k)*smoothstep(1.,.1,abs(r-k*.8))+line(r-k*.8,px*2.)*1.5+.1;}
else if(mode==2){vec2 q=rot(p,t*.25);float w=10.;float e=min(abs(fract(q.x*w*.5+q.y*w*.29)-.5),min(abs(fract(q.y*w*.58)-.5),abs(fract(q.x*w*.5-q.y*w*.29)-.5)));d=smoothstep(.1,.02,e)*(.4+.6*sin(r*14.+t*7.))*1.1+line(r-.96,px*1.5)*1.6+line(fract(r*3.+t*1.2)-.5,.08)*.6+.1;}
else if(mode==3){float n=fbm(p*size*1.3+vec2(t*.5,-t*.8)),m=fbm(p*size*2.6-vec2(t*.9,t*.3)+n*2.);float e=smoothstep(1.,.55,r+n*.35);d=e*(smoothstep(.42,.72,m)*1.8+.35);c=mix(vec3(1.,.16,.02),vec3(1.,.82,.3),smoothstep(.5,.8,m));}
else if(mode==4){float s=an*4.4563+fbm(p*5.)*3.;float e=abs(fract(s)-.5);float cr=smoothstep(.13*(1.-r)+.02,.0,e)*smoothstep(1.,.2,r);float g=line(fract(r*2.5-t)-.5,.05);d=cr*2.+g*.4+line(r-.97,px*1.6)*1.7+.1*vn(p*30.);}
else if(mode==5){vec2 q=rot(p,t*.3);float sq=max(abs(q.x),abs(q.y));vec2 u=rot(p,.785-t*.3);float s2=max(abs(u.x),abs(u.y));d=line(sq-.66,px)*1.3+line(s2-.66,px)*1.3+line(r-.96,px*1.5)*1.6+line(r-.42,px)*1.1;float g=step(.55,h21(floor(vec2(an*7.64+t*.4,3.))))*smoothstep(.71,.73,r)*step(r,.86)*step(.25,fract(an*7.64+t*.4));d+=g*.9+.07;}
else if(mode==6){float tk=step(.86,fract(an*9.549/ .5))*smoothstep(.83,.85,r)*step(r,.93);float b=step(.9,fract(an*1.9099))*smoothstep(.7,.72,r)*step(r,.93);float ha=abs(mod(an+t*1.7+3.1416,6.2832)-3.1416);float hb=abs(mod(an-t*.42+3.1416,6.2832)-3.1416);d=line(r-.97,px*1.5)*1.6+tk+b*1.2+step(ha*r,.022)*step(r,.8)*1.6+step(hb*r,.03)*step(r,.5)*1.6+.12*step(mod(an+t*1.7,6.2832),1.2)*(1.-mod(an+t*1.7,6.2832)/1.2)*2.+.05;}
else if(mode==7){float s=floor(an*1.2732+.5)/1.2732;vec2 q=rot(p,s);float v=fract(q.x*4.-abs(q.y)*3.-t*1.5);d=smoothstep(.5,.62,v)*smoothstep(.95,.8,v)*smoothstep(1.,.6,r)*step(abs(q.y),.24)*1.3+line(r-.96,px*1.5)*1.5+.05;}
else if(mode==8){float s=an+log(r+.03)*3.6+t*4.;float n=fbm(vec2(s*1.6,r*5.-t*2.));d=smoothstep(.45,.8,n)*1.5*smoothstep(1.,.75,r)+line(r-.97,px*1.6)*1.6;c=mix(c,vec3(1.),smoothstep(.7,.95,n)*.4);float hole=smoothstep(.34,.3,r);gl_FragColor=vec4(c*d*a*(1.-hole),max(hole*.96,.4*smoothstep(1.,.4,r))*min(1.,a));return;}
else if(mode==9){float n=fbm(p*3.);float e=abs(fract(an*1.75+n*1.4)-.5);float f=abs(fract(r*3.+n*2.)-.5);d=(smoothstep(.09,.0,e)*1.6+smoothstep(.05,.0,f)*.9)*smoothstep(1.,.2,r)+line(r-k,.07)*2.;c=mix(vec3(1.,.55,.12),c,.4);}
else if(mode==10){d=line(r-.965,px*1.6)*1.8+line(fract(r*2.5+t*.55)-.5,.045)*.55*r+step(.5,fract(an*3.8197-t*.3))*smoothstep(.85,.87,r)*step(r,.93)*.9+.07;}
else if(mode==11){d=line(r-.965,px*1.4)*1.7+step(.72,fract(an*1.9099+t*.35))*smoothstep(.8,.82,r)*step(r,.9)*1.2+line(p.x,.012)*step(r,.13)*1.5+line(p.y,.012)*step(r,.13)*1.5+line(r-fract(t*.7)*.95,px*1.4)*.5+.07;}
else if(mode==12){float s=abs(fract(an*.9549+t*.25)-.5);d=line(r-.95,px*1.4)*1.5+line(r-.78+.12*cos(an*6.+t*1.5),px*1.2)*1.2+smoothstep(.03,.0,s)*step(.4,r)*.9+line(r-.34,px)*1.;}
else if(mode==13){float y=p.y*.5+.5;float v=fract(y*size*.5+abs(p.x)*.6-t*2.2);d=(smoothstep(.5,.6,v)*smoothstep(1.,.9,v)*.8+line(abs(p.x)-.95,.06)*1.6+.1)*(1.-smoothstep(.75,1.,abs(p.y)))+line(y-k,.012)*1.4;}
else if(mode==15){float q=fract(an*1.9099+t*.12);float ray=smoothstep(.0,.16,(1.-abs(q-.5)*2.)-(r-.5)*2.1)*step(.5,r)*step(r,.93);float q2=fract(an*1.9099+.5+t*.12);float ray2=smoothstep(.0,.2,(1.-abs(q2-.5)*2.)-(r-.5)*3.2)*step(.5,r);d=line(r-.965,px*1.5)*1.5+ray*.9+ray2*.6+line(r-.46,px*1.5)*1.6+smoothstep(.42,.0,r)*(.35+.5*k)+line(r-fract(t*.8)*.45,px)*.6;c=mix(c,vec3(1.,.97,.8),smoothstep(.5,.0,r)*.6);}
else if(mode==16){vec2 q=rot(p,t*.18);float qa=atan(q.y,q.x),s=floor(qa*1.27324+.5);vec2 u=rot(q,s/1.27324);float o=u.x/cos(0.);float bar=0.;for(int j=0;j<3;j++){float y=.56+float(j)*.1;float on=step(.5,h21(vec2(mod(s+8.,8.)+3.,float(j)*7.)));bar+=line(o-y,.03)*step(abs(u.y),.19)*(1.-on*step(abs(u.y),.035));}float inr=length(rot(p,-t*.5));vec2 w=rot(p,-t*.5)/.42;float yy=step(0.,w.x);float e1=length(w-vec2(0.,.5)),e2=length(w+vec2(0.,.5));yy=e1<.5?1.:e2<.5?0.:yy;yy=e1<.14?0.:e2<.14?1.:yy;d=bar*1.5+line(o-.9,px*1.4)*1.7+line(r-.44,px*1.4)*1.4+(inr<.42?yy*.5:0.)+.06;}
else if(mode==17){float n=fbm(p*4.+vec2(0.,t*1.4));float g=line(fract(r*3.-t*1.1+n*.7)-.5,.09);d=g*1.1*smoothstep(1.,.5,r)+smoothstep(.6,.8,n)*.7*smoothstep(1.,.6,r)+line(r-.96,px*1.6)*1.4+.08;c=mix(c,vec3(.85,.95,1.),smoothstep(.62,.85,n)*.6);}
else if(mode==18){float n=fbm(p*3.2);float v=abs(sin((p.x*5.+n*5.)*1.6))*abs(sin((p.y*5.-n*5.)*1.6));float th=step(.93,h21(floor(p*17.)))*smoothstep(1.,.8,r);d=smoothstep(.14,.0,v)*1.2*smoothstep(1.,.8,r)+th*1.1+line(r-.96+.03*sin(an*18.),px*1.6)*1.5+.07;}
else if(mode==19){float s=fract(an*2.2282+.5);float cl=line(abs(s-.5)-.12*(1.-r),.03)+line(s-.5,.03);d=line(r-k,.05)*2.2+line(r-k*.82,.035)*1.3+line(r-k*.66,.03)*.8+cl*smoothstep(k,k-.4,r)*step(.3,r)*.8;}
else {d=line(fract(r*4.-t*3.)-.5,.07)*(1.-r)*1.8+line(r-.97,px*1.5)*1.5;}
gl_FragColor=vec4(c*d*a,.0+min(.32,d*.2)*min(a,1.)*.6);}`},k2={vertexShader:"varying vec3 n,v,o;void main(){o=position;vec4 m=modelViewMatrix*vec4(position,1.);v=-m.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*m;}",fragmentShader:`precision highp float;varying vec3 n,v,o;uniform vec3 color;uniform float t,a;uniform int mode;${Aa}
void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float an=atan(o.z,o.x);float d=0.;
if(mode==0){vec2 q=vec2(an*4.,o.y*7.);float e=min(abs(fract(q.x+floor(q.y)*.5)-.5),abs(fract(q.y)-.5));d=pow(f,2.4)*1.3+smoothstep(.06,.0,e)*.35*(.5+.5*sin(o.y*9.-t*4.))+line(fract(o.y*1.2-t*.35)-.5,.02)*.8;}
else if(mode==1){d=(1.-o.y)*(1.-o.y)*(.35+.4*fbm(vec2(an*5.,o.y*3.-t*1.1)))+line(fract(o.y*2.-t*.5)-.5,.015)*.35*(1.-o.y);}
else if(mode==2){float g=step(.93,fract(an*3.8197+t*.1))+step(.95,fract(o.y*8.+t*.2));d=pow(f,2.)*1.1+g*.28;}
else {d=pow(f,1.6)*(.8+.6*fbm(vec2(an*3.+t,o.y*4.-t*2.)));}
gl_FragColor=vec4(color*d*a,min(.25,d*.12)*a);}`},pl={transparent:!0,depthWrite:!1,side:zn,blending:up,blendSrc:fp,blendDst:wh},U2=i=>new Kt({...i,...pl,uniforms:{color:{value:new Te},t:{value:0},k:{value:0},a:{value:1},size:{value:1},mode:{value:0}}}),F2=new Gi(2,2).rotateX(-Math.PI/2),O2=new cl(1,40,18,0,Math.PI*2,0,Math.PI/2),B2=new ll(1,1,1,48,1,!0).translate(0,.5,0),H2=new Ds(1,4),p0=()=>new Kt({side:zn,uniforms:{color:{value:new Te},t:{value:0},k:{value:1}},vertexShader:`varying vec3 n,v,o;uniform float t;${Aa}void main(){o=position;float h=fbm(position.xy*2.2+position.z+t*.25);vec3 q=position*(1.+.1*(h-.5));vec4 m=modelViewMatrix*vec4(q,1.);v=-m.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec3 n,v,o;uniform vec3 color;uniform float t,k;${Aa}void main(){float a=fbm(vec2(atan(o.z,o.x)*2.2+t*.12,o.y*2.6-t*.1)),b=fbm(o.xz*4.+a*2.+t*.15);float f=abs(dot(normalize(n),normalize(v)));if(k<1.&&b>k*1.25)discard;vec3 c=mix(vec3(.2,.25,.2),vec3(.72,.76,.62),smoothstep(.25,.8,a*.6+b*.5));c=mix(c,color*.7,smoothstep(.62,.7,b)*.35);c*=.62+.38*f+.18*o.y;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),m0=()=>new Kt({...pl,uniforms:{color:{value:new Te},t:{value:0},size:{value:new ze(1,1)}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform vec3 color;uniform vec2 size;uniform float t;${Aa}void main(){vec2 p=q*size;vec2 g=vec2(p.x+.5*step(.5,fract(p.y*.5))*1.,p.y);float e=min(abs(fract(g.x)-.5),abs(fract(p.y)-.5));float d=smoothstep(.46,.5,.5-e+.0)*.0+line(fract(p.y*1.2-t*.5)-.5,.03)*.5+line(fract(p.x+p.y)-.5,.03)*.35+line(fract(p.x-p.y)-.5,.03)*.35+.16+smoothstep(.12,.0,min(min(q.x,1.-q.x)*size.x,min(q.y,1.-q.y)*size.y))*1.4;gl_FragColor=vec4(color*d,.12);}`});class G2{constructor(e){F(this,"mesh");F(this,"n",0);F(this,"life");F(this,"max");F(this,"pos");F(this,"vel");F(this,"col");F(this,"par");F(this,"ext");this.cap=e;const t=new lx;t.index=new Gi(1,1).index,t.setAttribute("position",new Gi(1,1).getAttribute("position")),this.life=new Float32Array(e),this.max=new Float32Array(e),this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.col=new Float32Array(e*4),this.par=new Float32Array(e*4),this.ext=new Float32Array(e*2);for(const[s,a,r]of[["iP",this.pos,3],["iV",this.vel,3],["iC",this.col,4],["iS",this.par,4]])t.setAttribute(s,new gr(a,r).setUsage(nh));const n=new Kt({...pl,uniforms:{},vertexShader:"attribute vec3 iP,iV;attribute vec4 iC,iS;varying vec2 q;varying vec4 c;varying float k;void main(){q=position.xy*2.;c=iC;k=iS.z;vec4 m=viewMatrix*vec4(iP,1.);vec3 v=(viewMatrix*vec4(iV,0.)).xyz;float l=length(v.xy);vec2 d=l>.01?v.xy/l:vec2(0.,1.);float s=iS.x;float e=s+min(l*iS.y,3.);float a=iS.w;vec2 o=iS.y>0.?d*position.y*e+vec2(-d.y,d.x)*position.x*s:mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*s;m.xy+=o;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 q;varying vec4 c;varying float k;void main(){float r=length(q);float d=max(0.,1.-r);d*=d;if(k>.5)gl_FragColor=vec4(c.rgb*d*c.a,d*c.a*.9);else gl_FragColor=vec4(c.rgb*(d*1.6+pow(d,5.)*2.5)*c.a,0.);}"});this.mesh=new kp(t,n,0),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(e,t,n,s,a,r=0,o=0,l=0,c=0){if(this.n>=this.cap)return;const h=this.n++;this.pos.set([e.x,e.y,e.z],h*3),this.vel.set([t.x,t.y,t.z],h*3),this.col.set([n.r,n.g,n.b,1],h*4),this.par.set([s,r,l,Math.random()*6],h*4),this.ext.set([o,c],h*2),this.life[h]=this.max[h]=a}update(e){for(let t=0;t<this.n;t++){if((this.life[t]-=e)<=0){const a=--this.n;if(t===a)break;for(const[r,o]of[[this.pos,3],[this.vel,3],[this.col,4],[this.par,4],[this.ext,2],[this.life,1],[this.max,1]])r.copyWithin(t*o,a*o,(a+1)*o);t--;continue}const n=Math.exp(-this.ext[t*2+1]*e);for(let a=0;a<3;a++)this.vel[t*3+a]*=n,this.pos[t*3+a]+=this.vel[t*3+a]*e;this.vel[t*3+1]-=this.ext[t*2]*e;const s=this.life[t]/this.max[t];this.col[t*4+3]=this.par[t*4+2]?Math.min(1,(1-s)*6)*s*.55:Math.min(1,s*1.8),this.par[t*4+2]&&(this.par[t*4]+=e*1.1)}this.mesh.count=this.n;for(const t of["iP","iV","iC","iS"]){const n=this.mesh.geometry.getAttribute(t);n.clearUpdateRanges(),n.addUpdateRange(0,this.n*n.itemSize),n.needsUpdate=!0}}}class Mf{constructor(e=.2){F(this,"mesh");F(this,"pts",[]);F(this,"color",new Te);F(this,"cap",26);F(this,"sub",4);this.life=e;const t=this.cap*this.sub*2+4,n=new Ot;n.setAttribute("position",new pn(new Float32Array(t*3),3).setUsage(nh)),n.setAttribute("uv",new pn(new Float32Array(t*2),2).setUsage(nh));const s=[];for(let a=0;a<t/2-1;a++)s.push(a*2,a*2+1,a*2+2,a*2+1,a*2+3,a*2+2);n.setIndex(s),this.mesh=new vt(n,new Kt({...pl,uniforms:{color:{value:this.color}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform vec3 color;${Aa}void main(){float u=q.x,v=q.y;float s=vn(vec2(v*22.,u*3.));float d=u*u*(.35+.9*smoothstep(.35,1.,v)*(.5+s*.7));float e=smoothstep(.9,.985,v)*u*2.6;gl_FragColor=vec4(color*d*1.7+(color*.45+.55)*e,d*.18);}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(e,t,n){for(const h of this.pts)h.t-=e;this.pts=this.pts.filter(h=>h.t>0),t&&n&&this.pts.push({a:t,b:n,t:this.life}),this.pts.length>this.cap&&this.pts.shift();const s=this.pts,a=this.mesh.geometry.getAttribute("position"),r=this.mesh.geometry.getAttribute("uv");let o=0;const l=new D,c=(h,d,u)=>{const[f,g,y,_]=[s[Math.max(0,d-1)][h],s[d][h],s[d+1][h],s[Math.min(s.length-1,d+2)][h]],p=v=>.5*(2*g[v]+(y[v]-f[v])*u+(2*f[v]-5*g[v]+4*y[v]-_[v])*u*u+(3*g[v]-f[v]-3*y[v]+_[v])*u*u*u);return l.set(p("x"),p("y"),p("z"))};for(let h=0;h<s.length-1;h++)for(let d=0;d<this.sub;d++){const u=d/this.sub,f=(s[h].t+(s[h+1].t-s[h].t)*u)/this.life;c("a",h,u),a.setXYZ(o,l.x,l.y,l.z),r.setXY(o++,f,0),c("b",h,u),a.setXYZ(o,l.x,l.y,l.z),r.setXY(o++,f,1)}if(s.length>1){const h=s[s.length-1];a.setXYZ(o,h.a.x,h.a.y,h.a.z),r.setXY(o++,1,0),a.setXYZ(o,h.b.x,h.b.y,h.b.z),r.setXY(o++,1,1)}this.mesh.geometry.setDrawRange(0,Math.max(0,(o/2-1)*6)),this.mesh.visible=o>3,a.needsUpdate=r.needsUpdate=!0}}class V2{constructor(e){F(this,"slots",new Map);F(this,"time",0);F(this,"gain",1);this.scene=e}begin(e){this.time+=e;for(const t of this.slots.values())t.used=0}end(){for(const e of this.slots.values())for(let t=e.used;t<e.list.length;t++)e.list[t].visible=!1}use(e,t){let n=this.slots.get(e);n||this.slots.set(e,n={list:[],used:0});let s=n.list[n.used++];return s||(s=t(),n.list.push(s),this.scene.add(s)),s.visible=!0,s}mesh(e,t,n){return this.use(e,()=>{const s=new vt(t,U2(n));return s.renderOrder=2,s.frustumCulled=!1,s})}field(e,t,n,s,a=1,r=0,o=0,l=0,c=0){const h=this.mesh("field",F2,N2),d=h.material.uniforms;return h.position.set(t.x,t.y+.055,t.z),h.rotation.set(c,-o,0,"YXZ"),h.scale.set(n,1,l||n),d.color.value.set(s),d.t.value=this.time,d.k.value=r,d.a.value=a,d.size.value=l||n,d.mode.value=z2[e],h}shell(e,t,n,s,a,r,o=1){const l=this.mesh("shell"+e,e==="dome"?O2:e==="pipe"?B2:H2,k2),c=l.material.uniforms;return l.position.set(n.x,n.y,n.z),l.scale.set(s,a,s),c.color.value.set(r),c.t.value=this.time,c.a.value=o,c.mode.value=t,l}glow(e,t,n,s,a,r,o=2,l=1){const c=this.use("glow"+e,()=>{const h=e==="ball"?new Ds(1,2):e==="beam"?new ll(1,1,1,8,1,!0).rotateX(Math.PI/2):new Zh(1,.026,8,56),d=new vt(h,new bi({transparent:!0,blending:No,depthWrite:!1,side:zn}));return d.renderOrder=3,d});return c.position.set(t.x,t.y,t.z),c.rotation.set(0,0,0),c.scale.set(n,s,a),c.material.color.set(r).multiplyScalar(1+(o-1)*this.gain),c.material.opacity=l,c}}const W2=["hit","head","counter","crit","burst"];class X2{constructor(e){F(this,"seq",0);F(this,"stop",0);F(this,"slow",0);F(this,"confirm",0);F(this,"heavy",!1);F(this,"kill",0);F(this,"spread",0);F(this,"flash",0);F(this,"flashColor","#fff");F(this,"pulse",0);F(this,"pulseColor","#fff");F(this,"hurt",0);F(this,"speed",0);F(this,"blind",0);F(this,"blindMax",1);F(this,"beep",0);F(this,"count",0);F(this,"round",-1);F(this,"medal",{n:0,t:0,head:!1,k:"",c:"#fff"});F(this,"incoming",[]);F(this,"labels",[]);F(this,"shocks",[]);F(this,"title",{text:"",sub:"",t:0,color:""});this.view=e}reset(){this.seq=0,this.count=0,this.round=-1,this.medal.t=0,this.stop=this.slow=this.kill=this.confirm=this.pulse=this.hurt=this.flash=0,this.labels=[],this.incoming=[],this.shocks=[],this.title.t=0}tick(e){for(const t of["stop","slow","confirm","kill","flash","pulse","hurt","speed","blind"])this[t]=Math.max(0,this[t]-e);this.spread*=Math.exp(-e*9),this.title.t=Math.max(0,this.title.t-e),this.incoming=this.incoming.filter(t=>(t.t-=e)>0),this.labels=this.labels.filter(t=>(t.t-=e)>0),this.shocks=this.shocks.filter(t=>(t.t-=e)>0)}run(e,t,n){if(e.r.core&&(this.slow=0,this.stop=Math.min(this.stop,.012)),this.round!==e.leg&&(this.round=e.leg,this.count=0),this.medal.t=Math.max(0,this.medal.t-n),this.tick(n),this.blind=e.ps[t].t.blind>0&&!e.ps[t].dead?Math.min(this.blind,e.ps[t].t.blind+.05):0,e.core.st==="live"&&(this.beep-=n)<=0){this.beep=Math.max(.12,Math.min(1,e.core.t/e.r.fuse)*1.05);const s=e.ps[t],a=xt(s,e.core);xa("beep",Math.max(.12,1-a/60),Math.sin(On(mt(s,e.core)-this.view.yaw)),a)}for(const s of e.events)s.seq>this.seq&&(this.seq=s.seq,e.tick-s.tick<40&&this.handle(e,t,s))}shock(e,t,n,s=.35,a=!0){this.shocks.push({v:e,t:s,d:s,c:t,r:n,face:a})}handle(e,t,n){const s=this.view,a=e.ps[t],r=e.ps[n.id],o=e.ps[n.target],l=n.kind,c=n.id===t,h=n.target===t,d=new D(n.x,n.y,n.z),u=s.kin,f=s.skills,g=Math.max(0,1-xt(a,n)/46),y=c||Ee(a,n)<.5?0:Math.sin(On(mt(a,n)-s.yaw)),_=xt(a,n),p=(m,M=1)=>xa(m,(c||h?1:g*g*.9)*M,y,_),v=s.actors.get(r.id*20+r.a),S=s.actors.get(o.id*20+o.a),w=m=>{var M;c&&((M=s.hands)==null||M.play(m)),v==null||v.play(m)};if(l==="swing"){const m=hn[r.a].chain.length>1;w("Attack_"+((m?n.n:0)+1)),p("swing_"+hn[r.a].sound,n.n===2?1.25:1),c&&(this.spread=Math.min(1,this.spread+hn[r.a].recoil*.6),ws(r.a)&&(u.shake=Math.max(u.shake,.006)))}else if(l==="release")n.source==="A"&&!ws(r.a)&&(p("fire_"+hn[r.a].sound),c&&(u.recoil(hn[r.a].recoil),u.shake=Math.max(u.shake,hn[r.a].recoil*.02)),s.muzzleFlash(r)),n.source!=="A"&&(p("cast_"+r.a+n.source),c&&(u.recoil(n.source==="R"?1.5:.8),u.shake=Math.max(u.shake,n.source==="R"?.1:.04),s.hands&&(s.hands.charge=1)),n.source==="R"&&s.light(d.clone().setY(d.y+1.5),Ue[r.a].color,30,.45));else if(l==="warn")w(n.source==="Q"?"Skill_Q":"Skill_E"),p("charge",.7),c&&s.hands&&(s.hands.charge=.7);else if(l==="ult"){w("Ult_Cast"),p("ult_"+r.a,1.2);const m=Ue[r.a].skills.R;c&&(u.ultT=u.ultD=m.wind+.12,this.pulse=1.15,this.pulseColor=Ue[r.a].color,this.title={text:m.name,sub:Ue[r.a].name,t:1.25,color:Ue[r.a].color},s.hands&&(s.hands.charge=2.2),u.shake=.03),this.shock(d.clone().setY(d.y+.2),Ue[r.a].color,5,.6,!1)}else if(l==="shot")p("fire_heavy"),c&&(u.recoil(1.6),u.shake=.08),s.muzzleFlash(r,2);else if(l==="dash"){w("Dodge"),p("dash"),c&&(this.speed=.3);for(let m=0;m<14;m++)f.dust.add({x:r.x+(Math.random()-.5)*.7,y:r.y+.2+Math.random()*1.5,z:r.z+(Math.random()-.5)*.7},{x:r.vx*.3,y:0,z:r.vz*.3},new Te(Ue[r.a].color),.06,.3,.12)}else if(l==="guard")w("Block"),p("guard");else if(l==="parry"){w("Parry_Success"),p("parry",1.3);const m=new D(o.x-r.x,0,o.z-r.z).normalize(),M=new D(r.x,r.y+1.35,r.z).addScaledVector(m,.8);f.burst(M,Le.parry,34,9,8,.075),this.shock(M,Le.parry,2.6,.38),this.shock(M.clone(),"#ffffff",1.3,.2),s.light(M,Le.parry,40,.3),S==null||S.play("Hit"),c&&(this.flash=.13,this.flashColor="#fff3cf",this.stop=.1,this.slow=.26,u.shake=.05,this.label(M,"完美彈反",Le.parry,!0,0)),h&&(this.stop=.06,u.shake=.06,this.label(M,"遭彈反","#ff8f9c",!0,0))}else if(W2.includes(l)){const m=new D(o.x,o.y+(l==="head"?1.62:1.15),o.z),M=Math.min(1,n.n/70),x=new D(o.x-r.x,.2,o.z-r.z).normalize(),b=l==="burst"?"#ff4065":l==="hit"?"#ffe2b8":Le.loot;f.burst(m,b,8+Math.round(M*22),5+M*6,10,.05+M*.03,x),(M>.45||l!=="hit")&&this.shock(m,b,.8+M,.2),S&&(S.flash.value=1,n.n>14&&!o.dead&&(["Block","Ult_Cast","Skill_Q","Skill_E"].includes(S.shot)||S.play("Hit"))),p(n.source==="basic"||n.source==="splash"?"impact_"+hn[r.a].sound:"hit_"+({shard:"meteor",snare:"seal"}[n.source]??n.source),.7+M*.6),l==="head"&&p("head_flesh",c||h?1.25:.9),c&&(this.confirm=.2,this.heavy=l!=="hit",l==="head"?kt("headshot",1.1):kt("confirm",.8),this.stop=Math.max(this.stop,ws(r.a)&&n.source==="basic"?.03+M*.055:M>.5?.035:0),u.shake=Math.max(u.shake,.012+M*.045),this.label(m,(l==="burst"?"引爆 ":l==="counter"?"反擊 ":"")+n.n,l==="hit"?"#ffffff":b,l!=="hit",(n.seq%3-1)*28)),h&&(this.incoming.push({angle:mt(a,r),t:.75}),this.incoming=this.incoming.slice(-4),this.hurt=Math.min(.8,.3+M*.5),u.shake=Math.max(u.shake,.03+M*.07),s.hands&&!s.hands.shot&&s.hands.play("Hit"),kt("hurt",.7+M*.5))}else if(l==="kill"){S==null||S.play("Death",!0);const m=new D(o.x,o.y+1.1,o.z);f.burst(m,Ue[o.a].color,46,8,5,.09),this.shock(m,Ue[o.a].color,3,.5),s.light(m,Ue[o.a].color,26,.35),p("kill_world"),c&&(this.count=Math.min(5,this.count+1),this.medal={n:this.count,t:1.9,head:e.events.some(M=>M.kind==="head"&&M.id===t&&M.target===o.id&&M.tick===n.tick),k:n.source,c:Ue[o.a].color},this.kill=.9,this.stop=.075,this.slow=.3,kt("kill_"+this.count))}else if(l==="impact"){f.burst(d,Ue[r.a].color,n.source==="bolt"?5:14,5,9,.055),this.shock(d,Ue[r.a].color,.7,.2);for(let m=0;m<3;m++)f.dust.add(d,{x:(Math.random()-.5)*1.5,y:.7,z:(Math.random()-.5)*1.5},new Te("#8b8378"),.35,.6,0,0,1);p("impact_wall",.7)}else if(l==="ricochet")f.burst(d,Ue[r.a].color,18,7,7),this.shock(d,Ue[r.a].color,1,.22),p("ricochet");else if(l==="boom")p("boom",1.3),s.light(d.clone().setY(d.y+1),"#ff8a3a",60,.45),this.shock(d.clone().setY(d.y+.15),"#ffb060",6,.5,!1),u.shake=Math.max(u.shake,.12*g*g);else if(l==="bank"||l==="loot"||l==="rare"||l==="med"){const m=l==="med"?Le.ally:Le.loot,M=d.clone().setY(d.y+.9);for(let x=0;x<24;x++)f.dust.add({x:d.x+(Math.random()-.5),y:d.y+.1,z:d.z+(Math.random()-.5)},{x:0,y:2+Math.random()*3.5,z:0},new Te(m),.09,.7,.05);this.shock(M,m,l==="bank"?4:1.6,.45,!1),r.team===a.team?kt(l,c?1:.6):l!=="med"&&kt("alarm",.6),c&&(this.pulse=.35,this.pulseColor=m,l==="bank"&&this.label(M,"+"+n.n+" 入庫",Le.loot,!0,0))}else l==="slam"?(p("cast_6E",1.3),this.shock(d.clone().setY(d.y+.2),"#ff8a4a",5.5,.45,!1),s.light(d.clone().setY(d.y+1),"#ff7a3a",40,.35),c?(u.dip.v-=2.4,u.shake=.13):u.shake=Math.max(u.shake,.08*g*g)):l==="flash"?(p("flash",1.3),s.light(d,"#fff2b0",90,.3)):l==="blinded"?(h&&(this.blind=a.t.blind,this.blindMax=Math.max(.4,a.t.blind),kt("blinded")),c&&this.label(new D(o.x,o.y+1.6,o.z),"致盲","#ffe97a",!0,0)):l==="mark"?(this.shock(new D(o.x,o.y+1.2,o.z),"#a4dc4f",1.6,.4),p("mark",.9),h&&kt("mark")):l==="snare"?(this.shock(new D(o.x,o.y+.3,o.z),"#ee62ff",3.2,.45,!1),p("snare",1.2)):l==="blink"?(p("cast_10E"),c&&(this.speed=.35,this.flash=.1,this.flashColor="#e8b0ff",u.reset(a))):l==="planting"?(p("planting",1.1),w("Skill_Q")):l==="defusing"?(p("defusing",1.1),w("Block")):l==="plant"?(kt("plant"),this.shock(d.clone().setY(d.y+.8),Le.danger,5,.7,!1)):l==="defuse"?(kt("defuse"),this.shock(d.clone().setY(d.y+.8),Le.ally,6,.8,!1)):l==="drop"?p("guard",.8):l==="coreboom"?(kt("coreboom"),s.light(d.clone().setY(d.y+2),"#ffb060",160,1),this.shock(d.clone().setY(d.y+.6),"#ffd08a",20,1.1,!1),u.shake=Math.max(u.shake,.32*Math.max(.25,g)),this.flash=.16,this.flashColor="#ffe2b8"):l==="aegis"?(this.shock(d.clone().setY(d.y+1),"#9fe8ff",2.2,.5),p("guard",1.2)):l==="start"?kt("start"):l==="rotate"?kt("rotate",.7):l==="over"&&kt("over")}label(e,t,n,s,a){this.labels.push({v:e.clone().setY(e.y+.35),n:t,t:.7,color:n,big:s,dx:a}),this.labels=this.labels.slice(-6)}}const me=(i=1)=>(Math.random()-.5)*2*i,Yt=(i,e,t)=>new D(i,e,t),it=new Te,$2=["seal","snare","bramble","bagua","net","sanctum","void","sound","chime"],yf=["10Q","10R","12Q","11E","4Q","4E","4R","5E"];class q2{constructor(e,t,n){F(this,"dt",0);F(this,"seen",new WeakMap);this.stage=e,this.dust=t,this.assets=n}prop(e,t,n=3){const s=this.stage.use("prop"+e,()=>{const a=this.assets.prop(e);return a.g.userData.glow=a.glow,a.g.userData.empty=!a.g.children.length,a.g});if(s.userData.empty){const a=this.assets.prop(e);a.g.children.length&&(s.add(...a.g.children),s.userData.glow=a.glow,s.userData.empty=!1)}if(s.rotation.set(0,0,0),s.scale.setScalar(1),t)for(const a of s.userData.glow)a.emissive.set(t),a.emissiveIntensity=n;return s}emit(e,t){let n=e*this.dt;for(n=Math.floor(n)+(Math.random()<n%1?1:0);n-- >0;)t()}aimed(e,t,n){e.rotation.set(-n,Math.PI-t,0,"YXZ")}items(e,t){if(e.r.core)return this.core(e,t);const n=this.stage,s=ls[e.exit],a=n.time;n.field("exit",s,e.r.radius,Le.loot,1.2),n.shell("pipe",1,s,e.r.radius,3.4,Le.loot,.55),n.glow("beam",{x:s.x,y:16,z:s.z},.16,.16,32,Le.loot,1.6,.5).rotation.x=Math.PI/2,this.emit(7,()=>this.dust.add({x:s.x+me(2.6),y:.1,z:s.z+me(2.6)},{x:0,y:1.4,z:0},it.set(Le.loot),.13,1.8));for(const r of e.packs)if(!r.cd){const o=this.prop("P_Med",Le.ally,2.6);o.position.set(r.x,r.y+.12+.05*Math.sin(a*2),r.z),o.rotation.y=a*.7,n.field("aim",r,.8,Le.ally,.35)}for(const r of e.loot){const o=r.value>=350?2:r.value>=200?1:0,l=o===2?Le.loot:o===1?"#ffb0ff":"#ffe9b0",c=this.prop("P_Loot"+o,l,2.4+o),h=Math.min(1,Ee(r,t)/14);c.position.set(r.x,r.y+.92+.08*Math.sin(a*2.2+r.x),r.z),c.rotation.y=a*1.1,n.field("aim",r,.6+o*.12,l,.5),n.glow("beam",{x:r.x,y:r.y+2.6+o,z:r.z},.03+o*.016,.03+o*.016,3.6+o*2,l,1.7,.2+h*.45).rotation.x=Math.PI/2,this.emit(2+o*4,()=>this.dust.add({x:r.x+me(.4),y:r.y+.5,z:r.z+me(.4)},{x:0,y:.8,z:0},it.set(l),.07,1))}}core(e,t){const n=this.stage,s=e.core,a=n.time;if(!s.st)return;if(s.st==="carry"){const u=e.ps[s.by];if(!u||u===t||u.team!==t.team||u.dead)return;const f=this.prop("P_Core",Le.loot,2.5),g=ct(u.yaw);f.position.set(u.x-g.x*.42,u.y+.85,u.z-g.z*.42),f.rotation.set(.25,Math.PI-u.yaw,0),f.scale.setScalar(.5);return}const r=s.st==="live",o=r?1-s.t/e.r.fuse:0,l=r?Math.pow(Math.max(0,Math.sin(a*(4+o*o*22))),6):0,c=s.st==="off"?Le.ally:r?Le.danger:Le.loot,h=this.prop("P_Core",c,r?1.5+l*7:2.4);if(s.st==="boom"){const u=Math.max(0,e.r.break-e.time),f=Math.min(1,u/.7),g=cp*(1-(1-f)**3);n.shell("ball",3,{x:s.x,y:s.y+1,z:s.z},g,g*.7,"#ff7a3a",2.4*(1-Math.min(1,u/1.5))),n.field("quake",s,g,"#ffb060",2*(1-Math.min(1,u/1.6)),f),u<.5&&this.emit(400,()=>{const y=Math.random()*6.28,_=4+Math.random()*16;this.dust.add({x:s.x,y:s.y+.6,z:s.z},{x:Math.cos(y)*_,y:Math.random()*12,z:Math.sin(y)*_},it.set(Math.random()<.6?"#ff8a2a":"#ffe08a"),.3,.9,.05,6,0,1.6)}),u<1.4&&this.emit(60,()=>this.dust.add({x:s.x+me(6),y:s.y+.6,z:s.z+me(6)},{x:me(2),y:2.4,z:me(2)},it.set("#3d3633"),2.6,2.2,0,0,1));return}h.position.set(s.x,s.y+(s.st==="drop"?.1+.05*Math.sin(a*2.4):0),s.z),h.rotation.set(0,a*(r?.5+o*3:.8),0),h.scale.setScalar(1),n.field("aim",s,r?1.9:1,c,.8+l),n.glow("beam",{x:s.x,y:s.y+4,z:s.z},.03+l*.03,.03+l*.03,6,c,2,.25+l*.5).rotation.x=Math.PI/2,r&&this.emit(12+o*40,()=>this.dust.add({x:s.x+me(.8),y:s.y+.1,z:s.z+me(.8)},{x:0,y:1.6+o*2,z:0},it.set(c),.07,.8));const d=e.ps.find(u=>u.bar>0&&s.st==="live");if(d){const u=Yt(s.x,s.y+.8,s.z),f=Yt(d.x,d.y+1.1,d.z);n.glow("beam",u.clone().lerp(f,.5),.02,.02,u.distanceTo(f),Le.ally,3).lookAt(f)}}tell(e,t,n,s){const a=e.ps[n.owner],r=a.team===t.team,o=n.kind.slice(-1),l=a.a+o,c=n.time/(n.time+Math.max(n.life,0)+.001),h=this.stage;if(a===t&&o==="A")return;const d=r?Ue[a.a].color:n.b?Le.parry:yf.includes(l)?Le.control:Le.danger;if(!r){const g=o==="A"?1:1.5;if(o!=="A"||ws(a.a)||!n.b){h.glow("ball",s,.07*g*(.6+c),.07*g*(.6+c),.07*g*(.6+c),d,4).scale.multiplyScalar(1+.4*Math.sin(h.time*50));const _=h.glow("ring",s,1,1,1,d,2.4,1-c);_.scale.setScalar(.12+.5*g*(1-c)),_.userData.face=!0}}if(o==="A")return;this.emit(60,()=>{const g=Math.random()*6.28,y=.7+Math.random()*.6,_=Yt(Math.cos(g)*y,me(.6),Math.sin(g)*y);this.dust.add(s.clone().add(_),_.multiplyScalar(-3.4),it.set(d),.045,.28,.05)});const u=r?"aim":n.b?"parry":yf.includes(l)?"net":"danger",f=r?.55:1.15;if(["7Q","9Q","6E","8E","11Q","12E"].includes(l)){if(!r&&l!=="7Q"&&l!=="12E"&&l!=="9Q"){const g=ct(n.yaw);h.field("lane",{x:a.x+g.x*5,y:a.y,z:a.z+g.z*5},1.5,d,f,c,n.yaw,5)}return}if(l==="6R"){for(const g of[0,Math.PI/2])h.field("lane",a,1.7,d,f,c,n.yaw+g,13);return}if(l==="8Q"||l==="8R"||l==="12R"||l==="11R"){const g=ct(n.yaw),y={"8Q":1.9,"8R":3.4,"12R":1.6,"11R":2.2}[l],_={"8Q":9,"8R":14,"12R":17,"11R":8}[l];h.field("lane",{x:a.x+g.x*_,y:a.y,z:a.z+g.z*_},y,d,f,c,n.yaw,_);return}if(l==="1R"){const g=ct(n.yaw);for(const y of[-4.6,4.6])h.field(u,{x:a.x+g.x*y,y:a.y,z:a.z+g.z*y},4.7,d,f,c)}else if(l==="0Q")for(const g of[0,Math.PI/2])h.field("lane",a,1.25,d,f,c,n.yaw+g,6.4);else if(l==="1E"||l==="3E"){const g=l==="1E"?2.1:.95,y=ct(n.yaw);h.field("lane",{x:a.x+y.x*9,y:a.y,z:a.z+y.z*9},g,d,f,c,n.yaw,9)}else if(l in da&&l!=="2Q")h.field(u,n,da[l],d,f,c);else if(l==="3Q")h.field(u,a,5.4,d,f*.8,c);else if(!r&&o!=="Q"){const g=ct(a.yaw,a.pitch),y=h.glow("beam",{x:a.x+g.x*8,y:a.y+1.45+g.y*8,z:a.z+g.z*8},.02+c*.03,.02+c*.03,15,d,2.2,.25+c*.6);this.aimed(y,a.yaw,a.pitch)}}draw(e,t,n,s){const a=e.ps[n.owner],r=a.team===t.team,o=Ue[a.a].color,l=this.stage,c=l.time,h=n.kind,d=ct(n.yaw,n.pitch),u=this.dust,f=r?o:$2.includes(h)?Le.control:n.b?Le.parry:Le.danger,g=!this.seen.has(n);g&&this.seen.set(n,c);const y=r?["flag","sanctum","stasis"].includes(h)?Le.ally:o:f,_=Math.min(1,n.time*5),p=Math.min(1,n.life*3),v=Yt(n.x,n.y,n.z);if(s&&n.time<.14&&v.lerp(s,1-n.time/.14),n.speed&&n.time<.012&&!s)return;const S=(m,M,x,b=.04,R=0)=>this.emit(m,()=>u.add({x:v.x+me(b)-d.x*Math.random()*n.speed*this.dt,y:v.y+me(b)-d.y*Math.random()*n.speed*this.dt,z:v.z+me(b)-d.z*Math.random()*n.speed*this.dt},{x:me(b*8),y:me(b*8),z:me(b*8)},it.set(f),M,x,0,R)),w=(m,M,x=f,b=3)=>{const R=l.glow("beam",{x:v.x-d.x*m*.5,y:v.y-d.y*m*.5,z:v.z-d.z*m*.5},M,M,m,x,b);return this.aimed(R,n.yaw,n.pitch),R};switch(h){case"basic":if(a.a===2){const m=this.prop("P_Dragon",f,4);m.position.copy(v),m.scale.set(.35,.35,.5),this.aimed(m,n.yaw,n.pitch),w(3.4,.018),w(1.4,.04,"#ffffff",2.5),S(70,.07,.25)}if(a.a===3){const m=this.prop("P_Boulder",f,3);m.position.copy(v),m.scale.setScalar(.3),m.rotation.set(-c*9,Math.PI-n.yaw,0),S(60,.14,.35,.12,-1),this.emit(22,()=>u.add(v,{x:me(.3),y:.4,z:me(.3)},it.set("#4d4540"),.35,.7,0,0,1))}if(a.a===4)for(const m of[0,1,2]){const M=l.glow("ring",v,1,1,1,f,2.6-m*.6,.95-m*.25),x=(.16+Math.min(n.time*1.6,.34))*(1-m*.24);M.position.addScaledVector(Yt(d.x,d.y,d.z),-m*.3),M.scale.set(x,x,x*2),this.aimed(M,n.yaw,n.pitch)}if(a.a===5&&(l.glow("ring",v,.2,.2,.2,f,3.6).rotation.set(Math.PI/2-n.pitch,0,c*20+n.yaw,"YXZ"),l.glow("ball",v,.07,.05,.07,"#ffffff",3),w(1.5,.03,f,2),S(40,.06,.2)),a.a===7){const m=this.prop("P_Feather",f,4);m.position.copy(v),this.aimed(m,n.yaw,n.pitch),m.rotateZ(c*14+n.stage),m.scale.setScalar(.8),w(2,.016),S(26,.05,.3,.05)}if(a.a===9){l.glow("ball",v,.13,.13,.13,"#fffbe0",3.4);const m=l.glow("ring",v,.24,.24,.24,f,3,.9);this.aimed(m,n.yaw,n.pitch);for(let M=0;M<6;M++){const x=c*16+M*Math.PI/3,b=Yt(-d.z,0,d.x),R=Yt(d.x,d.y,d.z).cross(b),E=v.clone().addScaledVector(b,Math.cos(x)*.27).addScaledVector(R,Math.sin(x)*.27);l.glow("ball",E,.03,.03,.03,f,3)}w(2.2,.03,f,2.4),S(50,.06,.22,.08)}if(a.a===10){const m=this.prop("P_Talisman",f,3.4);m.position.copy(v),this.aimed(m,n.yaw,n.pitch),m.rotateX(Math.PI/2-.3),m.rotateY(Math.sin(c*9+n.yaw*5)*.7),m.scale.setScalar(.8),S(46,.06,.4,.1),w(1.1,.02)}if(a.a===12&&!(a===t&&n.time<.05)){const m=this.prop("P_Javelin",f,4);m.position.copy(v),this.aimed(m,n.yaw,n.pitch),m.rotateZ(c*8),m.scale.setScalar(1.05),w(4,.02),S(40,.06,.3,.06)}break;case"gate":{if(e.phase!=="prep")break;const m=l.use("gate",()=>{const R=new vt(new Gi(1,1),m0());return R.renderOrder=2,R}),M=n.r>n.vy,x=2*Math.max(n.r,n.vy),b=m.material.uniforms;m.position.set(n.x,2.1,n.z),m.rotation.y=M?0:Math.PI/2,m.scale.set(x,4.2,1),b.color.value.set("#59d7ff"),b.t.value=c,b.size.value.set(x,4.2);break}case"smoke":{const m=l.use("smoke",()=>new vt(new Ds(1,5),p0())),M=m.material.uniforms,x=n.r*Math.min(1,n.time*2.6);m.position.set(n.x,n.y+1.3,n.z),m.scale.setScalar(x),M.color.value.set(o),M.t.value=c,M.k.value=Math.min(1,n.life*1.4),this.emit(7,()=>{u.add({x:n.x+me(x*.9),y:n.y+.4+Math.random()*3,z:n.z+me(x*.9)},{x:me(.5),y:.3,z:me(.5)},it.set("#a9b28e"),.9,1.6,0,0,1)});for(let b=0;b<7;b++){const R=c*.7+b*6.283/7,E=this.prop("P_Feather",o,2.4),C=x*1.04;E.position.set(n.x+Math.cos(R)*C,n.y+.9+.9*Math.sin(c+b*2),n.z+Math.sin(R)*C),E.rotation.set(Math.sin(c+b)*.6,-R,.5),E.scale.setScalar(.9*p)}break}case"hawk":{const m=this.prop("P_Hawk",f,4.5);m.position.copy(v),this.aimed(m,n.yaw,n.pitch),m.rotateZ(Math.sin(c*5)*.25),m.scale.set(1.15*(1-.16*Math.sin(c*17)),1.15*(1+.6*Math.sin(c*17)),1.15);const M=n.time*1.5%1;l.glow("ring",v,12*M,12*M,12*M,f,1.6,.35*(1-M)).rotation.x=Math.PI/2,l.field("aim",{x:n.x,y:0,z:n.z},3,f,.35),S(60,.07,.6,.5);break}case"flock":{l.field("aim",n,n.r,y,1.1*p),r||l.field("danger",n,n.r,Le.danger,.5,1);for(let m=0;m<9;m++){const M=(n.time*1.25+m*.111)%1,x=m*2.4+Math.floor(n.time*1.25+m*.111),b=Math.sqrt((m+.5)/9)*n.r*.9,R=7*(1-M)**1.4,E=this.prop("P_Hawk",f,4);E.position.set(n.x+Math.cos(x)*b*(.6+.4*M)-(1-M)*3,n.y+.3+R,n.z+Math.sin(x)*b),E.rotation.set(.95,x,0,"YXZ"),E.scale.setScalar(1.25*Math.min(1,(1-M)*5)),l.glow("beam",E.position,.02,.02,1.6,f,2.4,.5).rotation.set(1.2,x,0,"YXZ"),M>.9&&u.add(E.position,{x:me(3),y:3,z:me(3)},it.set(f),.09,.4,.05,8)}break}case"ember":{l.field("fire",n,n.r,r?"#ff9a3a":Le.danger,.9),l.shell("pipe",1,n,n.r,2.1,"#ff6a30",1.7*(1-n.time/.6)),l.field("quake",n,n.r,y,1.1,.96),this.emit(420,()=>{const m=Math.random()*6.28;u.add({x:n.x+Math.cos(m)*n.r,y:n.y+.1,z:n.z+Math.sin(m)*n.r},{x:Math.cos(m)*3,y:2+Math.random()*4,z:Math.sin(m)*3},it.set(Math.random()<.5?"#ff5a1c":"#ffc04a"),.16,.5)});break}case"leap":{l.field("danger",{x:a.x,y:0+Math.max(0,a.y-2.4),z:a.z},3+n.time*2,y,.6,n.time),this.emit(120,()=>u.add({x:a.x+me(.5),y:a.y+Math.random()*1.6,z:a.z+me(.5)},{x:-a.vx*.2,y:-1,z:-a.vz*.2},it.set(Math.random()<.5?"#ff5a1c":"#ffb04a"),.15,.5));break}case"slam":{const m=n.time/.2;if(l.field("quake",n,n.r,y,1.8*(1-m*.6),m),l.shell("dome",3,n,n.r*(.4+m*.6),2.2,"#ff6a30",1.6*(1-m)),g){this.burst({x:n.x,y:n.y+.2,z:n.z},"#ff8a3a",70,11,13,.13);for(let M=0;M<12;M++)u.add({x:n.x+me(2.4),y:n.y+.4,z:n.z+me(2.4)},{x:me(2),y:1.6,z:me(2)},it.set("#4a3f3a"),1.2,1.1,0,0,1)}break}case"erupt":{const m=n.time/.34,M=3.6*Math.sin(Math.min(1,m*1.15)*Math.PI);l.field("fire",n,n.r,y,1.5),l.shell("pipe",1,n,n.r*.62,M,"#ff5a24",2.6),l.shell("pipe",1,n,n.r*.34,M*1.2,"#ffd070",2),g&&this.burst({x:n.x,y:n.y+.3,z:n.z},"#ff7a2a",34,9,9,.14,Yt(0,1,0));break}case"wave":case"tide":{const m=h==="tide",M=n.r/(m?1.05:1.15),x=m?3:1,b=ct(n.yaw+Math.PI/2);for(let R=0;R<x;R++){const E=this.prop("P_Wave",f,2.6),C=(R-(x-1)/2)*M*.72;E.position.set(v.x+b.x*C,v.y-.08,v.z+b.z*C),E.rotation.set(Math.sin(c*9+R*2)*.07,Math.PI-n.yaw,0,"YXZ"),E.scale.set(M*(m?.42:1),(m?1.55:.7)*(.95+.07*Math.sin(c*13+R))*Math.min(1,n.time*6),m?1.5:.9)}l.field("water",{x:v.x-d.x*n.r*.8,y:v.y,z:v.z-d.z*n.r*.8},n.r*1.15,y,1.1),this.emit(m?330:130,()=>{const R=me(n.r);u.add({x:v.x+b.x*R,y:v.y+Math.random()*(m?2.6:1.1),z:v.z+b.z*R},{x:d.x*7+me(2),y:2+Math.random()*3,z:d.z*7+me(2)},it.set(Math.random()<.5?"#dff0ff":f),.12,.5,.03,12)});break}case"surge":{if(a!==t)for(let m=0;m<3;m++){const M=this.prop("P_Crescent",f,4-m);M.position.set(a.x-d.x*m*.9,a.y+.95,a.z-d.z*m*.9),this.aimed(M,n.yaw,0),M.rotateZ(c*20+m),M.scale.setScalar(.72-m*.12)}l.field("water",a,1.7,y,1.2),this.emit(260,()=>u.add({x:a.x+me(.8),y:a.y+Math.random()*1.7,z:a.z+me(.8)},{x:-d.x*6+me(1),y:1.4,z:-d.z*6+me(1)},it.set(Math.random()<.5?"#dff0ff":f),.1,.4,.07,6));break}case"flare":{l.glow("ball",v,.16,.16,.16,"#ffffff",5),l.glow("ring",v,.34,.34,.34,f,4).rotation.set(c*9,c*7,0),S(90,.09,.35,.1);break}case"dazzle":{const m=n.time/.3;l.glow("ball",v,.6+m*2.6,.6+m*2.6,.6+m*2.6,"#fffbe6",6,1-m);for(let M=0;M<8;M++){const x=M*Math.PI/4+.2;l.glow("beam",{x:n.x+Math.cos(x)*2*m,y:n.y+Math.sin(x)*2*m,z:n.z},.05,.05,3.4*m,"#ffe98a",5,1-m).rotation.set(-x,Math.PI/2,0,"YXZ")}g&&this.burst(v,"#fff2a8",60,14,2,.12);break}case"corona":{const m=n.time/.8;if(l.field("sun",a,n.r*Math.min(1,m*2.4),y,1.5*(1-m),1),l.shell("dome",1,a,n.r*Math.min(1,m*2.4),3,y,.9*(1-m)),g)for(let M=0;M<50;M++){const x=Math.random()*6.28,b=Math.random()*n.r;u.add({x:a.x+Math.cos(x)*b,y:a.y+.1,z:a.z+Math.sin(x)*b},{x:0,y:2.5+Math.random()*3,z:0},it.set("#fff0a0"),.09,.9,.05)}break}case"sunfall":{const m=n.time>.9,M=Math.min(1,n.time/.9);l.field("sun",n,n.r,y,m?1.7*p:.9,m?1:M),r||l.field("danger",n,n.r,Le.danger,.7,m?1:M);const x=16;m?(l.shell("pipe",1,n,n.r*.92,x,"#ffd95a",1.5*p),l.shell("pipe",1,n,n.r*.45,x,"#fff6cf",1.6*p),l.glow("beam",{x:n.x,y:n.y+x/2,z:n.z},.35,.35,x,"#fffbe6",2.6,.7*p).rotation.x=Math.PI/2,this.emit(140,()=>{const b=Math.random()*6.28,R=Math.sqrt(Math.random())*n.r;u.add({x:n.x+Math.cos(b)*R,y:n.y+.1,z:n.z+Math.sin(b)*R},{x:0,y:5+Math.random()*5,z:0},it.set(Math.random()<.5?"#ffd95a":"#fff6cf"),.1,.8,.08)})):l.glow("beam",{x:n.x,y:n.y+8,z:n.z},.03+M*.08,.03+M*.08,16,"#ffe98a",2.6,.3+M*.6).rotation.x=Math.PI/2;break}case"seal":{const m=r?.75:.22;l.field("bagua",n,n.r,y,m*_);for(let M=0;M<4;M++){const x=M*Math.PI/2+c*.3,b=this.prop("P_Talisman",y,r?2.2:.8);b.position.set(n.x+Math.cos(x)*n.r*.7,n.y+.12+(r?.25:0),n.z+Math.sin(x)*n.r*.7),b.rotation.set(r?.4:1.5,-x+Math.PI/2,0,"YXZ"),b.scale.setScalar(r?.62:.5)}break}case"snare":{l.field("bagua",n,n.r,y,1.6*p),l.shell("pipe",1,n,n.r,2.4,y,1.1*p);for(let m=0;m<8;m++){const M=m*Math.PI/4-c*2.4,x=this.prop("P_Talisman",y,4);x.position.set(n.x+Math.cos(M)*n.r*.85,n.y+1.1+.3*Math.sin(c*5+m),n.z+Math.sin(M)*n.r*.85),x.rotation.set(0,-M-Math.PI/2,0),x.scale.setScalar(1.05*_*p)}g&&this.burst({x:n.x,y:n.y+.8,z:n.z},y,40,8,3);break}case"glyph":{const m=n.time/.8;l.field("bagua",n,n.r*(1.2-m*.4),y,1.6*(1-m)),l.shell("pipe",1,n,n.r*.6,2.6*(1-m),y,1.8*(1-m));for(let M=0;M<6;M++){const x=M*1.047+c*7,b=this.prop("P_Talisman",y,4);b.position.set(n.x+Math.cos(x)*(.3+m*1.5),n.y+.4+M*.26+m,n.z+Math.sin(x)*(.3+m*1.5)),b.rotation.set(c*5,x,0),b.scale.setScalar(.6*(1-m))}g&&this.burst({x:n.x,y:n.y+1,z:n.z},y,36,6,1);break}case"bagua":{l.field("bagua",n,n.r,y,1.7*_*p),r||l.field("danger",n,n.r,Le.control,.4,1),l.shell("pipe",0,n,n.r*_,3.6,y,.65*p);for(let m=0;m<8;m++){const M=m*Math.PI/4+c*.18,x=n.x+Math.cos(M)*n.r,b=n.z+Math.sin(M)*n.r,R=this.prop("P_Talisman",y,3.6);R.position.set(x,n.y+1.7,b),R.rotation.set(0,-M-Math.PI/2,0),R.scale.setScalar(2.3*_*p),l.glow("beam",{x,y:n.y+1.8,z:b},.025,.025,3.6,y,2.4,.7*p).rotation.x=Math.PI/2}this.emit(40,()=>{const m=Math.random()*6.28,M=Math.sqrt(Math.random())*n.r;u.add({x:n.x+Math.cos(m)*M,y:n.y+.1,z:n.z+Math.sin(m)*M},{x:0,y:1.8,z:0},it.set(y),.08,1.2)});break}case"charge":{const m=this.prop("P_Wolf",f,4.5);m.position.set(a.x+d.x*.7,a.y+.05,a.z+d.z*.7),m.rotation.set(Math.sin(c*22)*.1,Math.PI-n.yaw,0,"YXZ"),m.scale.setScalar(a===t?.01:1.3),l.field("lane",{x:a.x-d.x*2,y:a.y,z:a.z-d.z*2},1.3,y,1.1,1,n.yaw,2.6),this.emit(200,()=>u.add({x:a.x+me(.9),y:a.y+Math.random()*1.5,z:a.z+me(.9)},{x:-d.x*9,y:.5,z:-d.z*9},it.set(Math.random()<.4?"#ffffff":f),.09,.4,.09));break}case"howl":{const m=n.time/.8;for(const M of[0,.18]){const x=Math.max(0,Math.min(1,(m-M)*1.5));x>0&&l.field("howl",a,n.r,y,1.8*(1-m),x)}l.shell("dome",3,a,n.r*Math.min(1,m*1.6),2.6,y,.7*(1-m));break}case"wolf":{const m=this.prop("P_Wolf",f,4.4),M=n.time*15+n.stage*2;m.position.set(v.x,v.y+.1+Math.abs(Math.sin(M))*.24,v.z),m.rotation.set(Math.sin(M)*.17,Math.PI-n.yaw,0,"YXZ"),m.scale.set(.95,.95,.95*(1+.08*Math.cos(M))),l.field("lane",{x:v.x-d.x*1.4,y:v.y,z:v.z-d.z*1.4},.5,y,.8,1,n.yaw,1.6),this.emit(70,()=>u.add({x:v.x+me(.4),y:v.y+.2+Math.random()*.9,z:v.z+me(.4)},{x:-d.x*3,y:.6,z:-d.z*3},it.set(Math.random()<.5?"#ffffff":f),.1,.45,.03));break}case"bramble":{l.field("thorn",n,n.r,y,1.3*_*p),r||l.field("danger",n,n.r,Le.control,.3,1);for(let m=0;m<8;m++){const M=m*2.4,x=Math.sqrt((m+.4)/8)*n.r*.85,b=this.prop("P_Root"+m%2,y,2.2),R=.62+.18*Math.sin(m*5);b.position.set(n.x+Math.cos(M)*x,n.y-.9*(1-_*p),n.z+Math.sin(M)*x),b.rotation.set(.35*Math.sin(m),m*2,.35*Math.cos(m)),b.scale.set(.85,R*_,.85)}break}case"glade":{const m=n.time/.8;l.field("thorn",a,1.8,y,1.4*(1-m)),l.shell("ball",2,{x:a.x,y:a.y+1,z:a.z},.8+m*.6,1.2,y,1.4*(1-m)),this.emit(150,()=>{const M=Math.random()*6.28;u.add({x:a.x+Math.cos(M)*.7,y:a.y+Math.random()*1.9,z:a.z+Math.sin(M)*.7},{x:-Math.sin(M)*3,y:1,z:Math.cos(M)*3},it.set(Math.random()<.6?f:"#cfe8b8"),.1,.6)});break}case"roots":{const m=n.time/.42,M=Math.sin(Math.min(1,m*1.5)*Math.PI*.62)*1.05,x=this.prop("P_Root"+n.stage%2,y,3.4);x.position.set(n.x,n.y-.4+(M-1)*.9,n.z),x.rotation.y=n.stage*1.9,x.scale.set(1.25,1.25*M,1.25),l.field("thorn",n,n.r,y,1.6*(1-m)),g&&(this.burst({x:n.x,y:n.y+.2,z:n.z},"#7a5a34",20,7,12,.1,Yt(0,.6,0)),u.add({x:n.x,y:n.y+.4,z:n.z},{x:0,y:1.6,z:0},it.set("#6d5a44"),1.4,.9,0,0,1));break}case"splash":l.shell("ball",3,v,n.r*(.35+n.time*5),n.r*(.35+n.time*5),"#ff8a30",1-n.time/.16);break;case"whip":{const m=n.time/.24;for(const M of[0,Math.PI/2])l.field("lane",a,1.1,f,.7*(1-m),1,n.yaw+M,6.4);for(let M=0;M<4;M++){const x=n.yaw+M*Math.PI/2,b=ct(x),R=this.prop("P_Crescent",f,4*(1-m*.5)),E=1.8+m*4.2;R.position.set(a.x+b.x*E,a.y+1.05,a.z+b.z*E),this.aimed(R,x,0),R.rotation.z=M%2?1.15:-1.15,R.scale.set(1.15,1,1.15)}this.emit(a===t?160:380,()=>{const M=Math.floor(Math.random()*4),x=ct(n.yaw+M*Math.PI/2),b=2+Math.random()*4;u.add({x:a.x+x.x*b+me(.3),y:a.y+.9+me(.3),z:a.z+x.z*b+me(.3)},{x:x.x*7,y:1+me(2),z:x.z*7},it.set(f),.06,.35,.06,6)});break}case"ring":{for(let M=0;M<3;M++){const x=this.prop("P_Crescent",f,4.5);x.position.copy(v),x.rotation.set(.35,c*22+M*Math.PI*2/3,0),x.scale.setScalar(.3)}const m=l.glow("ring",v,.42,.42,.42,f,2.4);m.rotation.x=Math.PI/2+.35,S(110,.07,.3,.3);break}case"moon":{const m=this.prop("P_Crescent",f,6),M=n.r*1.05;m.position.copy(v),this.aimed(m,n.yaw,n.pitch),m.rotation.z=n.stage?.7:-.7,m.scale.set(M,1,M);const x=this.prop("P_Crescent","#ffffff",1.6);x.position.copy(v).addScaledVector(Yt(d.x,d.y,d.z),-.5),x.rotation.copy(m.rotation),x.scale.set(M*.85,.5,M*.7),S(170,.09,.45,.9,2);break}case"swords":l.field("swords",{x:a.x,y:a.y,z:a.z},n.r,y,1.1*p);for(let m=0;m<7;m++){const M=c*2.4+m*Math.PI*2/7,x=this.prop("P_Sword",y,3.5);x.position.set(a.x+Math.cos(M)*n.r*.86*_,a.y+.75+.12*Math.sin(c*3+m),a.z+Math.sin(M)*n.r*.86*_),x.rotation.y=-M,x.scale.setScalar(.92*_*p)}break;case"reflect":{const m=this.prop("P_Sword",f,4);m.position.copy(v),this.aimed(m,n.yaw,n.pitch),m.rotateX(Math.PI/2),m.scale.setScalar(.85),w(2.6,.04),S(60,.07,.25);break}case"ram":{for(let m=-2;m<=2;m++){const M=ct(n.yaw+Math.PI/2),x=this.prop("P_Rock"+(m+3)%3,y,2.6),b=.8-Math.abs(m)*.12+.1*Math.sin(c*30+m*2);x.position.set(v.x+M.x*m*.85,v.y-.25,v.z+M.z*m*.85),x.rotation.set(-.35,Math.PI-n.yaw+m,0),x.scale.set(.8,b,.8)}l.field("lane",{x:v.x-d.x*2.2,y:v.y,z:v.z-d.z*2.2},2.1,y,1,1,n.yaw,2.6),this.emit(130,()=>{const m=ct(n.yaw+Math.PI/2),M=me(2);u.add({x:v.x+m.x*M,y:v.y+.2,z:v.z+m.z*M},{x:d.x*5+me(2),y:2+Math.random()*4,z:d.z*5+me(2)},it.set(Math.random()<.5?y:"#8d7a5e"),.09,.5,.03,12)}),this.emit(30,()=>u.add({x:v.x+me(1.8),y:v.y+.3,z:v.z+me(1.8)},{x:me(1),y:1,z:me(1)},it.set("#7a6c58"),.8,.9,0,0,1));break}case"quake":{const m=n.time/.38;l.field("quake",n,n.r,y,1.4*(1-m*.7),m),l.shell("pipe",1,v,n.r*(.5+m*.5),2.6*(1-m),y,1);const M=this.prop("P_Sword",y,5);if(M.position.set(n.x,n.y+1.2+Math.max(0,.12-n.time)*60,n.z),M.rotation.set(Math.PI,1,.08),M.scale.setScalar(2.1*Math.min(1,(1-m)*3)),g)for(let x=0;x<46;x++){const b=Math.random()*6.28,R=Math.random()*n.r;u.add({x:n.x+Math.cos(b)*R,y:n.y+.1,z:n.z+Math.sin(b)*R},{x:Math.cos(b)*3,y:4+Math.random()*6,z:Math.sin(b)*3},it.set(x%3?"#8d7a5e":y),.13,.8,.04,14)}break}case"tower":{const m=this.prop("P_TowerBase",y,3),M=this.prop("P_TowerHead",y,3),x=n.y+.93;m.position.copy(v),m.scale.setScalar(_),M.position.set(n.x,x*_+n.y*(1-_),n.z),M.rotation.y=Math.PI-n.yaw+(n.period>0?0:Math.sin(c)*.7),M.scale.setScalar(_),l.field("aim",n,.9,r?o:Le.danger,.5);break}case"bolt":w(1.3,.02),w(.5,.045,"#ffffff",2.4),S(24,.05,.16);break;case"barrel":{const m=this.prop("P_Barrel",f,2+3*(Math.sin(n.time*n.time*34)>0?1:0)),M=Math.max(0,1-n.time*5);m.position.set(n.x,n.y+M*M*2.4,n.z),m.rotation.set(M*3,n.yaw,0),l.field(r?"aim":"danger",n,4,r?o:Le.danger,.9,1-n.life/1.2),this.emit(40,()=>u.add({x:n.x+.09,y:n.y+1.1,z:n.z+.03},{x:me(1),y:1.6,z:me(1)},it.set("#ffb03a"),.05,.3,.04,5));break}case"blast":case"riposte":case"decoyburst":{const m=Math.min(1,n.time/.16),M=n.r*(.4+m*.6),x=h==="blast"?"#ff7a26":h==="riposte"?Le.parry:o;if(l.shell("ball",h==="blast"?3:2,{...n,y:n.y+.6},M,M*.8,x,1.6*(1-m)),l.field(h==="blast"?"quake":"bell",n,n.r,x,1.5*(1-m),m),g)for(let b=0;b<(n.r>3?60:24);b++){const R=Math.random()*6.28,E=Math.random()*1.4,C=(3+Math.random()*8)*(n.r/3.5);u.add({x:n.x,y:n.y+.5,z:n.z},{x:Math.cos(R)*Math.cos(E)*C,y:Math.sin(E)*C,z:Math.sin(R)*Math.cos(E)*C},it.set(h==="blast"?b%3?"#ff8a2a":"#ffe08a":x),.13,.55,.06,7,0,2),h==="blast"&&b%4===0&&u.add({x:n.x+me(1),y:n.y+.6,z:n.z+me(1)},{x:me(1.6),y:1.6,z:me(1.6)},it.set("#3d3633"),1.3,1.2,0,0,1)}break}case"fire":l.field("fire",n,n.r*1.1,r?"#ff9a3a":Le.danger,p),!r&&n.r>2&&l.field("danger",n,n.r,Le.danger,.4,1),this.emit(n.r*6,()=>u.add({x:n.x+me(n.r*.7),y:n.y+.1,z:n.z+me(n.r*.7)},{x:me(.3),y:1.4+Math.random(),z:me(.3)},it.set(Math.random()<.6?"#ff7a26":"#ffd070"),.12,.7));break;case"dragon":{const m=this.prop("P_Dragon",f,6);m.position.copy(v),this.aimed(m,n.yaw,n.pitch),m.rotateZ(c*16),m.scale.set(2.1,2.1,1.9),w(7,.07,f,3.4),w(3,.13,"#ffffff",1.6);for(let M=0;M<5;M++){const x=c*34+M*1.25,b=Yt(-d.z,0,d.x),R=Yt(d.x,d.y,d.z).cross(b);u.add(v.clone().addScaledVector(b,Math.cos(x)*.55).addScaledVector(R,Math.sin(x)*.55),{x:0,y:0,z:0},it.set(f),.12,.42)}break}case"wall":{const m=this.prop("P_Rock"+Math.round(Math.abs(n.x*7))%3,y,2.2),M=Math.min(1,n.time*7)*Math.min(1,n.life*4);if(m.position.set(n.x,n.y-(1-M)*2.2,n.z),m.rotation.y=n.x*3,m.scale.set(.98,1,.98),g)for(let x=0;x<12;x++)u.add({x:n.x+me(.5),y:n.y+.2,z:n.z+me(.5)},{x:me(2),y:2+Math.random()*3,z:me(2)},it.set("#8a7460"),.5,.8,0,6,1);break}case"spike":l.field("spikes",n,n.r,y,1.5*(1-n.time/.22),n.time/.2),g&&this.burst({x:a.x+d.x*1.5,y:a.y+.2,z:a.z+d.z*1.5},y,30,7,10);break;case"spikes":l.field("spikes",n,5.4,y,1.1*p),r||l.field("danger",n,n.r,Le.danger,.6,1);for(let m=0;m<17;m++){const M=m*2.39996,x=5*Math.sqrt((m+.5)/17),b=(n.time*2+m*.13)%1,R=b<.14?b/.14:Math.max(0,1-(b-.14)*1.5),E=this.prop("P_Spike",y,3);E.position.set(n.x+Math.cos(M)*x,n.y-2.1*(1-R*p),n.z+Math.sin(M)*x),E.rotation.y=M*3}break;case"meteor":{const m=this.prop("P_Boulder",f,4);m.position.set(v.x,v.y+.9,v.z),m.rotation.set(0,Math.PI-n.yaw,0,"YXZ"),m.rotateX(n.time*17),m.scale.setScalar(.95),this.emit(90,()=>u.add({x:v.x+me(.7),y:v.y+Math.random()*1.7,z:v.z+me(.7)},{x:-d.x*3+me(1),y:1.5+me(1),z:-d.z*3+me(1)},it.set(Math.random()<.5?"#ff6a1c":"#ffc04a"),.2,.6)),this.emit(20,()=>u.add({x:v.x,y:v.y+1.3,z:v.z},{x:me(.6),y:1.4,z:me(.6)},it.set("#352e2b"),1,1.2,0,0,1));break}case"shard":{const m=this.prop("P_Boulder",f,4);m.position.copy(v),m.scale.setScalar(.28),m.rotation.set(c*12,n.yaw,0),S(40,.1,.3,.1);break}case"net":l.field("net",n,n.r,y,1.3*_*p);for(let m=0;m<6;m++){const M=m*Math.PI/3+c*.25,x=Yt(n.x+Math.cos(M)*n.r*.94,n.y,n.z+Math.sin(M)*n.r*.94),b=Yt(n.x,n.y+3.4*_,n.z),R=x.clone().lerp(b,.5),E=x.distanceTo(b);l.glow("beam",R,.02,.02,E,y,2.6,.8*p).lookAt(b);for(let z=0;z<5;z++){const L=l.glow("ring",x.clone().lerp(b,(z+c*.7%1)/5),.12,.12,.12,y,2,p);L.lookAt(b),L.rotateY(z%2?Math.PI/2:0)}}l.glow("ball",{x:n.x,y:n.y+3.4*_,z:n.z},.16,.16,.16,y,4);break;case"sound":case"chime":{const m=h==="chime";for(let M=0;M<4;M++){const x=l.glow("ring",v,1,1,1,m?"#f3d8ff":f,(m?4:2.6)*(1-M*.2),.9-M*.2),b=n.r*(.5+Math.min(.5,n.time*1.6))*(1-M*.12);x.position.addScaledVector(Yt(d.x,d.y,d.z),-M*.42),x.scale.set(b,b,b*1.6),this.aimed(x,n.yaw,n.pitch)}m&&l.shell("ball",3,v,n.r*.8,n.r*.8,f,.35),S(m?90:40,.07,.35,n.r*.7);break}case"void":{const m=n.r,M=n.y+1.7;l.field("void",n,m,r?o:Le.control,1.2*p);const x=l.use("hole",()=>new vt(new Ds(1,4),new bi({color:196616})));x.position.set(n.x,M,n.z),x.scale.setScalar(.35+m*.13),l.shell("ball",3,{x:n.x,y:M,z:n.z},.42+m*.155,.42+m*.155,o,1.5);for(let b=0;b<3;b++){const R=l.glow("ring",{x:n.x,y:M,z:n.z},1,1,1,b?o:"#ffd9ff",3-b,.9);R.scale.set(.6+m*(.2+b*.09),.6+m*(.2+b*.09),1.4),R.rotation.set(1.25+b*.12,.2,c*(4-b))}this.emit(110,()=>{const b=Math.random()*6.28,R=m*(.7+Math.random()*.5),E=Yt(n.x+Math.cos(b)*R,n.y+Math.random()*3,n.z+Math.sin(b)*R),C=Yt(n.x,M,n.z).sub(E).multiplyScalar(1.7).add(Yt(-Math.sin(b)*4,0,Math.cos(b)*4));u.add(E,C,it.set(o),.06,.5,.07)});break}case"flag":{const m=ct(a.yaw+2.4),M=this.prop("P_Banner",y,2.6);M.position.set(a.x+m.x*.9,a.y+(1-_)*3,a.z+m.z*.9),M.rotation.y=Math.PI-a.yaw,l.field("flag",a,n.r,y,.95*p),l.shell("pipe",1,a,n.r,1.5,y,.45*p),this.emit(16,()=>u.add({x:a.x+me(n.r*.7),y:a.y+.1,z:a.z+me(n.r*.7)},{x:0,y:1.6,z:0},it.set(y),.09,1.2));break}case"sanctum":l.field("sanctum",n,n.r,y,1.15*p),l.shell("dome",0,n,n.r*_,n.r*.72*_,y,.55*p);break;case"stasis":{l.field("stasis",n,n.r,y,1.2*p),l.shell("dome",2,n,n.r*_,n.r*.8*_,y,.6*p);for(const[m,M]of[[0,.72],[1,.5]]){const x=this.prop("P_Dial",y,2.4);x.position.set(n.x,n.y+2.5+m*.9,n.z),x.scale.setScalar(n.r*M*_),x.rotation.set(m?.18:-.12,c*(m?-1.4:.8),.1)}break}case"decoy":l.shell("ball",2,{x:n.x,y:n.y+.95,z:n.z},.42,.95,o,.7+.5*Math.sin(c*30)),l.field("aim",n,3.2*(1-n.life/.8),o,.7);break}}burst(e,t,n,s,a=9,r=.07,o){for(let l=0;l<n;l++){const c=Yt(me(),me(),me()).normalize().multiplyScalar(s*(.3+Math.random()*.7));o&&c.addScaledVector(o,s*.6),this.dust.add(e,c,it.set(l%4?t:"#ffffff"),r*(.6+Math.random()*.8),.22+Math.random()*.3,.075,a,0,2.5)}}}const bt=matchMedia("(hover: none) and (pointer: coarse)").matches||navigator.maxTouchPoints>0&&!matchMedia("(pointer: fine)").matches,bf={ShiftLeft:"D",ShiftRight:"D",KeyF:"F"},Sf={KeyQ:"Q",KeyE:"E",KeyR:"R"};class Y2{constructor(e,t){F(this,"fingers",new Map);F(this,"yaw",0);F(this,"pitch",0);F(this,"held",!1);F(this,"down",new Set);F(this,"queue",[]);F(this,"hop",0);F(this,"buy");F(this,"stick",{x:0,z:0});F(this,"aim","");F(this,"active",!1);F(this,"hero",2);F(this,"sens",Number(localStorage.yhSens??1));F(this,"assist",Number(localStorage.yhAim??(bt?2:1)));F(this,"drag",1);F(this,"lock",-1);F(this,"bear",0);F(this,"moved",0);F(this,"canceled",!1);F(this,"ready",e=>!0);const n=document.querySelector("#controls"),s=document.querySelector("#nub"),a=this.fingers;addEventListener("keydown",o=>{if(["F3","Tab","Space"].includes(o.code)&&o.preventDefault(),o.repeat||(["F3","KeyB","Tab","Escape"].includes(o.code)&&t(o.code,!0),!this.active))return;this.down.add(o.code),o.code==="Space"&&this.jump(),bf[o.code]&&this.press(bf[o.code]),o.code==="KeyX"&&this.cancel();const l=Sf[o.code];l&&this.begin(l)}),addEventListener("keyup",o=>{this.down.delete(o.code),o.code==="Tab"&&t("Tab",!1);const l=Sf[o.code];l&&this.aim===l&&(this.aim="",this.active&&this.press(l))}),addEventListener("blur",()=>this.reset()),addEventListener("contextmenu",o=>o.preventDefault()),addEventListener("mousemove",o=>{this.active&&document.pointerLockElement&&Math.abs(o.movementX)<400&&this.turn(o.movementX,o.movementY)}),e.addEventListener("pointerdown",o=>{var l,c;if(!(!this.active||o.pointerType==="touch")){if(!document.pointerLockElement){try{(c=(l=e.requestPointerLock())==null?void 0:l.catch)==null||c.call(l,()=>{})}catch{}return}if(o.button===0)if(this.aim){const h=this.aim;this.aim="",this.press(h)}else this.held=!0,this.press("A");o.button===2&&(this.aim?this.cancel():this.press("B"))}}),addEventListener("pointerup",o=>{o.button===0&&o.pointerType!=="touch"&&(this.held=!1)}),n.addEventListener("pointerdown",o=>{var c;if(!this.active)return;o.preventDefault();const l=((c=o.target.closest("[data-k]"))==null?void 0:c.dataset.k)??(o.clientX<innerWidth*.42?"walk":"look");if(!(l==="walk"&&[...a.values()].some(h=>h.k==="walk"))){try{n.setPointerCapture(o.pointerId)}catch{}a.set(o.pointerId,{x:o.clientX,y:o.clientY,k:l,yaw:this.yaw,pitch:this.pitch,moved:0,t:performance.now()}),l==="walk"?(s.style.display="block",s.style.left=o.clientX+"px",s.style.top=o.clientY+"px",s.firstElementChild.style.transform=""):l==="A"?(this.held=!0,this.press("A")):l==="J"?this.jump():l==="B"||l==="D"||l==="F"?this.press(l):(l==="Q"||l==="E"||l==="R")&&this.begin(l)}}),n.addEventListener("pointermove",o=>{const l=a.get(o.pointerId);if(!l)return;const c=o.clientX-l.x,h=o.clientY-l.y;if(l.k==="walk"){const y=Math.hypot(c,h),_=Math.max(46,y),p=y<7?0:1;this.stick={x:c/_*p,z:h/_*p},s.firstElementChild.style.transform=`translate(${c/_*42}px,${h/_*42}px)`,s.classList.toggle("run",y>40&&h<-20);return}const d=document.getElementById("cancel").getBoundingClientRect();if("QER".includes(l.k)&&this.aim!==""&&o.clientX>d.left-14&&o.clientX<d.right+14&&o.clientY>d.top-14&&o.clientY<d.bottom+14){this.aim="取消",this.yaw=l.yaw,this.pitch=l.pitch,l.x=o.clientX,l.y=o.clientY,document.getElementById("cancel").classList.add("over");return}this.aim==="取消"&&"QER".includes(l.k)&&(this.aim=l.k,document.getElementById("cancel").classList.remove("over"));const f=Math.hypot(c,h),g=(this.aim?.0036:.0046)*(1+Math.min(.9,f/26));this.turn(c,h,g),l.moved+=f,l.x=o.clientX,l.y=o.clientY});const r=o=>{const l=a.get(o.pointerId);l&&(a.delete(o.pointerId),l.k==="walk"&&(this.stick={x:0,z:0},s.style.display="none"),l.k==="A"&&(this.held=!1),(l.k==="Q"||l.k==="E"||l.k==="R")&&(o.type==="pointerup"&&this.aim===l.k&&this.press(l.k),this.aim="",document.getElementById("cancel").classList.remove("over")))};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r)}press(e){const t=performance.now();this.queue=this.queue.filter(n=>t-n.time<170&&n.action!==e),e==="B"||e==="D"?this.queue.unshift({action:e,time:t}):this.queue.push({action:e,time:t}),this.queue=this.queue.slice(0,4),this.pop(e)}jump(){this.hop=performance.now(),this.pop("J")}pop(e){for(const t of[document.querySelector(`[data-k=${e}]`),document.getElementById("key"+e)])t==null||t.animate([{transform:"scale(.9)",filter:"brightness(1.9)"},{transform:"scale(1)",filter:"brightness(1)"}],{duration:140})}consume(){const e=performance.now();for(;this.queue.length;){const t=this.queue.shift();if(e-t.time<170)return t.action}return this.held&&!this.aim?"A":void 0}reset(){this.fingers.clear(),this.held=!1,this.down.clear(),this.queue=[],this.stick={x:0,z:0},this.aim="",this.hop=0;const e=document.getElementById("nub");e&&(e.style.display="none")}turn(e,t,n=.0022){n*=this.drag,this.moved=performance.now(),this.yaw=On(this.yaw+e*n*this.sens),this.pitch=Math.max(-1.42,Math.min(1.42,this.pitch-t*n*this.sens))}begin(e){this.ready(e)?this.aim=e:this.pop(e)}cancel(){this.aim=""}help(e,t){const n=this.assist,s=performance.now();if(this.drag=1,!n||!this.active||t.dead||e.phase!=="play"||this.aim&&t.a+this.aim in is){this.lock=-1;return}const a=hn[t.a],r=Tn(t),o=(n>1?.2:.1)*(this.held?1.3:1);let l=o,c=-1,h=0,d=0,u=0;for(const v of e.ps){const S=xt(v,t);if(v.dead||v.team===t.team||v.t.cloak&&S>5||S>(a.speed?Math.min(62,a.range):a.range*2.2))continue;const w=a.speed?S/a.speed*(n>1?.85:.5):0,m={x:v.x+v.vx*w,y:v.y,z:v.z+v.vz*w},M=On(mt(t,m)-this.yaw),x=Rs(r,{...m,y:m.y+1.05})-this.pitch,b=Rs(r,{...m,y:m.y+1.58})-this.pitch,R=x>0?x:b<0?b:0,E=Math.hypot(M,R)-(v.id===this.lock?.02:0);E<l&&Ps(t,v,e.fx)&&(l=E,c=v.id,h=M,d=R,u=.42/Math.max(1,S))}const f=c>=0&&c===this.lock?On(mt(t,e.ps[c])-this.bear):0;if(this.lock=c,c<0)return;this.bear=mt(t,e.ps[c]);const g=1-l/o,y=bt||this.held||s-this.moved<260;if(l<u*2.6+.012&&(this.drag=n>1?.45:.7),!y)return;const _=(n>1?this.held?.17:.075:this.held?.07:.025)*(.35+.65*g),p=Math.abs(h)<u*.35?0:h;this.yaw=On(this.yaw+p*_+f*(n>1?.62:.28)*g),this.pitch=Math.max(-1.42,Math.min(1.42,this.pitch+d*_))}read(e,t){const n=e.ps[t],s=u=>Number(this.down.has(u));this.ready=u=>n.cd[u]<.17&&!yh(e,n,u)&&!n.t.seal&&!n.dead&&e.phase==="play",n.dead&&(this.aim="");let a=this.active?s("KeyD")-s("KeyA")+this.stick.x:0,r=this.active?s("KeyS")-s("KeyW")+this.stick.z:0;const o=Math.hypot(a,r);o>1&&(a/=o,r/=o),this.help(e,n);const l=Math.cos(this.yaw),c=Math.sin(this.yaw),h=this.buy,d=this.active&&performance.now()-this.hop<130;return this.buy=void 0,d&&(n.ground||n.jumps===1)&&(this.hop=0),{yaw:this.yaw,pitch:this.pitch,x:l*a-c*r,z:c*a+l*r,act:this.active?this.consume():void 0,jump:d||void 0,buy:h,use:e.r.core&&this.active&&(this.down.has("KeyF")||[...this.fingers.values()].some(u=>u.k==="F"))||void 0}}}const wf=new Map;function K2(){const i=wf.get(li);if(i)return i;const e=document.createElement("canvas");wf.set(li,e);const t=li==="forge";e.width=e.height=832;const n=e.getContext("2d");n.scale(8,8),n.translate(52,52),n.fillStyle="#1b2430",n.fillRect(-52,-52,104,104),t?(n.fillStyle="#2f3b49",n.fillRect(-38,-40,76,80),zi.forEach((s,a)=>{n.fillStyle=a?"#6b3a33":"#2f5a6e",n.fillRect(s.x0,s.z0,s.x1-s.x0,s.z1-s.z0)})):(n.fillStyle="#101720",n.fillRect(-31,-2,14,4),n.fillRect(17,-2,14,4));for(const s of[...el].sort((a,r)=>a.t-r.t))s.k!=="ceil"&&(s.k==="block"?(n.globalAlpha=1,n.fillStyle="#0e141b",n.fillRect(s.x-s.w,s.z-s.h,s.w*2,s.h*2)):s.t>.5&&Math.abs(s.x)<52&&Math.abs(s.z)<52&&(n.fillStyle=s.k==="deck"||s.k==="terrace"||s.k==="roof"?"#40576a":s.t>6.5&&s.k==="tower"?"#5d7a8f":s.t<1.6?"#4a4d55":"#7d8794",n.globalAlpha=s.k==="deck"?.8:1,n.fillRect(s.x-s.w,s.z-s.h,s.w*2,s.h*2)));n.globalAlpha=1;for(const s of tl){const a=n.createLinearGradient(s.x-s.w*s.dx,s.z-s.h*s.dz,s.x+s.w*s.dx,s.z+s.h*s.dz);a.addColorStop(0,"#26323f"),a.addColorStop(1,"#6d8799"),n.fillStyle=a,n.fillRect(s.x-s.w,s.z-s.h,s.w*2,s.h*2)}return t&&(n.textAlign="center",n.textBaseline="middle",n.font="900 7px system-ui",n.fillStyle="#ffffffb0",zi.forEach((s,a)=>n.fillText("AB"[a],(s.x0+s.x1)/2,(s.z0+s.z1)/2))),e}const Ef=new Map;function Q2(i,e,t,n,s,a){const r=e.w,o=e.h,l=r/2,c=o/2,h=o<560,d=h?.8:1,u=e.fb,f=e.cam,g=e.time;if(i.clearRect(0,0,r,o),a)return;i.textAlign="center",i.textBaseline="middle",i.lineCap="round";const y=(v,S,w)=>{const m=new D(v,S,w).project(f);return{x:l*(1+m.x),y:c*(1-m.y),ok:m.z<1&&Math.abs(m.x)<.96&&Math.abs(m.y)<.92,front:m.z<1}},_=(v,S,w,m,M,x=700)=>{i.font=`${x} ${M*d}px "Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui`,i.lineWidth=3,i.strokeStyle="#0a0d12c8",i.lineJoin="round",i.strokeText(w,v,S),i.fillStyle=m,i.fillText(w,v,S)},p=(v,S,w=.55)=>{if(S<=.01)return;const m=i.createRadialGradient(l,c,Math.min(r,o)*w,l,c,Math.hypot(r,o)*.56);m.addColorStop(0,v+"00"),m.addColorStop(1,v+Math.round(Math.min(1,S)*255).toString(16).padStart(2,"0")),i.fillStyle=m,i.fillRect(0,0,r,o)};if(u.pulse&&p(u.pulseColor,Math.min(1,u.pulse*1.6)*(.4+.12*Math.sin(g*24)),.42),u.hurt&&p("#ff2038",u.hurt*.75,.4),e.fpv&&s.hp<s.max*.3&&p("#c40f28",.28+.1*Math.sin(g*5),.5),e.fpv&&s.t.block&&p(Le.parry,.28,.5),e.fpv&&(s.t.mute||s.t.jam||s.t.slow)&&p(Le.control,.32,.45),u.blind>0){const v=u.blind/u.blindMax;i.globalAlpha=Math.min(1,v*1.7),i.fillStyle="#fffdf2",i.fillRect(0,0,r,o),i.globalAlpha=1}if(u.flash&&(i.globalAlpha=u.flash*3.2,i.fillStyle=u.flashColor,i.fillRect(0,0,r,o),i.globalAlpha=1),u.speed>0){i.strokeStyle="#ffffff";for(let v=0;v<26;v++){const S=v*2.39996+Math.floor(g*30),w=Math.min(r,o)*(.5+v*37%17/60),m=w+60+v*53%90;i.globalAlpha=u.speed*1.3*(.3+v*29%10/16),i.lineWidth=1.2,i.beginPath(),i.moveTo(l+Math.cos(S)*w*1.35,c+Math.sin(S)*w),i.lineTo(l+Math.cos(S)*m*1.35,c+Math.sin(S)*m),i.stroke()}i.globalAlpha=1}for(const v of t.ps){if(v===s||v.dead)continue;const S=y(v.x,v.y+2.05,v.z),w=v.team===n.team,m=xt(s,v);if(!S.ok||e.clean||!w&&v.t.cloak&&m>5)continue;if(!w&&v.t.mark){const R=y(v.x,v.y+1,v.z),E=Math.max(9,240/m)*d;i.strokeStyle="#ff4a5e",i.lineWidth=2,i.beginPath(),i.moveTo(R.x,R.y-E),i.lineTo(R.x+E*.55,R.y),i.lineTo(R.x,R.y+E),i.lineTo(R.x-E*.55,R.y),i.closePath(),i.stroke()}if(!w){const R=y(v.x,v.y+1.1,v.z);if((Math.hypot(R.x-l,R.y-c)<90||t.tick-(v.assist[n.id]??-999)<150||v.bag)&&Ps(s,v,t.fx)&&Ef.set(v.id,g),g-(Ef.get(v.id)??-9)>.6)continue}const M=Math.max(.7,Math.min(1,16/m)),x=58*M*d,b=w?"#46f0d2":"#ff4a5e";_(S.x,S.y-9*M,Ue[v.a].name+(v.bleed?" ·"+v.bleed:""),v.bag?Le.loot:"#fff",12.5*M,800),i.fillStyle="#0a0d12b0",i.fillRect(S.x-x/2-1,S.y-1,x+2,6*M),i.fillStyle=b,i.fillRect(S.x-x/2,S.y,x*v.hp/v.max,4*M),v.shield&&(i.fillStyle="#dff",i.fillRect(S.x-x/2,S.y,Math.min(x,x*v.shield/v.max),1.6*M))}if(t.r.core&&!e.clean&&J2(i,t,s,n,y,_,r,o),!n.dead&&!t.r.core){const v=ad(t,s),S=y(v.v.x,v.v.y+1.9,v.v.z),w=Math.round(xt(s,v.v)),m=v.v.y-s.y,M=m>2?" ▲":m<-2?" ▼":"";if(w>3){const b=S.front&&S.x>46&&S.x<r-46&&S.y>70&&S.y<o-90;let R=S.x,E=S.y;if(b)i.save(),i.translate(R,E),i.rotate(Math.PI/4),i.strokeStyle=v.color,i.lineWidth=2,i.strokeRect(-5,-5,10,10),i.restore();else{const C=On(mt(s,v.v)-e.yaw);R=Math.abs(C)>2.7?l:C>0?r-46:46,E=Math.abs(C)>2.7?o*.72:c-Math.cos(C)*o*.12,i.save(),i.translate(R,E-20),i.rotate(C),i.fillStyle=v.color,i.beginPath(),i.moveTo(0,-8),i.lineTo(6,6),i.lineTo(-6,6),i.fill(),i.restore()}_(R,E+16,w+"m"+M,v.color,12,800)}}if(!e.clean)for(const v of u.labels){const S=y(v.v.x,v.v.y+(.7-v.t)*1.1,v.v.z);S.ok&&(i.globalAlpha=Math.min(1,v.t*4),_(S.x+v.dx,S.y,v.n,v.color,(v.big?24:17)*(1+Math.max(0,v.t-.58)*3),900),i.globalAlpha=1)}for(const v of u.incoming){const S=On(v.angle-e.yaw)-Math.PI/2,w=Math.min(110,o*.19);i.globalAlpha=Math.min(1,v.t*2.4),i.strokeStyle="#ff3a50",i.lineWidth=6,i.beginPath(),i.arc(l,c,w,S-.34,S+.34),i.stroke(),i.globalAlpha=1}if(e.fpv&&j2(i,e,t,s,l,c,d),u.medal.t>0&&Z2(i,u.medal,l,o-(h?96:150),d*(h?.8:1.05),Ue[n.a].color),u.title.t>0&&!e.clean){const v=1.25-u.title.t,S=Math.min(1,v*9)*Math.min(1,u.title.t*3),w=o*.29,m=l+(1-Math.min(1,v*7))*60;i.globalAlpha=S,i.save(),i.translate(m,w),i.transform(1,0,-.14,1,0,0),i.fillStyle=u.title.color;const M=Math.min(r*.7,460*d)*Math.min(1,v*5);i.globalAlpha=S*.85,i.fillRect(-M/2,25*d,M,3),i.globalAlpha=S,i.font=`900 ${46*d}px "Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui`,i.lineWidth=7,i.strokeStyle="#0a0d12d0",i.strokeText(u.title.text,0,0),i.fillStyle="#fff",i.fillText(u.title.text,0,0),i.restore(),i.globalAlpha=1}eS(i,e,t,n,s,h)}function Z2(i,e,t,n,s,a){const r=1.9-e.t,o=r<.13?1.75-r/.13*.85:1-.1*Math.max(0,1-(r-.13)/.12)*-1,l=Math.min(1,r*14)*Math.min(1,e.t*2.6),c=e.n>=5,h=c?"#ffca4a":a,d=30*s;i.save(),i.translate(t,n+(e.t<.4?(.4-e.t)*26:0)),i.globalAlpha=l,i.lineJoin="miter";const u=Math.min(1,r/.45);if(u<1){i.strokeStyle=h,i.globalAlpha=l*(1-u),i.lineWidth=5*(1-u)+1,i.beginPath(),i.ellipse(0,0,d*(1+u*2.6),d*(.7+u*1.3),0,0,7),i.stroke();for(let y=0;y<6+e.n*4;y++){const _=y*2.39996,p=d*(1.1+u*(1.2+y%5*.35)),v=p+d*.5*(1-u);i.lineWidth=2,i.beginPath(),i.moveTo(Math.cos(_)*p*1.5,Math.sin(_)*p*.8),i.lineTo(Math.cos(_)*v*1.5,Math.sin(_)*v*.8),i.stroke()}}i.globalAlpha=l;const f=i.createRadialGradient(0,0,0,0,0,d*(2.6+e.n*.25));f.addColorStop(0,h+"70"),f.addColorStop(1,h+"00"),i.fillStyle=f,i.fillRect(-d*4,-d*3,d*8,d*6),i.scale(o,o);for(const y of[-1,1])for(let _=0;_<e.n;_++){const p=Math.min(1,Math.max(0,(r-.05-_*.035)/.12)),v=d*(.75+(e.n-_)*.2)*p,S=-d*.5+_*d*.27;i.fillStyle=_%2?h:"#f6f3ea",i.beginPath(),i.moveTo(y*d*.92,S),i.lineTo(y*(d*.98+v),S-d*.32),i.lineTo(y*(d*.98+v*.8),S-d*.08),i.lineTo(y*d*.92,S+d*.2),i.closePath(),i.fill()}const g=y=>{i.beginPath(),i.moveTo(0,-y*1.08),i.lineTo(y*.86,-y*.62),i.lineTo(y*.78,y*.38),i.lineTo(0,y*1.18),i.lineTo(-y*.78,y*.38),i.lineTo(-y*.86,-y*.62),i.closePath()};if(g(d*1.12),i.fillStyle=h,i.fill(),g(d),i.fillStyle="#11151c",i.fill(),g(d*.86),i.strokeStyle=e.c,i.lineWidth=2*s,i.stroke(),i.strokeStyle="#f6f3ea",i.lineWidth=3.2*s,i.lineCap="round",i.beginPath(),i.moveTo(-d*.55,-d*.02),i.quadraticCurveTo(0,-d*.62,d*.55,-d*.02),i.moveTo(0,-d*.4),i.lineTo(0,d*.62),i.stroke(),i.lineWidth=1.4*s,i.beginPath(),i.moveTo(-d*.55,-d*.02),i.lineTo(0,d*.26),i.lineTo(d*.55,-d*.02),i.stroke(),i.fillStyle=e.head?"#ff4a5e":"#f6f3ea",i.beginPath(),i.moveTo(0,-d*.84),i.lineTo(d*.17,-d*.42),i.lineTo(-d*.17,-d*.42),i.fill(),e.head){i.strokeStyle="#ff4a5e",i.lineWidth=2.4*s,i.beginPath(),i.arc(0,-d*.55,d*.42,0,7);for(let y=0;y<4;y++){const _=y*Math.PI/2;i.moveTo(Math.cos(_)*d*.32,-d*.55+Math.sin(_)*d*.32),i.lineTo(Math.cos(_)*d*.6,-d*.55+Math.sin(_)*d*.6)}i.stroke()}for(let y=0;y<5;y++){const _=(y-2)*d*.52,p=y<e.n,v=y===e.n-1?Math.max(0,1-(r-.1)/.3):0,S=d*(.15+.12*v);i.save(),i.translate(_,d*1.62),i.rotate(Math.PI/4),i.fillStyle=p?h:"#11151cb0",i.strokeStyle=p?"#fff":"#ffffff60",i.lineWidth=1.4*s,i.fillRect(-S,-S,S*2,S*2),i.strokeRect(-S,-S,S*2,S*2),i.restore()}i.restore()}function J2(i,e,t,n,s,a,r,o){const l=e.core,c=(h,d,u,f,g)=>{const y=s(h,d,u);!y.ok||y.y<60||y.y>o-80||y.x>r||(i.globalAlpha=Math.hypot(y.x-r/2,y.y-o/2)<70?.35:.9,i.fillStyle="#0a0d12b8",i.beginPath(),i.arc(y.x,y.y,13,0,7),i.fill(),i.strokeStyle=g,i.lineWidth=2,i.stroke(),a(y.x,y.y+.5,f,g,13,900),i.globalAlpha=1)};if(l.st==="live"||l.st==="drop"){(l.st==="live"||n.team===e.attack)&&c(l.x,l.y+2,l.z,"◆",l.st==="live"?"#ff4a5e":"#ffca4a");return}e.phase!=="end"&&zi.forEach((h,d)=>{const u=(h.x0+h.x1)/2,f=(h.z0+h.z1)/2;Math.hypot(t.x-u,t.z-f)>12&&c(u,3.2,f,"AB"[d],d?"#ff9a7a":"#7fdcff")})}function j2(i,e,t,n,s,a,r){var y;const o=e.fb,l=hn[n.a],c=Math.hypot(n.vx,n.vz),h=(4+o.spread*15+Math.min(1,c/7)*4+(n.ground?0:5))*r,d=Math.min(1,n.cd.A/Math.max(.01,((y=l.chain[n.stage])==null?void 0:y.gap)??1)),u=(_,p,v,S,w)=>{i.beginPath(),i.moveTo(s+Math.cos(_)*p,a+Math.sin(_)*p),i.lineTo(s+Math.cos(_)*v,a+Math.sin(_)*v),i.strokeStyle=S,i.lineWidth=w,i.stroke()},f=n.t.charge>0||n.t.counter>0,g=f?Le.loot:"#ffffff";if(i.lineCap="butt",ws(n.a))for(const _ of[Math.PI*.25,Math.PI*.75])for(const[p,v]of[["#0a0d12a0",4],[g,2]])u(_,h+2,h+9*r,p,v);else for(let _=0;_<4;_++)for(const[p,v]of[["#0a0d12a0",4],[g,2]])n.a===3&&_===3||u(_*Math.PI/2,h+2,h+8*r,p,v);if(i.fillStyle="#0a0d12a0",i.fillRect(s-2,a-2,4,4),i.fillStyle=g,i.fillRect(s-1,a-1,2,2),n.a===3)for(const _ of[1,2])u(Math.PI/2,h+8+_*9,h+10+_*9,"#ffffffb0",8);if(d>.02&&l.chain[0].gap>.8&&(i.strokeStyle="#ffffffb8",i.lineWidth=2,i.beginPath(),i.arc(s,a,h+13*r,Math.PI*.75,Math.PI*(.75+1.5*(1-d))),i.stroke()),o.confirm>0){const _=o.confirm/.2,p=o.heavy?Le.loot:"#fff";for(let v=0;v<4;v++)u(Math.PI/4+v*Math.PI/2,7+(1-_)*5,15+(1-_)*5,p,o.heavy?3.4:2.4)}if(o.kill>0){const _=1-o.kill/.9,p=20+_*16;i.globalAlpha=Math.min(1,o.kill*2.4),i.strokeStyle=Le.danger,i.lineWidth=3;for(let v=0;v<4;v++){const S=Math.PI/4+v*Math.PI/2+_*.4;i.beginPath(),i.arc(s,a,p,S-.35,S+.35),i.stroke()}i.globalAlpha=1}if(n.bar){const _=n.bar/t.extractTime(n);i.lineWidth=5,i.strokeStyle="#0a0d1290",i.beginPath(),i.arc(s,a,40,0,7),i.stroke(),i.strokeStyle=Le.loot,i.beginPath(),i.arc(s,a,40,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,_)),i.stroke()}}function eS(i,e,t,n,s,a){const r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--safe-l"))||0,o=Math.min(a?104:168,e.h*.27),l=o/2,c=14+r+l,h=12+l,d=l/30,u=(g,y,_,p=!1)=>{let v=g.x-s.x,S=g.z-s.z;const w=Math.hypot(v,S);if(w>28){if(!p)return;v*=28/w,S*=28/w}i.fillStyle=_,i.beginPath(),i.arc(v,S,y,0,7),i.fill()};if(i.save(),i.translate(c,h),i.beginPath(),i.arc(0,0,l,0,7),i.fillStyle="#0c1218",i.fill(),i.lineWidth=2,i.strokeStyle="#ffffff38",i.stroke(),i.clip(),i.scale(d,d),i.rotate(-e.yaw),i.globalAlpha=.92,i.drawImage(K2(),-52-s.x,-52-s.z,104,104),i.globalAlpha=1,t.r.core){const g=t.core;g.st&&(g.st!=="carry"||n.team===t.attack)&&(u(g,2.4,"#1a1206",!0),u(g,1.7,g.st==="live"?Le.danger:Le.loot,!0));for(const y of t.fx)y.kind==="smoke"&&(i.globalAlpha=.7,u(y,y.r,"#a9b28e"),i.globalAlpha=1)}const f=ls[t.exit];t.r.core||u(f,3,Le.loot,!0),t.r.core||u(f,1.8,"#3a2c0c",!0);for(const g of t.loot)u(g,g.value>=350?1.9:1.2,g.value>=350?"#ffe08a":"#d9b45a",g.value>=350);for(const g of t.packs)g.cd||u(g,1,Le.ally);for(const g of t.ps){if(g.dead||g===s)continue;const y=g.team===n.team;!y&&!g.bag&&!g.t.mark&&!(Ee(s,g)<45&&!g.t.cloak&&(t.r.core?t.ps.some(_=>!_.dead&&_.team===n.team&&Math.cos(mt(_,g)-_.yaw)>.4&&Ps(_,g,t.fx)):Ps(s,g,t.fx)))||(g.bag&&u(g,2.7,Le.loot,!0),u(g,1.7,y?"#46f0d2":"#ff4a5e",!!g.bag||y),Math.abs(g.y-s.y)>2.4&&Ee(s,g)<28&&(i.save(),i.translate(g.x-s.x,g.z-s.z),i.rotate(e.yaw),i.fillStyle="#fff",i.font="bold 3.6px system-ui",i.fillText(g.y>s.y?"▲":"▼",0,-3),i.restore()))}i.restore(),i.save(),i.translate(c,h),i.fillStyle="#fff",i.beginPath(),i.moveTo(0,-6),i.lineTo(4.4,5),i.lineTo(0,2.6),i.lineTo(-4.4,5),i.fill(),i.restore(),!e.clean&&(i.font=`700 ${a?10:12}px "Noto Sans TC",system-ui`,i.fillStyle="#fff",i.strokeStyle="#0a0d12c0",i.lineWidth=3,i.strokeText(Ld(s),c,h+l+10),i.fillText(Ld(s),c,h+l+10))}const Js=new D(-.52,.74,.43).normalize(),g0=()=>Number(localStorage.yhQuality??(bt?0:1));class tS{constructor(e,t){F(this,"renderer");F(this,"scene",new Nl);F(this,"cam",new Mn(66,1,.06,260));F(this,"hand",new Nl);F(this,"eyeCam",new Mn(62,1,.02,6));F(this,"manager",new w2);F(this,"actors",new Map);F(this,"hands");F(this,"handsOf",-1);F(this,"pool",new Map);F(this,"stage",new V2(this.scene));F(this,"dust",new G2(bt?700:1500));F(this,"skills",new q2(this.stage,this.dust,this.manager));F(this,"kin",new A2);F(this,"fb",new X2(this));F(this,"sun",new yo(16769725,3));F(this,"vmSun",new yo(16771279,2.6));F(this,"vmSky",new ku(13624063,9075306,1.5));F(this,"shade",1);F(this,"ribbon",new Mf(.17));F(this,"ribbons",new Map);F(this,"lamps",[]);F(this,"composer");F(this,"bloom");F(this,"ctx");F(this,"w",1);F(this,"h",1);F(this,"dpr",1);F(this,"level",-1);F(this,"frame",0);F(this,"yaw",0);F(this,"preview",0);F(this,"time",0);F(this,"prev",new Map);F(this,"lastDead",0);F(this,"camPos",new D);F(this,"fpv",!0);F(this,"route",[]);F(this,"routeT",0);F(this,"meId",0);F(this,"shown","arena");F(this,"clean",!1);this.overlayCanvas=t,this.renderer=new bb({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=il,this.renderer.toneMappingExposure=1.12,this.renderer.autoClear=!1,this.renderer.shadowMap.type=ir,this.ctx=t.getContext("2d");const n=new vt(new cl(200,32,16),new Kt({side:yn,depthWrite:!1,fog:!1,uniforms:{sun:{value:Js}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 sun;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec3 v=normalize(d);float y=max(0.,v.y);vec3 c=mix(vec3(1.,.74,.52),vec3(.42,.66,.9),smoothstep(0.,.32,y));c=mix(c,vec3(.12,.3,.62),smoothstep(.25,.95,y));vec2 q=v.xz/(y+.22)*1.6;float f=n(q)*.5+n(q*2.1+3.)*.3+n(q*4.3)*.2;c=mix(c,vec3(1.,.93,.86),smoothstep(.5,.82,f)*.75*smoothstep(.02,.2,y));float s=max(0.,dot(v,sun));c+=vec3(1.,.75,.45)*(pow(s,14.)*.35+pow(s,900.)*6.);gl_FragColor=vec4(c,1.);}"}));n.renderOrder=-1,n.frustumCulled=!1,n.onBeforeRender=(c,h,d)=>{n.position.setFromMatrixPosition(d.matrixWorld),n.updateMatrixWorld(),n.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,n.matrixWorld)},this.scene.add(n);const s=new Nl;s.add(n.clone());const a=new yr(this.renderer),r=a.fromScene(s,.02).texture;a.dispose(),this.scene.environment=this.hand.environment=r,this.scene.environmentIntensity=.8,this.hand.environmentIntensity=.65,this.scene.fog=new Wh(14861744,55,235),this.scene.add(new ku(15133685,11771016,2.25));const o=this.sun.shadow;o.camera.left=o.camera.bottom=-42,o.camera.right=o.camera.top=42,o.camera.near=10,o.camera.far=150,o.bias=-.0012,o.normalBias=.12,this.scene.add(this.sun,this.sun.target);const l=new yo(8373503,.5);l.position.set(4,3,-6),this.scene.add(l),this.hand.add(this.vmSun,this.vmSun.target,this.vmSky,this.ribbon.mesh),this.scene.add(this.dust.mesh);for(let c=0;c<(bt?1:3);c++){const h=new Yp(16777215,0,16,1.8);this.scene.add(h),this.lamps.push({l:h,t:0,d:1,p:0})}this.manager.loadProps(),this.field("arena"),this.resize(),addEventListener("resize",()=>this.resize()),visualViewport==null||visualViewport.addEventListener("resize",()=>this.resize())}field(e){this.shown=e;for(const[t,n]of this.manager.maps)n.visible=t===e;return this.renderer.shadowMap.needsUpdate=!0,this.manager.map(e,this.scene,()=>{for(const[t,n]of this.manager.maps)n.visible=t===this.shown;this.renderer.shadowMap.needsUpdate=!0})}resize(){var a,r,o,l,c;const e=Math.round((visualViewport==null?void 0:visualViewport.width)??innerWidth),t=Math.round((visualViewport==null?void 0:visualViewport.height)??innerHeight),n=g0();if(e<2||t<2)return;this.w=e,this.h=t,document.documentElement.style.setProperty("--vh",t+"px"),document.documentElement.style.setProperty("--vw",e+"px"),this.renderer.setPixelRatio(Math.min(devicePixelRatio,[bt?1:.8,bt?1.4:1.5,2][n])),this.renderer.setSize(e,t,!1);for(const h of[this.renderer.domElement,this.overlayCanvas])h.style.width=e+"px",h.style.height=t+"px";this.dpr=Math.min(devicePixelRatio,2),this.overlayCanvas.width=e*this.dpr,this.overlayCanvas.height=t*this.dpr;const s=e/t;this.eyeCam.fov=s<.8?78:62;for(const h of[this.cam,this.eyeCam])h.aspect=s,h.updateProjectionMatrix();if(n!==this.level&&(this.level=n,this.manager.tune(n),this.renderer.shadowMap.enabled=this.sun.castShadow=n>0,this.sun.shadow.mapSize.setScalar(n>1?3072:bt?1024:2048),(a=this.sun.shadow.map)==null||a.dispose(),this.sun.shadow.map=null,this.renderer.shadowMap.autoUpdate=n>1,this.scene.traverse(h=>{if(h instanceof vt)for(const d of Array.isArray(h.material)?h.material:[h.material])d.needsUpdate=!0}),(r=this.composer)==null||r.dispose(),this.composer=void 0,this.stage.gain=n>0?1:.12,n>0)){const h=new wn(4,4,{type:bn,samples:n>1||!bt?4:2}),d=this.composer=new Rb(this.renderer,h),u=new df(this.hand,this.eyeCam);u.clear=!1,u.clearDepth=!0,this.bloom=new Ta(new ze(e/2,t/2),.2,.42,1.25),d.addPass(new df(this.scene,this.cam)),d.addPass(u),d.addPass(this.bloom),d.addPass(new Pb)}(o=this.composer)==null||o.setPixelRatio(this.renderer.getPixelRatio()),(l=this.composer)==null||l.setSize(e,t),(c=this.bloom)==null||c.setSize(e*.6,t*.6)}async warm(e=[]){const t=this.stage,n={x:0,y:-40,z:0};t.begin(0),t.field("aim",n,1,"#fff");for(const a of["dome","pipe","ball"])t.shell(a,0,n,1,1,"#fff");for(const a of["ball","beam","ring"])t.glow(a,n,1,1,1,"#fff");for(const a of this.manager.props.keys())this.skills.prop(a,"#fff").position.set(0,-40,0);for(const a of e)this.pre(a);await new Promise(a=>setTimeout(a,30));const s=[...this.pool.values()];for(const a of s)this.hand.add(a.root);t.use("smoke",()=>new vt(new Ds(1,5),p0())).position.set(0,-40,0),t.use("gate",()=>{const a=new vt(new Gi(1,1),m0());return a.renderOrder=2,a}).position.set(0,-40,0),await this.renderer.compileAsync(this.scene,this.cam).catch(()=>{}),await this.renderer.compileAsync(this.hand,this.eyeCam).catch(()=>{});for(const a of s)a.root.removeFromParent();this.handsOf=-1,t.begin(0),t.end()}snap(e){for(const t of e.ps){const n=this.prev.get(t.id);n?n.set(t.x,t.y,t.z):this.prev.set(t.id,new D(t.x,t.y,t.z))}}light(e,t,n,s){const a=this.lamps.reduce((r,o)=>r.t<o.t?r:o);a.l.position.set(e.x,e.y,e.z),a.l.color.set(t),a.p=n,a.t=a.d=s}pre(e){if(!this.pool.has(e)){const t=this.manager.hands(e);this.pool.set(e,t)}return this.pool.get(e)}fpWorld(e){const t=this.hands.at(e);return this.cam.updateMatrixWorld(),this.cam.localToWorld(t.multiplyScalar(.9))}muzzle(e,t){var n;return e===t&&this.fpv&&this.hands?this.fpWorld("FP_Muzzle"):((n=this.actors.get(e.id*20+e.a))==null?void 0:n.at("Muzzle_Socket"))??new D(e.x,e.y+1.3,e.z)}muzzleFlash(e,t=1){var o;const n=this.fpv&&e.id===this.meId,s=n?this.fpWorld("FP_Muzzle"):(o=this.actors.get(e.id*20+e.a))==null?void 0:o.at("Muzzle_Socket");if(!s)return;const a=Ue[e.a].color,r=ct(e.yaw,e.pitch);this.skills.burst(s,a,(e.a===5?4:10)*t,5*t,2,.045*t,new D(r.x,r.y,r.z)),e.a!==5&&(this.light(s,a,9*t,.12),this.fb.shock(s.clone(),a,.35*t,.12))}draw(e,t,n,s,a=!1,r=1){var _;li!==this.shown&&this.field(li),this.frame++,this.time+=s,this.meId=t;const o=e.ps[t],l=this.fb,c=this.stage,h=l.stop>0?.04:1,d=s*h,u=o.dead?void 0:o,f=o.dead?e.ps.find(p=>p.team===o.team&&!p.dead&&p!==o):void 0;this.lastDead=o.dead?this.lastDead+s:0;const g=u??(this.lastDead>1.6&&f?f:o);this.fpv=!a&&!!u,this.yaw=u?n.yaw:g.yaw,c.begin(s),this.skills.dt=s,a?l.tick(s):l.run(e,t,s);for(const p of this.actors.values())p.root.visible=!1;const y=p=>{const v=this.prev.get(p.id);return v&&Ee(p,v)<2&&(e.phase==="play"||e.r.core&&e.phase==="prep")?new D(v.x+(p.x-v.x)*r,v.y+(p.y-v.y)*r,v.z+(p.z-v.z)*r):new D(p.x,p.y,p.z)};for(const p of e.ps){if(a&&p!==o)continue;const v=p.id*20+p.a;let S=this.actors.get(v);S||(S=this.manager.actor(p.a),this.scene.add(S.root),this.actors.set(v,S)),S.root.visible=!(p===o&&this.fpv),S.rimColor.set(a?Ue[p.a].color:p.team===o.team?"#38f0d0":"#ff2740"),S.rimPower.value=a?.8:p.team===o.team?.45:.8;const w=p===o&&u?n.yaw:p.yaw,m=Math.sin(w),M=Math.cos(w),x=p.vx*m-p.vz*M,b=p.vx*M+p.vz*m;if(a){S.root.position.set(0,0,19),S.root.rotation.y=.32+Math.sin(this.time*.4)*.12,S.update(s,0,0,!0,0,!1);continue}if(S.root.position.copy(y(p)),S.root.rotation.y=Math.PI-w,p.dead)S.shot!=="Death"&&S.play("Death",!0),S.time>2.6&&(S.root.position.y-=(S.time-2.6)*.7);else if(S.shot==="Death"){S.shot="";for(const E of Object.values(S.clips))E.low.setEffectiveWeight(0),E.up.setEffectiveWeight(0)}const R=(e.phase==="play"||e.r.core&&e.phase!=="end")&&!p.dead;if(_f(S.root,p.t.cloak?p.team===o.team||a?.32:Ee(p,o)<5?.22:.04:1),R&&!p.ground&&p.vy>5&&S.air<.1&&!S.shot&&S.play("Jump_Start"),R&&p.ground&&S.air>.75&&!S.shot&&S.play("Land"),S.update(d,R?x:0,R?b:0,p.ground,p.pitch,!!p.dead),ws(p.a)&&!(p===o&&this.fpv)){let E=this.ribbons.get(p.id);E||(E=new Mf(.2),this.scene.add(E.mesh),this.ribbons.set(p.id,E)),E.color.set(p.team===o.team?Ue[p.a].color:S.shot==="Attack_3"&&(p.a===1||p.a===6)?Le.danger:Le.parry),this.slash(E,S.shot,S.time,p.a,d,()=>[S.at("Weapon_Base"),S.at("Weapon_Tip")])}if(!p.dead){const E=S.root.position;if(p.bag){const C=this.skills.prop("P_Loot"+(p.bag>=350?2:p.bag>=200?1:0),Le.loot,4);p!==o||!this.fpv?(C.position.set(E.x,E.y+2.35,E.z),C.rotation.y=this.time*2,C.scale.setScalar(.8)):C.visible=!1}(p!==o||!this.fpv)&&(p.t.safe&&c.shell("ball",2,{x:E.x,y:E.y+.95,z:E.z},.75,1.1,"#a8d8ff",.6),p.shield&&c.shell("ball",0,{x:E.x,y:E.y+.95,z:E.z},.8,1.15,Le.ally,.9),p.t.blind>.3&&c.glow("ring",{x:E.x,y:E.y+1.95,z:E.z},.26,.26,.26,"#ffe97a",3).rotation.set(Math.PI/2+.3,0,this.time*5),p.t.root&&c.field("bagua",E,.9,"#ee62ff",1.2),p.t.block&&c.shell("ball",2,{x:E.x,y:E.y+1.05,z:E.z},.72,.95,Le.parry,1.1),p.t.buff&&this.frame%4===0&&this.dust.add({x:E.x+(Math.random()-.5),y:E.y+.2,z:E.z+(Math.random()-.5)},{x:0,y:1.5,z:0},new Te(Le.ally),.08,.7),p.bleed&&this.frame%9===0&&this.dust.add({x:E.x,y:E.y+1.1,z:E.z},{x:0,y:-.5,z:0},new Te("#ff2747"),.07,.6,.05,5))}}if(a?this.lobbyCam(s,o):u?this.fpCam(e,u,n,s,d,y(u)):this.tpCam(g,y(g),s),!a){this.skills.items(e,g),u&&this.aim(e,u,n),u&&this.guide(e,u,s);for(const p of e.fx){const v=e.ps[p.owner];p.wait>0||(p.kind.startsWith("cast")?this.skills.tell(e,o,p,this.muzzle(v,o)):this.skills.draw(e,o,p,p.speed&&p.time<.14&&!["ram","meteor","reflect","shard","bolt"].includes(p.kind)&&!p.stage?this.muzzle(v,o):void 0))}}for(const p of l.shocks){const v=1-p.t/p.d,S=p.r*(.15+.85*(1-(1-v)**3)),w=c.glow("ring",p.v,S,S,S*(1-v)+.01,p.c,3*(1-v),1-v);p.face?w.quaternion.copy(this.cam.quaternion):w.rotation.x=Math.PI/2}for(const p of((_=c.slots.get("glowring"))==null?void 0:_.list)??[])p.visible&&p.userData.face&&(p.quaternion.copy(this.cam.quaternion),p.userData.face=!1);c.end(),this.dust.update(d);for(const p of this.lamps)p.t=Math.max(0,p.t-s),p.l.intensity=p.p*(p.t/p.d)**1.5;if(this.level>0){const p=84/this.sun.shadow.mapSize.x,v=Math.round(this.cam.position.x/p)*p,S=Math.round(this.cam.position.z/p)*p;this.sun.target.position.set(v,0,S),this.sun.position.set(v+Js.x*80,Js.y*80,S+Js.z*80),this.level===1&&this.frame%(bt?3:2)===0&&(this.renderer.shadowMap.needsUpdate=!0)}this.hand.visible=this.fpv,this.composer?(this.composer.passes[1].enabled=this.fpv,this.composer.render(s)):(this.renderer.clear(),this.renderer.render(this.scene,this.cam),this.fpv&&(this.renderer.clearDepth(),this.renderer.render(this.hand,this.eyeCam))),this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0),Q2(this.ctx,this,e,o,g,a)}slash(e,t,n,s,a,r){const o=Number(t.slice(-1))-1,l=t.startsWith("Attack")?hn[s].chain[Math.min(o,2)].wind:0,c=Ue[s].skills.R.wind;if(t.startsWith("Attack")?n>l*.45&&n<l+.16:t==="Ult_Cast"?n>c-.1&&n<c+.14||s===0&&n>c+.17&&n<c+.36:t==="Skill_Q"?(s===0||s===6||s===8)&&n>.28&&n<.56:t==="Skill_E"?s===0&&n>.27&&n<.5:!1){const[d,u]=r();e.update(a,d,u)}else e.update(a)}fpCam(e,t,n,s,a,r){var m;this.handsOf!==t.a&&((m=this.hands)==null||m.root.removeFromParent(),this.hands=this.pre(t.a),this.hand.add(this.hands.root),this.handsOf=t.a,this.kin.reset(t),this.ribbon.pts=[]);const o=this.kin,l=this.hands,c=e.phase==="play"||e.r.core&&e.phase!=="end",h=c&&Math.hypot(t.vx,t.vz)>3&&jf(t,{x:t.vx/7,z:t.vz/7,yaw:n.yaw});Math.abs(o.y-t.y)>6&&o.reset(t),o.update(c?t:{...t,vx:0,vz:0},n.yaw,n.pitch,s,h);const d=this.cam,u=n.yaw,f=o.cam;d.position.set(r.x+Math.cos(u)*f.x,(t.ground?o.y:r.y)+1.55+f.y,r.z+Math.sin(u)*f.x),d.rotation.set(n.pitch+f.pitch,-u+f.yaw,f.roll,"YXZ");const g=Math.max(66,Math.min(82,2*Math.atan(Math.tan(94*Math.PI/360)/d.aspect)*180/Math.PI)),y=g+f.fov;Math.abs(d.fov-y)>.02&&(d.fov=y,d.updateProjectionMatrix()),l.update(a,h&&o.bob>.4),_f(l.root,t.t.cloak?.35:1);const _=l.root,p=l.sprint,v=o.stride*Math.PI;_.position.set(o.hand.x+p*Math.cos(v)*.03,o.hand.y-p*Math.abs(Math.sin(v))*.035,o.hand.z),_.rotation.set(o.hand.rx+p*Math.sin(v*2)*.03,o.hand.ry+p*Math.cos(v)*.05,o.hand.rz,"YXZ"),_.updateMatrixWorld(!0);const S=Tn(t),w=fa(S,Js,70,e.fx).hit?.16:1;if(this.shade=Un(this.shade,w,7,s),this.vmSun.intensity=.7+2.3*this.shade,this.vmSky.intensity=1.7+.5*this.shade,this.vmSun.position.copy(Js).applyQuaternion(d.quaternion.clone().invert()),ws(t.a)?(this.ribbon.color.set(Ue[t.a].color),this.slash(this.ribbon,l.shot,l.time,t.a,a,()=>[l.at("FP_Weapon_Base"),l.at("FP_Weapon_Tip")])):this.ribbon.update(s),["Skill_Q","Skill_E","Ult_Cast"].includes(l.shot)&&l.time<.8&&this.frame%2===0)for(const M of["FP_LeftHand_VFX","FP_Weapon_Tip"]){const x=this.fpWorld(M);this.dust.add({x:x.x+(Math.random()-.5)*.12,y:x.y+(Math.random()-.5)*.12,z:x.z+(Math.random()-.5)*.12},{x:t.vx,y:.5+t.vy*.5,z:t.vz},new Te(Ue[t.a].color),.03,.25)}}tpCam(e,t,n){const s=ct(e.yaw),a={x:t.x,y:t.y+1.75,z:t.z},r=new D(-s.x*3.6+Math.cos(e.yaw)*.7,1.05,-s.z*3.6+Math.sin(e.yaw)*.7),o=r.length();r.normalize();const l=Math.max(.4,fa(a,r,o).t-.25),c=new D(a.x+r.x*l,a.y+r.y*l,a.z+r.z*l);this.cam.position.lerp(c,1-Math.exp(-9*n)),this.cam.position.distanceTo(c)>8&&this.cam.position.copy(c),this.cam.lookAt(t.x+s.x*3,t.y+1.1,t.z+s.z*3),this.cam.fov!==62&&(this.cam.fov=62,this.cam.updateProjectionMatrix())}lobbyCam(e,t){const n=this.cam,s=this.preview;this.preview=Math.max(0,this.preview-e);const a=this.actors.get(t.id*20+t.a);this.preview&&!s&&(a==null||a.play("Ult_Cast"));const r=this.preview?Math.sin(Math.min(1,(2.4-this.preview)/.5)*Math.PI*.5)*Math.min(1,this.preview/.4):0,o=n.aspect>1.2;if(n.position.set(1-r*.5+Math.sin(this.time*.22)*.12,1.42-r*.35,22.9-r*.75),n.lookAt((o?-1.35:0)*(1-r*.4),1.05+(o?0:-.55),19),n.fov!==42&&(n.fov=42,n.updateProjectionMatrix()),a&&this.preview&&a.shot==="Ult_Cast"){const l=a.at("Weapon_Tip");for(let c=0;c<2;c++)this.dust.add(l,{x:Math.random()-.5,y:Math.random(),z:Math.random()-.5},new Te(Ue[t.a].color),.07,.5)}}aim(e,t,n){const s=n.aim;if(!s||s==="取消")return;const a=t.a+s,r=this.stage,o=!t.cd[s]&&!t.t.mute,l=o?Ue[t.a].color:"#8a8f98",c=o?1.2:.6;if(a in is){const h=op(t,a,e.fx,n.yaw,n.pitch),d=this.fpWorld("FP_LeftHand_VFX"),u=14,f=d.distanceTo(new D(h.x,h.y,h.z));r.field("aim",h,da[a],l,c);const g=is[a];r.field("bell",{x:t.x,y:t.y,z:t.z},g,l,.16),r.glow("beam",{x:h.x,y:h.y+1.2,z:h.z},.03,.03,2.4,l,2,.8).rotation.x=Math.PI/2;for(let y=1;y<u;y++){const _=(y+this.time*2%1)/u;if(_>.98)continue;const p=d.clone().lerp(new D(h.x,h.y,h.z),_);p.y+=Math.sin(_*Math.PI)*f*.13,r.glow("ball",p,.035,.035,.035,l,2.6,.9)}}else if(a==="1E"||a==="3E"||a==="8Q"||a==="8E"||a==="8R"||a==="11Q"||a==="11R"||a==="12R"||a==="6E"){const h={"1E":2.1,"8Q":1.9,"8R":3.4,"11R":2,"12R":1.6,"6E":1.4}[a]??.95,d=ct(n.yaw);r.field("lane",{x:t.x+d.x*8,y:t.y,z:t.z+d.z*8},h,l,c,1,n.yaw,8)}else if(a==="1R"){const h=ct(n.yaw);for(const d of[4.6,-4.6])r.field("aim",{x:t.x+h.x*d,y:Oi(t.x+h.x*d,t.z+h.z*d,t.y+.3),z:t.z+h.z*d},4.7,l,c)}else if(a in da)r.field("aim",t,da[a],l,c);else{const h=ct(n.yaw,n.pitch),d=Tn(t),u=fa(d,h,60,e.fx),f={x:d.x+h.x*u.t,y:d.y+h.y*u.t,z:d.z+h.z*u.t};r.glow("ring",f,.5,.5,.5,l,2.4).lookAt(f.x+u.n.x,f.y+u.n.y,f.z+u.n.z)}}guide(e,t,n){if(e.r.core)return;if((this.routeT-=n)<=0){this.routeT=.35;const a=ad(e,t);this.route=Ee(t,a.v)<5?[]:Mh(t,a.v,16).map((r,o,l)=>({v:new D(r.x,r.y,r.z),y:Math.atan2((l[o+1]??a.v).x-r.x,r.z-(l[o+1]??a.v).z)}))}const s=t.bag?Le.loot:t.team===e.attack?"#ffdf9a":"#8fe9ff";this.route.forEach((a,r)=>{if(r%2&&r>1){const o=(this.time*1.6-r*.16)%1,l=this.stage.field("lane",a.v,.16,s,.55*(1-r/18)*(.4+.6*(o<0?o+1:o)),-1,a.y,.42);l.position.y+=.02}})}}const ge=i=>document.getElementById(i),dh=new Map;function js(i,e){dh.get(i)!==e&&(dh.set(i,e),ge(i).innerHTML=e)}const Tf=["Q","E","R","B","D"],nS={Q:"Q",E:"E",R:"R",B:"右鍵",D:"Shift"};let lc=0,co=0,ho=0,uo="",Af,ea=[],cc=0,Rf=-1,ta="";const iS=i=>ge(i).animate([{transform:"translateX(-50%) scale(1.12)"},{transform:"translateX(-50%) scale(1)"}],{duration:220});function sS(i,e,t){const n=i.ps[e],s=Ue[n.a];if(Af!==i||Rf!==n.a){Af=i,Rf=n.a,lc=i.seq,co=ho=cc=0,ea=[],uo="",ta="x",dh.clear(),ge("guide").innerHTML=Tf.map(m=>`<div class="ability" id="key${m}"><b>${nS[m]}</b>${Ft(m.length===1&&"QER".includes(m)?n.a+m:m)}<em></em></div>`).join("");for(const m of["A","B","D","J","F","Q","E","R"]){const M=document.querySelector(`[data-k=${m}]`);M.innerHTML=Ft(m==="A"?"A"+n.a:"QER".includes(m)?n.a+m:m)+"<em></em>"}document.documentElement.style.setProperty("--tone",s.color)}const a=i.r.core,r=i.core,o=n.team===i.attack,l=performance.now(),c=i.phase==="prep",h=i.phase==="play",d=i.reach(n),u=h&&!!d&&Ee(d,n)<i.r.pickup,f=Math.max(0,Math.ceil(i.time)),g=a&&r.st==="live",y=m=>`<i class="pips">${i.ps.filter(M=>M.team===m).map(M=>`<b class="${M.dead?"out":""}" style="--c:${Ue[M.a].color}">${Ft("A"+M.a)}</b>`).join("")}</i>`;js("score",`${a?y(n.team):""}<strong>${i.scores[n.team]}</strong><div>${g?`<time class="urgent live">${Ft("core")}</time>`:`<time class="${h&&f<=10?"urgent":""}">`}${g?"":`${Math.floor(f/60)}:${String(f%60).padStart(2,"0")}</time>`}<span class="${o?"atk":"def"}">${a?(o?"進攻":"防守")+`　第 ${i.leg+1} 回合`:(o?"奪寶":"防守")+`　${i.leg+1}/${i.r.rounds*2}`}</span></div><strong class="foe">${i.scores[1-n.team]}</strong>${a?y(1-n.team):""}`),uo!==i.scores.join()&&(uo&&iS("score"),uo=i.scores.join());for(const m of i.events){if(m.seq<=lc)continue;lc=m.seq;const M=i.ps[m.id],x=Ue[M.a].name,b=M.team!==n.team;m.kind==="kill"&&(l>ho&&(ea=[]),ea.unshift(`<div><span class="${b?"foe":""}">${x}</span><i>${l0(M,m.source)}</i><span class="${b?"":"foe"}">${Ue[i.ps[m.target].a].name}</span></div>`),ea=ea.slice(0,3),ho=l+4200);let R="",E=1;m.kind==="plant"?(R=`核心已安裝於 ${"AB"[r.site]} 區`,E=4):m.kind==="drop"&&!b?(R="核心掉落",E=3):m.kind==="over"&&a&&(R=(r.won===n.team?"拿下回合　":"失去回合　")+r.why,E=5),m.kind==="bank"?(R=b?`敵方交付 +${m.n}`:`${m.id===e?"":x+" "}交付 +${m.n}`,E=3):m.kind==="rare"||m.kind==="loot"?(R=M.team!==i.attack?"":b?`${x} 攜寶逃離`:"",E=2):m.kind==="rotate"&&h&&(R="撤離點轉移",E=1),R&&(E>=cc||l>co)&&(cc=E,co=l+(m.kind==="over"&&a?3600:1700),js("notice",`<span class="${(m.kind==="over"&&a?r.won!==n.team:m.kind==="plant"?!o:b)?"foe":""}">${R}</span>`))}ge("notice").hidden=l>co||!!n.dead,js("feed",l<ho?ea.join(""):"");const _=ad(i,n),p=n.t.mute?"沉默":n.t.air?"擊飛":n.t.jam?"引力干擾":"",v=a&&h&&!n.dead?r.st==="live"&&!o&&Ee(n,r)<2?n.bar?"拆除中":bt?"長按拆除":"長按 F 拆除":r.st==="carry"&&r.by===e?ii(n)>=0?n.bar?"安裝中":bt?"長按安裝核心":"長按 F 安裝核心":"你攜帶核心，前往 A 區或 B 區":r.st==="drop"&&o?"拾回掉落的核心":"":"",S=a?c?o?"進攻方　採買後等待閘門開啟":"防守方　採買並搶先佔位":n.dead?"本回合陣亡　觀戰中":n.t.mute?"沉默":n.t.root?"定身":n.t.seal?"技能封印":n.t.air&&!n.t.rush?"擊飛":h&&t.aim&&!bt?"放開施放　右鍵取消":v:c?o?"奪取寶物，送進金色撤離點":"擋下攜寶者，直到時間結束":h?n.dead?n.dead<0?"本局陣亡　觀戰中":"重返戰場 "+Math.ceil(n.dead):p||(n.bar&&!i.inExit(n)?"回到金圈內":t.aim&&!bt?"放開施放　右鍵取消":u&&!i.r.quick?(o?"拾取寶物":"回收掉落")+(bt?"":"　F"):i.tick%600<0?_.name:""):"攻守互換";if(js("status",S),ge("status").hidden=!S||!ge("notice").hidden,js("recap",n.dead?Lb(i,n):""),js("health",`<div class="who">${s.name}<span>${n.t.safe?"出生保護":n.t.counter?"反擊就緒":n.t.charge?"過載":n.bleed?"流血 "+n.bleed:""}</span></div><div class="hp"><strong>${Math.ceil(n.hp)}</strong><div><i style="width:${100*n.hp/n.max}%"></i><u style="width:${Math.min(100,100*n.shield/n.max)}%"></u></div></div><div class="bag">${a&&r.st==="carry"&&r.by===e?`<b>${Ft("core")}</b>`:""}${a&&n.weapon?`<s title="${Co[n.weapon-1].name}">${Ft("forge"+n.weapon)}</s>`:""}${a&&n.armor?`<em class="plate">${Ft("armor1")}${Math.ceil(n.armor)}</em>`:""}${n.bag?`<b>${Ft("F")}${n.bag}</b>`:""}<span>${n.gold} G</span>${n.mods.map(m=>`<s title="${bs[m].name}">${Ft(bs[m].icon)}</s>`).join("")}</div>`),ge("health").classList.toggle("low",n.hp<n.max*.3),a){const m=c?[n.gold,n.weapon,n.armor,n.load].join():"";ge("draft").hidden=!c,ge("draft").classList.toggle("shop",!0),m!==ta&&(ta=m,c&&(ge("draft").innerHTML=`<h3>採買<small>${n.gold} G</small></h3><div>${Co.map((M,x)=>{const b=hp(n,x),R=x===4?s.skills.Q.name:M.name,E=x===4?`Q 充能　${n.load}／2`:M.text;return`<button data-pick="${x}" class="${b?"done":""}" ${b||n.gold<zo(n,x)?"disabled":""}>${bt?"":`<kbd>${x+1}</kbd>`}${Ft(x===4?n.a+"Q":M.icon)}<b>${R}</b><span>${E}</span><em>${b?"已持有":zo(n,x)+" G"}</em></button>`}).join("")}</div>`,ge("draft").querySelectorAll("[data-pick]").forEach(M=>M.onclick=()=>{t.buy=+M.dataset.pick,kt("buy")})))}else ge("draft").classList.toggle("shop",!1);const w=a?ta:c?n.offer.join()+n.free+n.gold+n.mods.length:"";w!==ta&&(ta=w,ge("draft").hidden=!c,c&&(ge("draft").innerHTML=`<h3>戰術改裝<small>${n.free?"免費挑選一件":n.gold>=i.r.extra?`再加一件 ${i.r.extra} G`:"整備完成"}</small></h3><div>${n.offer.map((m,M)=>m<0?'<button disabled class="done">已裝備</button>':`<button data-pick="${M}" ${n.free||n.gold>=i.r.extra&&n.mods.length<i.r.maxMods?"":"disabled"}>${bt?"":`<kbd>${M+1}</kbd>`}${Ft(bs[m].icon)}<b>${bs[m].name}</b><span>${bs[m].text}</span></button>`).join("")}</div>`,ge("draft").querySelectorAll("[data-pick]").forEach(m=>m.onclick=()=>{t.buy=+m.dataset.pick,kt("pick")}))),document.body.classList.toggle("prep",c),document.body.classList.toggle("core",a),ge("go").hidden=!c||!ge("go").dataset.solo;for(const m of Tf){const M=fo[n.a]-n.orb,x=a&&(m==="R"&&M>0||m==="Q"&&!n.load),b=bt?document.querySelector(`[data-k=${m}]`):ge("key"+m),R=n.cd[m],E=m==="B"?i.r.blockCD:m==="D"?i.r.dodgeCD:s.skills[m].cd,C=x?m==="R"?`${n.orb}/${fo[n.a]}`:"0":R?R<1?R.toFixed(1):String(Math.ceil(R)):a&&m==="Q"?"×"+n.load:"";b.dataset.v!==C&&(!C&&b.dataset.v&&(b.animate([{boxShadow:`0 0 0 3px ${s.color}`},{boxShadow:"0 0 0 14px transparent"}],{duration:420}),"QER".includes(m)&&h&&kt("ready",m==="R"?1:.6)),b.dataset.v=C,b.classList.toggle("cool",!!R||x),b.classList.toggle("tally",a&&(m==="Q"||m==="R")&&!R),b.querySelector("em").textContent=C),b.style.setProperty("--cd",String(a&&m==="R"?Math.min(1,n.orb/fo[n.a]):1-Math.min(1,R/(a&&m==="E"?40:a&&m==="Q"?1:E)))),b.classList.toggle("armed",t.aim===m),b.classList.toggle("lock",!!n.t.mute||!!n.t.seal&&m!=="B")}ge("cancel").hidden=!(bt&&t.aim),ge("help").hidden=bt||c||!!document.pointerLockElement||!!n.dead||!t.active,document.querySelector("[data-k=F]").hidden=a?!v||r.st==="carry"&&ii(n)<0||r.st==="drop":!u||i.r.quick||!!n.dead}function x0(i,e){return Bf(i,e,!1)}bt&&document.body.classList.add("touch");const od=document.createElement("div");od.style.cssText="position:fixed;visibility:hidden;padding-left:env(safe-area-inset-left,0px)";document.body.append(od);const _0=()=>document.documentElement.style.setProperty("--safe-l",getComputedStyle(od).paddingLeft);_0();addEventListener("resize",_0);const ld=ge("world"),Wt=ge("panel"),cn={...zs};let An=Number(localStorage.yhHero??0)%Ue.length||0,Oe=new Ca({...zs,bots:0,size:1},[An]),dn=0,un=!0,nn="",vn,Us=!1,er="",aa=0,uh=performance.now(),tr=!1,hc=0,dc=uh,Cf=0;if(!document.createElement("canvas").getContext("webgl2"))throw ge("loading").textContent="這個瀏覽器無法顯示 3D。請開啟硬體加速，或改用新版 Chrome、Safari、Edge。",new Error("WebGL2 unavailable");const ft=new tS(ld,ge("overlay")),Ut=new Y2(ld,gl),Pf=new Map,aS=["maps/urban_arena","props/props","agents/"+An,`agents/${An}_fp`],v0=new Set([An]);async function br(i,e){const t=[...new Set(i)];await Promise.allSettled([...t.flatMap(n=>[ft.manager.get("agents/"+n),ft.manager.get(`agents/${n}_fp`)]),...e?[ft.field(e)]:[]]),t.forEach(n=>v0.add(n))}async function rS(){await br([],"forge"),un&&ft.field("arena");for(const i of Ue)un&&await br([i.id])}for(const i of["solo","net","preview"])ge(i).disabled=!0;let oS=0;Promise.allSettled(aS.map(i=>ft.manager.get(i).finally(()=>{document.querySelector("progress").value=++oS}))).then(async()=>{ge("loading").textContent="編譯特效",await ft.warm([An]);for(const i of["solo","net","preview"])ge(i).disabled=!1;ge("boot").style.opacity="0",setTimeout(()=>ge("boot").hidden=!0,420),rS(),ft.manager.missing.length&&(ge("hint").textContent="缺少資產："+ft.manager.missing.join("、")+"，以洋紅線框標示。")});addEventListener("pointerdown",()=>{try{wr()}catch{}});document.addEventListener("click",i=>{var e,t;(t=(e=i.target)==null?void 0:e.closest)!=null&&t.call(e,"button")&&kt("ui",.6)});const lS=["三段連斬疊加流血，鎖定殘血目標一口氣收割。","全場最厚的盾。第三擊與山崩無法格擋，專門破陣。","遠距重弩一箭定生死，爆頭加成最高。適合佔高台架點。","擲出帶弧度的熔岩巨礫，用岩牆改變地形。","鐘波逼退敵人，鎖鏈與黑洞控制撤離點。","高速光輪持續輸出，王旗與聖域守住隊友。","血越少打越痛的重錘手。躍進人堆，把腳下變成火海。","放鷹找人，用羽幕切斷視線，閃避後還能再加速。","長戟距離最長的近戰。以浪推人，突進命中可回血。","閃光替隊友開路，護盾撐住第一波交火，自己不會被致盲。","布下看不見的符陣，瞬移換位，把整個區域的技能封住。","落單時更強。衝鋒撞開缺口，狼群會繞過轉角追人。","擲槍精準而沉重。藤網封路，隱身轉點，樹根能穿牆。"],cS=[["十字鞭斬，引爆流血並回血","牆面彈射的旋環，越彈越痛","兩道巨型月牙劍氣"],["環身劍陣，反射所有飛行物","推倒一路敵人與岩牆","前後墜落巨劍，擊飛敵人"],["架設自動弩塔","投擲延時爆桶","三連貫穿巨矢"],["隆起岩牆阻擋去路與視線","沿地形滾動的火球，留下火徑","萬釘反覆穿刺地面"],["鎖鏈天網拉住區域內敵人","三響鐘波，末響沉默","持續吸引後內爆"],["隨身王旗，治療並強化隊友","聖域緩速並推開入侵者","吸收傷害後一次返還"],["火環向外擴散，原地留下火海","躍起後重砸落點，震退四周","火柱沿十字方向連續噴發"],["靈鷹直飛，標記途中的敵人","羽幕遮蔽視線九秒半","雁群俯衝指定區域，減速並標記"],["貼地浪刃推開敵人","持戟突進，命中可回血","巨浪向前推進，擊飛沿途敵人"],["光球炸開，看見的人會被致盲","為身邊隊友加上 60 點護盾","日柱緩慢追蹤最近的敵人"],["隱形符陣，踩中會定身並現形","瞬移到準星落點","結界內的敵人無法使用技能"],["隨狼影衝鋒，撞飛第一名敵人","強化隊友，減速附近敵人","三匹靈狼自動追獵，會繞過轉角"],["藤網緩速並持續刺傷","隱身六秒，攻擊或受傷會現形","樹根沿直線竄出，可穿牆"]];function M0(i){An=i,localStorage.yhHero=i,ft.preview=0,Oe=new Ca({...cn,bots:0,size:1},[i]);const e=Ue[i];br([i]).then(()=>ft.pre(i)),ge("heroes").innerHTML=Ue.map(t=>`<button style="--c:${t.color}" class="${i===t.id?"active":""}" aria-pressed="${i===t.id}">${Ft("A"+t.id)}${t.name}<small>${t.role}</small></button>`).join(""),[...ge("heroes").children].forEach((t,n)=>t.onclick=()=>M0(n)),document.documentElement.style.setProperty("--tone",e.color),ge("title").innerHTML=`${e.name}<span>${e.weapon}　${e.hp} 生命</span>`,ge("info").textContent=lS[i],ge("kit").innerHTML=["Q","E","R"].map((t,n)=>`<li>${Ft(i+t)}<b>${t}</b><div>${e.skills[t].name}<span>${cS[i][n]}</span></div></li>`).join("")}M0(An);ge("preview").onclick=()=>{wr(),un&&(ft.preview=2.4,kt("ult_"+An),setTimeout(()=>un&&kt(`cast_${An}R`),Ue[An].skills.R.wind*1e3))};const Qo=ge("size"),Zo=ge("mode"),y0=ge("ai"),Fn=X0();let ys=-1;const Ao={rounds:3,duration:120,prep:8,respawn:4,gold:200,quick:!0,...(()=>{try{return JSON.parse(localStorage.yhCustom??"{}")}catch{return{}}})()};function ml(){const i=Zo.value,e=+Qo.value,t=i==="core4"||i==="core6";if(Object.assign(cn,zs,t?{...If,...Lf[i]}:i==="quick"?B0:i==="custom"?Ao:{},{std:i!=="custom",size:e,bots:e*2-1,ai:+y0.value}),ge("custom").hidden=t,t){ge("hint").textContent=`安裝或拆除核心。每 ${cn.swap} 回合換邊，先拿 ${cn.win} 勝。${_a[cn.ai].note}。`;return}ge("hint").textContent=`${cn.rounds*2} 局，每局 ${cn.duration} 秒，最長約 ${Math.ceil(cn.rounds*2*(cn.duration+cn.prep+cn.break)/60)} 分鐘。${_a[cn.ai].note}。${cn.std?"":"自訂賽制不計積分。"}`}Zo.onchange=()=>{Zo.value==="classic"&&+Qo.value<3&&(Qo.value="3"),ml()};Qo.onchange=y0.onchange=ml;ml();function b0(){const i=[["duration","每局時間",30,600,10,n=>n<60?n+" 秒":Lo(n)],["rounds","回合數",1,15,1,n=>`${n} 回合（${n*2} 局）`],["prep","備戰時間",3,60,1,n=>n+" 秒"],["respawn","復活時間",1,30,1,n=>n+" 秒"],["gold","起始金幣",0,2e3,50,n=>n+" G"]],e={...Ao};ts("custom","時間與回合",i.map(([n,s,a,r,o,l])=>`<label>${s}<output id="o${n}">${l(+e[n])}</output><input type="range" id="c${n}" min="${a}" max="${r}" step="${o}" value="${+e[n]}"></label>`).join("")+`<label>攻方陣亡<select id="cquick"><option value="1">可復活</option><option value="0" ${e.quick?"":"selected"}>每局一條命</option></select></label><p id="len"></p><button class="primary" id="use">套用自訂</button>`);const t=()=>ge("len").textContent=`一回合是雙方各攻守一次。全場最長約 ${Math.ceil(e.rounds*2*(e.duration+e.prep+4)/60)} 分鐘。`;t();for(const[n,,,,,s]of i)ge("c"+n).oninput=a=>{Object.assign(e,{[n]:+a.target.value}),ge("o"+n).textContent=s(+e[n]),t()};ge("cquick").onchange=n=>e.quick=n.target.value==="1",ge("use").onclick=()=>{Object.assign(Ao,e),localStorage.yhCustom=JSON.stringify(Ao),Zo.value="custom",ml(),Ra()}}ge("custom").onclick=b0;function hS(i=0){ts("career","生涯",um(Fn,i)),Wt.classList.add("large"),fm(Wt,Fn,S0,i)}ge("career").onclick=()=>hS();function S0(i){wr();const e=cr[i],t=Array.from({length:e.size*2},(n,s)=>{var a,r;return s===0?An:(s%2?(a=e.foes)==null?void 0:a[(s-1)/2]:(r=e.allies)==null?void 0:r[s/2-1])??-1});Er(new Ca({...j0(e),seed:Math.floor(Math.random()*1e6)},t,1),void 0,i)}function w0(){var i,e;if(!bt&&!document.pointerLockElement)try{(e=(i=ld.requestPointerLock())==null?void 0:i.catch)==null||e.call(i,()=>{})}catch{}}function Ra(){Wt.close();const i=nn;nn="",Ut.active=!un&&!Us,Ut.reset(),Ut.active&&i!=="Tab"&&w0()}Wt.oncancel=i=>{i.preventDefault(),!Us&&nn!=="waiting"&&Ra()};function ts(i,e,t,n=!0){var s;nn=i,Ut.reset(),Ut.active=!1,(s=document.exitPointerLock)==null||s.call(document),Wt.classList.remove("large"),Wt.scrollTop=0,Wt.innerHTML=`<h2>${e}</h2>${t}${n?'<button id="close">返回</button>':""}`,n&&(ge("close").onclick=Ra),Wt.open||Wt.showModal()}const ha='<button onclick="location.reload()">回到大廳</button>';function E0(i,e,t=""){ts(i,e,`<label>畫質<select id="sq">${["流暢","均衡","精緻"].map((s,a)=>`<option value="${a}" ${g0()===a?"selected":""}>${s}</option>`).join("")}</select></label><label>視角靈敏度<input id="ss" type="range" min="0.3" max="2.5" step="0.05" value="${Ut.sens}"></label><label>鏡頭晃動<input id="sm" type="range" min="0" max="1.2" step="0.1" value="${ft.kin.amount}"></label><label>輔助瞄準<select id="sa">${["關閉","標準","強力"].map((s,a)=>`<option value="${a}" ${Ut.assist===a?"selected":""}>${s}</option>`).join("")}</select></label>
<dl>${bt?"<dt>左側</dt><dd>拖曳移動，推到底收武衝刺</dd><dt>右側</dt><dd>拖曳轉向；按住技能可拖曳瞄準，移到取消圈放棄</dd>":"<dt>WASD　滑鼠</dt><dd>移動與瞄準，反向鍵急停</dd><dt>左鍵　右鍵</dt><dd>普攻　格擋金光攻擊</dd><dt>空白　Shift</dt><dd>跳躍　閃避</dd><dt>Q　E　R</dt><dd>按住預覽落點，放開施放，右鍵取消</dd><dt>F　Tab</dt><dd>拾取，核心死鬥中長按安裝或拆除　戰況</dd><dt>1 至 5</dt><dd>採買階段購買裝備</dd>"}</dl><button id="fps">${tr?"隱藏":"顯示"}幀率</button><button id="snd">音效開關</button>${t}`),ge("sq").onchange=s=>{localStorage.yhQuality=s.target.value,ft.resize()},ge("ss").oninput=s=>localStorage.yhSens=Ut.sens=+s.target.value,ge("sm").oninput=s=>localStorage.yhMotion=ft.kin.amount=+s.target.value,ge("sa").onchange=s=>{Ut.assist=+s.target.value,localStorage.yhAim=Ut.assist},ge("fps").onclick=()=>{tr=!tr,ge("perf").textContent="",ge("fps").textContent=(tr?"隱藏":"顯示")+"幀率"},ge("snd").onclick=()=>ge("snd").textContent=D2()?"開啟音效":"關閉音效"}function gl(i,e=!0){if(!(Us||nn==="waiting")){if(i==="Tab"){if(un)return;e&&!nn?(nn="Tab",Wt.classList.add("large"),Wt.innerHTML=x0(Oe,dn),Wt.show()):nn==="Tab"&&(!e||bt)&&Ra();return}if(nn===i||nn&&i==="Escape")return Ra();i==="F3"?un&&b0():i==="Escape"&&!un&&E0(i,vn?"選單":"暫停",ha)}}ge("options").onclick=()=>E0("options","設定");Wt.addEventListener("click",()=>{nn==="Tab"&&Ra()});ge("board").onclick=()=>gl("Tab",nn!=="Tab");ge("menu").onclick=()=>gl("Escape");document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&Ut.active&&!nn&&!Us&&!bt&&gl("Escape")});addEventListener("keydown",i=>{const e=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(i.code);if(e>=0&&!un&&Oe.r.core&&Oe.phase==="prep"){Ut.buy=e,kt("buy");return}e>=0&&!un&&Oe.phase==="prep"&&Oe.ps[dn].offer[e]>=0&&(Ut.buy=e,kt("pick"))});ge("go").onclick=()=>{!vn&&Oe.phase==="prep"&&(Oe.time=Math.min(Oe.time,Oe.r.core?1:0))};async function Er(i,e,t=-1){const n=i.ps.map(s=>s.a);!e&&n.some(s=>!v0.has(s))?(Wt.open&&Wt.close(),ge("boot").hidden=!1,ge("boot").style.opacity="1",ge("loading").textContent="載入特務",await br(n,i.r.map),await ft.warm([i.ps[0].a]),ge("boot").style.opacity="0",setTimeout(()=>ge("boot").hidden=!0,300)):br(n,i.r.map),Do(i.r.map),ft.field(i.r.map),ys=t,ft.preview=0,Oe=i,vn=e,er="",Us=!1,aa=0,ft.fb.reset(),ft.fb.seq=Oe.seq,ft.prev.clear(),ge("go").dataset.solo=e?"":"yes",dn=(e==null?void 0:e.id)??0,un=!1,document.body.classList.add("playing"),ge("lobby").hidden=!0,ge("hud").hidden=!1,nn="",Wt.open&&Wt.close(),Ut.active=!0,Ut.reset(),T0(),w0()}function T0(){const i=Oe.ps[dn];Ut.yaw=Oe.r.core?i.yaw:i.team?Math.PI:0,Ut.pitch=0,ft.kin.reset(i)}ge("solo").onclick=()=>{var i,e;wr(),bt&&((e=(i=document.documentElement).requestFullscreen)==null||e.call(i).then(()=>{var t,n;return(n=(t=screen.orientation).lock)==null?void 0:n.call(t,"landscape")}).catch(()=>{})),Er(new Ca({...cn,seed:Math.floor(Math.random()*1e6)},[An]))};ge("net").onclick=()=>{ts("net","多人房",'<p>留空建立新房，或輸入七碼房號加入。</p><input placeholder="房號" aria-label="房號" maxlength="7" id="code"><button id="connect" class="primary">連線</button>'),ge("connect").onclick=async()=>{wr();try{const i=await fetch("./firebase.json",{cache:"no-store"}).then(n=>n.json());if(!i.databaseURL||!i.apiKey||!i.projectId)throw Error("多人房設定載入失敗");const e=ge("code").value.trim().toUpperCase();ts("waiting","連線中",ha,!1);const{connect:t}=await Ro(async()=>{const{connect:n}=await import("./room-DE12x1u-.js");return{connect:n}},__vite__mapDeps([0,1]),import.meta.url);await t(i,e,An,{...cn},(n,s,a)=>{ts("waiting",n,s?'<p>空位由 AI 補上。</p><button id="launch" class="primary">開始對戰</button>'+ha:"<p>等待房主開始。</p>"+ha,!1),s&&(ge("launch").onclick=a)},n=>Er(n.game,n),{name:Fn.name,rating:Fn.rating})}catch(i){ts("error","連線失敗",'<p id="err"></p>'+ha);const e=String(i);ge("err").textContent=/admin-restricted-operation|ADMIN_ONLY_OPERATION|operation-not-allowed|configuration-not-found/.test(e)?"Firebase 尚未開放匿名登入。":/permission.denied/i.test(e)?"資料庫未授權此房間，請檢查 rooms 規則。":e.replace(/^Error: /,"")}}};function dS(i){const e=Oe.ps[dn],t=ft.kin;ft.fpv&&t.landed&&xa("land",.4+t.landed*.9),ft.fpv&&t.step!==Cf&&(Cf=t.step,e.ground&&!e.dead&&xa("step_"+Ud(e.x,e.z,e.y),Math.min(1,.45+Math.hypot(e.vx,e.vz)*.055)));for(const n of Oe.ps){if(n===e||n.dead||!n.ground)continue;const s=Math.hypot(n.vx,n.vz);if(s<3)continue;const a=(Pf.get(n.id)??0)+s*i/1.67;if(Pf.set(n.id,a%1),a>=1){const r=xt(e,n);r<30&&xa("step_"+Ud(n.x,n.z,n.y),(1-r/30)**1.4*(n.team===e.team?.4:1.25)*(n.a===7?.45:1),Math.sin(On(mt(e,n)-ft.yaw)),r)}}}async function uS(i){const e=t=>{const n=document.getElementById("sync");n&&(n.textContent=t)};if(!(!Oe.r.std&&!Fn.name))try{const t=await Ro(()=>import("./cloud-BqNGW4aO.js").then(a=>a.e),[],import.meta.url),n=await t.online(),s=[];Oe.r.std&&i&&s.push(t.countHeroes(Oe,n)),Fn.name&&s.push(t.publish(Fn,n)),await Promise.all(s),e(Fn.name?"已同步排名":"填寫暱稱可加入排名")}catch(t){const{explain:n}=await Ro(async()=>{const{explain:s}=await import("./cloud-BqNGW4aO.js").then(a=>a.e);return{explain:s}},[],import.meta.url);e("未同步："+n(t))}}function fS(){Us=!0;const i=Oe.ps[dn].team,e=Oe.scores[i]-Oe.scores[1-i],t=cr[ys],n=K0(Fn,Oe,dn,{mode:t?"關卡":Oe.r.core?`核心死鬥 ${Oe.r.win} 勝`:Oe.r.std?Oe.r.quick?"快速賽":"經典賽":"自訂",ranked:Oe.r.std,online:!!vn,rivals:(vn==null?void 0:vn.rivals)??[]});let s=!1;if(t){const a=Of(t,Oe,dn).stars;Fn.stages[ys]=Math.max(Fn.stages[ys]??0,a),s=a>0&&!!cr[ys+1]}kf(Fn),ts("end",`${t?t.name+"　":""}${e===0?"平手":e>0?"勝利":"落敗"}`,`${im(Oe,dn,n,Fn,t)}<div class="foot">${vn?"":`<button class="primary" id="again">${t&&!s?"再試一次":t?"下一關":"再來一場"}</button>`}${ha}</div>`,!1),Wt.classList.add("large"),Vf(Wt),vn||(ge("again").onclick=()=>t?S0(s?ys+1:ys):Er(new Ca({...cn,seed:Math.floor(Math.random()*1e6)},[An]))),uS(!vn||vn.host)}function A0(i){requestAnimationFrame(A0);const e=Math.min(.1,(i-uh)/1e3);uh=i,hc++,i-dc>700&&(tr&&(ge("perf").textContent=Math.round(1e3*hc/(i-dc))+" FPS"),hc=0,dc=i);const t=Oe.ps[dn],n=!un&&!Us,s=!vn&&(nn&&nn!=="Tab"||bt&&innerHeight>innerWidth);if(I2(un,n&&Oe.phase==="play"?Math.min(1,(Oe.time<25?.6:.15)+(t.bag||Oe.core.st==="live"?.4:0)+(t.t.combat?.25:0)):0),n&&!s){aa+=e*(!vn&&ft.fb.slow>0?.32:1);const a=1/Oe.r.hz;let r=0;for(;aa>=a&&Oe.phase!=="end"&&r++<8;){ft.snap(Oe);const o=Ut.read(Oe,dn);vn?vn.step(o):Oe.step({0:o}),aa-=a}r>=8&&(aa=0),nn==="Tab"&&Oe.tick%15===0&&(Wt.innerHTML=x0(Oe,dn)),er!==Oe.phase&&(er=Oe.phase,er==="prep"&&(T0(),Ut.reset(),ft.fb.shocks=[]),er==="end"&&fS()),(Oe.phase==="play"||Oe.r.core&&Oe.phase==="prep")&&dS(e)}un||sS(Oe,dn,Ut),ft.draw(Oe,dn,Ut,s&&!un?1e-4:e,un,Math.min(1,aa*Oe.r.hz))}requestAnimationFrame(A0);Object.assign(window,{__yh:{get g(){return Oe},get id(){return dn},set id(i){dn=i},ctl:Ut,view:ft,begin:Er,Game:Ca,rules:zs,coreRules:If,formats:Lf,tap:To,bounce:R2}});export{Ca as G,Ue as a,gS as b,Q0 as c,Po as d,fh as e,mS as h,Fd as m,Io as o,zd as p,zs as r,Do as u};
