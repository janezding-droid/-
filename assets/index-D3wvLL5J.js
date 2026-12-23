const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./room-ByAdqoqm.js","./cloud-KMYtKizx.js"])))=>i.map(i=>d[i]);
var Hp=Object.defineProperty;var Gp=(i,e,t)=>e in i?Hp(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var O=(i,e,t)=>Gp(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Vp="modulepreload",Wp=function(i,e){return new URL(i,e).href},td={},uo=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let a=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=a(t.map(h=>{if(h=Wp(h,n),h in td)return;td[h]=!0;const u=h.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!n)for(let y=o.length-1;y>=0;y--){const m=o[y];if(m.href===h&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const _=document.createElement("link");if(_.rel=u?"stylesheet":Vp,u||(_.as="script"),_.crossOrigin="",_.href=h,c&&_.setAttribute("nonce",c),document.head.appendChild(_),u)return new Promise((y,m)=>{_.addEventListener("load",y),_.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},Xp="右鋭 鑫鎧 衛亭 城礫 釋弘 雨槐 炳漢 雁序 彥帛 盟煦 官儀 勇智 凱輒".split(" "),$p=[["突擊",240,7.5,"弑王徽記","騎士長劍",45,3.3,"深紅噬魂長鞭","血齒旋風環","血色連斬劍氣",7,8,40,.7,55,40,155,"#ff4768"],["先鋒",290,5.8,"禦守胸甲","鐵鏈流星錘",38,3.8,"永恆護衛劍陣","鐵壁山崩","破城星墜",10,8,45,.8,0,52,115,"#ffc459"],["哨衛",220,6.6,"荊棘戰甲","十字重弩砲",40,18,"鋼鐵弩砲陣","連環攻城炸藥桶","屠龍攻城巨弩",10,8,45,.7,16,65,150,"#52d8ff"],["築防",300,6.4,"不動心印","擲石機巨礫",42,12,"亡者地窟刺陣","熔岩隕石砲","鐵處女萬釘陣",9,8,45,.8,55,65,125,"#ff7932"],["控場",220,6.7,"領域卷軸","回聲鐘槌",38,17,"審判天鎖","鎮魂喪鐘","虛空黑洞",8,9,50,.9,45,65,140,"#ad77ff"],["支援",210,7,"戰地草藥","曦光聖輪",36,21,"不屈王旗","裁決聖域","永劫靜滯儀",9,9,45,.7,0,0,0,"#47fac5"]],Nn=(i,e,t,n=!0)=>({gap:i,wind:e,damage:t,block:n}),cn=[{chain:[Nn(.36,.13,25),Nn(.36,.13,25),Nn(.6,.22,44)],range:3.5,speed:0,r:0,recoil:.35,sound:"blade"},{chain:[Nn(.64,.22,23),Nn(.64,.22,23),Nn(1,.36,42,!1)],range:4,speed:0,r:0,recoil:.6,sound:"mace"},{chain:[Nn(1.1,.03,60)],range:75,speed:88,r:.14,recoil:1,sound:"crossbow"},{chain:[Nn(.92,.14,52)],range:48,speed:46,r:.36,recoil:.8,sound:"boulder"},{chain:[Nn(.46,.05,22),Nn(.46,.05,22),Nn(.62,.12,34)],range:32,speed:40,r:.42,recoil:.4,sound:"bell"},{chain:[Nn(.27,.03,14)],range:38,speed:56,r:.24,recoil:.22,sound:"halo"}],ms={"2E":24,"3R":24,"4Q":26,"4R":28,"5E":22,"5R":20},Zs={"1Q":3.4,"2Q":.8,"2E":4,"3R":5.4,"4Q":4.2,"4R":6.2,"5Q":6,"5E":5.4,"5R":5.4},Be=Xp.map((i,e)=>{const[t,n,s,r,a,,,o,l,c,h,u,d,p,_,y,m,f]=$p[e]??["預留",220,5,"待定","制式弩",38,16,"Q","E","R",8,9,45,.7,45,55,120,"#8995ab"],x=(v,M,g,S,R=.4)=>({name:v,cd:M,damage:g,blockable:S,wind:R}),E=cn[e]??cn[2],b=E.chain.reduce((v,M)=>v+M.gap,0);return{name:i,id:e,role:t,hp:n,speed:s,passive:r,color:f,range:E.range,weapon:a,dps:Math.round(E.chain.reduce((v,M)=>v+M.damage,0)/b),enabled:e<6,skills:{Q:x(o,h,_,![1,5].includes(e)),E:x(l,u,y,![2,5].includes(e)),R:x(c,d,m,e===0||e===2,p)}}}),cr={hz:60,rounds:5,duration:110,prep:8,break:4,size:3,bots:5,gold:0,respawn:4,increment:3,ttk:1,lootEvery:7,firstLoot:7,maxLoot:12,tiers:[100,200,350],weights:[.58,.88],rotate:30,extract:2.6,radius:3,decay:.22,pickup:2.1,magnet:1.5,med:70,medEvery:14,buffer:.18,quick:!1,ai:1,std:!1,attackRevive:5,suddenDeath:18,protection:2,bounty:50,salvage:40,extra:250,maxMods:6,block:.5,blockCD:2.8,counter:1,dodge:.2,dodgeSpeed:17,dodgeCD:3.2,chargePerDamage:.025,seed:1663,snapshotHz:12,goal:0,recoverDrops:!0,gravity:21,jump:7.4,sprint:1.18,combat:2.4,head:1.4},qp={rounds:3,duration:85,prep:7,gold:200,size:2,quick:!0},Yp=(i,e=cr)=>e.respawn+Math.max(0,i-1)*e.increment,Gr=[{name:"新手",sway:.15,react:.85,turn:4.2,duty:.45,block:.02,dodge:.02,lead:.3,skill:7,cover:0,note:"反應慢、常射偏，適合熟悉操作"},{name:"標準",sway:.092,react:.5,turn:6.5,duty:.68,block:.05,dodge:.08,lead:.6,skill:3.5,cover:.5,note:"會配合技能與掩體，仍會失誤"},{name:"高手",sway:.068,react:.38,turn:8,duty:.8,block:.09,dodge:.16,lead:.8,skill:1.8,cover:1,note:"走位積極、會留大招，但打得贏"}],Gc=()=>({g:0,w:0,l:0,k:0,d:0,as:0,dmg:0,tk:0,heal:0,sc:0,shot:0,hit:0,head:0,par:0,stop:0,loot:0,save:0,mvp:0,best:0,t:0}),nd=()=>({name:"",rating:1e3,peak:1e3,xp:0,all:Gc(),heroes:{},stages:[],log:[],ranked:0,ts:0}),Qu="yhProfile";function Kp(){try{const i=JSON.parse(localStorage.getItem(Qu)??"null");if(i&&typeof i=="object")return{...nd(),...i,all:{...Gc(),...i.all}}}catch{}return nd()}function ju(i){try{localStorage.setItem(Qu,JSON.stringify(i))}catch{}}const Vr=i=>{let e=1,t=300;for(;i>=t&&e<100;)i-=t,e++,t=300+(e-1)*60;return{n:e,xp:i,need:t}},ef=[["青銅",0],["白銀",900],["黃金",1050],["白金",1200],["鑽石",1350],["菁英",1500],["城主",1700]],Vc=i=>[...ef].reverse().find(e=>i>=e[1])[0],er=(i,e)=>e?i/e:0,Zp=(i,e,t=!1)=>{const n=i.st,s=Math.round;return{g:1,w:e>.5?1:0,l:e<.5?1:0,k:i.kills,d:n.deaths,as:n.assist,dmg:s(n.dmg),tk:s(n.taken),heal:s(n.heal),sc:i.score,shot:n.shot,hit:Math.min(n.hit,n.shot),head:Math.min(n.head,n.hit),par:n.parry,stop:n.stop,loot:n.loot,save:n.save,mvp:t?1:0,best:n.best,t:s(n.time)}};function id(i,e){const t={...i};for(const n of Object.keys(e))t[n]=n==="best"?Math.max(t[n]??0,e[n]):(t[n]??0)+e[n];return t}function us(i,e){const t=Math.max(.5,i.st.time/60),n=Math.max(1,e.legs.length/2),s=a=>Math.min(1.4,a),r=20*s(i.st.dmg/t/260)+17*s(i.kills/t/.85)+24*s(i.score/n/520)+12*s((i.st.assist+i.st.heal/220)/t/.7)+10*s((i.st.stop+i.st.save+i.st.parry*.4)/n/1.6)+17*s(1.5/(.6+i.st.deaths/t));return Math.max(1,Math.min(100,Math.round(100*(1-Math.exp(-r/118)))))}const tf=i=>i.ps.reduce((e,t)=>us(t,i)>us(e,i)?t:e),tr=["火力","精準","生存","奪寶","防守","團隊"];function fo(i){const e=Math.max(1,i.t/60),t=i.g,n=t/(t+4),s=(r,a,o=1.35)=>{const l=100/(1+Math.exp(-o*Math.log(Math.max(.05,r/a))));return Math.round(Math.max(1,Math.min(99,50+(l-50)*n)))};return t?[s(i.dmg/e+i.k/e*90,330),s(er(i.hit,i.shot)*(1+er(i.head,Math.max(1,i.hit))*.8),.33,2),s(1/(.25+i.d/e),.98,1.8),s(i.sc/t,700),s((i.stop*1.4+i.save+i.par*.5)/e,.62),s((i.as+i.heal/160)/e,.75)]:tr.map(()=>50)}const po=i=>Math.round(i.reduce((e,t)=>e+t,0)/i.length),Jp=[800,1100,1400];function Qp(i,e,t,n,s){const r=n.length?n.reduce((c,h)=>c+h,0)/n.length:Jp[t],a=1/(1+10**((r-i.rating)/400)),o=i.ranked<10?48:28,l=o*(e-a)+(e===1?Math.max(0,(s-55)/12):e===0?Math.max(0,(s-60)/10):0);return Math.round(Math.max(e===1?1:-o,l))}function jp(i,e,t,n){const s=e.ps[t],r=e.scores[s.team]-e.scores[1-s.team],a=r>0?1:r<0?0:.5,o=us(s,e),l=tf(e).id===t,c=fo(i.all),h=Vr(i.xp).n,u=n.ranked?Qp(i,a,e.r.ai,n.rivals,o):0,d=Math.round((60+o*1.2+(a===1?60:a?25:0)+(l?25:0))*[.7,1,1.35][e.r.ai]*Math.min(1.5,Math.max(.3,s.st.time/240))),p=Zp(s,a,l);return i.all=id(i.all,p),i.heroes[s.a]=id(i.heroes[s.a]??Gc(),p),i.rating=Math.max(100,i.rating+u),i.peak=Math.max(i.peak,i.rating),i.xp+=d,n.ranked&&i.ranked++,i.ts=Date.now(),i.log.unshift({at:i.ts,hero:s.a,win:a,mode:n.mode,size:e.r.size,ai:e.r.ai,s:[e.scores[s.team],e.scores[1-s.team]],k:p.k,d:p.d,as:p.as,dmg:p.dmg,sc:p.sc,acc:Math.round(100*er(p.hit,p.shot)),grade:o,dr:u,online:n.online}),i.log=i.log.slice(0,30),{win:a,grade:o,dr:u,xp:d,mvp:l,before:c,after:fo(i.all),up:Vr(i.xp).n>h}}function KS(i){var n;const e={},t=i.scores[0]===i.scores[1]?-1:i.scores[0]>i.scores[1]?0:1;if(t<0)return e;for(const s of i.ps){const r=e[n=s.a]??(e[n]={g:0,w:0,k:0,d:0,s:0,m:0});r.g++,r.w+=s.team===t?1:0,r.k+=s.kills,r.d+=s.st.deaths,r.s+=s.score,r.m+=Math.round(s.st.dmg)}return e}Be.slice(0,6).map(i=>i.name);const em=i=>i.replace(/[\u0000-\u001f<>&"'`]/g,"").trim().slice(0,12),Wr=i=>String(i??"").replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),Qi=i=>({text:`擊倒 ${i} 名敵人`,ok:(e,t)=>e.ps[t].kills>=i}),Pi=i=>({text:`親手交付 ${i} 分`,ok:(e,t)=>e.ps[t].score>=i}),tm=i=>({text:`彈反 ${i} 次`,ok:(e,t)=>e.ps[t].st.parry>=i}),sd=i=>({text:`陣亡不超過 ${i} 次`,ok:(e,t)=>e.ps[t].st.deaths<=i}),Qo=i=>({text:`領先 ${i} 分以上`,ok:(e,t)=>e.scores[e.ps[t].team]-e.scores[1-e.ps[t].team]>=i}),ma=i=>({text:`單場評分 ${i}`,ok:(e,t)=>us(e.ps[t],e)>=i}),rd=i=>({text:`攔下 ${i} 名攜寶者`,ok:(e,t)=>e.ps[t].st.stop>=i}),ad=i=>({text:`助攻 ${i} 次`,ok:(e,t)=>e.ps[t].st.assist>=i}),nm=i=>({text:`連續擊倒 ${i} 人`,ok:(e,t)=>e.ps[t].st.best>=i}),Xr=[{name:"初入英昊城",brief:"一對一，熟悉奪寶與交付。",size:1,ai:0,rounds:1,duration:90,foes:[3],goals:[Pi(200),sd(2)]},{name:"夜市搭檔",brief:"和隊友在巷弄間推進。",size:2,ai:0,rounds:1,duration:100,goals:[Qi(2),Pi(300)]},{name:"金光一瞬",brief:"敵方都是近戰，看準金光彈反。",size:2,ai:0,rounds:1,duration:100,foes:[0,1],goals:[tm(3),Qi(3)]},{name:"東廊狙擊線",brief:"重弩守住高台，善用掩體接近。",size:2,ai:1,rounds:1,duration:110,foes:[2,4],goals:[Qi(3),sd(3)]},{name:"攜寶者獵場",brief:"撤離點頻繁轉移，盯緊攜寶的敵人。",size:3,ai:1,rounds:1,duration:110,rule:{rotate:16},goals:[rd(2),Qo(300)]},{name:"中庭爭奪",brief:"完整四局，考驗攻守輪替。",size:3,ai:1,rounds:2,duration:100,goals:[Pi(900),ma(55)]},{name:"輕功試煉",brief:"低重力，高台與屋頂任你飛躍。",size:3,ai:1,rounds:1,duration:110,rule:{gravity:12},goals:[Qi(5),Pi(600)]},{name:"孤身對決",brief:"一對一連打四局，沒有隊友掩護。",size:1,ai:1,rounds:2,duration:90,goals:[Qi(4),Pi(700)]},{name:"金庫大開",brief:"寶物滿地，比誰搬得快。",size:4,ai:1,rounds:1,duration:110,rule:{lootEvery:3,firstLoot:11,maxLoot:13},goals:[Pi(1500),Qo(800)]},{name:"雙塔夾擊",brief:"高手登場，先找掩體再出手。",size:2,ai:2,rounds:1,duration:110,foes:[2,5],goals:[Qi(3),ma(55)]},{name:"鐵壁方陣",brief:"敵方重裝齊聚，靠控場撕開缺口。",size:3,ai:2,rounds:1,duration:120,foes:[1,3,5],goals:[ad(3),rd(2)]},{name:"疾風殘局",brief:"每局只有 60 秒。",size:3,ai:2,rounds:2,duration:60,goals:[Pi(700),nm(3)]},{name:"五人會戰",brief:"首次五對五，團隊勝過單打。",size:5,ai:1,rounds:1,duration:130,goals:[ad(5),Qo(500)]},{name:"城主近衛",brief:"五名高手守城，技能冷卻更要精算。",size:5,ai:2,rounds:1,duration:130,goals:[Qi(6),ma(60)]},{name:"英昊城主",brief:"最終戰。六局五對五，拿下整座城。",size:5,ai:2,rounds:3,duration:110,goals:[Pi(2500),ma(65)]}],im=i=>({...cr,quick:!0,gold:100,size:i.size,bots:i.size*2-1,ai:i.ai,rounds:i.rounds,duration:i.duration,prep:9,...i.rule}),nf=(i,e,t)=>{const n=e.ps[t].team,s=e.scores[n]>e.scores[1-n];return{win:s,flags:[s,...i.goals.map(r=>r.ok(e,t))],stars:s?1+i.goals.filter(r=>r.ok(e,t)).length:0}},cs=[{name:"裂空彈反",text:"彈反成功時炸開環形衝擊，擊飛四周敵人",icon:"riposte"},{name:"殘影步",text:"閃避留下殘影，隨後爆裂並減速追兵",icon:"decoy"},{name:"快手交付",text:"交付讀條縮短四成，離圈不再倒退",icon:"extract"},{name:"躍空推進",text:"空中可再跳一次",icon:"double"},{name:"獵首迴響",text:"擊倒敵人時，Q 與 E 立即就緒",icon:"echo"},{name:"噬血刃",text:"普攻傷害的兩成轉為生命",icon:"leech"},{name:"過載連鎖",text:"施放技能後，下一擊普攻威力倍增",icon:"overload"},{name:"緊急護幕",text:"瀕危時自動展開 80 點護盾（25 秒一次）",icon:"aegis"},{name:"磁吸掠奪",text:"拾取範圍加倍，攜寶仍可全速衝刺",icon:"magnet"}],sm={riposte:0,decoy:1,extract:2,double:3,echo:4,leech:5,overload:6,aegis:7,magnet:8},$n=(i,e)=>i.mods.includes(sm[e]),qe=(i,e="")=>`<path d="${i}"/>${e?`<path class="f" d="${e}"/>`:""}`,rm={"0Q":qe("M4 9C12 7 20 12 28 23M9 28C7 20 12 12 23 4","M16 13l3 3-3 3-3-3z"),"0E":qe("M16 8a8 8 0 1 0 .01 0","M16 2l3 6h-6zM30 16l-6 3v-6zM16 30l-3-6h6zM2 16l6-3v6z"),"0R":qe("M5 27C5 14 13 6 27 5","M9 28C10 17 17 10 28 9 23 14 21 22 9 28z"),"1Q":qe("M16 11a5 5 0 1 0 .01 0","M16 1l2 3v5h-4V4zM16 31l-2-3v-5h4v5zM1 16l3-2h5v4H4zM31 16l-3 2h-5v-4h5z"),"1E":qe("M22 16h8M26 12l4 4-4 4","M5 6l13-2v24L5 26z"),"1R":qe("M3 28h26M8 24l-3-3M24 24l3-3","M13 4h6v3h-2v12l-1 5-1-5V7h-2z"),"2Q":qe("M16 17v5M16 22l-8 7M16 22l8 7M16 22v7M5 8q11-6 22 0","M13 6h6v11h-6z"),"2E":qe("M9 9h14v17H9zM9 14h14M9 21h14M16 9q0-5 5-6","M22 1l2 2-2 2-2-2z"),"2R":qe("M4 16h20M7 8h13M7 24h13","M22 11l8 5-8 5zM19 5l6 3-6 3zM19 21l6 3-6 3z"),"3Q":qe("M2 28h28","M4 27l3-12 4 12zM12 27l4-20 4 20zM21 27l4-14 4 14z"),"3E":qe("M3 27q10-2 18-1M2 20q5-1 8 0M4 13q3-1 5 0","M21 8l6 3 2 6-4 6-7 1-5-5 1-7z"),"3R":qe("M16 3a13 13 0 1 0 .01 0","M16 7l2 7h-4zM16 25l-2-7h4zM8 11l6 4-3 2zM24 11l-3 6-3-2zM8 22l3-5 3 1zM24 22l-6-4 3-1z"),"4Q":qe("M16 3v26M3 16h26M7 7l18 18M25 7L7 25","M16 12l4 4-4 4-4-4z"),"4E":qe("M23 9q4 6 0 13M27 6q5 9 0 19","M12 5q6 2 6 12l3 6H3l3-6Q6 7 12 5zM12 25a2 2 0 0 0 3 0z"),"4R":qe("M4 20q12 9 24-8M28 12Q16 3 4 20","M16 11a5 5 0 1 0 .01 0z"),"5Q":qe("M8 3v27","M10 5h17l-5 5 5 6H10z"),"5E":qe("M6 6h20v20H6zM16 2l14 14-14 14L2 16z","M16 13l3 3-3 3-3-3z"),"5R":qe("M16 4a12 12 0 1 0 .01 0M16 9v7l5 4","M16 1l2 3h-4zM16 31l-2-3h4z"),A0:qe("M6 26l5-5M8 20l4 4","M12 20L26 4l2 2-14 16z"),A1:qe("M5 28l8-9M13 19l5-3","M22 6l2-4 2 4 4 2-4 2-2 4-2-4-4-2z"),A2:qe("M3 16h22M9 6q9 10 0 20","M23 12l7 4-7 4z"),A3:qe("M3 20h12M4 12h8","M20 8l7 3 1 7-6 5-6-3-1-7z"),A4:qe("M20 9q5 7 0 14M25 6q7 10 0 20","M5 10h9l3 12H2z"),A5:qe("M16 6a10 10 0 1 0 .01 0","M16 1l2 5h-4zM31 16l-5 2v-4zM16 31l-2-5h4zM1 16l5-2v4z"),B:qe("M16 3l11 4v8q0 9-11 14Q5 24 5 15V7z","M16 8l6 2v5q0 5-6 9z"),D:qe("M3 10h9M2 16h7M3 22h9","M14 6l14 10-14 10 4-10z"),J:qe("M7 28h18","M16 3l9 11h-6v9h-6v-9H7z"),F:qe("M5 28h22","M16 3l7 8-7 13-7-13z"),X:qe("M7 7l18 18M25 7L7 25"),career:qe("M9 28h14M16 22v6M7 6H3q0 8 6 9M25 6h4q0 8-6 9","M8 3h16v9q0 9-8 10-8-1-8-10z"),star:qe("","M16 2l4.300 9 9.700 1.200-7.200 6.700 1.900 9.700L16 23.800 7.300 28.600l1.900-9.700L2 12.200 11.700 11z"),riposte:qe("M16 5a11 11 0 1 0 .01 0M16 1v4M16 27v4M1 16h4M27 16h4","M16 10l5 2v4q0 4-5 6-5-2-5-6v-4z"),decoy:qe("M20 6a3 3 0 1 0 .01 0M15 28l3-9-3-6 6-1 4 5","M10 8a2.500 2.500 0 1 0 .01 0zM5 28l3-9-2-6h5l1 8-3 7z"),extract:qe("M16 4a12 12 0 1 0 .01 0","M17 8v7h5l-7 9v-7h-5z"),double:qe("M8 27h16","M16 2l7 8h-14zM16 12l7 8h-14z"),echo:qe("M5 16a11 11 0 1 1 4 8M5 28v-6h6","M16 10l5 6-5 6-5-6z"),leech:qe("M8 29L27 4","M12 5q7 8 7 12a7 7 0 0 1-14 0q0-4 7-12z"),overload:qe("M4 16h5M23 16h5M16 4v3M16 25v3","M18 5L9 18h6l-2 9 10-14h-6z"),aegis:qe("M16 3l11 4v8q0 9-11 14Q5 24 5 15V7z","M14 10h4v4h4v4h-4v4h-4v-4h-4v-4h4z"),magnet:qe("M7 6v10a9 9 0 0 0 18 0V6h-6v10a3 3 0 0 1-6 0V6zM7 11h6M19 11h6")},On=i=>`<svg viewBox="0 0 32 32" aria-hidden="true">${rm[i]??""}</svg>`,li=(i,e=1)=>e?Math.round(100*i/e)+"%":"—",pt=i=>Math.round(i).toLocaleString("zh-TW"),Uo=(i,e,t)=>((i+e)/Math.max(1,t)).toFixed(2),Xl=i=>(i>0?"+":"")+i,mo=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`;function sf(i,e,t){const n=t?tf(i).id:-1,s=c=>`<td>${c}</td>`,r=i.ps[e].team,a=t?["評分","擊倒","陣亡","助攻","交付","傷害","承傷","治療","命中","爆頭","彈反","攔截"]:["擊倒","陣亡","助攻","交付","傷害"],o=c=>{const h=c.st,u=[c.kills,h.deaths,h.assist,pt(c.score),pt(h.dmg)];return`<tr class="${c.id===e?"me":""}"><th scope="row"><i style="background:${Be[c.a].color}"></i>${Be[c.a].name}<small>${Wr(c.name)||(c.id===e?"你":"AI")}${c.id===n?" · 最有價值":""}</small></th>${t?s(`<b>${us(c,i)}</b>`):""}${u.map(s).join("")}${t?[pt(h.taken),pt(h.heal),h.shot?li(Math.min(1,h.hit/h.shot)):"—",h.head,h.parry,h.stop].map(s).join(""):s(`<span class="mods">${c.mods.map(d=>On(cs[d].icon)).join("")}</span>`)}</tr>`},l=c=>`<tr class="cap ${c===r?"":"foe"}"><th>${c===r?"我方":"敵方"}　${pt(i.scores[c])}</th>${a.map(h=>`<td>${h}</td>`).join("")}${t?"":"<td>改裝</td>"}</tr>${i.ps.filter(h=>h.team===c).sort((h,u)=>t?us(u,i)-us(h,i):u.score+u.kills*50-h.score-h.kills*50).map(o).join("")}`;return`<div class="wide"><table class="stat">${l(r)}${l(1-r)}</table></div>`}function rf(i,e){const t=(r,a)=>{const o=r*Math.PI/3-Math.PI/2;return`${(110+Math.cos(o)*a).toFixed(1)},${(100+Math.sin(o)*a).toFixed(1)}`},n=r=>r.map((a,o)=>t(o,12+a*.66)).join(" "),s=r=>`<polygon points="${n(Array(6).fill(r))}" class="grid"/>`;return`<svg class="radar" viewBox="0 0 220 200" role="img" aria-label="${tr.map((r,a)=>r+i[a]).join("，")}">${[25,50,75,99].map(s).join("")}${e?`<polygon points="${n(e)}" class="old"/>`:""}<polygon points="${n(i)}" class="now"/>${tr.map((r,a)=>{const[o,l]=t(a,92).split(",");return`<text x="${o}" y="${l}">${r} ${i[a]}</text>`}).join("")}</svg>`}const af=(i,e,t=0)=>`<div class="tabs" role="tablist">${i.map((n,s)=>`<button role="tab" aria-selected="${s===t}" data-tab="${s}">${n}</button>`).join("")}</div>${e.map((n,s)=>`<div class="tab" data-pane="${s}" ${s===t?"":"hidden"}>${n}</div>`).join("")}`;function of(i,e){i.querySelectorAll("[data-tab]").forEach(t=>t.onclick=()=>{i.querySelectorAll("[data-tab]").forEach(n=>n.setAttribute("aria-selected",String(n===t))),i.querySelectorAll("[data-pane]").forEach(n=>n.hidden=n.dataset.pane!==t.dataset.tab),e==null||e(+t.dataset.tab)})}const am=(i,e,t,n)=>`<div class="bar"><span>${i}</span><i><u style="width:${t?100*e/t:0}%"></u></i><b>${n}</b></div>`,lf=i=>`<div class="facts">${i.map(([e,t])=>`<div><b>${t}</b><span>${e}</span></div>`).join("")}</div>`;function om(i,e,t,n,s){const r=i.ps[e],a=r.st,o=Be[r.a],l=Math.max(.5,a.time/60),c=[o.weapon,"Q "+o.skills.Q.name,"E "+o.skills.E.name,"R "+o.skills.R.name,"改裝與反傷"],h=Math.max(...a.src,1),u=b=>i.ps.reduce((v,M)=>v+b(M),0)/i.ps.length,d=(b,v,M,g=0,S=!1)=>`<tr><th>${b}</th><td>${v.toFixed(g)}</td><td>${M.toFixed(g)}</td><td class="${v>=M!==S?"up":"dn"}">${Xl(Math.round(M?100*(v-M)/M:0))}%</td></tr>`,p=s&&nf(s,i,e),_=[0,1].map(b=>b===r.team?0:1),y=`${p?`<ul class="goals"><li class="${p.flags[0]?"ok":""}">${On("star")}獲勝</li>${s.goals.map((b,v)=>`<li class="${p.flags[v+1]?"ok":""}">${On("star")}${b.text}</li>`).join("")}</ul>`:""}
<div class="split"><div><h3>傷害來源</h3>${a.src.map((b,v)=>am(c[v],b,h,`${pt(b)}　${li(b,a.dmg)}`)).join("")}<h3>與全場平均比較</h3><table class="cmp"><tr><td></td><td>你</td><td>平均</td><td>差距</td></tr>${d("每分鐘傷害",a.dmg/l,u(b=>b.st.dmg/Math.max(30,b.st.time)*60))}${d("每分鐘擊倒",r.kills/l,u(b=>b.kills/Math.max(30,b.st.time)*60),2)}${d("交付分數",r.score,u(b=>b.score))}${d("承受傷害",a.taken,u(b=>b.st.taken),0,!0)}</table></div>
<div>${rf(t.after,t.before)}<p class="note">能力值 ${po(t.before)} → ${po(t.after)}</p>${lf([["存活時間",mo(a.time)],["移動距離",pt(a.move)+" m"],["最高連殺",a.best],["命中率",a.shot?li(Math.min(1,a.hit/a.shot)):"—"],["爆頭",a.head],["完美彈反",a.parry],["攔下攜寶者",a.stop],["取得寶物",a.loot],["回收掉落",a.save],["護盾吸收",pt(a.soak)],["治療隊友",pt(a.heal)],["施放 Q／E／R",a.cast.join("／")]])}</div></div>`,m=Math.max(1,...i.legs.flatMap(b=>b.s));let f=[0,0];const x=`<div class="wide"><table class="stat"><tr class="cap"><th>局</th><td>你方</td><td>敵方</td><td>得分對比</td><td>擊倒</td><td>累計</td><td>用時</td></tr>${i.legs.map((b,v)=>{f=[f[0]+b.s[_[0]?1:0],f[1]+b.s[_[0]?0:1]];const[M,g]=_[0]?[1,0]:[0,1];return`<tr><th>第 ${v+1} 局　${v%2===r.team?"奪寶":"防守"}</th><td>${b.s[M]}</td><td>${b.s[g]}</td><td><span class="duel"><i style="width:${100*b.s[M]/m}%"></i><i class="foe" style="width:${100*b.s[g]/m}%"></i></span></td><td>${b.k[M]} : ${b.k[g]}</td><td>${f[0]} : ${f[1]}</td><td>${mo(b.t)}</td></tr>`}).join("")}</table></div>`;return`<div class="sum"><div class="big">${t.grade}<span>本場評分${t.mvp?"　最有價值":""}</span></div><div>${i.r.std?`<b class="${t.dr>=0?"up":"dn"}">${Xl(t.dr)}</b><span>積分 ${n.rating}　${Vc(n.rating)}</span>`:`<b>${s?"關卡":"自訂"}</b><span>不計積分</span>`}</div><div><b>+${t.xp}</b><span>經驗${t.up?"　升級":""}</span></div>${p?`<div class="stars">${[0,1,2].map(b=>`<s class="${b<p.stars?"ok":""}">${On("star")}</s>`).join("")}</div>`:""}<div id="sync"></div></div>`+af(["總覽","我的表現","逐局"],[sf(i,e,!0),y,x])}const lm=387,cm={0:{g:400,w:206,k:675,d:889,s:15e4,m:215240},1:{g:372,w:181,k:617,d:675,s:100750,m:225205},2:{g:419,w:213,k:761,d:554,s:129250,m:310704},3:{g:382,w:189,k:702,d:476,s:124500,m:314944},4:{g:375,w:179,k:530,d:647,s:91550,m:263282},5:{g:374,w:193,k:399,d:443,s:149650,m:224187}},od={n:lm,heroes:cm},Mn=i=>document.getElementById(i),Wc=i=>`<i style="background:${Be[i].color}"></i>${Be[i].name}`,hm=i=>{const e=Math.max(1,i.t/60);return lf([["場次",i.g],["勝率",li(i.w,i.g)],["KDA",Uo(i.k,i.as,i.d)],["擊倒",pt(i.k)],["每分鐘傷害",pt(i.dmg/e)],["命中率",li(i.hit,i.shot)],["爆頭率",li(i.head,i.hit)],["總交付",pt(i.sc)],["場均交付",pt(er(i.sc,i.g))],["助攻",pt(i.as)],["治療",pt(i.heal)],["彈反",pt(i.par)],["攔下攜寶者",pt(i.stop)],["最高連殺",i.best],["最有價值",i.mvp],["上場時間",mo(i.t)]])};function dm(i){const e=fo(i.all),t=Object.entries(i.heroes).sort((n,s)=>s[1].g-n[1].g);return`<div class="split"><div>${rf(e)}<p class="note">綜合能力 ${po(e)}${i.all.g<5?"　再打 "+(5-i.all.g)+" 場會更準":""}</p></div><div>${hm(i.all)}</div></div>${t.length?`<h3>常用英雄</h3><div class="wide"><table class="stat"><tr class="cap"><th>英雄</th><td>場次</td><td>勝率</td><td>KDA</td><td>場均傷害</td><td>場均交付</td><td>命中</td><td>能力</td></tr>${t.map(([n,s])=>`<tr><th>${Wc(+n)}</th><td>${s.g}</td><td>${li(s.w,s.g)}</td><td>${Uo(s.k,s.as,s.d)}</td><td>${pt(s.dmg/s.g)}</td><td>${pt(s.sc/s.g)}</td><td>${li(s.hit,s.shot)}</td><td>${po(fo(s))}</td></tr>`).join("")}</table></div>`:"<p>打完第一場就會出現英雄數據。</p>"}`}const um=i=>`<div class="ladder">${Xr.map((e,t)=>{const n=i.stages[t]??0,s=!t||(i.stages[t-1]??0)>0;return`<button data-stage="${t}" ${s?"":"disabled"}><b>${t+1}　${e.name}</b><span>${e.brief}</span><small>${e.size} 對 ${e.size}　${Gr[e.ai].name} AI　${e.rounds*2} 局 × ${e.duration} 秒</small><small>${e.goals.map(r=>r.text).join("　")}</small><em>${[0,1,2].map(r=>`<s class="${r<n?"ok":""}">${On("star")}</s>`).join("")}</em></button>`}).join("")}</div>`,fm=i=>i.log.length?`<div class="wide"><table class="stat"><tr class="cap"><th>英雄</th><td>結果</td><td>賽制</td><td>比分</td><td>擊倒／陣亡／助攻</td><td>傷害</td><td>命中</td><td>評分</td><td>積分</td><td>時間</td></tr>${i.log.map(e=>`<tr><th>${Wc(e.hero)}</th><td class="${e.win===1?"up":e.win?"":"dn"}">${e.win===1?"勝":e.win?"平":"敗"}</td><td>${Wr(e.mode)} ${e.size}v${e.size}${e.online?" 連線":" "+Gr[e.ai].name}</td><td>${e.s.join(" : ")}</td><td>${e.k}／${e.d}／${e.as}</td><td>${pt(e.dmg)}</td><td>${e.acc}%</td><td>${e.grade}</td><td>${e.dr?Xl(e.dr):"—"}</td><td>${new Date(e.at).toLocaleDateString("zh-TW",{month:"numeric",day:"numeric"})}</td></tr>`).join("")}</table></div>`:"<p>還沒有對戰紀錄。</p>",jo={rating:["生涯積分",i=>i.rating,i=>pt(i.rating)],ov:["綜合能力",i=>i.ov,i=>String(i.ov)],win:["勝率（滿 5 場）",i=>i.all.g>=5?i.all.w/i.all.g:-1,i=>li(i.all.w,i.all.g)],kda:["KDA（滿 5 場）",i=>i.all.g>=5?(i.all.k+i.all.as)/Math.max(1,i.all.d):-1,i=>Uo(i.all.k,i.all.as,i.all.d)],k:["總擊倒",i=>i.all.k,i=>pt(i.all.k)],sc:["總交付",i=>i.all.sc,i=>pt(i.all.sc)],xp:["等級",i=>i.xp,i=>"Lv "+Vr(i.xp).n],...Object.fromEntries(tr.map((i,e)=>["a"+e,["能力："+i,t=>t.ab[e]??0,t=>String(t.ab[e]??"—")]]))};function pm(i,e){if(e<30)return["樣本不足",""];const t=1.96,n=i/e,s=(n+t*t/(2*e))/(1+t*t/e),r=t*Math.sqrt(n*(1-n)/e+t*t/(4*e*e))/(1+t*t/e);return s-r>.52?["偏強","dn"]:s+r<.48?["偏弱","dn"]:["平衡","up"]}function mm(i){return`<div class="wide"><table class="stat"><tr class="cap"><th>英雄</th><td>勝率</td><td></td><td>場次</td><td>判定</td><td>場均擊倒</td><td>擊倒／陣亡</td><td>場均傷害</td><td>場均交付</td></tr>${[0,1,2,3,4,5].map(e=>{const t=i[e]??{g:0,w:0,k:0,d:0,s:0,m:0},[n,s]=pm(t.w,t.g),r=er(t.w,t.g);return{q:t.g?r:-1,h:`<tr><th>${Wc(e)}</th><td><b>${t.g?(100*r).toFixed(1)+"%":"—"}</b></td><td><span class="mid"><i style="left:${Math.max(0,Math.min(100,r*100))}%" ${t.g?"":"hidden"}></i></span></td><td>${pt(t.g)}</td><td class="${s}">${n}</td><td>${t.g?(t.k/t.g).toFixed(1):"—"}</td><td>${t.g?er(t.k,Math.max(1,t.d)).toFixed(2):"—"}</td><td>${t.g?pt(t.m/t.g):"—"}</td><td>${t.g?pt(t.s/t.g):"—"}</td></tr>`}}).sort((e,t)=>t.q-e.q).map(e=>e.h).join("")}</table></div>`}function gm(i,e=0){const t=Vr(i.xp),n=ef.find(s=>s[1]>i.rating);return`<div class="who2"><label>暱稱<input id="nick" maxlength="12" placeholder="填寫後加入排名" value="${Wr(i.name)}"></label><div><b>${i.rating}</b><span>${Vc(i.rating)}${n?`　距${n[0]} ${n[1]-i.rating}`:""}</span></div><div><b>Lv ${t.n}</b><span>${t.xp}／${t.need}</span></div><div><b>${i.stages.reduce((s,r)=>s+(r||0),0)}／${Xr.length*3}</b><span>關卡星數</span></div></div>`+af(["關卡","我的數據","玩家排名","英雄勝率","對戰紀錄"],[um(i),dm(i),'<div id="ranks"></div>','<div id="meta"></div>',fm(i)],e)}function _m(i,e,t,n=0){const s=()=>uo(()=>import("./cloud-KMYtKizx.js").then(h=>h.e),[],import.meta.url),r=h=>Mn(h).innerHTML="<p>讀取中</p>",a=async(h,u)=>{const{explain:d}=await s();document.getElementById(h)&&(Mn(h).innerHTML=`<p>${Wr(d(u))}</p><button>重試</button>`,Mn(h).querySelector("button").onclick=()=>l(2))},o=Mn("nick");o.onchange=async()=>{if(e.name=o.value=em(o.value),ju(e),e.name)try{await(await s()).publish(e),Mn("ranks").closest("[data-pane]").hidden||l(2)}catch{}},i.querySelectorAll("[data-stage]").forEach(h=>h.onclick=()=>t(+h.dataset.stage));const l=async h=>{if(h===2){r("ranks");try{const u=await s(),{uid:d,rows:p}=await u.ranking();document.getElementById("ranks")&&c(d,p)}catch(u){a("ranks",u)}}if(h===3){const u=await s().then(f=>f.heroes()).catch(f=>({err:f})),d=f=>f.reduce((x,E)=>{for(const[b,v]of Object.entries(E)){const M=x[b]??(x[b]={g:0,w:0,k:0,d:0,s:0,m:0});for(const g of Object.keys(M))M[g]+=v[g]||0}return x},{});if(!document.getElementById("meta"))return;const p=Object.fromEntries(Object.entries(e.heroes).map(([f,x])=>[f,{g:x.g,w:x.w,k:x.k,d:x.d,s:x.sc,m:x.dmg}])),_="err"in u,y=_?{}:u;Mn("meta").innerHTML=`<div class="pick"><select id="src" aria-label="資料來源"><option value="all">全服玩家　全部人數</option>${[1,2,3,4,5].map(f=>`<option value="${f}">全服玩家　${f} 對 ${f}</option>`).join("")}<option value="me">我的英雄</option><option value="ai">平衡基準（AI ${od.n} 場）</option></select></div><div id="mt"></div><p class="note" id="mn"></p>`;const m=Mn("src");m.onchange=()=>{const f=m.value;Mn("mt").innerHTML=mm(f==="me"?p:f==="ai"?od.heroes:f==="all"?d(Object.values(y)):y[f+"v"]??{}),Mn("mn").textContent=f==="ai"?"開發時以隨機陣容 3 對 3 模擬，用來調整數值。":_&&f!=="me"?"目前讀不到全服資料，可改看我的英雄或平衡基準。":"滿 30 場才判定強弱。只統計標準賽制。"},_&&(m.value="ai"),m.onchange(new Event("change"))}};function c(h,u){Mn("ranks").innerHTML=`<div class="pick"><select id="sort" aria-label="排序方式">${Object.entries(jo).map(([p,_])=>`<option value="${p}">${_[0]}</option>`).join("")}</select><span id="self"></span></div><div id="rt"></div>`;const d=Mn("sort");d.onchange=()=>{const[,p,_]=jo[d.value],y=[...u].sort((f,x)=>p(x)-p(f)),m=y.findIndex(f=>f.uid===h);Mn("self").textContent=m>=0?`你目前第 ${m+1} 名`:e.name?"完成一場標準賽制後上榜":"填寫暱稱即可加入排名",Mn("rt").innerHTML=y.length?`<div class="wide"><table class="stat"><tr class="cap"><th>名次</th><td>${jo[d.value][0]}</td><td>積分</td><td>綜合</td>${tr.map(f=>`<td>${f}</td>`).join("")}<td>勝率</td><td>KDA</td><td>場次</td><td>常用</td></tr>${y.map((f,x)=>`<tr class="${f.uid===h?"me":""}"><th>${x+1}　${Wr(f.name)}<small>${Vc(f.rating)}　Lv ${Vr(f.xp).n}</small></th><td><b>${_(f)}</b></td><td>${pt(f.rating)}</td><td>${f.ov}</td>${tr.map((E,b)=>`<td>${f.ab[b]??"—"}</td>`).join("")}<td>${li(f.all.w,f.all.g)}</td><td>${Uo(f.all.k,f.all.as,f.all.d)}</td><td>${f.all.g}</td><td>${Be[f.fav].name}</td></tr>`).join("")}</table></div>`:"<p>還沒有人上榜，填寫暱稱成為第一位。</p>"},d.onchange(new Event("change"))}of(i,l),(n===2||n===3)&&l(n)}const xm=[{x:0,z:33.75,w:9,h:.75,b:0,t:5,k:"billboard"},{x:0,z:-33.75,w:9,h:.75,b:0,t:5,k:"billboard"},{x:22,z:8,w:2,h:2,b:0,t:2.6,k:"container"},{x:22,z:-8,w:2,h:2,b:0,t:2.6,k:"container"},{x:30.5,z:19.25,w:1.5,h:2.75,b:0,t:2.7,k:"container"},{x:30.5,z:-19.25,w:1.5,h:2.75,b:0,t:2.7,k:"container"},{x:-41.9,z:15.7,w:.7,h:.7,b:0,t:1.2,k:"crate"},{x:-41.9,z:-15.7,w:.7,h:.7,b:0,t:1.2,k:"crate"},{x:-27.9,z:24.1,w:.7,h:.7,b:0,t:1.2,k:"crate"},{x:-27.9,z:-24.1,w:.7,h:.7,b:0,t:1.2,k:"crate"},{x:-22.9,z:15.5,w:.7,h:.7,b:0,t:1.2,k:"crate"},{x:-22.9,z:-15.5,w:.7,h:.7,b:0,t:1.2,k:"crate"},{x:-40.7,z:31.2,w:1.1,h:.8,b:0,t:1.25,k:"crate"},{x:-40.7,z:-31.2,w:1.1,h:.8,b:0,t:1.25,k:"crate"},{x:40,z:14.5,w:1,h:1.5,b:4,t:5.3,k:"crate"},{x:40,z:-14.5,w:1,h:1.5,b:4,t:5.3,k:"crate"},{x:46,z:21,w:2,h:1,b:4,t:5.3,k:"crate"},{x:46,z:-21,w:2,h:1,b:4,t:5.3,k:"crate"},{x:28.5,z:26.5,w:1.5,h:1.5,b:0,t:1.25,k:"crate"},{x:28.5,z:-26.5,w:1.5,h:1.5,b:0,t:1.25,k:"crate"},{x:-11.25,z:0,w:2.25,h:11.5,b:3.6,t:4,k:"deck"},{x:11.25,z:0,w:2.25,h:11.5,b:3.6,t:4,k:"deck"},{x:0,z:0,w:9,h:1.25,b:3.6,t:4,k:"deck"},{x:-17.25,z:0,w:2.75,h:1.5,b:3.6,t:4,k:"deck"},{x:-18.5,z:3.75,w:1.5,h:2.25,b:3.6,t:4,k:"deck"},{x:-18.5,z:-3.75,w:1.5,h:2.25,b:3.6,t:4,k:"deck"},{x:25.25,z:0,w:10.75,h:1.5,b:3.6,t:4,k:"deck"},{x:20,z:22.5,w:2,h:3.5,b:0,t:5,k:"east"},{x:20,z:-22.5,w:2,h:3.5,b:0,t:5,k:"east"},{x:-53,z:0,w:1,h:54,b:-3.6,t:14,k:"edge"},{x:53,z:0,w:1,h:54,b:-3.6,t:14,k:"edge"},{x:0,z:53,w:52,h:1,b:-3.6,t:14,k:"edge"},{x:0,z:-53,w:52,h:1,b:-3.6,t:14,k:"edge"},{x:0,z:27,w:52,h:25,b:-3.6,t:0,k:"ground"},{x:0,z:-27,w:52,h:25,b:-3.6,t:0,k:"ground"},{x:41.5,z:0,w:10.5,h:2,b:-3.6,t:0,k:"ground"},{x:-41.5,z:0,w:10.5,h:2,b:-3.6,t:0,k:"ground"},{x:-12.25,z:0,w:4.75,h:2,b:-.35,t:0,k:"ground"},{x:5.75,z:0,w:11.25,h:2,b:-.35,t:0,k:"ground"},{x:-14,z:7.75,w:.5,h:4.75,b:0,t:8,k:"hall"},{x:-14,z:-7.75,w:.5,h:4.75,b:0,t:8,k:"hall"},{x:-14,z:0,w:.5,h:3,b:7,t:8,k:"hall"},{x:-8.75,z:12,w:4.75,h:.5,b:0,t:8,k:"hall"},{x:-8.75,z:-12,w:4.75,h:.5,b:0,t:8,k:"hall"},{x:14,z:7.75,w:.5,h:4.75,b:0,t:8,k:"hall"},{x:14,z:-7.75,w:.5,h:4.75,b:0,t:8,k:"hall"},{x:14,z:0,w:.5,h:3,b:7,t:8,k:"hall"},{x:8.75,z:12,w:4.75,h:.5,b:0,t:8,k:"hall"},{x:8.75,z:-12,w:4.75,h:.5,b:0,t:8,k:"hall"},{x:0,z:12,w:4,h:.5,b:4.6,t:8,k:"hall"},{x:0,z:-12,w:4,h:.5,b:4.6,t:8,k:"hall"},{x:0,z:26.5,w:2.5,h:1.5,b:0,t:3.2,k:"kiosk"},{x:0,z:-26.5,w:2.5,h:1.5,b:0,t:3.2,k:"kiosk"},{x:43.25,z:0,w:.25,h:3.5,b:7,t:8,k:"parapet"},{x:36.25,z:6,w:.25,h:3,b:4,t:5,k:"parapet"},{x:36.25,z:-6,w:.25,h:3,b:4,t:5,k:"parapet"},{x:36.25,z:21.5,w:.25,h:6.5,b:4,t:5,k:"parapet"},{x:36.25,z:-21.5,w:.25,h:6.5,b:4,t:5,k:"parapet"},{x:0,z:16.35,w:3,h:.35,b:0,t:1.2,k:"parapet"},{x:0,z:-16.35,w:3,h:.35,b:0,t:1.2,k:"parapet"},{x:-19.5,z:36.5,w:4.5,h:.5,b:0,t:3.2,k:"parapet"},{x:-19.5,z:-36.5,w:4.5,h:.5,b:0,t:3.2,k:"parapet"},{x:19.5,z:36.5,w:4.5,h:.5,b:0,t:3.2,k:"parapet"},{x:19.5,z:-36.5,w:4.5,h:.5,b:0,t:3.2,k:"parapet"},{x:-9.3,z:5.3,w:.3,h:.3,b:0,t:3.6,k:"pillar"},{x:-9.3,z:-5.3,w:.3,h:.3,b:0,t:3.6,k:"pillar"},{x:9.3,z:5.3,w:.3,h:.3,b:0,t:3.6,k:"pillar"},{x:9.3,z:-5.3,w:.3,h:.3,b:0,t:3.6,k:"pillar"},{x:-9,z:19,w:2,h:1,b:0,t:1.2,k:"planter"},{x:-9,z:-19,w:2,h:1,b:0,t:1.2,k:"planter"},{x:8,z:23,w:2,h:1,b:0,t:1.2,k:"planter"},{x:8,z:-23,w:2,h:1,b:0,t:1.2,k:"planter"},{x:-23,z:9,w:3,h:4,b:0,t:4,k:"roof"},{x:-23,z:-9,w:3,h:4,b:0,t:4,k:"roof"},{x:44,z:0,w:8,h:30,b:0,t:4,k:"terrace"},{x:46.5,z:0,w:3.5,h:3.5,b:4,t:7,k:"tower"},{x:0,z:0,w:31,h:2,b:-3.8,t:-3.2,k:"tunnel"},{x:-36.5,z:7.5,w:3.5,h:3.5,b:0,t:6.5,k:"west"},{x:-36.5,z:-7.5,w:3.5,h:3.5,b:0,t:6.5,k:"west"},{x:-47.5,z:8.5,w:2.5,h:5.5,b:0,t:5.5,k:"west"},{x:-47.5,z:-8.5,w:2.5,h:5.5,b:0,t:5.5,k:"west"},{x:-35,z:19.5,w:5,h:2.5,b:0,t:5,k:"west"},{x:-35,z:-19.5,w:5,h:2.5,b:0,t:5,k:"west"},{x:-21.5,z:21.5,w:3.5,h:3.5,b:0,t:5.5,k:"west"},{x:-21.5,z:-21.5,w:3.5,h:3.5,b:0,t:5.5,k:"west"},{x:-46,z:24.5,w:3,h:4.5,b:0,t:7,k:"west"},{x:-46,z:-24.5,w:3,h:4.5,b:0,t:7,k:"west"},{x:-32,z:30.5,w:5,h:3.5,b:0,t:5.5,k:"west"},{x:-32,z:-30.5,w:5,h:3.5,b:0,t:5.5,k:"west"}],vm=[{x:-5.75,z:9.5,w:3.25,h:1.5,b:0,t:4,dx:-1,dz:0},{x:-5.75,z:-9.5,w:3.25,h:1.5,b:0,t:4,dx:-1,dz:0},{x:5.75,z:9.5,w:3.25,h:1.5,b:0,t:4,dx:1,dz:0},{x:5.75,z:-9.5,w:3.25,h:1.5,b:0,t:4,dx:1,dz:0},{x:32.5,z:11.75,w:3.5,h:1.75,b:0,t:4,dx:1,dz:0},{x:32.5,z:-11.75,w:3.5,h:1.75,b:0,t:4,dx:1,dz:0},{x:43,z:34,w:3,h:4,b:0,t:4,dx:0,dz:-1},{x:43,z:-34,w:3,h:4,b:0,t:4,dx:0,dz:1},{x:27.5,z:0,w:3.5,h:2,b:-3.2,t:0,dx:1,dz:0},{x:-27.5,z:0,w:3.5,h:2,b:-3.2,t:0,dx:-1,dz:0},{x:-27.5,z:9,w:1.5,h:4,b:0,t:4,dx:0,dz:-1},{x:-27.5,z:-9,w:1.5,h:4,b:0,t:4,dx:0,dz:1},{x:48.25,z:6.5,w:1.75,h:3,b:4,t:7,dx:0,dz:-1},{x:48.25,z:-6.5,w:1.75,h:3,b:4,t:7,dx:0,dz:1}],Mm=[{x:-44,y:0,z:-37},{x:44,y:0,z:43},{x:-44,y:0,z:37},{x:44,y:0,z:-43}],ym=[{x:-23,y:4,z:9,hot:!1},{x:-23,y:4,z:-9,hot:!1},{x:-36,y:0,z:14,hot:!1},{x:-36,y:0,z:-14,hot:!1},{x:0,y:0,z:20.5,hot:!1},{x:0,y:0,z:-20.5,hot:!1},{x:26,y:0,z:21,hot:!1},{x:26,y:0,z:-21,hot:!1},{x:48,y:4,z:14,hot:!1},{x:48,y:4,z:-14,hot:!1},{x:-42.5,y:0,z:24,hot:!1},{x:-42.5,y:0,z:-24,hot:!1},{x:-48,y:0,z:0,hot:!1},{x:0,y:0,z:0,hot:!0},{x:0,y:-3.2,z:0,hot:!0},{x:46.4,y:7,z:0,hot:!0}],Sm=[{x:-28,y:0,z:15},{x:-28,y:0,z:-15},{x:25.5,y:0,z:14},{x:25.5,y:0,z:-14}],bm=[[{x:0,y:0,z:46},{x:-4.5,y:0,z:46},{x:4.5,y:0,z:46},{x:-9,y:0,z:46},{x:9,y:0,z:46}],[{x:0,y:0,z:-46},{x:-4.5,y:0,z:-46},{x:4.5,y:0,z:-46},{x:-9,y:0,z:-46},{x:9,y:0,z:-46}]],hr={solids:xm,ramps:vm,exits:Mm,loot:ym,meds:Sm,spawns:bm},Xc=hr.solids,$c=hr.ramps,ys=hr.exits,Em=hr.meds,Tm=hr.loot,wm=hr.spawns,ld=51.5,cd=i=>i.y<-1?"地下捷徑":Math.abs(i.x)<14.5&&Math.abs(i.z)<12.5?i.y>3?"中庭夾層":"中庭主廳":i.x<-16?i.y>3?"西巷屋頂":"西巷夜市":i.x>35?i.y>6?"東塔":i.y>3?"東廊高台":"東側坡道":i.x>14.5?i.y>3?"東側天橋":"東廊通道":i.z>0?"南廣場":"北廣場",ZS=["A","B","D","F","Q","E","R"],Am=(i=0)=>({x:0,z:0,yaw:i,pitch:0}),cf=1.55,Rm=()=>({dmg:0,taken:0,soak:0,heal:0,deaths:0,assist:0,shot:0,hit:0,head:0,parry:0,stop:0,loot:0,save:0,streak:0,best:0,time:0,move:0,src:[0,0,0,0,0],cast:[0,0,0]});function hd(i,e,t,n=!0){const s=i%2,r=Be[e].hp;return{id:i,team:s,a:e,gold:t,bot:n,hp:r,max:r,x:0,y:0,z:s?-46:46,vx:0,vy:0,vz:0,ground:!0,jumps:0,yaw:s?Math.PI:0,pitch:0,dead:0,deaths:0,kills:0,score:0,bag:0,bar:0,history:[],mods:[],offer:[],free:1,combo:0,stage:0,ack:0,name:"",st:Rm(),cd:{A:0,B:0,D:0,Q:0,E:0,R:Be[e].skills.R.cd,aegis:0},t:{safe:0,jam:0,lock:0,block:0,counter:0,dodge:0,air:0,mute:0,weak:0,bleed:0,shield:0,speed:0,slow:0,buff:0,hit:0,combat:0,charge:0,coyote:0,chain:0},shield:0,bleed:0,buffer:"",ttl:0,anim:"",intent:"",assist:{}}}const rt=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z),Tt=(i,e)=>Math.hypot(e.x-i.x,e.y-i.y,e.z-i.z),Bt=(i,e)=>Math.atan2(e.x-i.x,i.z-e.z),ci=i=>Math.atan2(Math.sin(i),Math.cos(i)),Et=(i,e=0)=>({x:Math.sin(i)*Math.cos(e),y:Math.sin(e),z:-Math.cos(i)*Math.cos(e)}),Gs=(i,e,t,n=0)=>{const s=Et(e,n);return{x:i.x+s.x*t,y:i.y+s.y*t,z:i.z+s.z*t}},wi=i=>({x:i.x,y:i.y+cf,z:i.z}),fs=i=>({x:i.x,y:i.y+1.1,z:i.z}),$r=(i,e)=>Math.atan2(e.y-i.y,rt(i,e)),hf=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z,e.y-Math.max(i.y+.3,Math.min(i.y+1.55,e.y))),oa=(i,e)=>e.reduce((t,n)=>!t||Tt(i,n)<Tt(i,t)?n:t,void 0),Cm=1.78,Pm=.42,df=.5,uf=[...Xc,...$c],Lm=4,qr=28,ff=Array.from({length:qr*qr},()=>[]),Xs=i=>Math.max(0,Math.min(qr-1,Math.floor((i+56)/Lm)));for(const i of uf)for(let e=Xs(i.x-i.w-1);e<=Xs(i.x+i.w+1);e++)for(let t=Xs(i.z-i.h-1);t<=Xs(i.z+i.h+1);t++)ff[e*qr+t].push(i);const dd=[],qc=i=>{let e=dd;for(const t of i)t.kind==="wall"&&t.life>0&&(e===dd?e=[]:e).push({x:t.x,z:t.z,w:.6,h:.6,b:t.y-.4,t:t.y+2.3});return e},ud=(i,e)=>Math.max(-e,Math.min(e,i));function Fo(i,e,t){if(i.dx===void 0)return i.t;const n=i.dx?ud(e-i.x,i.w)*i.dx/i.w:ud(t-i.z,i.h)*i.dz/i.h;return i.b+(i.t-i.b)*(n+1)/2}const Yc=(i,e)=>ff[Xs(i)*qr+Xs(e)];function qi(i,e,t,n=[],s=df,r=.24){let a=-3.2;const o=l=>{if(Math.abs(i-l.x)>l.w+r||Math.abs(e-l.z)>l.h+r)return;const c=Fo(l,i,e);c<=t+s&&c>a&&(a=c)};return Yc(i,e).forEach(o),qc(n).forEach(o),a}function gs(i,e,t,n=[],s=Pm,r=Cm,a=df){if(Math.abs(i)>ld||Math.abs(t)>ld)return!0;const o=l=>{const c=i-l.x,h=t-l.z;return Math.hypot(Math.max(0,Math.abs(c)-l.w),Math.max(0,Math.abs(h)-l.h))>=s?!1:l.b<e+r&&Fo(l,i,t)>e+a};return Yc(i,t).some(o)||qc(n).some(o)}function Js(i,e,t,n=[]){let s=t,r={x:0,y:1,z:0};const a=o=>{let l=0,c=s,h=0,u=0;const d=(_,y,m,f,x)=>{if(Math.abs(y)<1e-9)return _>=m&&_<=f;let E=(m-_)/y,b=(f-_)/y,v=-1;return E>b&&([E,b]=[b,E],v=1),E>l&&(l=E,h=x,u=v),b<c&&(c=b),l<=c};if(!d(i.x,e.x,o.x-o.w,o.x+o.w,0)||!d(i.z,e.z,o.z-o.h,o.z+o.h,2)||!d(i.y,e.y,o.b,o.t,1))return;let p={x:h===0?u:0,y:h===1?u:0,z:h===2?u:0};if(o.dx!==void 0){const _=o.dx*(o.t-o.b)/(2*o.w),y=o.dz*(o.t-o.b)/(2*o.h),m=(o.b+o.t)/2,f=i.y-m-(i.x-o.x)*_-(i.z-o.z)*y,x=e.y-e.x*_-e.z*y;if(f>0){if(x>=0)return;const E=-f/x;if(E>l){l=E;const b=Math.hypot(_,1,y);p={x:-_/b,y:1/b,z:-y/b}}}else x>0&&(c=Math.min(c,-f/x));if(l>c)return}l<s&&l>0&&(s=l,r=p)};return uf.forEach(a),qc(n).forEach(a),{t:s,n:r,hit:s<t}}function Gi(i,e,t=[]){const n=e.x-i.x,s=e.y-i.y,r=e.z-i.z,a=Math.hypot(n,s,r);return a<.05||!Js(i,{x:n/a,y:s/a,z:r/a},a-.02,t).hit}const la=(i,e,t=[])=>{const n={x:i.x,y:i.y+1.55,z:i.z};return Gi(n,{x:e.x,y:e.y+1.05,z:e.z},t)||Gi(n,{x:e.x,y:e.y+1.62,z:e.z},t)};function fd(i,e,t){let n="stone",s=-9;for(const r of Yc(i,e))if(Math.abs(i-r.x)<=r.w+.2&&Math.abs(e-r.z)<=r.h+.2){const a=Fo(r,i,e);a<=t+.3&&a>s&&(s=a,n=r.k??"ramp")}return["deck","container","crate","ramp"].includes(n)?"metal":n==="tunnel"?"wet":n==="planter"?"soft":"stone"}function Kc(i,e,t,n){const s=Math.max(1,Math.ceil(Math.hypot(e,t)/.2));for(let r=0;r<s;r++){for(const a of["x","z"]){const o=i[a]+(a==="x"?e:t)/s,l=a==="x"?o:i.x,c=a==="z"?o:i.z;gs(l,i.y,c,n)||(i[a]=o)}if(i.ground){const a=qi(i.x,i.z,i.y,n);a>=i.y-.4&&(i.y=a)}}}function pf(i,e){const t=Et(i.yaw);return!i.t.combat&&i.ground&&(!i.bag||$n(i,"magnet"))&&e.x*t.x+e.z*t.z>.7}function Im(i,e,t,n,s){const r=i.t,a=r.air>0||r.mute>0;if(a||(i.yaw=e.yaw,i.pitch=Math.max(-1.45,Math.min(1.45,e.pitch))),!a&&!r.dodge){const l=Math.max(1,Math.hypot(e.x,e.z)),c=Be[i.a].speed*(r.speed?1.18:1)*(r.slow?.52:1)*(r.block?.55:1)*(r.lock>.12?.82:1)*(pf(i,e)?n.sprint:1)/l,h=c*e.x-i.vx,u=c*e.z-i.vz,d=Math.hypot(h,u),p=Math.hypot(e.x,e.z)<.05,_=i.ground?!p&&e.x*i.vx+e.z*i.vz<0?150:p?88:64:16,y=d?Math.min(1,_*s/d):0;i.vx+=h*y,i.vz+=u*y,e.jump&&(i.ground||r.coyote?(i.vy=n.jump,i.ground=!1,r.coyote=0,i.jumps=1):$n(i,"double")&&i.jumps<2&&(i.vy=n.jump*.95,i.jumps=2))}else a&&(i.vx*=.9,i.vz*=.9);Kc(i,i.vx*s,i.vz*s,t);const o=qi(i.x,i.z,i.y,t);if(i.ground&&o<i.y-.4&&(i.ground=!1,i.vy=0,r.coyote=.1),!i.ground){i.vy=Math.max(-26,i.vy-n.gravity*s);const l=i.y+i.vy*s;i.vy>0&&gs(i.x,l,i.z,t,.3)?i.vy=0:i.y=l,i.vy<=0&&i.y<=o&&(i.y=o,i.vy=0,i.ground=!0,i.jumps=0)}}const un=[],Zc=new Map,Jc=(i,e)=>(i+60)*128+e+60;for(let i=-51;i<=51;i++)for(let e=-51;e<=51;e++){const t=new Set;for(const s of[...Xc,...$c])Math.abs(i-s.x)<=s.w+.2&&Math.abs(e-s.z)<=s.h+.2&&s.t<9&&t.add(Math.round(Fo(s,i,e)*100)/100);const n=[];for(const s of t)Math.abs(qi(i,e,s,[],.02)-s)<.02&&!gs(i,s,e,[],.44)&&(n.push(un.length),un.push({x:i,y:s,z:e}));n.length&&Zc.set(Jc(i,e),n)}function mf(i,e,t=!1,n=.45){const s=Math.hypot(e.x-i.x,e.z-i.z),r=Math.max(1,Math.ceil(s/.25));let a=i.y;for(let o=1;o<=r;o++){const l=i.x+(e.x-i.x)*o/r,c=i.z+(e.z-i.z)*o/r;if(gs(l,a,c,[],n,void 0,.46))return;const h=qi(l,c,a,[],.46);if(h<a-.4){if(!t)return;if(o===r)return h}else a=h}return a}const gf=un.map(()=>[]),_f=un.map(()=>[]);un.forEach((i,e)=>{for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)if(!(!t&&!n))for(const s of Zc.get(Jc(i.x+t,i.z+n))??[]){const r=un[s],a=r.y-i.y,o=Math.hypot(t,n);if(a>.75||a<-4.6)continue;const l=a<-.75;if(l&&t&&n)continue;const c=mf(i,r,l);if(c===void 0||Math.abs(c-r.y)>.3)continue;const h=o+(l?2.5:Math.abs(a)*.3);_f[e].push({to:s,cost:h}),gf[s].push({to:e,cost:h})}});function _s(i){let e=-1,t=1/0;for(let n=Math.round(i.x)-1;n<=Math.round(i.x)+1;n++)for(let s=Math.round(i.z)-1;s<=Math.round(i.z)+1;s++)for(const r of Zc.get(Jc(n,s))??[]){const a=un[r],o=Math.hypot(a.x-i.x,a.z-i.z)+Math.abs(a.y-i.y)*2.5;o<t&&(t=o,e=r)}return e}const ji=new Map;function xf(i){let e=ji.get(i);if(e)return ji.delete(i),ji.set(i,e),e;e=new Float32Array(un.length).fill(1e6),e[i]=0;let t=[i];for(;t.length;){const n=[];for(const s of t)for(const r of gf[s]){const a=e[s]+r.cost;a<e[r.to]-1e-4&&(e[r.to]=a,n.push(r.to))}t=n}return ji.set(i,e),ji.size>40&&ji.delete(ji.keys().next().value),e}const go=(i,e)=>{const t=_s(i),n=_s(e);return t<0||n<0?Tt(i,e):xf(n)[t]};function vf(i,e,t=24){const n=_s(e),s=[];let r=_s(i);if(n<0||r<0)return[e];const a=xf(n);for(let o=0;o<t&&r!==n;o++){let l=r;for(const c of _f[r])a[c.to]+c.cost*.001<a[l]&&(l=c.to);if(l===r)break;r=l,s.push(un[r])}return r===n&&s.push(e),s}function Dm(i,e){const t=vf(i,e,5);let n=t[0]??e;for(const s of t){const r=mf(i,s);if(r!==void 0&&Math.abs(r-s.y)<.5)n=s;else if(s!==t[0])break}return Bt(i,n)}const el=new WeakMap,pd=new WeakMap;function Nm(i,e){const t=pd.get(e);return pd.set(e,{x:i.x,y:i.y,z:i.z}),!!t&&rt(t,i)<.012}const tl=new Map;function Um(i){const e=_s(i);if(!tl.has(e)){let t,n=-1e9;const s={...i,y:i.y+1.2};for(let r=0;r<un.length;r+=3){const a=un[r],o=rt(a,i);if(a.y<i.y+2.8||o<7||o>34)continue;const l=-Math.abs(o-18);l>n&&Gi(wi(a),s)&&(n=l,t=a)}tl.set(e,t)}return tl.get(e)}function Fm(i,e,t){let n,s=11;const r=wi(e);for(let a=0;a<26;a++){const o=a*2.4,l=1.6+a*.24,c=_s({x:i.x+Math.cos(o)*l,y:i.y,z:i.z+Math.sin(o)*l});if(c<0)continue;const h=un[c],u=rt(i,h)+Math.abs(h.y-i.y)*2;u<s&&!Gi(r,fs(h),t.fx)&&rt(h,e)>4&&(s=u,n=h)}return n}function Om(i,e){let t=el.get(e);(!t||t.leg!==i.leg||Math.abs(ci(t.yaw-e.yaw))>2.4)&&el.set(e,t={yaw:e.yaw,pitch:0,seen:0,foe:-1,think:e.id%5,hide:0,side:e.id%2?1:-1,plan:"",leg:i.leg,wait:0,stall:0,look:e.id%5,view:[],cast:1,rest:0,drift:0,off:0});const n=i.ps.find(S=>!S.bot),s=Gr[n&&n.team===e.team?1:i.r.ai]??Gr[1],r=1/i.r.hz,a=i.ps.filter(S=>!S.dead&&S.team!==e.team),o=e.team===i.attack,l=ys[i.exit],c=e.a<2,h=cn[e.a];--t.look<=0&&(t.look=5,t.view=a.filter(S=>Tt(e,S)<60&&la(e,S,i.fx)));const d=t.view.filter(S=>!S.dead).reduce((S,R)=>{const A=L=>Tt(e,L)-(L.bag?14:0)-(L.hp<L.max*.35?5:0);return!S||A(R)<A(S)?R:S},void 0);d&&d.id===t.foe?t.seen+=r:(t.seen=0,t.foe=(d==null?void 0:d.id)??-1),t.hide=Math.max(0,t.hide-r),t.wait=Math.max(0,t.wait-r);const p=d?Tt(e,d):99,_=e.hp/e.max;if(--t.think<=0){t.think=12+e.id%3;const S=i.ps.find($=>!$.bot&&!$.dead&&$.team===e.team),R=S&&!S.bag&&o&&i.time>i.r.duration-14?oa(S,i.loot):void 0,A=i.ps.filter($=>$!==e&&!$.dead&&$.team===e.team),L=A.find($=>$.bag),F=a.find($=>$.bag),D=$=>go(e,$),k=($,V=j=>0)=>$.reduce((j,ue)=>!j||D(ue)-V(ue)<D(j)-V(j)?ue:j,void 0),X=_<.5&&!e.bag||_<.25?k(i.packs.filter($=>!$.cd)):void 0,Z=$=>A.some(V=>{var j;return V.bot&&((j=el.get(V))==null?void 0:j.goal)===$&&D($)>1}),G=k(i.loot.filter($=>$!==R&&(o||$.drop)&&!Z($)),$=>$.value/14);if(X&&D(X)<34)t.goal=X,t.plan="治療";else if(o)if(e.bag>=350||e.bag&&(!G||D(G)>16||i.time<32)||e.bag&&i.time<25)t.goal=l,t.plan="撤離";else if(L&&(!G||D(G)>26)){const V=Et(Bt(L,l));t.goal={x:L.x+V.x*3,y:L.y,z:L.z+V.z*3},t.plan="護送"}else t.goal=G??l,t.plan="拾取";else{const $=G&&D(G)<22?G:void 0;if($)t.goal=$,t.plan="回收";else if(F){const V=go(F,l)*.55>D(F)||rt(F,l)<10;t.goal=V?F:l,t.plan="截擊"}else{const V=i.loot[Math.min(i.loot.length-1,Math.floor(e.id/2)%Math.max(1,i.loot.length))]??l;t.goal=!c&&Um(V)||V,t.plan=c?"巡守":"架點"}}!d&&t.lost&&!e.bag&&rt(e,t.lost)>2&&t.plan!=="拾取"?t.goal=t.lost:d||(t.lost=void 0),d&&(t.lost={x:d.x,y:d.y,z:d.z}),d&&!e.bag&&i.rand()<s.cover&&_<.55&&!t.hide&&!t.wait&&(e.cd.A>.25||e.cd.Q>1)&&(!c||p>6)&&(t.cover=Fm(e,d,i),t.cover&&(t.hide=1.3+e.id%3*.3,t.wait=5)),i.rand()<.22&&(t.side*=-1)}e.intent=t.hide?"掩護":t.plan;const y=t.goal??l,m={x:0,z:0,yaw:e.yaw,pitch:0},f=(S,R=.6)=>{if(rt(e,S)>R||Math.abs(e.y-S.y)>1.2){const A=Dm(e,S);return m.x=Math.sin(A),m.z=-Math.cos(A),A}return t.yaw};let x=t.yaw,E=0;if(t.hide&&t.cover)x=f(t.cover,.5);else if(d&&!e.bag&&t.plan!=="治療"&&(c?p<13:p<h.range*.8&&(t.plan!=="拾取"||p<22))){const S=c?h.range*.62:Math.min(20,h.range*.4);if(p>S+1.5)x=f(d);else{const R=Bt(e,d)+(p<S-3&&!c?Math.PI*.72:Math.PI/2)*t.side,A=_s({x:e.x+Math.sin(R)*1.4,y:e.y,z:e.z-Math.cos(R)*1.4});A>=0&&Math.abs(un[A].y-e.y)<.8&&Gi({...e,y:e.y+.8},{...un[A],y:un[A].y+.8})?(m.x=Math.sin(R)*.8,m.z=-Math.cos(R)*.8):t.side*=-1}}else x=f(y,t.plan==="截擊"?1.6:.7);if(t.stall=Math.hypot(m.x,m.z)>.5&&Math.hypot(e.vx,e.vz)>1&&Nm(e,t)?t.stall+r:Math.max(0,t.stall-r*3),t.stall>.35){const S=Math.atan2(m.x,-m.z)+t.side*(t.stall>.8?1.5:.5);m.x=Math.sin(S),m.z=-Math.cos(S),m.jump=t.stall<.8,t.stall>1.5&&(t.stall=0,t.side*=-1)}if(d){const S=h.speed?Math.min(.7,p/h.speed):0,R=s.sway*(e.a===2?1.08:1)*(.5+1/(1+t.seen*1.1))*(1+Math.min(.6,Math.hypot(d.vx,d.vz)/14)),A={x:d.x+d.vx*S*s.lead,y:d.y+1.05,z:d.z+d.vz*S*s.lead};(t.drift-=r)<=0&&(t.drift=.4+i.rand()*.6,t.off=(i.rand()+i.rand()-1)*1.1),x=Bt(e,A)+(Math.sin(i.tick*.051+e.id*9)*.6+t.off)*R,E=$r(wi(e),A)+Math.sin(i.tick*.067+e.id*5)*R*.5+(e.a===3?p*.0017:0)}const b=s.turn*r,v=ci(x-t.yaw);if(t.yaw=ci(t.yaw+Math.max(-b,Math.min(b,v*.24))),t.pitch+=Math.max(-b,Math.min(b,(E-t.pitch)*.2)),m.yaw=t.yaw,m.pitch=t.pitch,e.bag&&!e.cd.D&&!e.t.lock&&d&&p<14)return m.act="D",m;const M=i.reach(e);if(M&&rt(M,e)<i.r.pickup*.9)return m.act="F",m;if(t.cast=Math.max(0,t.cast-r),t.rest-=r,t.rest<-1.6*s.duty&&(t.rest=1.6*(1-s.duty)*(.6+i.rand()*.8)),!d||t.hide||t.seen<s.react)return m;if(!e.cd.B&&(i.tick+e.id*7)%7===0&&i.fx.some(S=>S.b&&i.ps[S.owner].team!==e.team&&Tt(S,e)<(S.speed?5:4.5)&&(S.speed||S.kind.startsWith("cast"))))return i.rand()<s.block&&(m.act="B"),m;if(!e.cd.D&&i.fx.some(S=>!S.b&&S.kind.startsWith("cast")&&S.kind!=="castA"&&i.ps[S.owner].team!==e.team&&Tt(S,e)<S.r+.6)&&i.rand()<s.dodge){m.act="D";const S=Bt(e,d)+t.side*1.6;return m.x=Math.sin(S),m.z=-Math.cos(S),m}if(c&&p>h.range+1.2&&p<12&&!e.cd.D&&!e.t.lock&&i.rand()<.03+s.dodge*.15)return m.act="D",m;if(Math.abs(v)>.2||e.t.lock)return m;const g=t.cast?void 0:km(i,e,d,p,a,_);return g&&(t.cast=s.skill*(.7+i.rand()*.6)),!g&&t.rest>0||(m.act=g??(p<h.range+(c?0:-4)?"A":void 0)),m}function km(i,e,t,n,s,r){const a=i.ps.filter(p=>p.team===e.team&&!p.dead&&Tt(p,e)<8),o=s.filter(p=>rt(p,t)<6).length,l=t.bag>0||o>1||t.hp<t.max*.55&&t.hp>45||i.time<25&&r<.7,c=ys[i.exit],h=rt(t,c)<7,u=p=>n<ms[e.a+p]&&Math.abs(t.y-e.y)<7;if(!e.cd.R&&l&&(e.a===0&&n<22||e.a===1&&n<7||e.a===2&&n<45||e.a===3&&u("R")&&(h||o>1||t.t.slow)||e.a===4&&u("R")&&(h||o>1)||e.a===5&&n<15&&r<.75))return"R";const d=(i.tick+e.id*11)%40===0;if(!e.cd.Q&&[t.bleed>=2&&n<5.6,n<16&&t.a>1&&d,n<18&&d,n<5,u("Q")&&(h||d),(r<.7||a.some(p=>p.hp<p.max*.6))&&n<25][e.a])return"Q";if(!e.cd.E&&[n<24&&n>4&&d,n<14&&n>3&&d,u("E")&&(h||d),n<20&&d,n<20&&d,u("E")&&(n<6||h)][e.a])return"E"}const zm={basic:0,splash:0,whip:1,reflect:1,bolt:1,spike:1,net:1,ring:2,ram:2,blast:2,meteor:2,shard:2,sound:2,chime:2,moon:3,quake:3,dragon:3,spikes:3,void:3,stasis:3};function Yr(i,e,t,n){if(e.dead||t<=0)return;i.ps.some(r=>!r.dead&&r.team===e.team&&r.a===5&&rt(r,e)<=7)&&(t+=12,e.t.speed=2);const s=e.hp;e.hp=Math.min(e.max,e.hp+t),n&&(n.st.heal+=e.hp-s)}const Mf=(i,e)=>e.a===3&&(rt(e,ys[i.exit])<=i.r.radius||i.fx.some(t=>t.owner===e.id&&["wall","fire","spikes"].includes(t.kind)&&rt(e,t)<t.r+1));function Fr(i,e,t,n){Mf(i,e)&&(n*=.5);const s=Et(Bt(t,e));Kc(e,s.x*n,s.z*n,i.fx)}const Bm=(i,e)=>{const t=Bt(i,e)-i.yaw;return i.t.block>0&&(rt(e,i)<.4||Math.cos(t)>-.1)};function ds(i,e,t,n,s,r,a=!1){if(t.t.safe||t.dead||t.team===e.team||t.t.dodge&&r!=="spike")return!1;const o=t.t,l=r==="basic",c=r==="thorn";if(s&&Bm(t,e))return o.block=0,o.counter=i.r.counter,t.cd.B*=.4,t.cd.Q=Math.max(0,t.cd.Q-.8),t.a===1&&!l&&(t.shield=25,o.shield=2,t.cd.E=Math.max(0,t.cd.E-1.5)),$n(t,"riposte")&&Zt(i,t,"riposte",t,4.2,.16,32),rt(e,t)<5&&(e.t.lock=Math.max(e.t.lock,.55),e.t.combat=i.r.combat),t.st.parry++,i.emit("parry",t,e,0,r),!1;let h=a?"head":"hit";if(a&&(n*=i.r.head),r==="whip"&&t.bleed&&(n+=18*t.bleed,Yr(i,e,12*t.bleed),t.bleed=o.bleed=0,h="burst"),!c){l&&e.t.charge&&(n*=2,e.t.charge=0,h="crit"),e.t.counter?(n*=1.4,e.t.counter=0,h="counter"):e.t.buff&&i.rand()<.24&&(n*=1.5,h="crit"),n*=i.r.ttk*(o.weak?1.12:1)*(Mf(i,t)?.88:1),e.a===0&&((l||r==="ring")&&(t.bleed=Math.min(3,t.bleed+1),o.bleed=6),l||(o.weak=2)),n>0&&!["fire","net"].includes(r)&&Fr(i,t,e,Math.min(.24,n*.003));const d={quake:1.1,ram:.55,riposte:.7}[r];d&&(o.air=d,t.vy=d*9.5,t.ground=!1,Fr(i,t,e,1.6)),r==="chime"&&(o.mute=1.2,o.weak=2),r==="decoy"&&(o.slow=1.6),r==="spike"&&(o.dodge=0,t.vx=t.vz=0,o.lock=.3);for(const p of i.fx)p.kind==="stasis"&&i.ps[p.owner].team===t.team&&rt(p,t)<p.r&&(p.damage+=n,n*=.45)}const u=Math.min(n,t.shield);if(t.shield-=u,t.st.soak+=u,n=Math.min(t.hp,n-u),t.hp-=n,e.st.dmg+=n,t.st.taken+=n,e.st.src[r==="fire"?2:zm[r]??4]+=n,l&&(e.st.hit++,a&&e.st.head++),o.hit=.16,o.combat=e.t.combat=i.r.combat,t.assist[e.id]=i.tick,e.cd.R=Math.max(0,e.cd.R-n*i.r.chargePerDamage),r==="moon"&&Yr(i,e,n*.2),l&&$n(e,"leech")&&(e.hp=Math.min(e.max,e.hp+n*.2)),t.hp>0&&t.hp<t.max*.3&&$n(t,"aegis")&&!t.cd.aegis&&(t.shield=80,o.shield=4,t.cd.aegis=25,i.emit("aegis",t)),i.emit(h,e,t,Math.round(n),r),t.history=t.history.filter(d=>i.tick-d.tick<=i.r.hz*3).slice(-11),t.history.push({from:e.id,key:r,n:Math.round(n),tick:i.tick}),t.hp<=0){t.deaths++,t.dead=t.team===i.attack?i.r.quick&&i.time>i.r.suddenDeath?i.r.attackRevive:-1:Yp(t.deaths,i.r),e.kills++,e.gold+=i.r.bounty,t.st.deaths++,t.st.streak=0,e.st.best=Math.max(e.st.best,++e.st.streak),t.bag&&e.st.stop++;for(const d of i.ps)d!==e&&d.team===e.team&&t.assist[d.id]!==void 0&&i.tick-t.assist[d.id]<6*i.r.hz&&d.st.assist++;$n(e,"echo")&&(e.cd.Q=e.cd.E=0),i.emit("kill",e,t,Math.round(n),r),t.bag&&i.loot.push({x:t.x,y:t.y,z:t.z,value:t.bag,drop:!0}),t.bag=t.bar=0;for(const d of i.ps)if(d.a===0&&i.tick-t.assist[d.id]<5*i.r.hz)for(const p of["Q","E"])d.cd[p]=Math.max(0,d.cd[p]-2)}return l&&e.a<2&&t.a===2&&ds(i,t,e,14,!1,"thorn"),!0}function Zt(i,e,t,n,s,r,a=0,o=!1,l=0,c=e.yaw,h=0,u=0){const d={kind:t,x:n.x,y:n.y,z:n.z,yaw:c,pitch:u,r:s,life:r,damage:a,b:o,speed:l,owner:e.id,hp:0,hits:[],stage:0,time:0,wait:h,period:0,vy:0};return i.fx.push(d),d}function yf(i,e,t,n=i.yaw,s=i.pitch){const r=ms[e]??0,a=wi(i),o=Et(n,s),l=Math.max(.05,Math.hypot(o.x,o.z)),c=Js(a,o,r/l,t),h=c.hit?c.n.y>.5?0:.5:0,u=Math.max(0,c.t-h/l),d={x:a.x+o.x*u,y:a.y+o.y*u,z:a.z+o.z*u};return(!c.hit||c.n.y<=.5)&&(d.y=qi(d.x,d.z,d.y,t,.05,.05)),d}function Hm(i,e,t){const n=e.t;if(n.safe=0,n.combat=i.r.combat,t==="A"){const o=cn[e.a],l=n.chain?e.combo%o.chain.length:0,c=o.chain[l],h=n.buff?.8:1;e.cd.A=c.gap*h,n.lock=c.wind+.05,n.chain=c.gap+.45,e.stage=l,e.combo=l+1,e.anim="Attack_"+((o.chain.length>1?l:0)+1),i.emit("swing",e,e,l,t);const u=Zt(i,e,"castA",e,.3,c.wind,c.damage,c.block);u.stage=l;return}const s=Be[e.a].skills[t];e.st.cast["QER".indexOf(t)]++,e.cd[t]=s.cd,n.lock=s.wind+.12,e.anim={Q:"Skill_Q",E:"Skill_E",R:"Ult_Cast"}[t],$n(e,"overload")&&(n.charge=4,e.cd.A=0),i.emit(t==="R"?"ult":"warn",e,e,0,t);const r=e.a+t,a=r in ms;Zt(i,e,"cast"+t,a?yf(e,r,i.fx):e,Zs[r]??1,s.wind,s.damage,s.blockable).stage=e.a}function Gm(i,e,t){const n=t.kind.slice(-1),s=e.yaw,r=e.pitch,a=t.damage,o=t.b,l=wi(e);l.y-=.08;const c=(d,p,_,y,m=a,f=o,x=s,E=r,b=0)=>Zt(i,e,d,l,p,y/_,m,f,_,x,b,E),h=(d,p,_,y,m=a,f=o)=>Zt(i,e,d,p,_,y,m,f,0,s,0,r),u=d=>({...d,y:qi(d.x,d.z,e.y+.3,i.fx,.5)});if(n==="A"){e.st.shot++;const d=cn[e.a],p="basic";if(!d.speed)h(p,e,d.range,.12).stage=t.stage;else{const _=c(p,d.r,d.speed,d.range);_.stage=t.stage,e.a===3&&(_.vy=2.2)}return}switch(e.a+n){case"0Q":h("whip",e,6.4,.24);break;case"0E":c("ring",.55,24,70,a,!0);break;case"0R":for(let d=0;d<2;d++)c("moon",1.5,32,46,a/2,!d,s+(d?-.04:.04),r,d*.24).stage=d;break;case"1Q":h("swords",e,3.4,2.6);break;case"1E":Object.assign(Zt(i,e,"ram",u(Gs(e,s,1)),2.1,24/17,a,o,17),{});break;case"1R":for(const d of[-1,1])h("quake",u(Gs(e,s,d*4.6)),4.7,.38);break;case"2Q":{for(const p of i.fx)p.owner===e.id&&p.kind==="tower"&&(p.life=0);const d=u(Gs(e,s,1.5));h("tower",gs(d.x,d.y,d.z,i.fx,.4,1,.3)?{...e}:d,.7,30).hp=120;break}case"2E":h("barrel",t,.6,1.2).hp=35;break;case"2R":for(let d=0;d<3;d++)c("dragon",.7,62,75,40,!d,s,r,d*.22).stage=d;break;case"3Q":h("spike",e,5.4,.2);for(let d=-2;d<=2;d++){const p=u(Gs(e,s+d*.36,3.1));!gs(p.x,p.y,p.z,i.fx,.5,2,.5)&&!i.ps.some(_=>!_.dead&&Tt(_,p)<1.2)&&h("wall",p,.6,5.5)}break;case"3E":Zt(i,e,"meteor",u(Gs(e,s,1)),.95,34/17,a,o,17);break;case"3R":h("spikes",t,5.4,2.6);break;case"4Q":h("net",t,4.2,2.2);break;case"4E":for(let d=0;d<3;d++)c(d===2?"chime":"sound",1+d*.45,26,34,[15,20,30][d],o,s,r,d*.24).stage=d;break;case"4R":h("void",t,1,3.5);break;case"5Q":h("flag",e,6,5);break;case"5E":h("sanctum",t,5.4,4.5);break;case"5R":h("stasis",t,5.4,3.5)}}const Vm=["ram","moon","dragon","sound","chime"];function Sf(i,e,t,n,s,r){e.hp-=s,r&&e.kind==="tower"&&ds(i,n,t,14,!1,"thorn"),e.hp<=0&&(e.life=0)}function Wm(i,e,t,n){const s=Gs(t,t.yaw,t.speed*n);if(t.kind==="ram")for(const a of i.fx)a.kind==="wall"&&rt(a,s)<2.7&&(a.life=0);if(gs(s.x,t.y,s.z,i.fx,.35,.9,.65))return!1;const r=qi(s.x,s.z,t.y,i.fx,.65);return t.x=s.x,t.z=s.z,t.y=Math.max(r,t.y-9*n),!0}function Xm(i,e,t,n){const s=t.kind==="ram"||t.kind==="meteor",r=s?1:Math.max(1,Math.ceil(t.speed*n/.7)),a=n/r;for(let o=0;o<r&&t.life>0;o++){if(s)Wm(i,e,t,a)||(t.life=0);else{const l=Et(t.yaw,t.pitch),c={x:l.x*t.speed,y:l.y*t.speed+t.vy,z:l.z*t.speed},h=Math.hypot(c.x,c.y,c.z);t.kind==="basic"&&e.a===3&&(t.vy-=11*a);const u=Js(t,{x:c.x/h,y:c.y/h,z:c.z/h},h*a,i.fx);if(t.x+=c.x/h*u.t,t.y+=c.y/h*u.t,t.z+=c.z/h*u.t,u.hit){if(t.kind==="ring"&&t.stage++<5){const d=2*(l.x*u.n.x+l.y*u.n.y+l.z*u.n.z),p={x:l.x-d*u.n.x,y:l.y-d*u.n.y,z:l.z-d*u.n.z};t.yaw=Math.atan2(p.x,-p.z),t.pitch=Math.asin(Math.max(-1,Math.min(1,p.y))),t.damage*=1.2,t.hits=[],t.x+=u.n.x*.05,t.y+=u.n.y*.05,t.z+=u.n.z*.05,i.emit("ricochet",e,e,0,t.kind,t);continue}t.life=0,i.emit("impact",e,e,0,t.kind,t)}}$m(i,e,t)}if(t.kind==="meteor"&&t.period<=0&&t.life>0&&(Zt(i,e,"fire",t,1,1.4,5),t.period=.13),t.life<=0){if(t.kind==="meteor")for(const o of[-.65,0,.65])Zt(i,e,"shard",{...t,y:t.y+.7},.35,.6,16,!0,15,t.yaw+Math.PI+o);t.kind==="basic"&&e.a===3&&Zt(i,e,"splash",t,2.6,.14,27,!1).hits.push(...t.hits)}}function $m(i,e,t){const n=t.kind==="ram"||t.kind==="meteor",s=n?{...t,y:t.y+.8}:t;for(const r of i.fx){const a=i.ps[r.owner];if(!(r.life<=0||r===t||a.team===e.team)){if(["swords","void"].includes(r.kind)&&Tt(s,{...r,y:r.y+1.1})<r.r){if(r.kind==="swords"&&t.kind!=="reflect"){const o=fs(e);Zt(i,a,"reflect",s,.4,1.6,26,!0,34,Bt(s,o),0,$r(s,o)),i.emit("ricochet",a,a,0,"reflect",s)}t.life=0;return}if(r.hp>0&&Tt(s,{...r,y:r.y+.7})<r.r+t.r+.2){Sf(i,r,e,a,t.damage,!1),t.life=0,i.emit("impact",e,e,0,t.kind,s);return}}}for(const r of i.ps){if(r.dead||r.team===e.team||t.hits.includes(r.id)||hf(r,s)>t.r+.4)continue;const a=ds(i,e,r,t.damage,t.b,t.kind,t.kind==="basic"&&e.a!==3&&s.y>r.y+1.42);if(t.hits.push(r.id),t.kind==="bolt"||t.kind==="dragon"&&t.stage===2){const o=Zt(i,e,"blast",r,2.2,.14,t.kind==="bolt"?7:30);(!a||t.kind==="bolt")&&o.hits.push(r.id)}if(t.kind==="ring"&&a&&t.stage++<5){const o=oa(t,i.ps.filter(l=>!l.dead&&l.team!==e.team&&l!==r&&rt(l,t)<16));o?(t.yaw=Bt(t,o),t.pitch=$r(t,fs(o))):t.yaw+=Math.PI,t.damage*=1.2,t.hits=[r.id];break}if(!Vm.includes(t.kind)){t.life=0;break}}}const qm=(i,e,t=2.5)=>rt(i,e)<=i.r&&e.y>i.y-1.5&&e.y<i.y+t;function Ym(i,e){for(const t of[...i.fx]){if(t.life<=0)continue;if(t.wait>0){if(t.wait-=e,t.wait<=0&&t.speed){const o=i.ps[t.owner];o.dead?t.life=0:(Object.assign(t,wi(o)),t.y-=.08,t.yaw=o.yaw,t.pitch=o.pitch,i.emit("shot",o,o,t.stage,t.kind))}continue}const n=i.ps[t.owner],s=t.kind;if(t.life-=e,t.time+=e,t.period-=e,s.startsWith("cast")){if(n.dead||n.t.mute||n.t.air){t.life=0;continue}n.a+s.slice(-1)in ms||(t.x=n.x,t.y=n.y,t.z=n.z,t.yaw=n.yaw),t.life<=0&&(Gm(i,n,t),i.emit("release",n,n,t.stage,s.slice(-1)));continue}if(t.speed){Xm(i,n,t,e);continue}if(s==="wall")continue;if(s==="flag"||s==="swords"){if(n.dead){t.life=0;continue}t.x=n.x,t.y=n.y,t.z=n.z}if(s==="swords")continue;if(s==="tower"){const o={...t,y:t.y+1.3},l=oa(t,i.ps.filter(c=>!c.dead&&c.team!==n.team&&Tt(c,t)<20&&Gi(o,fs(c),i.fx)));if(l&&t.period<=0){for(let c=0;c<3;c++)Zt(i,n,"bolt",o,.22,.8,13,!0,30,Bt(t,l),.02+c*.13,$r(o,fs(l))).hits=[];t.yaw=Bt(t,l),t.period=2.4}continue}if(s==="barrel"){if(t.life<=0){Zt(i,n,"blast",t,4,.16,65),Zt(i,n,"fire",t,3.6,3,12),i.emit("boom",n,n,0,s,t);for(const o of i.fx)o.kind==="barrel"&&o!==t&&Tt(t,o)<4.2&&(o.life=Math.min(o.life,.02))}continue}if(s==="decoy"){t.life<=0&&(Zt(i,n,"decoyburst",t,3.2,.14,34),i.emit("boom",n,n,0,s,t));continue}s==="void"&&(t.r=1.1+t.time*1.45),s==="spikes"&&(t.r=t.stage%2?3.2:5.4-t.time*.57);const r=t.period<=0;r&&(t.period=s==="fire"||s==="spikes"?.5:1,t.stage+=["basic","whip","quake","spike"].includes(s)?0:1);const a=s==="basic"||s==="whip"||s==="spike";if(a&&(t.x=n.x,t.y=n.y,t.z=n.z,r))for(const o of i.fx)o.hp>0&&i.ps[o.owner].team!==n.team&&Tt(o,t)<t.r&&Sf(i,o,n,i.ps[o.owner],t.damage,!0);for(const o of i.ps){if(o.dead||!qm(t,o,s==="void"?5:s==="basic"?3:2.6))continue;const l=o.team===n.team;if(s==="flag"){l?(r&&Yr(i,o,20,n),o.t.buff=.15):o.t.weak=.15;continue}if(s==="stasis"){t.life<=0&&(l?Yr(i,o,t.damage*.55,n):ds(i,n,o,t.damage*.7,!1,s));continue}if(!l){if(s==="sanctum"){o.t.slow=.2,r&&Fr(i,o,t,1.7);continue}if(s==="void"){o.t.jam=.06,Fr(i,o,t,-e*2.4),t.life<=0&&ds(i,n,o,t.damage*Math.max(.5,1-rt(t,o)/t.r*.5),!1,s);continue}if(s==="fire"||s==="spikes"){r&&o.y-t.y<.9&&(s==="fire"||t.stage<=5)&&ds(i,n,o,s==="fire"?t.damage:t.damage/5,!1,s);continue}if(s==="net"&&t.hits.includes(o.id)){Fr(i,o,t,-e*2.2),o.t.slow=.12;continue}if(!(t.hits.includes(o.id)||t.hits.includes(-10-o.id))){if(a){const c={x:n.x,y:n.y+cf,z:n.z},h=Et(n.yaw,s==="basic"?n.pitch:0),u={x:o.x,y:Math.max(o.y+.4,Math.min(o.y+1.6,c.y+h.y*rt(c,o))),z:o.z},d=Tt(c,u)||1,p=((u.x-c.x)*h.x+(u.y-c.y)*h.y+(u.z-c.z)*h.z)/d;if(s!=="whip"&&rt(c,o)>.6&&p<(s==="basic"?.5:.2)||s==="basic"&&d>t.r+.4)continue;if(s==="whip"){const _=Bt(t,o)-n.yaw;if(Math.min(Math.abs(Math.sin(_)),Math.abs(Math.cos(_)))*rt(t,o)>1.25)continue}if(!la(n,o,i.fx))continue}else if(["blast","splash","riposte","decoyburst"].includes(s)&&!Gi({...t,y:t.y+.6},fs(o),i.fx)&&rt(t,o)>.8)continue;t.hits.push(ds(i,n,o,t.damage,t.b,s==="decoyburst"?"decoy":s)?o.id:-10-o.id)}}}}i.fx=i.fx.filter(t=>t.life>0)}class ca{constructor(e={...cr},t=[2],n=t.length){O(this,"tick",0);O(this,"leg",0);O(this,"phase","prep");O(this,"time");O(this,"attack",0);O(this,"exit",0);O(this,"rotate",0);O(this,"spawn",0);O(this,"seed");O(this,"seq",0);O(this,"scores",[0,0]);O(this,"ps",[]);O(this,"fx",[]);O(this,"events",[]);O(this,"loot",[]);O(this,"packs",Em.map(e=>({...e,cd:0})));O(this,"legs",[]);this.r=e,this.time=e.prep,this.seed=e.seed;for(let s=0;s<Math.min(e.size*2,t.length+e.bots);s++)this.ps.push(hd(s,t[s]>=0?t[s]:this.draft(s),e.gold,!(t[s]>=0)||s>=n));this.reset()}draft(e){const t=this.ps.filter(s=>s.team===e%2).map(s=>s.a),n=[0,1,2,3,4,5].filter(s=>!t.includes(s));return n[Math.floor(this.rand()*n.length)]}rand(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}emit(e,t,n=t,s=0,r="",a=n){this.events.push({kind:e,id:t.id,target:n.id,x:a.x,y:a.y,z:a.z,n:s,tick:this.tick,source:r,seq:++this.seq}),this.events.length>48&&this.events.shift()}addLoot(e=!1){const t=Tm.filter(a=>(!e||a.hot)&&!this.loot.some(o=>Tt(a,o)<1));if(!t.length||this.loot.length>=this.r.maxLoot)return;const n=t[Math.floor(this.rand()*t.length)],s=this.rand(),r=this.r.weights;this.loot.push({x:n.x,y:n.y,z:n.z,value:this.r.tiers[n.hot?2:s<r[0]?0:s<r[1]?1:2],drop:!1})}reset(){this.attack=this.leg%2,this.fx=[],this.loot=[],this.phase="prep",this.time=this.r.prep,this.rotate=this.r.rotate,this.spawn=this.r.lootEvery,this.exit=Math.floor(this.rand()*4),this.addLoot(!0);for(let e=1;e<this.r.firstLoot;e++)this.addLoot();this.packs.forEach(e=>e.cd=0),this.ps.forEach(e=>{this.respawn(e,!0),e.free=1;const t=cs.map((n,s)=>s).filter(n=>!e.mods.includes(n));e.offer=Array.from({length:Math.min(3,t.length)},()=>t.splice(Math.floor(this.rand()*t.length),1)[0]),e.bot&&this.purchase(e,Math.floor(this.rand()*3))})}purchase(e,t){const n=e.offer[t];return this.phase!=="prep"||n===void 0||n<0||e.mods.includes(n)||e.mods.length>=this.r.maxMods||!e.free&&e.gold<this.r.extra?!1:(e.free?e.free=0:e.gold-=this.r.extra,e.mods.push(n),e.offer[t]=-1,!0)}respawn(e,t=!1){const{id:n,a:s,gold:r,mods:a,offer:o,free:l,bot:c,kills:h,score:u,deaths:d,ack:p,name:_,st:y}=e,m=e.cd.R;Object.assign(e,hd(n,s,r,c),{mods:a,offer:o,free:l,kills:h,score:u,ack:p,name:_,st:y,deaths:t?0:d},wm[n%2][Math.floor(n/2)%5]),t||(e.cd.R=m),this.r.quick&&(e.t.safe=this.r.protection),this.r.size===1&&(e.x=0)}extractTime(e){return this.r.extract*($n(e,"extract")?.6:1)}inExit(e){const t=ys[this.exit];return rt(e,t)<=this.r.radius&&Math.abs(e.y-t.y)<2}objective(e,t){!e.bag||e.team!==this.attack||(this.inExit(e)?!e.t.air&&!e.t.mute&&!e.t.jam&&(e.bar+=t):$n(e,"extract")||(e.bar=Math.max(0,e.bar-t*this.r.decay)),e.bar+1e-8>=this.extractTime(e)&&(this.scores[e.team]+=e.bag,e.score+=e.bag,e.gold+=e.bag,this.emit("bank",e,e,e.bag),e.bar=e.bag=0))}reach(e){return oa(e,this.loot.filter(t=>(e.team===this.attack||this.r.recoverDrops&&t.drop)&&Math.abs(t.y-e.y)<1.6))}collect(e,t){const n=this.reach(e);!n||rt(n,e)>=t*($n(e,"magnet")?2:1)||!Gi({x:e.x,y:e.y+1.2,z:e.z},{...n,y:n.y+.7},this.fx)||(this.loot.splice(this.loot.indexOf(n),1),e.t.safe=0,e.team===this.attack?(e.bag+=n.value,e.st.loot++):(e.gold+=this.r.salvage,e.st.save++),this.emit(n.value>=350?"rare":"loot",e,e,n.value))}action(e,t,n){const s=e.t;t.act&&(!e.ttl||t.act!=="A")&&(e.buffer=t.act,e.ttl=this.r.buffer);const r=e.ttl>0?e.buffer:"";if(e.ttl=Math.max(0,e.ttl-n),(r==="D"||r==="B")&&!e.cd[r]&&s.lock<=.12&&!this.fx.some(a=>a.owner===e.id&&a.kind.startsWith("cast"))&&(s.lock=0),!(!r||s.lock||s.mute||s.air||s.dodge||s.block)){if(r==="F")this.collect(e,this.r.pickup);else{if(e.cd[r]>0)return;if(r==="D"){$n(e,"decoy")&&Zt(this,e,"decoy",e,.6,.8),this.emit("dash",e),s.dodge=this.r.dodge,e.cd.D=this.r.dodgeCD;const a=Et(Math.hypot(t.x,t.z)>.1?Bt({x:0,z:0},t):e.yaw);e.vx=a.x*this.r.dodgeSpeed,e.vz=a.z*this.r.dodgeSpeed,e.ground||(e.vy=Math.max(e.vy,.5))}else r==="B"?(s.block=this.r.block,e.cd.B=this.r.blockCD,s.combat=this.r.combat,this.emit("guard",e)):Hm(this,e,r)}e.ttl=0,e.buffer=""}}step(e={}){if(this.phase==="end")return;const t=1/this.r.hz;if(this.tick++,this.time-=t,this.phase==="break"){this.time<=0&&(this.leg++,this.reset());return}if(this.phase==="prep"){for(const n of this.ps){const s=e[n.id];(s==null?void 0:s.buy)!=null&&this.purchase(n,s.buy),s&&(n.yaw=s.yaw,n.pitch=s.pitch)}if(this.time<=0){for(const n of this.ps)n.free&&this.purchase(n,n.offer.findIndex(s=>s>=0));this.time=this.r.duration,this.phase="play",this.emit("start",this.ps[0])}return}(this.rotate-=t)<=0&&(this.exit=(this.exit+1+Math.floor(this.rand()*3))%4,this.rotate=this.r.rotate,this.emit("rotate",this.ps[0])),(this.spawn-=t)<=0&&(this.addLoot(this.rand()<.3),this.spawn=this.r.lootEvery);for(const n of this.packs)n.cd=Math.max(0,n.cd-t);for(const n of this.ps){if(n.dead){n.dead>0&&(n.cd.R=Math.max(0,n.cd.R-t),(n.dead-=t)<=0&&this.respawn(n));continue}const s=n.t;n.st.time+=t,n.st.move+=Math.hypot(n.vx,n.vz)*t;for(const a of Object.keys(s))s[a]=Math.max(0,s[a]-t);for(const a of Object.keys(n.cd))n.cd[a]=Math.max(0,n.cd[a]-t);s.shield||(n.shield=0),s.bleed||(n.bleed=0);const r=n.bot?Om(this,n):e[n.id]||Am(n.yaw);Im(n,r,this.fx,this.r,t),this.r.quick&&!n.bot&&!n.t.mute&&!n.t.air&&!n.t.dodge&&this.collect(n,this.r.magnet),this.action(n,r,t);for(const a of this.ps)if(n!==a&&!a.dead&&Math.abs(n.y-a.y)<1.6&&rt(n,a)<.87){const o=Et(Bt(a,n)),l=.5*(.87-rt(n,a));Kc(n,o.x*l,o.z*l,this.fx)}for(const a of this.packs)!a.cd&&n.hp<n.max&&hf(n,{...a,y:a.y+.6})<1.3&&(Yr(this,n,this.r.med),a.cd=this.r.medEvery,this.emit("med",n))}Ym(this,t);for(const n of this.ps)n.dead||this.objective(n,t);if(this.time<=0||this.ps.some(n=>n.team===this.attack)&&!this.ps.some(n=>n.team===this.attack&&n.dead>=0)||this.r.goal>0&&this.scores[this.attack]>=this.r.goal){this.phase=this.leg+1>=this.r.rounds*2?"end":"break";const n=this.legs.reduce((r,a)=>({s:[r.s[0]+a.s[0],r.s[1]+a.s[1]],k:[r.k[0]+a.k[0],r.k[1]+a.k[1]]}),{s:[0,0],k:[0,0]}),s=[0,1].map(r=>this.ps.reduce((a,o)=>a+(o.team===r?o.kills:0),0));this.legs.push({s:this.scores.map((r,a)=>r-n.s[a]),k:s.map((r,a)=>r-n.k[a]),t:Math.round(this.r.duration-Math.max(0,this.time))}),this.time=this.r.break,this.emit("over",this.ps[0])}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qc="188",Km=0,md=1,Zm=2,Or=1,Jm=2,Lr=3,Vi=0,fn=1,kn=2,ps=0,kr=1,_o=2,gd=3,_d=4,bf=5,Vs=100,Qm=101,jm=102,e0=103,t0=104,n0=200,Ef=201,i0=202,s0=203,Tf=204,jc=205,r0=206,a0=207,o0=208,l0=209,c0=210,h0=211,d0=212,u0=213,f0=214,$l=0,ql=1,Yl=2,Kr=3,Kl=4,Zl=5,Jl=6,Ql=7,wf=0,p0=1,m0=2,Ei=0,eh=1,th=2,nh=3,ih=4,sh=5,rh=6,Oo=7,xd="attached",g0="detached",Af=300,Wi=301,xs=302,Qa=303,ja=304,nr=1e3,ai=1001,xo=1002,yt=1003,eo=1004,jl=1005,Jt=1006,Rf=1007,Xi=1008,Tn=1009,Cf=1010,Pf=1011,Zr=1012,ah=1013,ui=1014,wn=1015,pn=1016,oh=1017,lh=1018,ir=1020,Lf=35902,If=35899,Df=1021,Nf=1022,qn=1023,Ai=1026,Si=1027,ch=1028,hh=1029,vs=1030,dh=1031,uh=1033,to=33776,no=33777,io=33778,so=33779,ec=35840,tc=35841,nc=35842,ic=35843,sc=36196,rc=37492,ac=37496,oc=37488,lc=37489,vo=37490,cc=37491,hc=37808,dc=37809,uc=37810,fc=37811,pc=37812,mc=37813,gc=37814,_c=37815,xc=37816,vc=37817,Mc=37818,yc=37819,Sc=37820,bc=37821,Ec=36492,Tc=36494,wc=36495,Ac=36283,Rc=36284,Mo=36285,Cc=36286,_0=2200,x0=2201,v0=2202,Jr=2300,Qr=2301,nl=2302,vd=2303,$s=2400,qs=2401,yo=2402,fh=2500,M0=2501,y0=0,Uf=1,Pc=2,S0=3200,Lc=0,b0=1,ki="",Ut="srgb",xn="srgb-linear",So="linear",ct="srgb",il=7680,E0=519,T0=512,w0=513,A0=514,Ff=515,R0=516,C0=517,Of=518,kf=519,zf=35044,Ic=35048,Md="300 es",Yn=2e3,jr=2001;function P0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function L0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function I0(){const i=ea("canvas");return i.style.display="block",i}const yd={};function bo(...i){const e="THREE."+i.shift();console.log(e,...i)}function Bf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=Bf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=Bf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Kn(...i){const e=i.join(" ");e in yd||(yd[e]=!0,Ce(...i))}function D0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const N0={[$l]:$l,[Yl]:Jl,[Kl]:Kl,[Kr]:Zl,[ql]:ql,[Jl]:Yl,[Ql]:Ql,[Zl]:Kr};class Yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sd=1234567;const zr=Math.PI/180,sr=180/Math.PI;function fi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function ph(i,e){return(i%e+e)%e}function U0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function F0(i,e,t){return i!==e?(t-i)/(e-i):0}function Br(i,e,t){return(1-t)*i+t*e}function O0(i,e,t,n){return Br(i,e,1-Math.exp(-t*n))}function k0(i,e=1){return e-Math.abs(ph(i,e*2)-e)}function z0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function B0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function H0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function G0(i,e){return i+Math.random()*(e-i)}function V0(i){return i*(.5-Math.random())}function W0(i){i!==void 0&&(Sd=i);let e=Sd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function X0(i){return i*zr}function $0(i){return i*sr}function q0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Y0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Eo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function K0(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*p,o*h,o*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ko(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=ko(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=ko(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Z0={DEG2RAD:zr,RAD2DEG:sr,generateUUID:fi,clamp:tt,euclideanModulo:ph,mapLinear:U0,inverseLerp:F0,lerp:Br,damp:O0,pingpong:k0,smoothstep:z0,smootherstep:B0,randInt:H0,randFloat:G0,randFloatSpread:V0,seededRandom:W0,degToRad:X0,radToDeg:$0,isPowerOfTwo:q0,ceilPowerOfTwo:Y0,floorPowerOfTwo:Eo,setQuaternionFromProperEuler:K0,normalize:gh,denormalize:mh},Bh=class Bh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;let Pe=Bh;class mn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],_=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==p||h!==_){let m=l*d+c*p+h*_+u*y;m<0&&(d=-d,p=-p,_=-_,y=-y,m=-m);let f=1-o;if(m<.9995){const x=Math.acos(m),E=Math.sin(x);f=Math.sin(f*x)/E,o=Math.sin(o*x)/E,l=l*f+d*o,c=c*f+p*o,h=h*f+_*o,u=u*f+y*o}else{l=l*f+d*o,c=c*f+p*o,h=h*f+_*o,u=u*f+y*o;const x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*p-c*d,e[t+1]=l*_+h*d+c*u-o*p,e[t+2]=c*_+h*p+o*d-l*u,e[t+3]=h*_-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u-d*p*_;break;case"YXZ":this._x=d*h*u+c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u+d*p*_;break;case"ZXY":this._x=d*h*u-c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u-d*p*_;break;case"ZYX":this._x=d*h*u-c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u+d*p*_;break;case"YZX":this._x=d*h*u+c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u-d*p*_;break;case"XZY":this._x=d*h*u-c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u+d*p*_;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Hh=class Hh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hh.prototype.isVector3=!0;let I=Hh;const sl=new I,bd=new mn,Gh=class Gh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],_=n[8],y=s[0],m=s[3],f=s[6],x=s[1],E=s[4],b=s[7],v=s[2],M=s[5],g=s[8];return r[0]=a*y+o*x+l*v,r[3]=a*m+o*E+l*M,r[6]=a*f+o*b+l*g,r[1]=c*y+h*x+u*v,r[4]=c*m+h*E+u*M,r[7]=c*f+h*b+u*g,r[2]=d*y+p*x+_*v,r[5]=d*m+p*E+_*M,r[8]=d*f+p*b+_*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,_=t*u+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rl.makeScale(e,t)),this}rotate(e){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rl.makeRotation(-e)),this}translate(e,t){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Gh.prototype.isMatrix3=!0;let Ve=Gh;const rl=new Ve,Ed=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J0(){const i={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?So:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xn]:{primaries:e,whitePoint:n,transfer:So,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}const Qe=J0();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Es;class Q0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Es===void 0&&(Es=ea("canvas")),Es.width=e.width,Es.height=e.height;const s=Es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ea("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ti(t[n]/255)*255):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let j0=0;class _h{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(al(s[a].image)):r.push(al(s[a]))}else r=al(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Q0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}let eg=0;const ol=new I;class Xt extends Yi{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,n=ai,s=ai,r=Jt,a=Xi,o=qn,l=Tn,c=Xt.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=fi(),this.name="",this.source=new _h(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nr:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nr:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Af;Xt.DEFAULT_ANISOTROPY=1;const Vh=class Vh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=tt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],_=l[9],y=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,b=(p+1)/2,v=(f+1)/2,M=(h+d)/4,g=(u+y)/4,S=(_+m)/4;return E>b&&E>v?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=g/n):b>v?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=S/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=g/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-_)*(m-_)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vh.prototype.isVector4=!0;let lt=Vh;class tg extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new _h(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gn extends tg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Hf extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ng extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const No=class No{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,_,y,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,_,y,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=_,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new No().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,p=a*u,_=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+_*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,p=l*u,_=c*h,y=c*u;t[0]=d+y*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-_,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,p=l*u,_=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,p=a*u,_=o*h,y=o*u;t[0]=l*h,t[4]=_*c-p,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=_*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+_,t[10]=d-y*u}else if(e.order==="XZY"){const d=a*l,p=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=p*u-_,t[2]=_*u-p,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ig,e,sg)}lookAt(e,t,n){const s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Li.crossVectors(n,yn),Li.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Li.crossVectors(n,yn)),Li.normalize(),ga.crossVectors(yn,Li),s[0]=Li.x,s[4]=ga.x,s[8]=yn.x,s[1]=Li.y,s[5]=ga.y,s[9]=yn.y,s[2]=Li.z,s[6]=ga.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],_=n[2],y=n[6],m=n[10],f=n[14],x=n[3],E=n[7],b=n[11],v=n[15],M=s[0],g=s[4],S=s[8],R=s[12],A=s[1],L=s[5],F=s[9],D=s[13],k=s[2],X=s[6],Z=s[10],G=s[14],$=s[3],V=s[7],j=s[11],ue=s[15];return r[0]=a*M+o*A+l*k+c*$,r[4]=a*g+o*L+l*X+c*V,r[8]=a*S+o*F+l*Z+c*j,r[12]=a*R+o*D+l*G+c*ue,r[1]=h*M+u*A+d*k+p*$,r[5]=h*g+u*L+d*X+p*V,r[9]=h*S+u*F+d*Z+p*j,r[13]=h*R+u*D+d*G+p*ue,r[2]=_*M+y*A+m*k+f*$,r[6]=_*g+y*L+m*X+f*V,r[10]=_*S+y*F+m*Z+f*j,r[14]=_*R+y*D+m*G+f*ue,r[3]=x*M+E*A+b*k+v*$,r[7]=x*g+E*L+b*X+v*V,r[11]=x*S+E*F+b*Z+v*j,r[15]=x*R+E*D+b*G+v*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],_=e[3],y=e[7],m=e[11],f=e[15],x=l*p-c*d,E=o*p-c*u,b=o*d-l*u,v=a*p-c*h,M=a*d-l*h,g=a*u-o*h;return t*(y*x-m*E+f*b)-n*(_*x-m*v+f*M)+s*(_*E-y*v+f*g)-r*(_*b-y*M+m*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],_=e[12],y=e[13],m=e[14],f=e[15],x=t*o-n*a,E=t*l-s*a,b=t*c-r*a,v=n*l-s*o,M=n*c-r*o,g=s*c-r*l,S=h*y-u*_,R=h*m-d*_,A=h*f-p*_,L=u*m-d*y,F=u*f-p*y,D=d*f-p*m,k=x*D-E*F+b*L+v*A-M*R+g*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/k;return e[0]=(o*D-l*F+c*L)*X,e[1]=(s*F-n*D-r*L)*X,e[2]=(y*g-m*M+f*v)*X,e[3]=(d*M-u*g-p*v)*X,e[4]=(l*A-a*D-c*R)*X,e[5]=(t*D-s*A+r*R)*X,e[6]=(m*b-_*g-f*E)*X,e[7]=(h*g-d*b+p*E)*X,e[8]=(a*F-o*A+c*S)*X,e[9]=(n*A-t*F-r*S)*X,e[10]=(_*M-y*b+f*x)*X,e[11]=(u*b-h*M-p*x)*X,e[12]=(o*R-a*L-l*S)*X,e[13]=(t*L-n*R+s*S)*X,e[14]=(y*E-_*v-m*x)*X,e[15]=(h*v-u*E+d*x)*X,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,_=r*u,y=a*h,m=a*u,f=o*u,x=l*c,E=l*h,b=l*u,v=n.x,M=n.y,g=n.z;return s[0]=(1-(y+f))*v,s[1]=(p+b)*v,s[2]=(_-E)*v,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(d+f))*M,s[6]=(m+x)*M,s[7]=0,s[8]=(_+E)*g,s[9]=(m-x)*g,s[10]=(1-(d+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length();const o=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);const c=1/a,h=1/o,u=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Yn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s);let _,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===Yn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===jr)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Yn,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s);let _,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===Yn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===jr)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};No.prototype.isMatrix4=!0;let Ze=No;const Ts=new I,Gn=new Ze,ig=new I(0,0,0),sg=new I(1,1,1),Li=new I,ga=new I,yn=new I,wd=new Ze,Ad=new mn;class $i{constructor(e=0,t=0,n=0,s=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Gf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rg=0;const Rd=new I,ws=new mn,pi=new Ze,_a=new I,xr=new I,ag=new I,og=new mn,Cd=new I(1,0,0),Pd=new I(0,1,0),Ld=new I(0,0,1),Id={type:"added"},lg={type:"removed"},As={type:"childadded",child:null},ll={type:"childremoved",child:null};let cl=!0,hl=!0;class Ft extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new I,t=new $i,n=new mn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Ve}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=cl,this.matrixWorldAutoUpdate=hl,this.matrixWorldNeedsUpdate=!1,this.layers=new Gf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Ld,e)}translateOnAxis(e,t){return Rd.copy(e).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_a.copy(e):_a.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(xr,_a,this.up):pi.lookAt(_a,xr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(pi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Id),As.child=e,this.dispatchEvent(As),As.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lg),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Id),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl=e}}Ft.DEFAULT_UP=new I(0,1,0);class Zn extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cg={type:"move"};class dl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,n),f=this._getHandJoint(c,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},es={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class we{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=ph(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ul(a,r,e+1/3),this.g=ul(a,r,e),this.b=ul(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){const n=Vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return Qe.workingToColorSpace(nn.copy(this),e),Math.round(tt(nn.r*255,0,255))*65536+Math.round(tt(nn.g*255,0,255))*256+Math.round(tt(nn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(nn.copy(this),t);const n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Ut){Qe.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,s=nn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(es),Vn.s===0&&(Vn.h=es.h),es.s===0&&(es.h=Vn.h);const n=Br(Vn.h,es.h,t),s=Br(Vn.s,es.s,t),r=Br(Vn.l,es.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new we;we.NAMES=Vf;class xh{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=n}clone(){return new xh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fl extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Wn=new I,mi=new I,pl=new I,gi=new I,Rs=new I,Cs=new I,Dd=new I,ml=new I,gl=new I,_l=new I,xl=new lt,vl=new lt,Ml=new lt;class zi{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wn.subVectors(e,t),s.cross(Wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wn.subVectors(s,t),mi.subVectors(n,t),pl.subVectors(e,t);const a=Wn.dot(Wn),o=Wn.dot(mi),l=Wn.dot(pl),c=mi.dot(mi),h=mi.dot(pl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return xl.setScalar(0),vl.setScalar(0),Ml.setScalar(0),xl.fromBufferAttribute(e,t),vl.fromBufferAttribute(e,n),Ml.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xl,r.x),a.addScaledVector(vl,r.y),a.addScaledVector(Ml,r.z),a}static isFrontFacing(e,t,n,s){return Wn.subVectors(n,t),mi.subVectors(e,t),Wn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Wn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return zi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return zi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Rs.subVectors(s,n),Cs.subVectors(r,n),ml.subVectors(e,n);const l=Rs.dot(ml),c=Cs.dot(ml);if(l<=0&&c<=0)return t.copy(n);gl.subVectors(e,s);const h=Rs.dot(gl),u=Cs.dot(gl);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Rs,a);_l.subVectors(e,r);const p=Rs.dot(_l),_=Cs.dot(_l);if(_>=0&&p<=_)return t.copy(r);const y=p*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Cs,o);const m=h*_-p*u;if(m<=0&&u-h>=0&&p-_>=0)return Dd.subVectors(r,s),o=(u-h)/(u-h+(p-_)),t.copy(s).addScaledVector(Dd,o);const f=1/(m+y+d);return a=y*f,o=d*f,t.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ri{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(vr),va.subVectors(this.max,vr),Ps.subVectors(e.a,vr),Ls.subVectors(e.b,vr),Is.subVectors(e.c,vr),!yl(hg,Ps,Ls,Is,va)))return!1;Ii.subVectors(Ls,Ps),Di.subVectors(Is,Ls),ts.subVectors(Ps,Is);let t=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-ts.z,ts.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,ts.z,0,-ts.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-ts.y,ts.x,0];return yl(t,Ps,Ls,Is,va)?(Ma.crossVectors(Ii,Di),t=[Ma.x,Ma.y,Ma.z],yl(t,Ps,Ls,Is,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _i=[new I,new I,new I,new I,new I,new I,new I,new I],Xn=new I,xa=new Ri,Ps=new I,Ls=new I,Is=new I,Ii=new I,Di=new I,ts=new I,vr=new I,va=new I,Ma=new I,ns=new I,hg=[1,0,0,0,1,0,0,0,1];function yl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);const o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=e.dot(ns),c=t.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Dt=new I,ya=new Pe;let dg=0;class sn extends Yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zf,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?ko(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):gh(e,this.array)}}class Wf extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xf extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ut extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const ug=new Ri,Mr=new I,Sl=new I;class Jn{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ug.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);const t=Mr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Sl)),this.expandByPoint(Mr.copy(e.center).sub(Sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let fg=0;const Un=new Ze,bl=new Ft,Ds=new I,Sn=new Ri,yr=new Ri,ti=new I,Sa=new I,ba=new I;class Ot extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(P0(e)?Xf:Wf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sa.addVectors(this.boundingBox.min,Sn.min),ba.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Sa),this.boundingBox.expandByPoint(ba)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Sa.addVectors(Sn.min,yr.min),ba.addVectors(Sn.max,yr.max),Sn.expandByPoint(Sa),Sn.expandByPoint(ba)):(Sn.expandByPoint(yr.min),Sn.expandByPoint(yr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ti.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ti));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ti.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(e,c),ti.add(Ds)),s=Math.max(s,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new I,l[R]=new I;const h=new I,u=new I,d=new I,p=new Pe,_=new Pe,y=new Pe,m=new I,f=new I;function x(R,A,L){c[R]=c[A]=c[L]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),u.sub(h),d.sub(h),_.sub(p),y.sub(p);const F=1/(_.x*y.y-y.x*_.y);isFinite(F)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-_.y).multiplyScalar(F),f.copy(d).multiplyScalar(_.x).addScaledVector(u,-y.x).multiplyScalar(F),o[R].add(m),o[A].add(m),o[L].add(m),l[R].add(f),l[A].add(f),l[L].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,A=E.length;R<A;++R){const L=E[R],F=L.start,D=L.count;for(let k=F,X=Math.min(e.count,F+D);k<X;k+=3)x(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const b=new I,v=new I,M=new I,g=new I;function S(R){M.fromBufferAttribute(s,R),g.copy(M);const A=o[R];b.copy(A),b.sub(M.multiplyScalar(M.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),v.crossVectors(g,A);const F=v.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,F)}for(let R=0,A=n.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){const _=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let f=0;f<h;f++)d[_++]=c[p++]}return new sn(d,h,u)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $f{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zf,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Nd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Nd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Nd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const an=new I;class zo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ko(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){bo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new zo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mh(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):gh(e,this.data.array)}}const El=new I,pg=new I,mg=new Ve;class Fi{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=El.subVectors(n,t).cross(pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(El),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||mg.getNormalMatrix(e),s=this.coplanarPoint(El).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let gg=0;class hi extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=kr,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tf,this.blendDst=jc,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=E0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const xi=new I,Tl=new I,Ea=new I,Ta=new I;class Bo{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Tl.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),Ta.copy(this.origin).sub(Tl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ea),o=Ta.dot(this.direction),l=-Ta.dot(Ea),c=Ta.lengthSq(),h=Math.abs(1-a*a);let u,d,p,_;if(h>0)if(u=a*l-o,d=a*o-l,_=r*h,u>=0)if(d>=-_)if(d<=_){const y=1/h;u*=y,d*=y,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tl).addScaledVector(Ea,d),p}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);const n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,p=e.z-a.z,_=t.x-a.x,y=t.y-a.y,m=t.z-a.z,f=n.x-a.x,x=n.y-a.y,E=n.z-a.z,b=Math.abs(l),v=Math.abs(c),M=Math.abs(h);let g,S,R,A,L,F,D,k,X,Z,G,$;if(b>=v&&b>=M?(R=l,F=u,X=_,$=f,l>=0?(g=c,S=h,A=d,L=p,D=y,k=m,Z=x,G=E):(g=h,S=c,A=p,L=d,D=m,k=y,Z=E,G=x)):v>=M?(R=c,F=d,X=y,$=x,c>=0?(g=h,S=l,A=p,L=u,D=m,k=_,Z=E,G=f):(g=l,S=h,A=u,L=p,D=_,k=m,Z=f,G=E)):(R=h,F=p,X=m,$=E,h>=0?(g=l,S=c,A=u,L=d,D=_,k=y,Z=f,G=x):(g=c,S=l,A=d,L=u,D=y,k=_,Z=x,G=f)),R===0)return null;const V=g/R,j=S/R,ue=1/R,Me=A-V*F,nt=L-j*F,J=D-V*X,ge=k-j*X,Se=Z-V*$,Ie=G-j*$,_e=Se*ge-Ie*J,We=Me*Ie-nt*Se,Lt=J*nt-ge*Me;if(s){if(_e<0||We<0||Lt<0)return null}else if((_e<0||We<0||Lt<0)&&(_e>0||We>0||Lt>0))return null;const Ne=_e+We+Lt;if(Ne===0)return null;const dt=ue*(_e*F+We*X+Lt*$);return(Ne>0?dt<0:dt>0)?null:this.at(dt/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oi extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ud=new Ze,is=new Bo,wa=new Jn,Fd=new I,Aa=new I,Ra=new I,Ca=new I,Od=new I,kd=new I,zd=new I,Pa=new Pe,La=new Pe,Ia=new Pe,wl=new lt,Da=new lt,Bd=new I,Na=new I;class Pt extends Ft{constructor(e=new Ot,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){Da.setScalar(0);for(let c=0,h=a.length;c<h;c++){const u=l[c];u!==0&&(wl.fromBufferAttribute(a[c],t),o?Da.addScaledVector(wl,u):Da.addScaledVector(wl.sub(n),u))}n.add(Da)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(wa.containsPoint(is.origin)===!1&&(is.intersectSphere(wa,Fd)===null||is.origin.distanceToSquared(Fd)>(e.far-e.near)**2))&&(Ud.copy(r).invert(),is.copy(e.ray).applyMatrix4(Ud),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){const m=d[_],f=a[m.materialIndex],x=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=x,v=E;b<v;b+=3){const M=o.getX(b),g=o.getX(b+1),S=o.getX(b+2);s=Ua(this,f,e,n,c,h,u,M,g,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=_,f=y;m<f;m+=3){const x=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);s=Ua(this,a,e,n,c,h,u,x,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){const m=d[_],f=a[m.materialIndex],x=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=x,v=E;b<v;b+=3){const M=b,g=b+1,S=b+2;s=Ua(this,f,e,n,c,h,u,M,g,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=_,f=y;m<f;m+=3){const x=m,E=m+1,b=m+2;s=Ua(this,a,e,n,c,h,u,x,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function _g(i,e,t,n,s,r,a,o){let l;if(e.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Vi,o),l===null)return null;Na.copy(o),Na.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Na);return c<t.near||c>t.far?null:{distance:c,point:Na.clone(),object:i}}function Ua(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Aa),i.getVertexAttribute("position",l,Ra),i.getVertexAttribute("position",c,Ca);const h=_g(i,e,t,n,Aa,Ra,Ca,Bd);if(h){const u=new I;zi.getBarycoord(Bd,Aa,Ra,Ca,u),s&&(i.getVertexAttribute("uv",o,Pa),i.getVertexAttribute("uv",l,La),i.getVertexAttribute("uv",c,Ia),h.uv=new Pe().addScaledVector(Pa,u.x).addScaledVector(La,u.y).addScaledVector(Ia,u.z)),r&&(i.getVertexAttribute("uv1",o,Pa),i.getVertexAttribute("uv1",l,La),i.getVertexAttribute("uv1",c,Ia),h.uv1=new Pe().addScaledVector(Pa,u.x).addScaledVector(La,u.y).addScaledVector(Ia,u.z)),a&&(i.getVertexAttribute("normal",o,Od),i.getVertexAttribute("normal",l,kd),i.getVertexAttribute("normal",c,zd),h.normal=new I().addScaledVector(Od,u.x).addScaledVector(kd,u.y).addScaledVector(zd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};zi.getNormal(Aa,Ra,Ca,d.normal),h.face=d,h.barycoord=u}return h}const Sr=new lt,Hd=new lt,Gd=new lt,Vd=new lt,br=new lt,Fa=new I,Al=new Jn,Wd=new Ze,Rl=new Bo;class vh extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xd,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(s),e.ray.intersectsSphere(Al)!==!1&&(Wd.copy(s).invert(),Rl.copy(e.ray).applyMatrix4(Wd),!(this.boundingBox!==null&&Rl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rl)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(br.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,br),n.x=br.x,n.y=br.y,n.z=br.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===g0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Hd.fromBufferAttribute(s.attributes.skinIndex,e),Gd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Sr.copy(t),t.set(0,0,0,0)):(Sr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Sr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Gd.getComponent(r);if(a!==0){const o=Hd.getComponent(r);Vd.copy(Sr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Vd,a)}}return t.isVector4&&(t.w=Sr.w),t.applyMatrix4(this.bindMatrixInverse)}}class qf extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Mh extends Xt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=yt,h=yt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xd=new Ze,xg=new Ze;class yh{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:xg;Xd.multiplyMatrices(o,t[r]),Xd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new yh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Mh(t,e,e,qn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ce("Skeleton: No bone found with UUID:",r),a=new qf),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class ta extends sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ns=new Ze,$d=new Ze,Oa=[],qd=new Ri,vg=new Ze,Er=new Pt,Tr=new Jn;class Yf extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),qd.copy(e.boundingBox).applyMatrix4(Ns),this.boundingBox.union(qd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Tr.copy(e.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),e.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),$d.multiplyMatrices(n,Ns),Er.matrixWorld=$d,Er.raycast(e,Oa);for(let a=0,o=Oa.length;a<o;a++){const l=Oa[a];l.instanceId=r,l.object=this,t.push(l)}Oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mh(new Float32Array(s*this.count),s,this.count,ch,wn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const ss=new Jn,Mg=new Pe(.5,.5),ka=new I;class na{constructor(e=new Fi,t=new Fi,n=new Fi,s=new Fi,r=new Fi,a=new Fi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],_=r[8],y=r[9],m=r[10],f=r[11],x=r[12],E=r[13],b=r[14],v=r[15];if(s[0].setComponents(c-a,p-h,f-_,v-x).normalize(),s[1].setComponents(c+a,p+h,f+_,v+x).normalize(),s[2].setComponents(c+o,p+u,f+y,v+E).normalize(),s[3].setComponents(c-o,p-u,f-y,v-E).normalize(),n)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,p-d,f-m,v-b).normalize();else if(s[4].setComponents(c-l,p-d,f-m,v-b).normalize(),t===Yn)s[5].setComponents(c+l,p+d,f+m,v+b).normalize();else if(t===jr)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);const t=Mg.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ka.x=s.normal.x>0?e.max.x:e.min.x,ka.y=s.normal.y>0?e.max.y:e.min.y,ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Yd=new Ze;class Sh{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new na),n[s].setFromProjectionMatrix(Yd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new na),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Sh().copy(this)}}class Kf extends hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const To=new I,wo=new I,Kd=new Ze,wr=new Bo,za=new Jn,Cl=new I,Zd=new I;class bh extends Ft{constructor(e=new Ot,t=new Kf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)To.fromBufferAttribute(t,s-1),wo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=To.distanceTo(wo);e.setAttribute("lineDistance",new ut(n,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;Kd.copy(s).invert(),wr.copy(e.ray).applyMatrix4(Kd);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let y=p,m=_-1;y<m;y+=c){const f=h.getX(y),x=h.getX(y+1),E=Ba(this,e,wr,l,f,x,y);E&&t.push(E)}if(this.isLineLoop){const y=h.getX(_-1),m=h.getX(p),f=Ba(this,e,wr,l,y,m,_-1);f&&t.push(f)}}else{const p=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let y=p,m=_-1;y<m;y+=c){const f=Ba(this,e,wr,l,y,y+1,y);f&&t.push(f)}if(this.isLineLoop){const y=Ba(this,e,wr,l,_-1,p,_-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ba(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(To.fromBufferAttribute(o,s),wo.fromBufferAttribute(o,r),t.distanceSqToSegment(To,wo,Cl,Zd)>n)return;Cl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Cl);if(!(c<e.near||c>e.far))return{distance:c,point:Zd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Jd=new I,Qd=new I;class yg extends bh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Jd.fromBufferAttribute(t,s),Qd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jd.distanceTo(Qd);e.setAttribute("lineDistance",new ut(n,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Sg extends bh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Zf extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const jd=new Ze,Dc=new Bo,Ha=new Jn,Ga=new I;class bg extends Ft{constructor(e=new Ot,t=new Zf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;jd.copy(s).invert(),Dc.copy(e.ray).applyMatrix4(jd);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=d,y=p;_<y;_++){const m=c.getX(_);Ga.fromBufferAttribute(u,m),eu(Ga,m,l,s,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=d,y=p;_<y;_++)Ga.fromBufferAttribute(u,_),eu(Ga,_,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function eu(i,e,t,n,s,r,a){const o=Dc.distanceSqToPoint(i);if(o<t){const l=new I;Dc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Jf extends Xt{constructor(e=[],t=Wi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rr extends Xt{constructor(e,t,n=ui,s,r,a,o=yt,l=yt,c,h=Ai,u=1){if(h!==Ai&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _h(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Qf extends rr{constructor(e,t=ui,n=Wi,s,r,a=yt,o=yt,l,c=Ai){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class jf extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ha extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function _(y,m,f,x,E,b,v,M,g,S,R){const A=b/g,L=v/S,F=b/2,D=v/2,k=M/2,X=g+1,Z=S+1;let G=0,$=0;const V=new I;for(let j=0;j<Z;j++){const ue=j*L-D;for(let Me=0;Me<X;Me++){const nt=Me*A-F;V[y]=nt*x,V[m]=ue*E,V[f]=k,c.push(V.x,V.y,V.z),V[y]=0,V[m]=0,V[f]=M>0?1:-1,h.push(V.x,V.y,V.z),u.push(Me/g),u.push(1-j/S),G+=1}}for(let j=0;j<S;j++)for(let ue=0;ue<g;ue++){const Me=d+ue+X*j,nt=d+ue+X*(j+1),J=d+(ue+1)+X*(j+1),ge=d+(ue+1)+X*j;l.push(Me,nt,ge),l.push(nt,J,ge),$+=6}o.addGroup(p,$,R),p+=$,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ha(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Eh extends Ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,_=n*2+r,y=s+1,m=new I,f=new I;for(let x=0;x<=_;x++){let E=0,b=0,v=0,M=0;if(x<=n){const R=x/n,A=R*Math.PI/2;b=-h-e*Math.cos(A),v=e*Math.sin(A),M=-e*Math.cos(A),E=R*u}else if(x<=n+r){const R=(x-n)/r;b=-h+R*t,v=e,M=0,E=u+R*d}else{const R=(x-n-r)/n,A=R*Math.PI/2;b=h+e*Math.sin(A),v=e*Math.cos(A),M=e*Math.sin(A),E=u+d+R*u}const g=Math.max(0,Math.min(1,E/p));let S=0;x===0?S=-.5/s:x===_&&(S=.5/s);for(let R=0;R<=s;R++){const A=R/s,L=A*Math.PI*2,F=Math.sin(L),D=Math.cos(L);f.x=-v*D,f.y=b,f.z=v*F,o.push(f.x,f.y,f.z),m.set(-v*D,M,v*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,g)}if(x>0){const R=(x-1)*y;for(let A=0;A<s;A++){const L=R+A,F=R+A+1,D=x*y+A,k=x*y+A+1;a.push(L,F,D),a.push(F,k,D)}}}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eh(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ho extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let _=0;const y=[],m=n/2;let f=0;x(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(p,2));function x(){const b=new I,v=new I;let M=0;const g=(t-e)/n;for(let S=0;S<=r;S++){const R=[],A=S/r,L=A*(t-e)+e;for(let F=0;F<=s;F++){const D=F/s,k=D*l+o,X=Math.sin(k),Z=Math.cos(k);v.x=L*X,v.y=-A*n+m,v.z=L*Z,u.push(v.x,v.y,v.z),b.set(X,g,Z).normalize(),d.push(b.x,b.y,b.z),p.push(D,1-A),R.push(_++)}y.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){const A=y[R][S],L=y[R+1][S],F=y[R+1][S+1],D=y[R][S+1];(e>0||R!==0)&&(h.push(A,L,D),M+=3),(t>0||R!==r-1)&&(h.push(L,F,D),M+=3)}c.addGroup(f,M,0),f+=M}function E(b){const v=_,M=new Pe,g=new I;let S=0;const R=b===!0?e:t,A=b===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*A,0),d.push(0,A,0),p.push(.5,.5),_++;const L=_;for(let F=0;F<=s;F++){const k=F/s*l+o,X=Math.cos(k),Z=Math.sin(k);g.x=R*Z,g.y=m*A,g.z=R*X,u.push(g.x,g.y,g.z),d.push(0,A,0),M.x=X*.5+.5,M.y=Z*.5*A+.5,p.push(M.x,M.y),_++}for(let F=0;F<s;F++){const D=v+F,k=L+F;b===!0?h.push(k,k+1,D):h.push(k+1,k,D),S+=3}c.addGroup(f,S,b===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Th extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const E=new I,b=new I,v=new I;for(let M=0;M<t.length;M+=3)p(t[M+0],E),p(t[M+1],b),p(t[M+2],v),l(E,b,v,x)}function l(x,E,b,v){const M=v+1,g=[];for(let S=0;S<=M;S++){g[S]=[];const R=x.clone().lerp(b,S/M),A=E.clone().lerp(b,S/M),L=M-S;for(let F=0;F<=L;F++)F===0&&S===M?g[S][F]=R:g[S][F]=R.clone().lerp(A,F/L)}for(let S=0;S<M;S++)for(let R=0;R<2*(M-S)-1;R++){const A=Math.floor(R/2);R%2===0?(d(g[S][A+1]),d(g[S+1][A]),d(g[S][A])):(d(g[S][A+1]),d(g[S+1][A+1]),d(g[S+1][A]))}}function c(x){const E=new I;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(x),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function h(){const x=new I;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];const b=m(x)/2/Math.PI+.5,v=f(x)/Math.PI+.5;a.push(b,1-v)}_(),u()}function u(){for(let x=0;x<a.length;x+=6){const E=a[x+0],b=a[x+2],v=a[x+4],M=Math.max(E,b,v),g=Math.min(E,b,v);M>.9&&g<.1&&(E<.2&&(a[x+0]+=1),b<.2&&(a[x+2]+=1),v<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,E){const b=x*3;E.x=e[b+0],E.y=e[b+1],E.z=e[b+2]}function _(){const x=new I,E=new I,b=new I,v=new I,M=new Pe,g=new Pe,S=new Pe;for(let R=0,A=0;R<r.length;R+=9,A+=6){x.set(r[R+0],r[R+1],r[R+2]),E.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),M.set(a[A+0],a[A+1]),g.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),v.copy(x).add(E).add(b).divideScalar(3);const L=m(v);y(M,A+0,x,L),y(g,A+2,E,L),y(S,A+4,b,L)}}function y(x,E,b,v){v<0&&x.x===1&&(a[E]=x.x-1),b.x===0&&b.z===0&&(a[E]=v/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Th(e.vertices,e.indices,e.radius,e.detail)}}class da extends Th{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new da(e.radius,e.detail)}}class Ms extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],_=[],y=[],m=[];for(let f=0;f<h;f++){const x=f*d-a;for(let E=0;E<c;E++){const b=E*u-r;_.push(b,-x,0),y.push(0,0,1),m.push(E/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){const E=x+c*f,b=x+c*(f+1),v=x+1+c*(f+1),M=x+1+c*f;p.push(E,b,M),p.push(b,v,M)}this.setIndex(p),this.setAttribute("position",new ut(_,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.width,e.height,e.widthSegments,e.heightSegments)}}class Go extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new I,d=new I,p=[],_=[],y=[],m=[];for(let f=0;f<=n;f++){const x=[],E=f/n,b=a+E*o,v=e*Math.cos(b),M=Math.sqrt(e*e-v*v);let g=0;f===0&&a===0?g=.5/t:f===n&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){const R=S/t,A=s+R*r;u.x=-M*Math.cos(A),u.y=v,u.z=M*Math.sin(A),_.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(R+g,1-E),x.push(c++)}h.push(x)}for(let f=0;f<n;f++)for(let x=0;x<t;x++){const E=h[f][x+1],b=h[f][x],v=h[f+1][x],M=h[f+1][x+1];(f!==0||a>0)&&p.push(E,b,M),(f!==n-1||l<Math.PI)&&p.push(b,v,M)}this.setIndex(p),this.setAttribute("position",new ut(_,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wh extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],d=new I,p=new I,_=new I;for(let y=0;y<=n;y++){const m=a+y/n*o;for(let f=0;f<=s;f++){const x=f/s*r;p.x=(e+t*Math.cos(m))*Math.cos(x),p.y=(e+t*Math.cos(m))*Math.sin(x),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),_.subVectors(p,d).normalize(),h.push(_.x,_.y,_.z),u.push(f/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){const f=(s+1)*y+m-1,x=(s+1)*(y-1)+m-1,E=(s+1)*(y-1)+m,b=(s+1)*y+m;l.push(f,x,b),l.push(x,E,b)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ar(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(tu(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(tu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=ar(i[t]);for(const s in n)e[s]=n[s]}return e}function tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Eg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ep(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const ia={clone:ar,merge:on};var Tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qt extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=Eg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new we().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class tp extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ah extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qn extends Ah{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ag extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rg extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Oi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ir(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Cg(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function nu(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Pg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class dr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Lg extends dr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$s,endingEnd:$s}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qs:r=e,o=2*t-n;break;case yo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qs:a=e,l=2*n-t;break;case yo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),y=_*_,m=y*_,f=-d*m+2*d*y-d*_,x=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*_+1,E=(-1-p)*m+(1.5+p)*y+.5*_,b=p*m-p*y;for(let v=0;v!==o;++v)r[v]=f*a[h+v]+x*a[c+v]+E*a[l+v]+b*a[u+v];return r}}class np extends dr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}}class Ig extends dr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Dg extends dr{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){const _=(n-t)/(s-t),y=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*_;return r}const d=o*2,p=e-1;for(let _=0;_!==o;++_){const y=a[c+_],m=a[l+_],f=p*d+_*2,x=u[f],E=u[f+1],b=e*d+_*2,v=h[b],M=h[b+1],g=Ug(n,t,x,v,s);r[_]=ip(g,y,E,M,m)}return r}}function ip(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ng(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ug(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=ip(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=Ng(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class jn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oi(t,this.TimeBufferType),this.values=Oi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oi(e.times,Array),values:Oi(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ir(e.settings)&&(n.settings={inTangents:Oi(e.settings.inTangents,Array),outTangents:Oi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ig(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new np(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Dg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Jr:t=this.InterpolantFactoryMethodDiscrete;break;case Qr:t=this.InterpolantFactoryMethodLinear;break;case nl:t=this.InterpolantFactoryMethodSmooth;break;case vd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return nl;case this.InterpolantFactoryMethodBezier:return vd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ir(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ir(this.settings)&&(su(this.settings.inTangents,e),su(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&L0(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nl,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*n,d=u-n,p=u+n;for(let _=0;_!==n;++_){const y=t[u+_];if(y!==t[d+_]||y!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function su(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Qr;class ur extends jn{constructor(e,t,n){super(e,t,n)}}ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Jr;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;class sp extends jn{constructor(e,t,n,s){super(e,t,n,s)}}sp.prototype.ValueTypeName="color";class sa extends jn{constructor(e,t,n,s){super(e,t,n,s)}}sa.prototype.ValueTypeName="number";class Fg extends dr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class ra extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fg(this.times,this.values,this.getValueSize(),e)}}ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;class fr extends jn{constructor(e,t,n){super(e,t,n)}}fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Jr;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ao extends jn{constructor(e,t,n,s){super(e,t,n,s)}}Ao.prototype.ValueTypeName="vector";class Ro{constructor(e="",t=-1,n=[],s=fh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(kg(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Cg(l);l=nu(l,1,h),c=nu(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new sa(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Og(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return sa;case"vector":case"vector2":case"vector3":case"vector4":return Ao;case"color":return sp;case"quaternion":return ra;case"bool":case"boolean":return ur;case"string":return fr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function kg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Og(i.type);if(i.times===void 0){const n=[],s=[];Pg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ir(i.settings)&&(t.settings={inTangents:Oi(i.settings.inTangents,Float32Array),outTangents:Oi(i.settings.outTangents,Float32Array)}),t}const bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ru(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ru(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ru(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class zg{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const p=c[u],_=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Bg=new zg;class Ss{constructor(e){this.manager=e!==void 0?e:Bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ss.DEFAULT_MATERIAL_NAME="__DEFAULT";const vi={};class Hg extends Error{constructor(e,t){super(e),this.response=t}}class Co extends Ss{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=bi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(vi[e]!==void 0){vi[e].push({onLoad:t,onProgress:n,onError:s});return}vi[e]=[],vi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=vi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,_=p!==0;let y=0;const m=new ReadableStream({start(f){x();function x(){u.read().then(({done:E,value:b})=>{if(E)f.close();else{y+=b.byteLength;const v=new ProgressEvent("progress",{lengthComputable:_,loaded:y,total:p});for(let M=0,g=h.length;M<g;M++){const S=h[M];S.onProgress&&S.onProgress(v)}f.enqueue(b),x()}},E=>{f.error(E)})}}});return new Response(m)}else throw new Hg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(_=>p.decode(_))}}}).then(c=>{bi.add(`file:${e}`,c);const h=vi[e];delete vi[e];for(let u=0,d=h.length;u<d;u++){const p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{const h=vi[e];if(h===void 0)throw this.manager.itemError(e),c;delete vi[e];for(let u=0,d=h.length;u<d;u++){const p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Us=new WeakMap;class Gg extends Ss{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=bi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Us.get(a);u===void 0&&(u=[],Us.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=ea("img");function l(){h(),t&&t(this);const u=Us.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onLoad&&p.onLoad(this)}Us.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),bi.remove(`image:${e}`);const d=Us.get(this)||[];for(let p=0;p<d.length;p++){const _=d[p];_.onError&&_.onError(u)}Us.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Vg extends Ss{constructor(e){super(e)}load(e,t,n,s){const r=new Xt,a=new Gg(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Vo extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class au extends Vo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Pl=new Ze,ou=new I,lu=new I;class Rh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(ou),lu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===jr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Va=new I,Wa=new mn,ni=new I;class rp extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Va,Wa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Va,Wa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Ni=new I,cu=new Pe,hu=new Pe;class hn extends rp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,cu,hu),t.subVectors(hu,cu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Wg extends Rh{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=sr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Xg extends Vo{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Wg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class $g extends Rh{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}}class ap extends Vo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $g}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Wo extends rp{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qg extends Rh{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ro extends Vo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new qg}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Hi{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Yg extends Ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Ll=new WeakMap;class Kg extends Ss{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=bi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Ll.has(a)===!0?(s&&s(Ll.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return bi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ll.set(l,c),bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});bi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Fs=-90,Os=1;class Ch extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(Fs,Os,e,t);s.layers=this.layers,this.add(s);const r=new hn(Fs,Os,e,t);r.layers=this.layers,this.add(r);const a=new hn(Fs,Os,e,t);a.layers=this.layers,this.add(a);const o=new hn(Fs,Os,e,t);o.layers=this.layers,this.add(o);const l=new hn(Fs,Os,e,t);l.layers=this.layers,this.add(l);const c=new hn(Fs,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Zg extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Jg{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Qg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Qg(){this._document.hidden===!1&&this.reset()}class jg{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){mn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;mn.multiplyQuaternionsFlat(e,a,e,t,e,n),mn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const Ph="\\[\\]\\.:\\/",e_=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",t_="[^"+Ph.replace("\\.","")+"]",n_=/((?:WC+[\/:])*)/.source.replace("WC",Lh),i_=/(WCOD+)?/.source.replace("WCOD",t_),s_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),r_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),a_=new RegExp("^"+n_+i_+s_+r_+"$"),o_=["material","materials","bones","map"],Xa=["__proto__","constructor","prototype"];class l_{constructor(e,t,n){const s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ht{constructor(e,t,n){this.path=t,this.parsedPath=n||ht.parseTrackName(t),this.node=ht.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ht.Composite(e,t,n):new ht(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e_,"")}static parseTrackName(e){const t=a_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);o_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=ht.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xa.includes(n)||Xa.includes(t.objectIndex)||Xa.includes(s)||Xa.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ht.Composite=l_;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class c_{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:$s,endingEnd:$s};for(let c=0;c!==a;++c){const h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=x0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case M0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case fh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===v0;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===_0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=qs,s.endingEnd=qs):(e?s.endingStart=this.zeroSlopeAtStart?qs:$s:s.endingStart=yo,t?s.endingEnd=this.zeroSlopeAtEnd?qs:$s:s.endingEnd=yo),s.endingStart!==r||s.endingEnd!==a){const o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const h_=new Float32Array(1);class op extends Yi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){const d=s[u],p=d.name;let _=h.get(p);if(_!==void 0)++_.referenceCount,a[u]=_;else{if(_=a[u],_!==void 0){_._cacheIndex===null&&(++_.referenceCount,this._addInactiveBinding(_,l,p));continue}const y=t&&t._propertyBindings[u].binding.parsedPath;_=new jg(ht.create(n,p,y),d.ValueTypeName,d.getValueSize()),++_.referenceCount,this._addInactiveBinding(_,l,p),a[u]=_}o[u].resultBuffer=_.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new np(new Float32Array(2),new Float32Array(2),1,h_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?Ro.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip.get(o);let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=fh),l!==void 0){const u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new c_(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?Ro.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a of n.values()){const o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}const s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(const a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function du(i,e,t,n){const s=d_(n);switch(t){case Df:return i*e;case ch:return i*e/s.components*s.byteLength;case hh:return i*e/s.components*s.byteLength;case vs:return i*e*2/s.components*s.byteLength;case dh:return i*e*2/s.components*s.byteLength;case Nf:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case uh:return i*e*4/s.components*s.byteLength;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:case ic:return Math.max(i,16)*Math.max(e,8)/4;case ec:case nc:return Math.max(i,8)*Math.max(e,8)/2;case sc:case rc:case oc:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ac:case vo:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Tc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Mo:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function d_(i){switch(i){case Tn:case Cf:return{byteLength:1,components:1};case Zr:case Pf:case pn:return{byteLength:2,components:1};case oh:case lh:return{byteLength:2,components:4};case ui:case ah:case wn:return{byteLength:4,components:1};case Lf:case If:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qc}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function u_(i){const e=new WeakMap;function t(l,c){const h=l.array,u=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){const u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let _=1;_<d.length;_++){const y=d[p],m=d[_];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,d[p]=m)}d.length=p+1;for(let _=0,y=d.length;_<y;_++){const m=d[_];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var f_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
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
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,__=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v_=`#ifdef USE_AOMAP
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
#endif`,M_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y_=`#ifdef USE_BATCHING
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
#endif`,S_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w_=`#ifdef USE_IRIDESCENCE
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
#endif`,A_=`#ifdef USE_BUMPMAP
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
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F_=`#define PI 3.141592653589793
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
} // validated`,O_=`vec3 transformedNormal = objectNormal;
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
#endif`,k_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G_="gl_FragColor = linearToOutputTexel( gl_FragColor );",V_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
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
#endif`,K_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j_=`#ifdef USE_GRADIENTMAP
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
}`,ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sx=`#ifdef USE_ANISOTROPY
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
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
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
#endif`,hx=`uniform sampler2D dfgLUT;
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
}`,dx=`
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sx=`#if defined( USE_POINTS_UV )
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
#endif`,bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`#ifdef USE_MORPHTARGETS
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
#endif`,Cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ux=`#ifdef USE_NORMALMAP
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
#endif`,Fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jx=`float getShadowMask() {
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
}`,Qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform float backgroundBlurriness;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`#include <common>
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
}`,vv=`#if DEPTH_PACKING == 3200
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
}`,Mv=`#define DISTANCE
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
}`,yv=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`uniform float scale;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define LAMBERT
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
}`,Pv=`#define MATCAP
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
}`,Lv=`#define MATCAP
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
}`,Iv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Nv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,Fv=`#define STANDARD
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
}`,Ov=`#define STANDARD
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
}`,kv=`#define TOON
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
}`,zv=`#define TOON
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
}`,Bv=`uniform float size;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Vv=`uniform vec3 color;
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
}`,Wv=`uniform float rotation;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:f_,alphahash_pars_fragment:p_,alphamap_fragment:m_,alphamap_pars_fragment:g_,alphatest_fragment:__,alphatest_pars_fragment:x_,aomap_fragment:v_,aomap_pars_fragment:M_,batching_pars_vertex:y_,batching_vertex:S_,begin_vertex:b_,beginnormal_vertex:E_,bsdfs:T_,iridescence_fragment:w_,bumpmap_pars_fragment:A_,clipping_planes_fragment:R_,clipping_planes_pars_fragment:C_,clipping_planes_pars_vertex:P_,clipping_planes_vertex:L_,color_fragment:I_,color_pars_fragment:D_,color_pars_vertex:N_,color_vertex:U_,common:F_,defaultnormal_vertex:O_,displacementmap_pars_vertex:k_,displacementmap_vertex:z_,emissivemap_fragment:B_,emissivemap_pars_fragment:H_,colorspace_fragment:G_,colorspace_pars_fragment:V_,envmap_fragment:W_,envmap_common_pars_fragment:X_,envmap_pars_fragment:$_,envmap_pars_vertex:q_,envmap_physical_pars_fragment:sx,envmap_vertex:Y_,fog_vertex:K_,fog_pars_vertex:Z_,fog_fragment:J_,fog_pars_fragment:Q_,gradientmap_pars_fragment:j_,lightmap_pars_fragment:ex,lights_lambert_fragment:tx,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:rx,lights_toon_pars_fragment:ax,lights_phong_fragment:ox,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:hx,lights_fragment_begin:dx,lights_fragment_maps:ux,lights_fragment_end:fx,lightprobes_pars_fragment:px,logdepthbuf_fragment:mx,logdepthbuf_pars_fragment:gx,logdepthbuf_pars_vertex:_x,logdepthbuf_vertex:xx,map_fragment:vx,map_pars_fragment:Mx,map_particle_fragment:yx,map_particle_pars_fragment:Sx,metalnessmap_fragment:bx,metalnessmap_pars_fragment:Ex,morphinstance_vertex:Tx,morphcolor_vertex:wx,morphnormal_vertex:Ax,morphtarget_pars_vertex:Rx,morphtarget_vertex:Cx,normal_fragment_begin:Px,normal_fragment_maps:Lx,normal_pars_fragment:Ix,normal_pars_vertex:Dx,normal_vertex:Nx,normalmap_pars_fragment:Ux,clearcoat_normal_fragment_begin:Fx,clearcoat_normal_fragment_maps:Ox,clearcoat_pars_fragment:kx,iridescence_pars_fragment:zx,opaque_fragment:Bx,packing:Hx,premultiplied_alpha_fragment:Gx,project_vertex:Vx,dithering_fragment:Wx,dithering_pars_fragment:Xx,roughnessmap_fragment:$x,roughnessmap_pars_fragment:qx,shadowmap_pars_fragment:Yx,shadowmap_pars_vertex:Kx,shadowmap_vertex:Zx,shadowmask_pars_fragment:Jx,skinbase_vertex:Qx,skinning_pars_vertex:jx,skinning_vertex:ev,skinnormal_vertex:tv,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:sv,tonemapping_pars_fragment:rv,transmission_fragment:av,transmission_pars_fragment:ov,uv_pars_fragment:lv,uv_pars_vertex:cv,uv_vertex:hv,worldpos_vertex:dv,background_vert:uv,background_frag:fv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:_v,depth_vert:xv,depth_frag:vv,distance_vert:Mv,distance_frag:yv,equirect_vert:Sv,equirect_frag:bv,linedashed_vert:Ev,linedashed_frag:Tv,meshbasic_vert:wv,meshbasic_frag:Av,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Pv,meshmatcap_frag:Lv,meshnormal_vert:Iv,meshnormal_frag:Dv,meshphong_vert:Nv,meshphong_frag:Uv,meshphysical_vert:Fv,meshphysical_frag:Ov,meshtoon_vert:kv,meshtoon_frag:zv,points_vert:Bv,points_frag:Hv,shadow_vert:Gv,shadow_frag:Vv,sprite_vert:Wv,sprite_frag:Xv};class Ih extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ha(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ps});r.uniforms.tEquirect.value=t;const a=new Pt(s,r),o=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Jt),new Ch(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class cp{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ch(1,10,null),this._boxMesh=new Pt(new ha(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Wi||e.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Po(i,e,t){return new Ih(i,{minFilter:Xi,generateMipmaps:e,type:pn,colorSpace:xn,depthBuffer:t})}function pr(i,e,t){return new Qt({name:i,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:fn,blending:ps,depthTest:!1,depthWrite:!1})}function uu(i){return pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fu(i){return pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const $v=256,pu=256,qv=512;class Yv{constructor(e){this._cubeMapGenerator=new cp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Eo(6/r),16),$v),o=Math.min(2*a,pu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Po(a,!1,!1),n.texture.minFilter=Jt);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Kv());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Wi||e.mapping===xs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Eo(s),pu),qv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Po(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Kv(){return pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const me={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},ri={basic:{uniforms:on([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:on([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:on([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:on([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:on([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new we(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:on([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:on([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:on([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:on([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:on([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:on([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:on([me.common,me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:on([me.lights,me.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ri.physical={uniforms:on([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const $a={r:0,b:0,g:0},Zv=new Ze,hp=new Ve;hp.set(-1,0,0,0,1,0,0,0,1);function Jv(i,e,t,n,s,r){const a=new we(0);let o=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,_=null;function y(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const g=M.mapping;(g===Wi||g===xs||g===Qa||g===ja)&&v.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(v):M=e.get(M)}return M}function m(v){const M=v.background;let g=p.get(v);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(v,g));const S=v.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==S){const R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;_===null&&(_=new Yv(i)),g.renderTarget=_.fromTexture(M,S,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function f(v){let M=!1;const g=y(v);g===null?E(a,o):g&&g.isColor&&(E(g,1),M=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){const g=y(M);g&&g.isCubeTexture?(c===void 0&&(c=new Pt(new ha(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:ar(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zv.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hp),c.material.toneMapped=Qe.getTransfer(g.colorSpace)!==ct,(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Pt(new Ms(2,2),new Qt({name:"BackgroundMaterial",uniforms:ar(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(g.colorSpace)!==ct,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function E(v,M){v.getRGB($a,ep(i)),t.buffers.color.setClear($a.r,$a.g,$a.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,E(a,o)},render:f,addToRenderList:x,dispose:b}}function Qv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(L,F,D,k,X){let Z=!1;const G=u(L,k,D,F);r!==G&&(r=G,c(r.object)),Z=p(L,k,D,X),Z&&_(L,k,D,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(L,F,D,k),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,F,D,k){const X=k.wireframe===!0;let Z=n[F.id];Z===void 0&&(Z={},n[F.id]=Z);const G=L.isInstancedMesh===!0?L.id:0;let $=Z[G];$===void 0&&($={},Z[G]=$);let V=$[D.id];V===void 0&&(V={},$[D.id]=V);let j=V[X];return j===void 0&&(j=d(l()),V[X]=j),j}function d(L){const F=[],D=[],k=[];for(let X=0;X<t;X++)F[X]=0,D[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:k,object:L,attributes:{},index:null}}function p(L,F,D,k){const X=r.attributes,Z=F.attributes;let G=0;const $=D.getAttributes();for(const V in $)if($[V].location>=0){const ue=X[V];let Me=Z[V];if(Me===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(Me=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(Me=L.instanceColor)),ue===void 0||ue.attribute!==Me||Me&&ue.data!==Me.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function _(L,F,D,k){const X={},Z=F.attributes;let G=0;const $=D.getAttributes();for(const V in $)if($[V].location>=0){let ue=Z[V];ue===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor));const Me={};Me.attribute=ue,ue&&ue.data&&(Me.data=ue.data),X[V]=Me,G++}r.attributes=X,r.attributesNum=G,r.index=k}function y(){const L=r.newAttributes;for(let F=0,D=L.length;F<D;F++)L[F]=0}function m(L){f(L,0)}function f(L,F){const D=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;D[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),X[L]!==F&&(i.vertexAttribDivisor(L,F),X[L]=F)}function x(){const L=r.newAttributes,F=r.enabledAttributes;for(let D=0,k=F.length;D<k;D++)F[D]!==L[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function E(L,F,D,k,X,Z,G){G===!0?i.vertexAttribIPointer(L,F,D,X,Z):i.vertexAttribPointer(L,F,D,k,X,Z)}function b(L,F,D,k){y();const X=k.attributes,Z=D.getAttributes(),G=F.defaultAttributeValues;for(const $ in Z){const V=Z[$];if(V.location>=0){let j=X[$];if(j===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){const ue=j.normalized,Me=j.itemSize,nt=e.get(j);if(nt===void 0)continue;const J=nt.buffer,ge=nt.type,Se=nt.bytesPerElement,Ie=ge===i.INT||ge===i.UNSIGNED_INT||j.gpuType===ah;if(j.isInterleavedBufferAttribute){const _e=j.data,We=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Lt=j.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ne=0;Ne<V.locationSize;Ne++)f(V.location+Ne,_e.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ne=0;Ne<V.locationSize;Ne++)m(V.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ne=0;Ne<V.locationSize;Ne++)E(V.location+Ne,Me/V.locationSize,ge,ue,We*Se,(Lt+Me/V.locationSize*Ne)*Se,Ie)}else{if(j.isInstancedBufferAttribute){for(let _e=0;_e<V.locationSize;_e++)f(V.location+_e,j.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _e=0;_e<V.locationSize;_e++)m(V.location+_e);i.bindBuffer(i.ARRAY_BUFFER,J);for(let _e=0;_e<V.locationSize;_e++)E(V.location+_e,Me/V.locationSize,ge,ue,Me*Se,Me/V.locationSize*_e*Se,Ie)}}else if(G!==void 0){const ue=G[$];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(V.location,ue);break;case 3:i.vertexAttrib3fv(V.location,ue);break;case 4:i.vertexAttrib4fv(V.location,ue);break;default:i.vertexAttrib1fv(V.location,ue)}}}}x()}function v(){R();for(const L in n){const F=n[L];for(const D in F){const k=F[D];for(const X in k){const Z=k[X];for(const G in Z)h(Z[G].object),delete Z[G];delete k[X]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;const F=n[L.id];for(const D in F){const k=F[D];for(const X in k){const Z=k[X];for(const G in Z)h(Z[G].object),delete Z[G];delete k[X]}}delete n[L.id]}function g(L){for(const F in n){const D=n[F];for(const k in D){const X=D[k];if(X[L.id]===void 0)continue;const Z=X[L.id];for(const G in Z)h(Z[G].object),delete Z[G];delete X[L.id]}}}function S(L){for(const F in n){const D=n[F],k=L.isInstancedMesh===!0?L.id:0,X=D[k];if(X!==void 0){for(const Z in X){const G=X[Z];for(const $ in G)h(G[$].object),delete G[$];delete X[Z]}delete D[k],Object.keys(D).length===0&&delete n[F]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function jv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function eM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==qn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const S=g===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Tn&&g!==wn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:b,maxSamples:v,samples:M}}function tM(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Fi,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){const _=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,E=x*4;let b=f.clippingState||null;l.value=b,b=h(_,d,E,p);for(let v=0;v!==E;++v)b[v]=t[v];f.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,_){const y=u!==null?u.length:0;let m=null;if(y!==0){if(m=l.value,_!==!0||m===null){const f=p+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,b=p;E!==y;++E,b+=4)a.copy(u[E]).applyMatrix4(x,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}const mu=256,nM=3,iM=20,dp=256,up=16,sM=3,rM=new I,aM=new we;class aa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=rM}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(aM));const m=new Ch(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=_,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mu,Eo(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===xs?this._setSize(e.image.length===0?mu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Po(e,!1,!1),n=Math.log2(e)-nM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Po(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oM(),this._integrationMaterial=lM());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/up);for(let a=0;a<=n;a++){const o=aa.lodToRoughness(a,n);if(a>n-sM)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(dp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cM());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function oM(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function lM(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`)}function cM(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iM}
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
	`)}function hM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===Qa||p===ja)if(e.has(d)){const _=e.get(d).texture;return o(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const y=new Ih(_.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,_=p===Qa||p===ja,y=p===Wi||p===xs;if(_||y){let m=t.get(d);const f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new aa(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const x=d.image;return _&&x&&x.height>0||y&&x&&l(x)?(n===null&&(n=new aa(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===Qa?d.mapping=Wi:p===ja&&(d.mapping=xs),d}function l(d){let p=0;const _=6;for(let y=0;y<_;y++)d[y]!==void 0&&p++;return p===_}function c(d){const p=d.target;p.removeEventListener("dispose",c);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(d){const p=d.target;p.removeEventListener("dispose",h);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function dM(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function uM(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(_){const y=_.attributes;for(const m in y)e.update(y[m],i.ARRAY_BUFFER)}function u(_){const y=_.index,m=_.attributes.position;let f=0;if(m===void 0)return;const x=y!==null?y.count:m.count-1,E=m.count>=65535?Xf:Wf,b=new E(Math.ceil(x/3)*6,1),v=b.array;if(y!==null){const g=y.array;f=y.version;for(let S=0,R=0;S<x;S+=3){const A=g[S+0],L=g[S+1],F=g[S+2];v[R++]=A,v[R++]=L,v[R++]=L,v[R++]=F,v[R++]=F,v[R++]=A}}else{f=m.version;for(let g=0,S=0;g<x;g+=3){const R=g+0,A=g+1,L=g+2;v[S++]=R,v[S++]=A,v[S++]=A,v[S++]=L,v[S++]=L,v[S++]=R}}b.version=f;const M=r.get(_);M&&e.remove(M),r.set(_,b)}function d(_){const y=r.get(_);if(y){const m=_.index;m!==null&&y.version<m.version&&u(_)}else u(_);return r.get(_)}function p(){for(const _ in s){const y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function fM(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let y=0;for(let m=0;m<p;m++)y+=d[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function pM(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mM(i,e,t){const n=new WeakMap,s=new lt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let R=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let E=0;p===!0&&(E=1),_===!0&&(E=2),y===!0&&(E=3);let b=o.attributes.position.count*E,v=1;b>e.maxTextureSize&&(v=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const M=new Float32Array(b*v*4*u),g=new Hf(M,b,v,u);g.type=wn,g.needsUpdate=!0;const S=E*4;for(let A=0;A<u;A++){const L=m[A],F=f[A],D=x[A],k=b*v*4*A;for(let X=0;X<L.count;X++){const Z=X*S;p===!0&&(s.fromBufferAttribute(L,X),M[k+Z+0]=s.x,M[k+Z+1]=s.y,M[k+Z+2]=s.z,M[k+Z+3]=0),_===!0&&(s.fromBufferAttribute(F,X),M[k+Z+4]=s.x,M[k+Z+5]=s.y,M[k+Z+6]=s.z,M[k+Z+7]=0),y===!0&&(s.fromBufferAttribute(D,X),M[k+Z+8]=s.x,M[k+Z+9]=s.y,M[k+Z+10]=s.z,M[k+Z+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new Pe(b,v)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function gM(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const _M={[eh]:"LINEAR_TONE_MAPPING",[th]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[ih]:"ACES_FILMIC_TONE_MAPPING",[rh]:"AGX_TONE_MAPPING",[Oo]:"NEUTRAL_TONE_MAPPING",[sh]:"CUSTOM_TONE_MAPPING"};function xM(i,e,t,n,s,r){const a=new gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ot;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));const u=new tp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pt(h,u),p=new Wo(-1,1,1,-1,0,1);let _=null,y=null,m=!1,f,x=null,E=[],b=!1,v=performance.now();this.setSize=function(M,g){a.setSize(M,g),o!==null&&o.setSize(M,g),l!==null&&l.setSize(M,g);for(let S=0;S<E.length;S++){const R=E[S];R.setSize&&R.setSize(M,g)}},this.setEffects=function(M){E=M,b=E.length>0&&E[0].isRenderPass===!0;const g=a.width,S=a.height;E.length>0&&o===null&&(o=new gn(g,S,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(g,S,{type:pn,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&E.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new rr(g,S),r===!0&&(c.format=Si,c.type=ir)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<E.length;A++){const L=E[A];L.setSize&&L.setSize(g,S),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,g){if(m||M.toneMapping===Ei&&E.length===0)return!1;if(x=g,g!==null){const S=g.width,R=g.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return b===!1&&M.setRenderTarget(a),f=M.toneMapping,M.toneMapping=Ei,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=f,m=!0;const g=performance.now(),S=(g-v)/1e3;v=g;let R=a,A=o;for(let L=0;L<E.length;L++){const F=E[L];F.enabled!==!1&&(F.render(M,A,R,S),F.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(_!==M.outputColorSpace||y!==M.toneMapping){_=M.outputColorSpace,y=M.toneMapping,u.defines={},Qe.getTransfer(_)===ct&&(u.defines.SRGB_TRANSFER="");const L=_M[y];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(x),M.render(d,p),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const fp=new Xt,pp=new rr(1,1),mp=new Qf(1),gp=new Hf,_p=new ng,xp=new Jf,gu=[],_u=[],xu=new Float32Array(16),vu=new Float32Array(9),Mu=new Float32Array(4);function mr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xo(i,e){let t=_u[e];t===void 0&&(t=new Int32Array(e),_u[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function MM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function yM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function SM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function bM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Mu.set(n),i.uniformMatrix2fv(this.addr,!1,Mu),Gt(t,n)}}function EM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;vu.set(n),i.uniformMatrix3fv(this.addr,!1,vu),Gt(t,n)}}function TM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),Gt(t,n)}}function wM(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function AM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function RM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function CM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function PM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function LM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function IM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function DM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function $o(i){return i.version===0&&(i.compareFunction=kf,i.needsUpdate=!0),i}function NM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$o(pp):r=fp,t.setTexture2D(e||r,s)}function UM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_p,s)}function FM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$o(mp):r=xp,t.setTextureCube(e||r,s)}function OM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gp,s)}function kM(i){switch(i){case 5126:return vM;case 35664:return MM;case 35665:return yM;case 35666:return SM;case 35674:return bM;case 35675:return EM;case 35676:return TM;case 5124:case 35670:return wM;case 35667:case 35671:return AM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return PM;case 36294:return LM;case 36295:return IM;case 36296:return DM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return OM}}function zM(i,e){i.uniform1fv(this.addr,e)}function BM(i,e){const t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function HM(i,e){const t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function GM(i,e){const t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function VM(i,e){const t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function WM(i,e){const t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function XM(i,e){const t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $M(i,e){i.uniform1iv(this.addr,e)}function qM(i,e){i.uniform2iv(this.addr,e)}function YM(i,e){i.uniform3iv(this.addr,e)}function KM(i,e){i.uniform4iv(this.addr,e)}function ZM(i,e){i.uniform1uiv(this.addr,e)}function JM(i,e){i.uniform2uiv(this.addr,e)}function QM(i,e){i.uniform3uiv(this.addr,e)}function jM(i,e){i.uniform4uiv(this.addr,e)}function ey(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$o(pp):a=fp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ty(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_p,r[a])}function ny(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$o(mp):a=xp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function iy(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gp,r[a])}function sy(i){switch(i){case 5126:return zM;case 35664:return BM;case 35665:return HM;case 35666:return GM;case 35674:return VM;case 35675:return WM;case 35676:return XM;case 5124:case 35670:return $M;case 35667:case 35671:return qM;case 35668:case 35672:return YM;case 35669:case 35673:return KM;case 5125:return ZM;case 36294:return JM;case 36295:return QM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}class ry{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kM(t.type)}}class ay{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sy(t.type)}}class oy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Il=/(\w+)(\])?(\[|\.)?/g;function yu(i,e){i.seq.push(e),i.map[e.id]=e}function ly(i,e,t){const n=i.name,s=n.length;for(Il.lastIndex=0;;){const r=Il.exec(n),a=Il.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yu(t,c===void 0?new ry(o,i,e):new ay(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new oy(o),yu(t,u)),t=u}}}class ao{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ly(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Su(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const cy=37297;let hy=0;function dy(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const bu=new Ve;function uy(i){Qe._getMatrix(bu,Qe.workingColorSpace,i);const e=`mat3( ${bu.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case So:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Eu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dy(i.getShaderSource(e),o)}else return r}function fy(i,e){const t=uy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const py={[eh]:"Linear",[th]:"Reinhard",[nh]:"Cineon",[ih]:"ACESFilmic",[rh]:"AgX",[Oo]:"Neutral",[sh]:"Custom"};function my(i,e){const t=py[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qa=new I;function gy(){Qe.getLuminanceCoefficients(qa);const i=qa.x.toFixed(4),e=qa.y.toFixed(4),t=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _y(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function xy(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vy(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Dr(i){return i!==""}function Tu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const My=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(i){return i.replace(My,yy)}function yy(i,e){const t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nc(t)}const Sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(Sy,by)}function by(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ru(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Ey={[Or]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function Ty(i){return Ey[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const wy={[xs]:"ENVMAP_MODE_REFRACTION"};function Ay(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ry={[wf]:"ENVMAP_BLENDING_MULTIPLY",[p0]:"ENVMAP_BLENDING_MIX",[m0]:"ENVMAP_BLENDING_ADD"};function Cy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ry[i.combine]||"ENVMAP_BLENDING_NONE"}function Py(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Ty(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ay(t),u=Cy(t),d=_y(t),p=xy(r),_=s.createProgram();let y,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Dr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Dr).join(`
`),m.length>0&&(m+=`
`)):(y=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),m=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ei?my("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,fy("linearToOutputTexel",t.outputColorSpace),gy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dr).join(`
`)),a=Nc(a),a=Tu(a,t),a=wu(a,t),o=Nc(o),o=Tu(o,t),o=wu(o,t),a=Au(a),o=Au(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Md?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=f+y+a,E=f+m+o,b=Su(s,s.VERTEX_SHADER,x),v=Su(s,s.FRAGMENT_SHADER,E);s.attachShader(_,b),s.attachShader(_,v),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(A){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(v)||"",k=L.trim(),X=F.trim(),Z=D.trim();let G=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,v);else{const V=Eu(s,b,"vertex"),j=Eu(s,v,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+V+`
`+j)}else k!==""?Ce("WebGLProgram: Program Info Log:",k):(X===""||Z==="")&&($=!1);$&&(A.diagnostics={runnable:G,programLog:k,vertexShader:{log:X,prefix:y},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(b),s.deleteShader(v),g=new ao(s,_),S=vy(s,_)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,cy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=v,this}let Ly=0;class Iy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Dy(e),t.set(e,n)),n}}class Dy{constructor(e){this.id=Ly++,this.code=e,this.usedTimes=0}}function Ny(i){return i===vs||i===vo||i===Mo}function Uy(i,e,t,n,s,r){const a=new Gf,o=new Iy,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,S,R,A,L,F){const D=A.fog,k=L.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=e.get(g.envMap||X,Z),$=d[g.type];let V=n.precision;g.precision!==null&&(V=n.getMaxPrecision(g.precision),V!==g.precision&&Ce("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));const j=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ue=j!==void 0?j.length:0;let Me=0;k.morphAttributes.position!==void 0&&(Me=1),k.morphAttributes.normal!==void 0&&(Me=2),k.morphAttributes.color!==void 0&&(Me=3);let nt,J,ge,Se;if($){const pe=ri[$];nt=pe.vertexShader,J=pe.fragmentShader}else{nt=g.vertexShader,J=g.fragmentShader;const pe=o.getVertexShaderStage(g),$e=o.getFragmentShaderStage(g);o.update(g,pe,$e),ge=pe.id,Se=$e.id}const Ie=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),We=L.isInstancedMesh===!0,Lt=L.isBatchedMesh===!0,Ne=!!g.map,dt=!!g.matcap,_t=!!G,it=_t&&G.isPMREMTexture===!0,$t=!!g.aoMap,At=!!g.lightMap,Pn=!!g.bumpMap&&g.wireframe===!1,xt=!!g.normalMap,zn=!!g.displacementMap,qt=!!g.emissiveMap,vn=!!g.metalnessMap,Ln=!!g.roughnessMap,In=g.anisotropy>0,U=g.clearcoat>0,Dn=g.diffuseRoughness>0,vt=g.dispersion>0,Mt=g.retroreflectivity>0,ae=g.iridescence>0,kt=g.sheen>0,Ue=g.transmission>0,Ge=In&&!!g.anisotropyMap,C=U&&!!g.clearcoatMap,T=U&&!!g.clearcoatNormalMap,z=U&&!!g.clearcoatRoughnessMap,ee=Dn&&!!g.diffuseRoughnessMap,Q=ae&&!!g.iridescenceMap,se=ae&&!!g.iridescenceThicknessMap,oe=kt&&!!g.sheenColorMap,Y=kt&&!!g.sheenRoughnessMap,K=!!g.specularMap,re=!!g.specularColorMap,ye=!!g.specularIntensityMap,P=Ue&&!!g.transmissionMap,q=Ue&&!!g.thicknessMap,te=!!g.gradientMap,ie=!!g.alphaMap,he=g.alphaTest>0,fe=!!g.alphaHash,Fe=!!g.extensions;let ne=Ei;g.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ne=i.toneMapping);const Xe=it?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Re={shaderID:$,shaderType:g.type,shaderName:g.name,vertexShader:nt,fragmentShader:J,defines:g.defines,customVertexShaderID:ge,customFragmentShaderID:Se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:Lt,batchingColor:Lt&&L._colorsTexture!==null,instancing:We,instancingColor:We&&L.instanceColor!==null,instancingMorph:We&&L.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ne,matcap:dt,envMap:_t,envMapMode:_t&&G.mapping,envMapPMREM:it,envMapMaxLod:it?Xe.length-1:null,envMapSize:it?Xe[0].width:null,aoMap:$t,lightMap:At,bumpMap:Pn,normalMap:xt,displacementMap:zn,emissiveMap:qt,normalMapObjectSpace:xt&&g.normalMapType===b0,normalMapTangentSpace:xt&&g.normalMapType===Lc,packedNormalMap:xt&&g.normalMapType===Lc&&Ny(g.normalMap.format),metalnessMap:vn,roughnessMap:Ln,anisotropy:In,anisotropyMap:Ge,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:z,diffuseRoughness:Dn,diffuseRoughnessMap:ee,dispersion:vt,retroreflection:Mt,iridescence:ae,iridescenceMap:Q,iridescenceThicknessMap:se,sheen:kt,sheenColorMap:oe,sheenRoughnessMap:Y,specularMap:K,specularColorMap:re,specularIntensityMap:ye,transmission:Ue,transmissionMap:P,thicknessMap:q,gradientMap:te,opaque:g.transparent===!1&&g.blending===kr&&g.alphaToCoverage===!1,alphaMap:ie,alphaTest:he,alphaHash:fe,combine:g.combine,mapUv:Ne&&p(g.map.channel),aoMapUv:$t&&p(g.aoMap.channel),lightMapUv:At&&p(g.lightMap.channel),bumpMapUv:Pn&&p(g.bumpMap.channel),normalMapUv:xt&&p(g.normalMap.channel),displacementMapUv:zn&&p(g.displacementMap.channel),emissiveMapUv:qt&&p(g.emissiveMap.channel),metalnessMapUv:vn&&p(g.metalnessMap.channel),roughnessMapUv:Ln&&p(g.roughnessMap.channel),anisotropyMapUv:Ge&&p(g.anisotropyMap.channel),clearcoatMapUv:C&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:se&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(g.sheenRoughnessMap.channel),specularMapUv:K&&p(g.specularMap.channel),specularColorMapUv:re&&p(g.specularColorMap.channel),specularIntensityMapUv:ye&&p(g.specularIntensityMap.channel),transmissionMapUv:P&&p(g.transmissionMap.channel),thicknessMapUv:q&&p(g.thicknessMap.channel),alphaMapUv:ie&&p(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(xt||In),vertexNormals:!!k.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Ne||ie),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||k.attributes.normal===void 0&&xt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ne&&g.map.isVideoTexture===!0&&Qe.getTransfer(g.map.colorSpace)===ct,decodeVideoTextureEmissive:qt&&g.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(g.emissiveMap.colorSpace)===ct,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===kn,flipSided:g.side===fn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Fe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&g.extensions.multiDraw===!0||Lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function y(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const R in g.defines)S.push(R),S.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(S,g),f(S,g)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function f(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){const S=d[g.type];let R;if(S){const A=ri[S];R=ia.clone(A.uniforms)}else R=g.uniforms;return R}function E(g,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new Py(i,S,g,s),c.push(R),h.set(S,R)),R}function b(g){if(--g.usedTimes===0){const S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function v(g){o.remove(g)}function M(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:x,acquireProgram:E,releaseProgram:b,releaseShaderCache:v,programs:c,dispose:M}}function Fy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Oy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,_,y,m,f){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:p,material:_,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:f},i[e]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=_,x.materialVariant=a(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=m,x.group=f),e++,x}function l(d,p,_,y,m,f,x){x.reversedDepth===!0&&(m=-m);const E=o(d,p,_,y,m,f);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):t.push(E)}function c(d,p,_,y,m,f){const x=o(d,p,_,y,m,f);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,p){t.length>1&&t.sort(d||Oy),n.length>1&&n.sort(p||Cu),s.length>1&&s.sort(p||Cu)}function u(){for(let d=e,p=i.length;d<p;d++){const _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ky(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Pu,i.set(n,[a])):s>=r.length?(a=new Pu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function zy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new we};break;case"SpotLight":t={position:new I,direction:new I,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function By(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Hy=0;function Gy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vy(i){const e=new zy,t=By(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Ze,a=new Ze;function o(c){let h=0,u=0,d=0,p=0,_=0,y=0,m=0,f=0,x=0,E=0,b=0,v=0,M=0,g=0,S=0,R=0;c.sort(Gy);for(let L=0,F=c.length;L<F;L++){const D=c[L],k=D.color,X=D.intensity,Z=D.distance;let G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vs?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*X,u+=k.g*X,d+=k.b*X;else if(D.isSunLight){const $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,j=t.get(D);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[_]=j,n.sunShadowMap[_]=G;const ue=V.getViewportCount();for(let Me=0;Me<ue;Me++)n.sunShadowMatrix[y+Me]=V.getMatrix(Me),n.sunShadowCascade[y+Me]=V._cascadeData[Me];y+=ue,_++}n.sun[p]=$,p++}else if(D.isDirectionalLight){const $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,j=t.get(D);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=D.shadow.matrix,v++}n.directional[m]=$,m++}else if(D.isSpotLight){const $=e.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(k).multiplyScalar(X),$.distance=Z,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[x]=$;const V=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,V.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[x]=V.matrix,D.castShadow){const j=t.get(D);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=G,g++}x++}else if(D.isRectAreaLight){const $=e.get(D);$.color.copy(k).multiplyScalar(X),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=$,E++}else if(D.isPointLight){const $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){const V=D.shadow,j=t.get(D);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,n.pointShadow[f]=j,n.pointShadowMap[f]=G,n.pointShadowMatrix[f]=D.shadow.matrix,M++}n.point[f]=$,f++}else if(D.isHemisphereLight){const $=e.get(D);$.skyColor.copy(D.color).multiplyScalar(X),$.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[b]=$,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==f||A.spotLength!==x||A.rectAreaLength!==E||A.hemiLength!==b||A.numSunShadows!==_||A.numDirectionalShadows!==v||A.numPointShadows!==M||A.numSpotShadows!==g||A.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=x,n.rectArea.length=E,n.point.length=f,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,A.sunLength=p,A.directionalLength=m,A.pointLength=f,A.spotLength=x,A.rectAreaLength=E,A.hemiLength=b,A.numSunShadows=_,A.numDirectionalShadows=v,A.numPointShadows=M,A.numSpotShadows=g,A.numSpotMaps=S,n.version=Hy++)}function l(c,h){let u=0,d=0,p=0,_=0,y=0,m=0;const f=h.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){const b=c[x];if(b.isSunLight){const v=n.sun[u];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(f),u++}else if(b.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),d++}else if(b.isSpotLight){const v=n.spot[_];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),_++}else if(b.isRectAreaLight){const v=n.rectArea[y];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){const v=n.hemi[m];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function Lu(i){const e=new Vy(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wy(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Lu(i),e.set(s,[o])):r>=a.length?(o=new Lu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
}`,qy=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Yy=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Iu=new Ze,Ar=new I,Dl=new I;function Ky(i,e,t){let n=new na;const s=new Pe,r=new Pe,a=new lt,o=new Ag,l=new Rg,c={},h=t.maxTextureSize,u={[Vi]:fn,[fn]:Vi,[kn]:kn},d=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Xy,fragmentShader:$y}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new Ot;_.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Pt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let f=this.type;this.render=function(M,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Jm&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);const R=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ps),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const D=f!==this.type;D&&g.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(X=>X.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,X=M.length;k<X;k++){const Z=M[k],G=Z.shadow;if(G===void 0){Ce("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const $=G.getFrameExtents();s.multiply($),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,G.mapSize.y=r.y));const V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Lr){if(Z.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new gn(s.x,s.y,{format:vs,type:pn,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new rr(s.x,s.y,wn),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=Ai,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=yt,G.map.depthTexture.magFilter=yt}else Z.isPointLight?(G.map=new Ih(s.x),G.map.depthTexture=new Qf(s.x,ui)):(G.map=new gn(s.x,s.y),G.map.depthTexture=new rr(s.x,s.y,ui)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=Ai,this.type===Or?(G.map.depthTexture.compareFunction=V?Of:Ff,G.map.depthTexture.minFilter=Jt,G.map.depthTexture.magFilter=Jt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=yt,G.map.depthTexture.magFilter=yt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,S);const ue=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Me=0;Me<j;Me++){const nt=G.getCamera(Me);if(Z.isPointLight){const J=G.camera,ge=G.matrix,Se=Z.distance||J.far;Se!==J.far&&(J.far=Se,J.updateProjectionMatrix()),Ar.setFromMatrixPosition(Z.matrixWorld),J.position.copy(Ar),Dl.copy(J.position),Dl.add(qy[Me]),J.up.copy(Yy[Me]),J.lookAt(Dl),J.updateMatrixWorld(),ge.makeTranslation(-Ar.x,-Ar.y,-Ar.z),Iu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Iu,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(G.map),i.clear());const J=G.getViewport(Me);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(a)}n=G.getFrustum(Me),b(g,S,nt,Z,ue,this.type)}G.isPointLightShadow!==!0&&this.type===Lr&&x(G,S),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,L)};function x(M,g){const S=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new gn(s.x,s.y,{format:vs,type:pn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,S,d,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,S,p,y,null)}function E(M,g,S,R){let A=null;const L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const F=A.uuid,D=g.uuid;let k=c[F];k===void 0&&(k={},c[F]=k);let X=k[D];X===void 0&&(X=A.clone(),k[D]=X,g.addEventListener("dispose",v)),A=X}if(A.visible=g.visible,A.wireframe=g.wireframe,R===Lr?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:u[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const F=i.properties.get(A);F.light=S}return A}function b(M,g,S,R,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Lr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);const k=e.update(M),X=M.material;if(Array.isArray(X)){const Z=k.groups;for(let G=0,$=Z.length;G<$;G++){const V=Z[G],j=X[V.materialIndex];if(j&&j.visible){const ue=E(M,j,R,L);M.onBeforeShadow(i,M,g,S,k,ue,V),i.renderBufferDirect(S,null,k,ue,M,V),M.onAfterShadow(i,M,g,S,k,ue,V)}}}else if(X.visible){const Z=E(M,X,R,L);M.onBeforeShadow(i,M,g,S,k,Z,null),i.renderBufferDirect(S,null,k,Z,M,null),M.onAfterShadow(i,M,g,S,k,Z,null)}}const D=M.children;for(let k=0,X=D.length;k<X;k++)b(D[k],g,S,R,A,L)}function v(M){M.target.removeEventListener("dispose",v);for(const S in c){const R=c[S],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Zy(i,e){function t(){let P=!1;const q=new lt;let te=null;const ie=new lt(0,0,0,0);return{setMask:function(he){te!==he&&!P&&(i.colorMask(he,he,he,he),te=he)},setLocked:function(he){P=he},setClear:function(he,fe,Fe,ne,Xe){Xe===!0&&(he*=ne,fe*=ne,Fe*=ne),q.set(he,fe,Fe,ne),ie.equals(q)===!1&&(i.clearColor(he,fe,Fe,ne),ie.copy(q))},reset:function(){P=!1,te=null,ie.set(-1,0,0,0)}}}function n(){let P=!1,q=!1,te=null,ie=null,he=null;return{setReversed:function(fe){if(q!==fe){const Fe=e.get("EXT_clip_control");fe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),q=fe;const ne=he;he=null,this.setClear(ne)}},getReversed:function(){return q},setTest:function(fe){fe?_e(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(fe){te!==fe&&!P&&(i.depthMask(fe),te=fe)},setFunc:function(fe){if(q&&(fe=N0[fe]),ie!==fe){switch(fe){case $l:i.depthFunc(i.NEVER);break;case ql:i.depthFunc(i.ALWAYS);break;case Yl:i.depthFunc(i.LESS);break;case Kr:i.depthFunc(i.LEQUAL);break;case Kl:i.depthFunc(i.EQUAL);break;case Zl:i.depthFunc(i.GEQUAL);break;case Jl:i.depthFunc(i.GREATER);break;case Ql:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=fe}},setLocked:function(fe){P=fe},setClear:function(fe){he!==fe&&(he=fe,q&&(fe=1-fe),i.clearDepth(fe))},reset:function(){P=!1,te=null,ie=null,he=null,q=!1}}}function s(){let P=!1,q=null,te=null,ie=null,he=null,fe=null,Fe=null,ne=null,Xe=null;return{setTest:function(Re){P||(Re?_e(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(Re){q!==Re&&!P&&(i.stencilMask(Re),q=Re)},setFunc:function(Re,pe,$e){(te!==Re||ie!==pe||he!==$e)&&(i.stencilFunc(Re,pe,$e),te=Re,ie=pe,he=$e)},setOp:function(Re,pe,$e){(fe!==Re||Fe!==pe||ne!==$e)&&(i.stencilOp(Re,pe,$e),fe=Re,Fe=pe,ne=$e)},setLocked:function(Re){P=Re},setClear:function(Re){Xe!==Re&&(i.clearStencil(Re),Xe=Re)},reset:function(){P=!1,q=null,te=null,ie=null,he=null,fe=null,Fe=null,ne=null,Xe=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let h={},u={},d={},p=new WeakMap,_=[],y=null,m=!1,f=null,x=null,E=null,b=null,v=null,M=null,g=null,S=new we(0,0,0),R=0,A=!1,L=null,F=null,D=null,k=null,X=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,$=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=$>=2);let j=null,ue={};const Me=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),J=new lt().fromArray(Me),ge=new lt().fromArray(nt);function Se(P,q,te,ie){const he=new Uint8Array(4),fe=i.createTexture();i.bindTexture(P,fe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<te;Fe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(q+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return fe}const Ie={};Ie[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Kr),xt(!1),zn(md),_e(i.CULL_FACE),At(ps);function _e(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function We(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Lt(P,q){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[P]===q?!1:(i.bindFramebuffer(P,q),d[P]=q,!0)}function Ne(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function dt(P,q){let te=_,ie=!1;if(P){te=p.get(q),te===void 0&&(te=[],p.set(q,te));const he=P.textures;if(te.length!==he.length||te[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Fe=he.length;fe<Fe;fe++)te[fe]=i.COLOR_ATTACHMENT0+fe;te.length=he.length,ie=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,ie=!0);ie&&i.drawBuffers(te)}function _t(P){return y!==P?(i.useProgram(P),y=P,!0):!1}const it={[Vs]:i.FUNC_ADD,[Qm]:i.FUNC_SUBTRACT,[jm]:i.FUNC_REVERSE_SUBTRACT};it[e0]=i.MIN,it[t0]=i.MAX;const $t={[n0]:i.ZERO,[Ef]:i.ONE,[i0]:i.SRC_COLOR,[Tf]:i.SRC_ALPHA,[c0]:i.SRC_ALPHA_SATURATE,[o0]:i.DST_COLOR,[r0]:i.DST_ALPHA,[s0]:i.ONE_MINUS_SRC_COLOR,[jc]:i.ONE_MINUS_SRC_ALPHA,[l0]:i.ONE_MINUS_DST_COLOR,[a0]:i.ONE_MINUS_DST_ALPHA,[h0]:i.CONSTANT_COLOR,[d0]:i.ONE_MINUS_CONSTANT_COLOR,[u0]:i.CONSTANT_ALPHA,[f0]:i.ONE_MINUS_CONSTANT_ALPHA};function At(P,q,te,ie,he,fe,Fe,ne,Xe,Re){if(P===ps){m===!0&&(We(i.BLEND),m=!1);return}if(m===!1&&(_e(i.BLEND),m=!0),P!==bf){if(P!==f||Re!==A){if((x!==Vs||v!==Vs)&&(i.blendEquation(i.FUNC_ADD),x=Vs,v=Vs),Re)switch(P){case kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.ONE,i.ONE);break;case gd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _d:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",P);break}else switch(P){case kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gd:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _d:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",P);break}E=null,b=null,M=null,g=null,S.set(0,0,0),R=0,f=P,A=Re}return}he=he||q,fe=fe||te,Fe=Fe||ie,(q!==x||he!==v)&&(i.blendEquationSeparate(it[q],it[he]),x=q,v=he),(te!==E||ie!==b||fe!==M||Fe!==g)&&(i.blendFuncSeparate($t[te],$t[ie],$t[fe],$t[Fe]),E=te,b=ie,M=fe,g=Fe),(ne.equals(S)===!1||Xe!==R)&&(i.blendColor(ne.r,ne.g,ne.b,Xe),S.copy(ne),R=Xe),f=P,A=!1}function Pn(P,q){P.side===kn?We(i.CULL_FACE):_e(i.CULL_FACE);let te=P.side===fn;q&&(te=!te),xt(te),P.blending===kr&&P.transparent===!1?At(ps):At(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const ie=P.stencilWrite;o.setTest(ie),ie&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),vn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function zn(P){P!==Km?(_e(i.CULL_FACE),P!==F&&(P===md?i.cullFace(i.BACK):P===Zm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),F=P}function qt(P){P!==D&&(G&&i.lineWidth(P),D=P)}function vn(P,q,te){P?(_e(i.POLYGON_OFFSET_FILL),(k!==q||X!==te)&&(k=q,X=te,a.getReversed()&&(q=-q,te=-te),i.polygonOffset(q,te))):We(i.POLYGON_OFFSET_FILL)}function Ln(P){P?_e(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function In(P){P===void 0&&(P=i.TEXTURE0+Z-1),j!==P&&(i.activeTexture(P),j=P)}function U(P,q,te){te===void 0&&(j===null?te=i.TEXTURE0+Z-1:te=j);let ie=ue[te];ie===void 0&&(ie={type:void 0,texture:void 0},ue[te]=ie),(ie.type!==P||ie.texture!==q)&&(j!==te&&(i.activeTexture(te),j=te),i.bindTexture(P,q||Ie[P]),ie.type=P,ie.texture=q)}function Dn(){const P=ue[j];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function vt(){try{i.compressedTexImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function ae(){try{i.texSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function kt(){try{i.texSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function C(){try{i.texStorage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function T(){try{i.texStorage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function z(){try{i.texImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function ee(){try{i.texImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Q(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function se(P,q){u[P]!==q&&(i.pixelStorei(P,q),u[P]=q)}function oe(P){J.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function Y(P){ge.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ge.copy(P))}function K(P,q){let te=c.get(q);te===void 0&&(te=new WeakMap,c.set(q,te));let ie=te.get(P);ie===void 0&&(ie=i.getUniformBlockIndex(q,P.name),i.uniformBlockBinding(q,ie,ie),te.set(P,ie))}function re(P,q,te){const he=c.get(q).get(P);l[he]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,te),l[he]=te)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ue={},d={},l={},p=new WeakMap,_=[],y=null,m=!1,f=null,x=null,E=null,b=null,v=null,M=null,g=null,S=new we(0,0,0),R=0,A=!1,L=null,F=null,D=null,k=null,X=null,J.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:We,bindFramebuffer:Lt,getBoundFramebuffer:Ne,drawBuffers:dt,useProgram:_t,setBlending:At,setMaterial:Pn,setFlipSided:xt,setCullFace:zn,setLineWidth:qt,setPolygonOffset:vn,setScissorTest:Ln,activeTexture:In,bindTexture:U,unbindTexture:Dn,compressedTexImage2D:vt,compressedTexImage3D:Mt,texImage2D:z,texImage3D:ee,pixelStorei:se,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:re,texStorage2D:C,texStorage3D:T,texSubImage2D:ae,texSubImage3D:kt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ge,scissor:oe,viewport:Y,reset:ye}}function Jy(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,u=new Set;let d;const p=new WeakMap,_=new Set,y=new FinalizationRegistry(C=>_.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,T){return m?new OffscreenCanvas(C,T):ea("canvas")}function x(C,T,z){let ee=1;const Q=Ge(C);if((Q.width>z||Q.height>z)&&(ee=z/Math.max(Q.width,Q.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const se=Math.floor(ee*Q.width),oe=Math.floor(ee*Q.height);d===void 0&&(d=f(se,oe));const Y=T?f(se,oe):d;return Y.width=se,Y.height=oe,Y.getContext("2d").drawImage(C,0,0,se,oe),Ce("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+se+"x"+oe+")."),Y}else return"data"in C&&Ce("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function E(C){return C.type===wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,T,z,ee,Q,se=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let oe;ee&&(oe=e.get("EXT_texture_norm16"),oe||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8),z===i.UNSIGNED_SHORT&&oe&&(Y=oe.R16_EXT),z===i.SHORT&&oe&&(Y=oe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),T===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8),z===i.UNSIGNED_SHORT&&oe&&(Y=oe.RG16_EXT),z===i.SHORT&&oe&&(Y=oe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),T===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),T===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),T===i.RGB&&(z===i.UNSIGNED_SHORT&&oe&&(Y=oe.RGB16_EXT),z===i.SHORT&&oe&&(Y=oe.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),T===i.RGBA){const K=se?So:Qe.getTransfer(Q);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=K===ct?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&oe&&(Y=oe.RGBA16_EXT),z===i.SHORT&&oe&&(Y=oe.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function g(C,T){let z;return C?T===null||T===ui||T===ir?z=i.DEPTH24_STENCIL8:T===wn?z=i.DEPTH32F_STENCIL8:T===Zr&&(z=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ui||T===ir?z=i.DEPTH_COMPONENT24:T===wn?z=i.DEPTH_COMPONENT32F:T===Zr&&(z=i.DEPTH_COMPONENT16),z}function S(C,T){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==yt&&C.minFilter!==Jt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){const T=new WeakRef(C);n.get(C).__ref=T,_.add(T),y.register(C,T,T)}function A(C){const T=n.get(C).__ref;T!==void 0&&(_.delete(T),y.unregister(T))}function L(C){D(C.target)}function F(C){k(C.target)}function D(C){C.removeEventListener("dispose",L),A(C),Z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function k(C){C.removeEventListener("dispose",F),A(C),$(C)}function X(){for(const C of _){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):D(T))}_.clear(),u.clear()}function Z(C){const T=n.get(C);if(T.__webglInit===void 0)return;const z=C.source,ee=p.get(z);if(ee){const Q=ee[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(C),Object.keys(ee).length===0&&p.delete(z)}n.remove(C)}function G(C){const T=n.get(C);i.deleteTexture(T.__webglTexture);const z=C.source,ee=p.get(z);delete ee[T.__cacheKey],a.memory.textures--}function $(C){const T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const z=C.depthTexture;if(z&&z.renderTarget===C&&D(z),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let se=0;se<T.__webglFramebuffer[Q].length;se++)i.deleteFramebuffer(T.__webglFramebuffer[Q][se]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ee=C.textures;for(let Q=0,se=ee.length;Q<se;Q++){const oe=n.get(ee[Q]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(ee[Q])}n.remove(C)}let V=0;function j(){V=0}function ue(){return V}function Me(C){V=C}function nt(){const C=V;return C>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function J(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ge(C,T){const z=n.get(C);if(C.isVideoTexture&&kt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){const ee=C.image;if(ee===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{At(z,C,T);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+T)}function Se(C,T){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){At(z,C,T);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+T)}function Ie(C,T){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){At(z,C,T);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+T)}function _e(C,T){const z=n.get(C);if(C.version>0&&z.__version!==C.version){Pn(z,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+T)}const We={[nr]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},Lt={[yt]:i.NEAREST,[eo]:i.NEAREST_MIPMAP_NEAREST,[jl]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Rf]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},Ne={[T0]:i.NEVER,[kf]:i.ALWAYS,[w0]:i.LESS,[Ff]:i.LEQUAL,[A0]:i.EQUAL,[Of]:i.GEQUAL,[R0]:i.GREATER,[C0]:i.NOTEQUAL};function dt(C,T){let z=T.magFilter,ee=T.minFilter;if(T.type===wn&&T.format!==Ai&&T.format!==Si&&e.has("OES_texture_float_linear")===!1&&((z!==yt||ee!==yt&&ee!==eo)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=yt,ee=ee!==yt&&ee!==Jt&&T.mipmaps.length>0?eo:yt),i.texParameteri(C,i.TEXTURE_WRAP_S,We[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,We[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,We[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Lt[z]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Lt[ee]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ne[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yt||T.minFilter!==jl&&T.minFilter!==Xi||T.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function _t(C,T){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",L),R(T));const ee=T.source;let Q=p.get(ee);Q===void 0&&(Q={},p.set(ee,Q));const se=J(T);if(se!==C.__cacheKey){Q[se]===void 0&&(Q[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[se].usedTimes++;const oe=Q[C.__cacheKey];oe!==void 0&&(Q[C.__cacheKey].usedTimes--,oe.usedTimes===0&&G(T)),C.__cacheKey=se,C.__webglTexture=Q[se].texture}return z}function it(C,T,z){return Math.floor(Math.floor(C/z)/T)}function $t(C,T,z,ee){const se=C.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,z,ee,T.data);else{se.sort((ye,P)=>ye.start-P.start);let oe=0;for(let ye=1;ye<se.length;ye++){const P=se[oe],q=se[ye],te=P.start+P.count,ie=it(q.start,T.width,4),he=it(P.start,T.width,4);q.start<=te+1&&ie===he&&it(q.start+q.count-1,T.width,4)===ie?P.count=Math.max(P.count,q.start+q.count-P.start):(++oe,se[oe]=q)}se.length=oe+1;const Y=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ye=0,P=se.length;ye<P;ye++){const q=se[ye],te=Math.floor(q.start/4),ie=Math.ceil(q.count/4),he=te%T.width,fe=Math.floor(te/T.width),Fe=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(i.TEXTURE_2D,0,he,fe,Fe,ne,z,ee,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function At(C,T,z){let ee=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ee=i.TEXTURE_3D);const Q=_t(C,T),se=T.source;t.bindTexture(ee,C.__webglTexture,i.TEXTURE0+z);const oe=n.get(se);if(se.version!==oe.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ne=Qe.getPrimaries(Qe.workingColorSpace),Xe=T.colorSpace===ki?null:Qe.getPrimaries(T.colorSpace),Re=T.colorSpace===ki||ne===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let K=x(T.image,!1,s.maxTextureSize);K=Ue(T,K);const re=r.convert(T.format,T.colorSpace),ye=r.convert(T.type);let P=M(T.internalFormat,re,ye,T.normalized,T.colorSpace,T.isVideoTexture);dt(ee,T);let q;const te=T.mipmaps,ie=T.isVideoTexture!==!0,he=oe.__version===void 0||Q===!0,fe=se.dataReady,Fe=S(T,K);if(T.isDepthTexture)P=g(T.format===Si,T.type),he&&(ie?t.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,re,ye,null));else if(T.isDataTexture)if(te.length>0){ie&&he&&t.texStorage2D(i.TEXTURE_2D,Fe,P,te[0].width,te[0].height);for(let ne=0,Xe=te.length;ne<Xe;ne++)q=te[ne],ie?fe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,re,ye,q.data):t.texImage2D(i.TEXTURE_2D,ne,P,q.width,q.height,0,re,ye,q.data);T.generateMipmaps=!1}else ie?(he&&t.texStorage2D(i.TEXTURE_2D,Fe,P,K.width,K.height),fe&&$t(T,K,re,ye)):t.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,re,ye,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ie&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,P,te[0].width,te[0].height,K.depth);for(let ne=0,Xe=te.length;ne<Xe;ne++)if(q=te[ne],T.format!==qn)if(re!==null)if(ie){if(fe)if(T.layerUpdates.size>0){const Re=du(q.width,q.height,T.format,T.type);for(const pe of T.layerUpdates){const $e=q.data.subarray(pe*Re/q.data.BYTES_PER_ELEMENT,(pe+1)*Re/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,pe,q.width,q.height,1,re,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,K.depth,re,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,P,q.width,q.height,K.depth,0,q.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,K.depth,re,ye,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,P,q.width,q.height,K.depth,0,re,ye,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ie&&he&&t.texStorage2D(i.TEXTURE_2D,Fe,P,te[0].width,te[0].height);for(let ne=0,Xe=te.length;ne<Xe;ne++)q=te[ne],T.format!==qn?re!==null?ie?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,re,q.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,P,q.width,q.height,0,q.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?fe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,re,ye,q.data):t.texImage2D(i.TEXTURE_2D,ne,P,q.width,q.height,0,re,ye,q.data)}else if(T.isDataArrayTexture)if(ie){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,P,K.width,K.height,K.depth),fe)if(T.layerUpdates.size>0){const ne=du(K.width,K.height,T.format,T.type);for(const Xe of T.layerUpdates){const Re=K.data.subarray(Xe*ne/K.data.BYTES_PER_ELEMENT,(Xe+1)*ne/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,K.width,K.height,1,re,ye,Re)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,re,ye,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,re,ye,K.data);else if(T.isData3DTexture)ie?(he&&t.texStorage3D(i.TEXTURE_3D,Fe,P,K.width,K.height,K.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,re,ye,K.data)):t.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,re,ye,K.data);else if(T.isFramebufferTexture){if(he)if(ie)t.texStorage2D(i.TEXTURE_2D,Fe,P,K.width,K.height);else{let ne=K.width,Xe=K.height;for(let Re=0;Re<Fe;Re++)t.texImage2D(i.TEXTURE_2D,Re,P,ne,Xe,0,re,ye,null),ne>>=1,Xe>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ne){ne.appendChild(K),u.add(T),ne.onpaint=$e=>{const It=$e.changedElements;for(const Bn of u)It.includes(Bn.image)&&(Bn.needsUpdate=!0)},ne.requestPaint();return}let Xe;try{Xe=ne.getElementImageDefaultSize(K)}catch($e){if($e.name!=="InvalidStateError")throw $e;ne.requestPaint();return}const Re=Math.ceil(Xe.width),pe=Math.ceil(Xe.height);if(Re===0||pe===0)return;(he||C.__width!==Re||C.__height!==pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,pe,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Re,C.__height=pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Re,height:pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&he){const ne=Ge(te[0]);t.texStorage2D(i.TEXTURE_2D,Fe,P,ne.width,ne.height)}for(let ne=0,Xe=te.length;ne<Xe;ne++)q=te[ne],ie?fe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,re,ye,q):t.texImage2D(i.TEXTURE_2D,ne,P,re,ye,q);T.generateMipmaps=!1}else if(ie){if(he){const ne=Ge(K);t.texStorage2D(i.TEXTURE_2D,Fe,P,ne.width,ne.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ye,K)}else t.texImage2D(i.TEXTURE_2D,0,P,re,ye,K);E(T)&&T.mipmapsAutoUpdate===!0&&b(ee),oe.__version=se.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Pn(C,T,z){if(T.image.length!==6)return;const ee=_t(C,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);const se=n.get(Q);if(Q.version!==se.__version||ee===!0){t.activeTexture(i.TEXTURE0+z);const oe=Qe.getPrimaries(Qe.workingColorSpace),Y=T.colorSpace===ki?null:Qe.getPrimaries(T.colorSpace),K=T.colorSpace===ki||oe===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const re=T.isCompressedTexture||T.image[0].isCompressedTexture,ye=T.image[0]&&T.image[0].isDataTexture,P=[];for(let pe=0;pe<6;pe++)!re&&!ye?P[pe]=x(T.image[pe],!0,s.maxCubemapSize):P[pe]=ye?T.image[pe].image:T.image[pe],P[pe]=Ue(T,P[pe]);const q=P[0],te=r.convert(T.format,T.colorSpace),ie=r.convert(T.type);let he=M(T.internalFormat,te,ie,T.normalized,T.colorSpace);const fe=T.isVideoTexture!==!0,Fe=se.__version===void 0||ee===!0,ne=Q.dataReady;let Xe=S(T,q);dt(i.TEXTURE_CUBE_MAP,T);let Re;if(T.isDepthTexture){if(he=g(T.format===Si,T.type),Fe)if(fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,q.width,q.height);else for(let pe=0;pe<6;pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,he,q.width,q.height,0,te,ie,null)}else if(re){fe&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,he,q.width,q.height);for(let pe=0;pe<6;pe++){Re=P[pe].mipmaps;for(let $e=0;$e<Re.length;$e++){const It=Re[$e];T.format!==qn?te!==null?fe?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e,0,0,It.width,It.height,te,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e,he,It.width,It.height,0,It.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e,0,0,It.width,It.height,te,ie,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e,he,It.width,It.height,0,te,ie,It.data)}}}else{if(Re=T.mipmaps,fe&&Fe){Re.length>0&&Xe++;const pe=Ge(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,he,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ye){fe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,P[pe].width,P[pe].height,te,ie,P[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,he,P[pe].width,P[pe].height,0,te,ie,P[pe].data);for(let $e=0;$e<Re.length;$e++){const Bn=Re[$e].image[pe].image;fe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e+1,0,0,Bn.width,Bn.height,te,ie,Bn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e+1,he,Bn.width,Bn.height,0,te,ie,Bn.data)}}else{fe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,te,ie,P[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,he,te,ie,P[pe]);for(let $e=0;$e<Re.length;$e++){const It=Re[$e];fe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e+1,0,0,te,ie,It.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e+1,he,te,ie,It.image[pe])}}}E(T)&&T.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),se.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function xt(C,T,z,ee,Q,se){const oe=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),K=M(z.internalFormat,oe,Y,z.normalized,z.colorSpace),re=n.get(T),ye=n.get(z);if(ye.__renderTarget=T,!re.__hasExternalTextures){const P=Math.max(1,T.width>>se),q=Math.max(1,T.height>>se);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,se,K,P,q,T.depth,0,oe,Y,null):t.texImage2D(Q,se,K,P,q,0,oe,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ae(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,Q,ye.__webglTexture,0,Mt(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,Q,ye.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function zn(C,T,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){const ee=T.depthTexture,Q=ee&&ee.isDepthTexture?ee.type:null,se=g(T.stencilBuffer,Q),oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(T),se,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,C)}else{const ee=T.textures;for(let Q=0;Q<ee.length;Q++){const se=ee[Q],oe=r.convert(se.format,se.colorSpace),Y=r.convert(se.type),K=M(se.internalFormat,oe,Y,se.normalized,se.colorSpace);ae(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(T),K,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(T),K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(C,T,z){const ee=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(T.depthTexture);Q.__renderTarget=T;const se=ee?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||se.width!==T.width||se.height!==T.height)&&(se.width=T.width,se.height=T.height,T.depthTexture.needsUpdate=!0),ee?_e(T.depthTexture,0):ge(T.depthTexture,0);const oe=Q.__webglTexture,Y=Mt(T),K=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,re=T.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ai)ae(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,K,oe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,re,K,oe,0);else if(T.depthTexture.format===Si)ae(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,K,oe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,re,K,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vn(C){const T=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const ee=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ee){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ee.removeEventListener("dispose",Q)};ee.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=ee}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(z)for(let ee=0;ee<6;ee++)qt(T.__webglFramebuffer[ee],C,ee);else C.texture.mipmaps.length>0?qt(T.__webglFramebuffer[0],C,0):qt(T.__webglFramebuffer,C,0);else if(z){T.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ee]),T.__webglDepthbuffer[ee]===void 0)T.__webglDepthbuffer[ee]=i.createRenderbuffer(),zn(T.__webglDepthbuffer[ee],C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,se)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),zn(T.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ln(C,T,z){const ee=n.get(C);T!==void 0&&xt(ee.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&vn(C)}function In(C){const T=C.texture,z=n.get(C),ee=n.get(T);C.addEventListener("dispose",F),R(C);const Q=C.textures,se=C.isWebGLCubeRenderTarget===!0,oe=Q.length>1;if(oe||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=T.version,a.memory.textures++),se){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let K=0;K<T.mipmaps.length;K++)z.__webglFramebuffer[Y][K]=i.createFramebuffer()}else z.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(T.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)z.__webglFramebuffer[Y]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(oe)for(let Y=0,K=Q.length;Y<K;Y++){const re=n.get(Q[Y]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ae(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){const K=Q[Y];z.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);const re=r.convert(K.format,K.colorSpace),ye=r.convert(K.type),P=M(K.internalFormat,re,ye,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),q=Mt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,P,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),zn(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),dt(i.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)xt(z.__webglFramebuffer[Y][K],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else xt(z.__webglFramebuffer[Y],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(T)?b(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let Y=0,K=Q.length;Y<K;Y++){const re=Q[Y],ye=n.get(re);let P=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,ye.__webglTexture),dt(P,re),xt(z.__webglFramebuffer,C,re,i.COLOR_ATTACHMENT0+Y,P,0),E(re)&&b(P)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),dt(Y,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)xt(z.__webglFramebuffer[K],C,T,i.COLOR_ATTACHMENT0,Y,K);else xt(z.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,Y,0);E(T)?b(Y):T.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&vn(C)}function U(C){const T=C.textures;for(let z=0,ee=T.length;z<ee;z++){const Q=T[z];if(E(Q)&&Q.mipmapsAutoUpdate===!0){const se=v(C),oe=n.get(Q).__webglTexture;t.bindTexture(se,oe),b(se),t.unbindTexture()}}}const Dn=[];function vt(C){if(C.samples>0){if(ae(C)===!1){const T=C.textures,z=C.width,ee=C.height;let Q=i.COLOR_BUFFER_BIT;const se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(C),Y=T.length>1;if(Y)for(let re=0;re<T.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<T.length;re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);const ye=n.get(T[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,z,ee,0,0,z,ee,Q,i.NEAREST),l===!0&&(Dn.length=0,Dn.push(i.COLOR_ATTACHMENT0+re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Dn.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let re=0;re<T.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);const ye=n.get(T[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Mt(C){return Math.min(s.maxSamples,C.samples)}function ae(C){const T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function kt(C){const T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ue(C,T){const z=C.colorSpace,ee=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==xn&&z!==ki&&(Qe.getTransfer(z)===ct?(ee!==qn||Q!==Tn)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",z)),T}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=j,this.getTextureUnits=ue,this.setTextureUnits=Me,this.setTexture2D=ge,this.setTexture2DArray=Se,this.setTexture3D=Ie,this.setTextureCube=_e,this.rebindTextures=Ln,this.setupRenderTarget=In,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=vn,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ae,this.dispose=X}function Qy(i,e){function t(n,s=ki){let r;const a=Qe.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===oh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===If)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cf)return i.BYTE;if(n===Pf)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===ah)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===Df)return i.ALPHA;if(n===Nf)return i.RGB;if(n===qn)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===ch)return i.RED;if(n===hh)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===dh)return i.RG_INTEGER;if(n===uh)return i.RGBA_INTEGER;if(n===to||n===no||n===io||n===so)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===ac||n===oc||n===lc||n===vo||n===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oc)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vo)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hc||n===dc||n===uc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===Mc||n===yc||n===Sc||n===bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Tc||n===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===Rc||n===Mo||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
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

}`;class t1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new jf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Qt({vertexShader:jy,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n1 extends Yi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,_=null;const y=typeof XRWebGLBinding<"u",m=new t1,f={},x=t.getContextAttributes();let E=null,b=null;const v=[],M=[],g=new Pe;let S=null,R=null;const A=new hn;A.viewport=new lt;const L=new hn;L.viewport=new lt;const F=[A,L],D=new Zg;let k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ge=v[J];return ge===void 0&&(ge=new dl,v[J]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(J){let ge=v[J];return ge===void 0&&(ge=new dl,v[J]=ge),ge.getGripSpace()},this.getHand=function(J){let ge=v[J];return ge===void 0&&(ge=new dl,v[J]=ge),ge.getHandSpace()};function Z(J){const ge=M.indexOf(J.inputSource);if(ge===-1)return;const Se=v[ge];Se!==void 0&&(Se.update(J.inputSource,J.frame,c||a),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let J=0;J<v.length;J++){const ge=M[J];ge!==null&&(M[J]=null,v[J].disconnect(ge))}k=null,X=null,m.reset();for(const J in f)delete f[J];if(e.setRenderTarget(E),p=null,d=null,u=null,s=null,b=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),R!==null){const J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ie=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=x.stencil?Si:Ai,Ie=x.stencil?ir:ui);const We={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new gn(d.textureWidth,d.textureHeight,{format:qn,type:Tn,depthTexture:new rr(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Se={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new gn(p.framebufferWidth,p.framebufferHeight,{format:qn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(J){for(let ge=0;ge<J.removed.length;ge++){const Se=J.removed[ge],Ie=M.indexOf(Se);Ie>=0&&(M[Ie]=null,v[Ie].disconnect(Se))}for(let ge=0;ge<J.added.length;ge++){const Se=J.added[ge];let Ie=M.indexOf(Se);if(Ie===-1){for(let We=0;We<v.length;We++)if(We>=M.length){M.push(Se),Ie=We;break}else if(M[We]===null){M[We]=Se,Ie=We;break}if(Ie===-1)break}const _e=v[Ie];_e&&_e.connect(Se)}}function V(J,ge){ge===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ge.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ge=J.near,Se=J.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),D.near=L.near=A.near=ge,D.far=L.far=A.far=Se,(k!==D.near||X!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,X=D.far),D.layers.mask=J.layers.mask|6,A.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;const Ie=J.parent,_e=D.cameras;V(D,Ie);for(let We=0;We<_e.length;We++)V(_e[We],Ie);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),j(J,D,Ie)};function j(J,ge,Se){Se===null?J.matrix.copy(ge.matrixWorld):(J.matrix.copy(Se.matrixWorld),J.matrix.invert(),J.matrix.multiply(ge.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ge.projectionMatrix),J.projectionMatrixInverse.copy(ge.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=sr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return f[J]};let ue=null;function Me(J,ge){if(h=ge.getViewerPose(c||a),_=ge,h!==null){const Se=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Ie=!1;Se.length!==D.cameras.length&&(D.cameras.length=0,Ie=!0);for(let Ne=0;Ne<Se.length;Ne++){const dt=Se[Ne];let _t=null;if(p!==null)_t=p.getViewport(dt);else{const $t=u.getViewSubImage(d,dt);_t=$t.viewport,Ne===0&&(e.setRenderTargetTextures(b,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(b))}let it=F[Ne];it===void 0&&(it=new hn,it.layers.enable(Ne),it.viewport=new lt,F[Ne]=it),it.matrix.fromArray(dt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(dt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(_t.x,_t.y,_t.width,_t.height),Ne===0&&(D.matrix.copy(it.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ie===!0&&D.cameras.push(it)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();const Ne=u.getDepthInformation(Se[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,s.renderState)}if(_e&&_e.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Ne=0;Ne<Se.length;Ne++){const dt=Se[Ne].camera;if(dt){let _t=f[dt];_t||(_t=new jf,f[dt]=_t);const it=u.getCameraImage(dt);_t.sourceTexture=it}}}}for(let Se=0;Se<v.length;Se++){const Ie=M[Se],_e=v[Se];Ie!==null&&_e!==void 0&&_e.update(Ie,ge,c||a)}ue&&ue(J,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),_=null}const nt=new lp;nt.setAnimationLoop(Me),this.setAnimationLoop=function(J){ue=J},this.dispose=function(){}}}const i1=new Ze,vp=new Ve;vp.set(-1,0,0,0,1,0,0,0,1);function s1(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ep(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,E,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),y(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===fn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===fn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const x=e.get(f),E=x.envMap,b=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(i1.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vp),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=E*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===fn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){const x=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r1(i,e,t,n){let s={},r={};function a(x,E){const b=E.program;n.uniformBlockBinding(x,b,s[x.id])}function o(x,E){let b=s[x.id];b===void 0&&(_(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",m));const v=E.program;n.updateUBOMapping(x,v);const M=e.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function l(x){const E=i.createBuffer(),b=x.__size,v=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,v),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){const E=s[x.id],b=x.uniforms,v=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,g=b.length;M<g;M++){const S=b[M];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],M,R,v);else h(S,M,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,E,b,v){if(d(x,E,b,v)===!0){const M=x.__offset,g=x.value;if(Array.isArray(g)){let S=0;for(let R=0;R<g.length;R++){const A=g[R],L=y(A,!0);u(A,x.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function u(x,E,b){typeof x=="number"||typeof x=="boolean"?E[b]=x:x.isMatrix3?(E[b]=x.elements[0],E[b+1]=x.elements[1],E[b+2]=x.elements[2],E[b+3]=0,E[b+4]=x.elements[3],E[b+5]=x.elements[4],E[b+6]=x.elements[5],E[b+7]=0,E[b+8]=x.elements[6],E[b+9]=x.elements[7],E[b+10]=x.elements[8],E[b+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-b),b):x.toArray(E,b)}function d(x,E,b,v){const M=x.value,g=E+"_"+b;if(Array.isArray(M)){v[g]===void 0&&(v[g]=[]);const S=v[g];let R=!1;for(let A=0;A<M.length;A++)p(M[A],S,A)===!0&&(R=!0);return R}return p(M,v,g)}function p(x,E,b){if(E[b]===void 0)return typeof x=="number"||typeof x=="boolean"?E[b]=x:ArrayBuffer.isView(x)?E[b]=x.slice():E[b]=x.clone(),!0;{const v=E[b];if(typeof x=="number"||typeof x=="boolean"){if(v!==x)return E[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(v.equals(x)===!1)return v.copy(x),!0}}return!1}function _(x){const E=x.uniforms;let b=0;const v=16;for(let g=0,S=E.length;g<S;g++){const R=Array.isArray(E[g])?E[g]:[E[g]];for(let A=0,L=R.length;A<L;A++){const F=R[A],D=Array.isArray(F.value)?F.value:[F.value],k=Array.isArray(E[g])||Array.isArray(F.value);let X=b;for(let G=0,$=D.length;G<$;G++){const V=D[G],j=y(V,k),ue=b%v,Me=ue%j.boundary,nt=ue+Me;b+=Me,nt!==0&&v-nt<j.storage&&(b+=v-nt),G===0&&(X=b),b+=j.storage}const Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((b-X)/Float32Array.BYTES_PER_ELEMENT),F.__offset=X}}const M=b%v;return M>0&&(b+=v-M),x.__size=b,x.__cache={},this}function y(x,E){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(x){const E=x.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:f}}const a1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ii=null;function o1(){return ii===null&&(ii=new Mh(a1,16,16,vs,pn),ii.name="DFG_LUT",ii.minFilter=Jt,ii.magFilter=Jt,ii.wrapS=ai,ii.wrapT=ai,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}class l1{constructor(e={}){const{canvas:t=I0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Tn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const y=p,m=new Set([uh,dh,hh]),f=new Set([Tn,ui,Zr,ir,oh,lh]),x=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let v=null,M=null;const g=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let L=!1,F=null,D=null,k=null,X=null;this._outputColorSpace=Ut;let Z=0,G=0,$=null,V=-1,j=null;const ue=new lt,Me=new lt;let nt=null;const J=new we(0);let ge=0,Se=t.width,Ie=t.height,_e=1,We=null,Lt=null;const Ne=new lt(0,0,Se,Ie),dt=new lt(0,0,Se,Ie);let _t=!1;const it=new na,$t=new Sh;let At=!1,Pn=!1;const xt=new Ze,zn=new I,qt=new lt,vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ln=!1;function In(){return $===null?_e:1}let U=n;function Dn(w,N){return t.getContext(w,N)}let vt,Mt,ae,kt,Ue,Ge,C,T,z,ee,Q,se,oe,Y,K,re,ye,P,q,te,ie,he,fe;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qc}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",pe,!1),U===null){const N="webgl2";if(U=Dn(N,w),U===null)throw Dn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(w){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ze("WebGLRenderer: "+w.message),w}function Fe(){vt=new dM(U),vt.init(),ie=new Qy(U,vt),Mt=new eM(U,vt,e,ie),ae=new Zy(U,vt),Mt.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),D=U.createFramebuffer(),k=U.createFramebuffer(),X=U.createFramebuffer(),kt=new pM(U),Ue=new Fy,Ge=new Jy(U,vt,ae,Ue,Mt,ie,kt),C=new hM(A),T=new u_(U),he=new Qv(U,T),z=new uM(U,T,kt,he),ee=new gM(U,z,T,he,kt),P=new mM(U,Mt,Ge),K=new tM(Ue),Q=new Uy(A,C,vt,Mt,he,K),se=new s1(A,Ue),oe=new ky,Y=new Wy(vt),ye=new Jv(A,C,ae,ee,_,l),re=new Ky(A,ee,Mt),fe=new r1(U,kt,Mt,ae),q=new jv(U,vt,kt),te=new fM(U,vt,kt),kt.programs=Q.programs,A.capabilities=Mt,A.extensions=vt,A.properties=Ue,A.renderLists=oe,A.shadowMap=re,A.state=ae,A.info=kt}y!==Tn&&(R=new xM(y,t.width,t.height,o,s,r));const ne=new n1(A,U);this.xr=ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=vt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=vt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(w){w===void 0||w===_e||(_e=w,this.setSize(Se,Ie,!1))},this.getSize=function(w){return w.set(Se,Ie)},this.setSize=function(w,N,W=!0){if(ne.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=w,Ie=N,t.width=Math.floor(w*_e),t.height=Math.floor(N*_e),W===!0&&(t.style.width=w+"px",t.style.height=N+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Se*_e,Ie*_e).floor()},this.setDrawingBufferSize=function(w,N,W){Se=w,Ie=N,_e=W,t.width=Math.floor(w*W),t.height=Math.floor(N*W),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(y===Tn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ue)},this.getViewport=function(w){return w.copy(Ne)},this.setViewport=function(w,N,W,B){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,N,W,B),ae.viewport(ue.copy(Ne).multiplyScalar(In()).round())},this.getScissor=function(w){return w.copy(dt)},this.setScissor=function(w,N,W,B){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,N,W,B),ae.scissor(Me.copy(dt).multiplyScalar(In()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(w){ae.setScissorTest(_t=w)},this.setOpaqueSort=function(w){We=w},this.setTransparentSort=function(w){Lt=w},this.getClearColor=function(w){return w.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,W=!0){let B=0;if(w){let H=!1;if($!==null){const le=$.texture.format;H=m.has(le)}if(H){const le=$.texture.type,be=f.has(le),ce=ye.getClearColor(),xe=ye.getClearAlpha(),Le=ce.r,ke=ce.g,st=ce.b;be?(x[0]=Le,x[1]=ke,x[2]=st,x[3]=xe,U.clearBufferuiv(U.COLOR,0,x)):(E[0]=Le,E[1]=ke,E[2]=st,E[3]=xe,U.clearBufferiv(U.COLOR,0,E))}else B|=U.COLOR_BUFFER_BIT}N&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),R!==null&&R.dispose(),ye.dispose(),oe.dispose(),Y.dispose(),Ge.dispose(),Ue.dispose(),C.dispose(),ee.dispose(),z.dispose(),he.dispose(),fe.dispose(),Q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Xh),ne.removeEventListener("sessionend",$h),Ki.stop()};function Xe(w){w.preventDefault(),bo("WebGLRenderer: Context Lost."),L=!0}function Re(){bo("WebGLRenderer: Context Restored."),L=!1;const w=kt.autoReset,N=re.enabled,W=re.autoUpdate,B=re.needsUpdate,H=re.type;Fe(),kt.autoReset=w,re.enabled=N,re.autoUpdate=W,re.needsUpdate=B,re.type=H}function pe(w){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $e(w){const N=w.target;N.removeEventListener("dispose",$e),It(N)}function It(w){Bn(w),Ue.remove(w)}function Bn(w){const N=Ue.get(w).programs;N!==void 0&&(N.forEach(function(W){Q.releaseProgram(W)}),(w.isShaderMaterial||w.isNodeMaterial)&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,W,B,H,le){N===null&&(N=vn);const be=H.isMesh&&H.matrixWorld.determinantAffine()<0,ce=kp(w,N,W,B,H);ae.setMaterial(B,be);let xe=W.index,Le=1;if(B.wireframe===!0){if(xe=z.getWireframeAttribute(W),xe===void 0)return;Le=2}const ke=W.drawRange,st=W.attributes.position;let Ae=ke.start*Le,et=(ke.start+ke.count)*Le;le!==null&&(Ae=Math.max(Ae,le.start*Le),et=Math.min(et,(le.start+le.count)*Le)),xe!==null?(Ae=Math.max(Ae,0),et=Math.min(et,xe.count)):st!=null&&(Ae=Math.max(Ae,0),et=Math.min(et,st.count));const Rt=et-Ae;if(Rt<0||Rt===1/0)return;he.setup(H,B,ce,W,xe);let mt,ft=q;if(xe!==null&&(mt=T.get(xe),ft=te,ft.setIndex(mt)),H.isMesh)B.wireframe===!0?(ae.setLineWidth(B.wireframeLinewidth*In()),ft.setMode(U.LINES)):ft.setMode(U.TRIANGLES);else if(H.isLine){let jt=B.linewidth;jt===void 0&&(jt=1),ae.setLineWidth(jt*In()),H.isLineSegments?ft.setMode(U.LINES):H.isLineLoop?ft.setMode(U.LINE_LOOP):ft.setMode(U.LINE_STRIP)}else H.isPoints?ft.setMode(U.POINTS):H.isSprite&&ft.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))ft.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const jt=H._multiDrawStarts,Ee=H._multiDrawCounts,rn=H._multiDrawCount,ot=xe?T.get(xe).bytesPerElement:1,Zi=Ue.get(B).currentProgram.getUniforms();for(let en=0;en<rn;en++)Zi.setValue(U,"_gl_DrawID",en),ft.render(jt[en]/ot,Ee[en])}else if(H.isInstancedMesh)ft.renderInstances(Ae,Rt,H.count);else if(W.isInstancedBufferGeometry){const jt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,jt);ft.renderInstances(Ae,Rt,Ee)}else ft.render(Ae,Rt)};function Wh(w,N,W,B){F!==null&&w.isNodeMaterial&&F.setObject(B,w),At===!0&&K.setState(w,W,!1),w.transparent===!0&&w.side===kn&&w.forceSinglePass===!1?(w.side=fn,w.needsUpdate=!0,_r(w,N,B),w.side=Vi,w.needsUpdate=!0,_r(w,N,B),w.side=kn):_r(w,N,B)}this.compile=function(w,N,W=null){W===null&&(W=w),F!==null&&F.renderStart(w,N,W),M=Y.get(W),M.init(N),S.push(M),W.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),w!==W&&w.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Pn=this.localClippingEnabled,At=K.init(this.clippingPlanes,Pn),At===!0&&K.setGlobalState(this.clippingPlanes,N),F!==null&&re.render(M.state.shadowsArray,W,N);const B=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const le=H.material;if(le)if(Array.isArray(le))for(let be=0;be<le.length;be++){const ce=le[be];Wh(ce,W,N,H),B.add(ce)}else Wh(le,W,N,H),B.add(le)}),M=S.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(w,N,W=null){const B=this.compile(w,N,W);return new Promise(H=>{function le(){if(B.forEach(function(be){const xe=Ue.get(be).currentProgram;(xe===void 0||xe.isReady())&&B.delete(be)}),B.size===0){H(w);return}setTimeout(le,10)}vt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Zo=null;function Fp(w){Zo&&Zo(w)}function Xh(){Ki.stop()}function $h(){Ki.start()}const Ki=new lp;Ki.setAnimationLoop(Fp),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(w){Zo=w,ne.setAnimationLoop(w),w===null?Ki.stop():Ki.start()},ne.addEventListener("sessionstart",Xh),ne.addEventListener("sessionend",$h),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(w,N);const W=ne.enabled===!0&&ne.isPresenting===!0,B=R!==null&&($===null||W)&&R.begin(A,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,N,$),M=Y.get(w,S.length),M.init(N),M.state.textureUnits=Ge.getTextureUnits(),S.push(M),xt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?$t.setFromArrayCamera(N):it.setFromProjectionMatrix(xt,Yn,N.reversedDepth),Pn=this.localClippingEnabled,At=K.init(this.clippingPlanes,Pn),v=oe.get(w,g.length),v.init(),g.push(v),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const be=A.xr.getDepthSensingMesh();be!==null&&Jo(be,N,-1/0,A.sortObjects)}Jo(w,N,0,A.sortObjects),v.finish(),F!==null&&F.updateLights(M.state.lightsArray),A.sortObjects===!0&&v.sort(We,Lt),Ln=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Ln&&ye.addToRenderList(v,w),this.info.autoReset===!0&&this.info.reset(),At===!0&&K.beginShadows();const H=M.state.shadowsArray;if(re.render(H,w,N),At===!0&&K.endShadows(),(B&&R.hasRenderPass())===!1){const be=v.opaque,ce=v.transmissive;if(M.setupLights(),N.isArrayCamera){const xe=N.cameras;if(ce.length>0)for(let Le=0,ke=xe.length;Le<ke;Le++){const st=xe[Le];Yh(be,ce,w,st)}Ln&&ye.render(w);for(let Le=0,ke=xe.length;Le<ke;Le++){const st=xe[Le];qh(v,w,st,st.viewport)}}else ce.length>0&&Yh(be,ce,w,N),Ln&&ye.render(w),qh(v,w,N)}$!==null&&G===0&&(Ge.updateMultisampleRenderTarget($),Ge.updateRenderTargetMipmap($)),B&&R.end(A),w.isScene===!0&&w.onAfterRender(A,w,N),he.resetDefaultState(),V=-1,j=null,S.pop(),S.length>0?(M=S[S.length-1],Ge.setTextureUnits(M.state.textureUnits),At===!0&&K.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?v=g[g.length-1]:v=null,F!==null&&F.renderEnd()};function Jo(w,N,W,B){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){const be=N.isArrayCamera?$t:it;if(!w.frustumCulled||w.intersectsFrustum(be)){B&&qt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xt);const ce=ee.update(w),xe=w.material;xe.visible&&v.push(w,ce,xe,W,qt.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){const be=N.isArrayCamera?$t:it;if(!w.frustumCulled||w.intersectsFrustum(be)){const ce=ee.update(w),xe=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),qt.copy(w.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),qt.copy(ce.boundingSphere.center)),qt.applyMatrix4(w.matrixWorld).applyMatrix4(xt)),Array.isArray(xe)){const Le=ce.groups;for(let ke=0,st=Le.length;ke<st;ke++){const Ae=Le[ke],et=xe[Ae.materialIndex];et&&et.visible&&v.push(w,ce,et,W,qt.z,Ae,N)}}else xe.visible&&v.push(w,ce,xe,W,qt.z,null,N)}}}const le=w.children;for(let be=0,ce=le.length;be<ce;be++)Jo(le[be],N,W,B)}function qh(w,N,W,B){const{opaque:H,transmissive:le,transparent:be}=w;M.setupLightsView(W),At===!0&&K.setGlobalState(A.clippingPlanes,W),B&&ae.viewport(ue.copy(B)),H.length>0&&fa(H,N,W),le.length>0&&fa(le,N,W),be.length>0&&fa(be,N,W),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Yh(w,N,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[B.id]===void 0){const Ae=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[B.id]=new gn(1,1,{generateMipmaps:!0,type:Ae?pn:Tn,minFilter:Xi,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const le=M.state.transmissionRenderTarget[B.id],be=B.viewport||ue;le.setSize(be.z*A.transmissionResolutionScale,be.w*A.transmissionResolutionScale);const ce=A.getRenderTarget(),xe=A.getActiveCubeFace(),Le=A.getActiveMipmapLevel();A.setRenderTarget(le),A.getClearColor(J),ge=A.getClearAlpha(),ge<1&&A.setClearColor(16777215,.5),A.clear(),Ln&&ye.render(W);const ke=A.toneMapping;A.toneMapping=Ei;const st=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),M.setupLightsView(B),At===!0&&K.setGlobalState(A.clippingPlanes,B),fa(w,W,B),Ge.updateMultisampleRenderTarget(le),Ge.updateRenderTargetMipmap(le),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let et=0,Rt=N.length;et<Rt;et++){const mt=N[et],{object:ft,geometry:jt,material:Ee,group:rn}=mt;if(Ee.side===kn&&ft.layers.test(B.layers)){const ot=Ee.side;Ee.side=fn,Ee.needsUpdate=!0,Kh(ft,W,B,jt,Ee,rn),Ee.side=ot,Ee.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ge.updateMultisampleRenderTarget(le),Ge.updateRenderTargetMipmap(le))}A.setRenderTarget(ce,xe,Le),A.setClearColor(J,ge),st!==void 0&&(B.viewport=st),A.toneMapping=ke}function fa(w,N,W){const B=N.isScene===!0?N.overrideMaterial:null;for(let H=0,le=w.length;H<le;H++){const be=w[H],{object:ce,geometry:xe,group:Le}=be;let ke=be.material;ke.allowOverride===!0&&B!==null&&(ke=B),ce.layers.test(W.layers)&&Kh(ce,N,W,xe,ke,Le)}}function Kh(w,N,W,B,H,le){F!==null&&H.isNodeMaterial&&F.setObject(w,H),w.onBeforeRender(A,N,W,B,H,le),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(A,N,W,B,w,le),H.transparent===!0&&H.side===kn&&H.forceSinglePass===!1?(H.side=fn,H.needsUpdate=!0,A.renderBufferDirect(W,N,B,H,w,le),H.side=Vi,H.needsUpdate=!0,A.renderBufferDirect(W,N,B,H,w,le),H.side=kn):A.renderBufferDirect(W,N,B,H,w,le),w.onAfterRender(A,N,W,B,H,le)}function Zh(w){let N=0;for(const W of w)W.texture!==null&&N++;return N}function _r(w,N,W){N.isScene!==!0&&(N=vn);const B=Ue.get(w),H=M.state.lights,le=M.state.shadowsArray,be=H.state.version,ce=Q.getParameters(w,H.state,le,N,W,M.state.lightProbeGridArray),xe=Q.getProgramCacheKey(ce);let Le=B.programs;B.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;const ke=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;B.envMap=C.get(w.envMap||B.environment,ke),B.envMapRotation=B.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Le===void 0&&(w.addEventListener("dispose",$e),Le=new Map,B.programs=Le,B.programVariants=new Map);let st=Le.get(xe);if(st!==void 0){if(B.currentProgram===st&&B.lightsStateVersion===be)return Qh(w,ce),st}else ce.uniforms=Q.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,W,ce),w.onBeforeCompile(ce,A),st=Q.acquireProgram(ce,xe),Le.set(xe,st),B.uniforms=ce.uniforms;const Ae=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ae.clippingPlanes=K.uniform),Qh(w,ce),B.needsLights=Bp(w),B.lightsStateVersion=be,B.needsLights&&(Ae.ambientLightColor.value=H.state.ambient,Ae.sunLights.value=H.state.sun,Ae.sunLightShadows.value=H.state.sunShadow,Ae.directionalLights.value=H.state.directional,Ae.directionalLightShadows.value=H.state.directionalShadow,Ae.spotLights.value=H.state.spot,Ae.spotLightShadows.value=H.state.spotShadow,Ae.rectAreaLights.value=H.state.rectArea,Ae.ltc_1.value=H.state.rectAreaLTC1,Ae.ltc_2.value=H.state.rectAreaLTC2,Ae.pointLights.value=H.state.point,Ae.pointLightShadows.value=H.state.pointShadow,Ae.hemisphereLights.value=H.state.hemi,Ae.sunShadowMatrix.value=H.state.sunShadowMatrix,Ae.sunShadowCascade.value=H.state.sunShadowCascade,Ae.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ae.spotLightMatrix.value=H.state.spotLightMatrix,Ae.spotLightMap.value=H.state.spotLightMap,Ae.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Zh(M.state.lightProbeGridArray),B.currentProgram=st,B.uniformsList=null,st}function Op(w,N,W,B,H){const le=Ue.get(w),be=le.currentProgram.id+","+B+","+H;let ce=le.programVariants.get(be);return ce===void 0?(ce=_r(w,N,W),le.programVariants.set(be,ce)):(le.currentProgram=ce,le.uniformsList=null,le.outputColorSpace=B,le.toneMapping=H),ce}function Jh(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=ao.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Qh(w,N){const W=Ue.get(w);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function kp(w,N,W,B,H){N.isScene!==!0&&(N=vn),Ge.resetTextureUnits();const le=N.fog,be=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,ce=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Qe.workingColorSpace,xe=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Le=C.get(B.envMap||be,xe),ke=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,st=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ae=!!W.morphAttributes.position,et=!!W.morphAttributes.normal,Rt=!!W.morphAttributes.color;let mt=Ei;B.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(mt=A.toneMapping);const ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,jt=ft!==void 0?ft.length:0,Ee=Ue.get(B),rn=M.state.lights;if(At===!0&&(Pn===!0||w!==j)){const gt=w===j&&B.id===V;K.setState(B,w,gt)}let ot=!1,Zi=!1;B.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==rn.state.version||H.isBatchedMesh&&Ee.batching===!1||!H.isBatchedMesh&&Ee.batching===!0||H.isBatchedMesh&&Ee.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ee.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ee.instancing===!1||!H.isInstancedMesh&&Ee.instancing===!0||H.isSkinnedMesh&&Ee.skinning===!1||!H.isSkinnedMesh&&Ee.skinning===!0||H.isInstancedMesh&&Ee.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ee.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ee.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ee.instancingMorph===!1&&H.morphTexture!==null||Ee.envMap!==Le||B.fog===!0&&Ee.fog!==le||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==K.numPlanes||Ee.numIntersection!==K.numIntersection)||Ee.vertexAlphas!==ke||Ee.vertexTangents!==st||Ee.morphTargets!==Ae||Ee.morphNormals!==et||Ee.morphColors!==Rt||Ee.morphTargetsCount!==jt||Ee.numLightProbeGrids!==Zh(M.state.lightProbeGridArray)?ot=!0:(Ee.outputColorSpace!==ce||Ee.toneMapping!==mt)&&(Zi=!0):(ot=!0,Ee.__version=B.version);let en=Ee.currentProgram;(ot===!0||Zi===!0)&&(en=Zi===!0?Op(B,N,H,ce,mt):_r(B,N,H),F&&B.isNodeMaterial&&F.onUpdateProgram(B,en,Ee));let pa=!1,Ci=!1,Ji=!1;const at=en.getUniforms(),Vt=Ee.uniforms;if(ae.useProgram(en.program)&&(pa=!0,Ci=!0,Ji=!0),B.id!==V&&(V=B.id,Ci=!0),pa||j!==w){ae.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),at.setValue(U,"projectionMatrix",w.projectionMatrix),at.setValue(U,"viewMatrix",w.matrixWorldInverse);const zt=at.map.cameraPosition;zt!==void 0&&zt.setValue(U,zn.setFromMatrixPosition(w.matrixWorld)),Mt.logarithmicDepthBuffer&&at.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&at.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,Ci=!0,Ji=!0)}if(Ee.needsLights&&(rn.state.sunShadowMap.length>0&&at.setValue(U,"sunShadowMap",rn.state.sunShadowMap,Ge),rn.state.directionalShadowMap.length>0&&at.setValue(U,"directionalShadowMap",rn.state.directionalShadowMap,Ge),rn.state.spotShadowMap.length>0&&at.setValue(U,"spotShadowMap",rn.state.spotShadowMap,Ge),rn.state.pointShadowMap.length>0&&at.setValue(U,"pointShadowMap",rn.state.pointShadowMap,Ge)),H.isSkinnedMesh){at.setOptional(U,H,"bindMatrix"),at.setOptional(U,H,"bindMatrixInverse");const gt=H.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),at.setValue(U,"boneTexture",gt.boneTexture,Ge))}H.isBatchedMesh&&(at.setOptional(U,H,"batchingTexture"),at.setValue(U,"batchingTexture",H._matricesTexture,Ge),at.setOptional(U,H,"batchingIdTexture"),at.setValue(U,"batchingIdTexture",H._indirectTexture,Ge),at.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&at.setValue(U,"batchingColorTexture",H._colorsTexture,Ge));const Hn=W.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&P.update(H,W,en),(Ci||Ee.receiveShadow!==H.receiveShadow)&&(Ee.receiveShadow=H.receiveShadow,at.setValue(U,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(Vt.envMapIntensity.value=N.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=o1()),Ci){if(at.setValue(U,"toneMappingExposure",A.toneMappingExposure),Ee.needsLights&&zp(Vt,Ji),le&&B.fog===!0&&se.refreshFogUniforms(Vt,le),se.refreshMaterialUniforms(Vt,B,_e,Ie,M.state.transmissionRenderTarget[w.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const gt=b;let zt=0;for(const ei of M.state.lightProbeGridArray)ei.texture!==null&&(gt.textures[zt]=ei.texture,gt.min[zt]=ei.boundingBox.min,gt.max[zt]=ei.boundingBox.max,gt.resolution[zt]=ei.resolution,gt.intensity[zt]=ei.intensity,zt++);for(const ei in gt)gt[ei].length=zt;Vt.probesSH.value=gt.textures,Vt.probesMin.value=gt.min,Vt.probesMax.value=gt.max,Vt.probesResolution.value=gt.resolution,Vt.probesIntensity.value=gt.intensity}ao.upload(U,Jh(Ee),Vt,Ge)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ao.upload(U,Jh(Ee),Vt,Ge),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&at.setValue(U,"center",H.center),at.setValue(U,"modelViewMatrix",H.modelViewMatrix),at.setValue(U,"normalMatrix",H.normalMatrix),at.setValue(U,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){const gt=B.uniformsGroups;for(let zt=0,ei=gt.length;zt<ei;zt++){const ed=gt[zt];fe.update(ed,en),fe.bind(ed,en)}}return en}function zp(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Bp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,N,W){const B=Ue.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ue.get(w.texture).__webglTexture=N,Ue.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const W=Ue.get(w);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,W=0){$=w,Z=N,G=W;let B=null,H=!1,le=!1;if(w){const ce=Ue.get(w);if(ce.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(U.FRAMEBUFFER,ce.__webglFramebuffer),ue.copy(w.viewport),Me.copy(w.scissor),nt=w.scissorTest,ae.viewport(ue),ae.scissor(Me),ae.setScissorTest(nt),V=-1;return}else if(ce.__webglFramebuffer===void 0)Ge.setupRenderTarget(w);else if(ce.__hasExternalTextures)Ge.rebindTextures(w,Ue.get(w.texture).__webglTexture,Ue.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ke=w.depthTexture;if(ce.__boundDepthTexture!==ke){if(ke!==null&&Ue.has(ke)&&(w.width!==ke.image.width||w.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(w)}}const xe=w.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(le=!0);const Le=Ue.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Le[N])?B=Le[N][W]:B=Le[N],H=!0):w.samples>0&&Ge.useMultisampledRTT(w)===!1?B=Ue.get(w).__webglMultisampledFramebuffer:Array.isArray(Le)?B=Le[W]:B=Le,ue.copy(w.viewport),Me.copy(w.scissor),nt=w.scissorTest}else ue.copy(Ne).multiplyScalar(_e).round(),Me.copy(dt).multiplyScalar(_e).round(),nt=_t;if(W!==0&&(B=D),ae.bindFramebuffer(U.FRAMEBUFFER,B)&&ae.drawBuffers(w,B),ae.viewport(ue),ae.scissor(Me),ae.setScissorTest(nt),H){const ce=Ue.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,ce.__webglTexture,W)}else if(le){const ce=N;for(let xe=0;xe<w.textures.length;xe++){const Le=Ue.get(w.textures[xe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xe,Le.__webglTexture,W,ce)}}else if(w!==null&&W!==0){const ce=Ue.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ce.__webglTexture,W)}V=-1};function jh(w){const N=Ue.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Mt.textureFormatReadable(w.format),N.__typeReadable=Mt.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,W,B,H,le,be,ce=0){if(!(w&&w.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(xe=xe[be]),Array.isArray(xe)&&(xe=xe[0]),xe){const Le=ae.getBoundFramebuffer(U.READ_FRAMEBUFFER);ae.bindFramebuffer(U.READ_FRAMEBUFFER,xe);try{const ke=w.textures[ce],st=ke.format,Ae=ke.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ce);const et=jh(ke);if(et.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-B&&W>=0&&W<=w.height-H&&U.readPixels(N,W,B,H,ie.convert(st),ie.convert(Ae),le)}finally{ae.bindFramebuffer(U.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(w,N,W,B,H,le,be,ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(xe=xe[be]),Array.isArray(xe)&&(xe=xe[0]),xe)if(N>=0&&N<=w.width-B&&W>=0&&W<=w.height-H){const Le=ae.getBoundFramebuffer(U.READ_FRAMEBUFFER);ae.bindFramebuffer(U.READ_FRAMEBUFFER,xe);const ke=w.textures[ce],st=ke.format,Ae=ke.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ce);const et=jh(ke);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Rt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Rt),U.bufferData(U.PIXEL_PACK_BUFFER,le.byteLength,U.STREAM_READ),U.readPixels(N,W,B,H,ie.convert(st),ie.convert(Ae),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(U.READ_FRAMEBUFFER,Le);const mt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await D0(U,mt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Rt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,le),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Rt),U.deleteSync(mt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,W=0){const B=Math.pow(2,-W),H=Math.floor(w.image.width*B),le=Math.floor(w.image.height*B),be=N!==null?N.x:0,ce=N!==null?N.y:0;Ge.setTexture2D(w,0),ae.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,be,ce,H,le),ae.unbindTexture()},this.copyTextureToTexture=function(w,N,W=null,B=null,H=0,le=0){let be,ce,xe,Le,ke,st,Ae,et,Rt;const mt=w.isCompressedTexture?w.mipmaps[le]:w.image;if(W!==null)be=W.max.x-W.min.x,ce=W.max.y-W.min.y,xe=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,ke=W.min.y,st=W.isBox3?W.min.z:0;else{const at=Math.pow(2,-H);be=Math.floor(w.width*at),ce=Math.floor(w.height*at),w.isDataArrayTexture?xe=mt.depth:w.isData3DTexture?xe=Math.floor(mt.depth*at):xe=1,Le=0,ke=0,st=0}B!==null?(Ae=B.x,et=B.y,Rt=B.z):(Ae=0,et=0,Rt=0);const ft=ie.convert(N.format),jt=ie.convert(N.type);let Ee;N.isData3DTexture?(Ge.setTexture3D(N,0),Ee=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ge.setTexture2DArray(N,0),Ee=U.TEXTURE_2D_ARRAY):(Ge.setTexture2D(N,0),Ee=U.TEXTURE_2D),ae.activeTexture(U.TEXTURE0),ae.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ae.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ae.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);const rn=ae.getParameter(U.UNPACK_ROW_LENGTH),ot=ae.getParameter(U.UNPACK_IMAGE_HEIGHT),Zi=ae.getParameter(U.UNPACK_SKIP_PIXELS),en=ae.getParameter(U.UNPACK_SKIP_ROWS),pa=ae.getParameter(U.UNPACK_SKIP_IMAGES);ae.pixelStorei(U.UNPACK_ROW_LENGTH,mt.width),ae.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mt.height),ae.pixelStorei(U.UNPACK_SKIP_PIXELS,Le),ae.pixelStorei(U.UNPACK_SKIP_ROWS,ke),ae.pixelStorei(U.UNPACK_SKIP_IMAGES,st);const Ci=w.isDataArrayTexture||w.isData3DTexture,Ji=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const at=Ue.get(w),Vt=Ue.get(N),Hn=Ue.get(at.__renderTarget),gt=Ue.get(Vt.__renderTarget);ae.bindFramebuffer(U.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let zt=0;zt<xe;zt++)Ci&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(w).__webglTexture,H,st+zt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(N).__webglTexture,le,Rt+zt)),U.blitFramebuffer(Le,ke,Le+be,ke+ce,Ae,et,Ae+be,et+ce,U.DEPTH_BUFFER_BIT,U.NEAREST);ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Ue.has(w)){const at=Ue.get(w),Vt=Ue.get(N);ae.bindFramebuffer(U.READ_FRAMEBUFFER,k),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,X);for(let Hn=0;Hn<xe;Hn++)Ci?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,at.__webglTexture,H,st+Hn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,at.__webglTexture,H),Ji?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vt.__webglTexture,le,Rt+Hn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Vt.__webglTexture,le),H!==0?U.blitFramebuffer(Le,ke,Le+be,ke+ce,Ae,et,Ae+be,et+ce,U.COLOR_BUFFER_BIT,U.NEAREST):Ji?U.copyTexSubImage3D(Ee,le,Ae,et,Rt+Hn,Le,ke,be,ce):U.copyTexSubImage2D(Ee,le,Ae,et,Le,ke,be,ce);ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ji?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ee,le,Ae,et,Rt,be,ce,xe,ft,jt,mt.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,le,Ae,et,Rt,mt.width,mt.height,xe,ft,mt.data):U.texSubImage3D(Ee,le,Ae,et,Rt,be,ce,xe,ft,jt,mt):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,le,Ae,et,be,ce,ft,jt,mt.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,le,Ae,et,mt.width,mt.height,ft,mt.data):U.texSubImage2D(U.TEXTURE_2D,le,Ae,et,be,ce,ft,jt,mt);ae.pixelStorei(U.UNPACK_ROW_LENGTH,rn),ae.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ot),ae.pixelStorei(U.UNPACK_SKIP_PIXELS,Zi),ae.pixelStorei(U.UNPACK_SKIP_ROWS,en),ae.pixelStorei(U.UNPACK_SKIP_IMAGES,pa),le===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Ee),ae.unbindTexture()},this.initRenderTarget=function(w){Ue.get(w).__webglFramebuffer===void 0&&Ge.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ge.setTextureCube(w,0):w.isData3DTexture?Ge.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ge.setTexture2DArray(w,0):Ge.setTexture2D(w,0),ae.unbindTexture()},this.resetState=function(){Z=0,G=0,$=null,ae.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const oo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class gr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const c1=new Wo(-1,1,1,-1,0,1);class h1 extends Ot{constructor(){super(),this.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ut([0,2,0,0,2,0],2))}}const d1=new h1;class Dh{constructor(e){this._mesh=new Pt(d1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,c1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class u1 extends gr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ia.clone(e.uniforms),this.material=new Qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Dh(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Du extends gr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class f1 extends gr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class p1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Pe);this._width=n.width,this._height=n.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new u1(oo),this.copyPass.material.blending=ps,this.timer=new Jg}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Du!==void 0&&(a instanceof Du?n=!0:a instanceof f1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Nu extends gr{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new we}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const m1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new we(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class or extends gr{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new we(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new gn(r,a,{type:pn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new gn(r,a,{type:pn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=m1;this.highPassUniforms=ia.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ia.clone(oo.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader,premultipliedAlpha:!0,blending:_o,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new we,this._oldClearAlpha=1,this._basic=new oi,this._fsQuad=new Dh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=or.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=or.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Qt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}or.BlurDirectionX=new Pe(1,0);or.BlurDirectionY=new Pe(0,1);const Ya={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class g1 extends gr{constructor(){super(),this.isOutputPass=!0,this.uniforms=ia.clone(Ya.uniforms),this.material=new tp({name:Ya.name,uniforms:this.uniforms,vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader}),this._fsQuad=new Dh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qe.getTransfer(this._outputColorSpace)===ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===eh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===th?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ih?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function Nh(i,e){const t=ys[i.exit],n=e.team===i.attack,s=oa(e,i.ps.filter(o=>o.bag>0&&!o.dead&&o.team!==e.team)),r="#ffca4a";if(e.bag)return{v:t,name:"撤離點",color:r};if(s)return{v:s,name:"攔截 "+Be[s.a].name,color:"#ff5a6e"};const a=i.loot.filter(o=>n||o.drop).reduce((o,l)=>{const c=go(e,l)-l.value/16;return c<o.c?{l,c}:o},{c:1e9}).l;return a&&(n||go(e,a)<24)?{v:a,name:n?"寶物 "+a.value:"回收掉落",color:r}:{v:t,name:n?"撤離點":"守住撤離點",color:n?r:"#7fe4ff"}}const _1={whip:"Q",ring:"E",moon:"R",reflect:"Q",ram:"E",quake:"R",bolt:"Q",dragon:"R",spike:"Q",meteor:"E",shard:"E",spikes:"R",net:"Q",sound:"E",chime:"E",void:"R",stasis:"R"};function Mp(i,e){const t=Be[i.a],n=_1[e];return{basic:t.weapon,thorn:t.passive,fire:"灼燒",blast:"爆裂",splash:"碎岩",riposte:"裂空彈反",decoy:"殘影爆裂"}[e]??(n?t.skills[n].name:"衝擊")}function x1(i,e){const t=e.history.at(-1);if(!t)return"";const n=new Map;for(const s of e.history){const r=Be[i.ps[s.from].a].name+"　"+Mp(i.ps[s.from],s.key);n.set(r,(n.get(r)||0)+s.n)}return"<b>遭 "+Be[i.ps[t.from].a].name+" 擊倒</b>"+[...n].sort((s,r)=>r[1]-s[1]).slice(0,3).map(([s,r])=>"<div><span>"+s+"</span><strong>"+r+"</strong></div>").join("")+"<em>"+(t.key==="basic"?"武器閃金光時格擋，可立即反擊。":"猩紅圈無法格擋，要用閃避離開。")+"</em>"}const v1=new Float64Array(1);new Int32Array(v1.buffer);function Uu(i,e){if(e===y0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Pc||e===Uf){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Pc)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Uh(i){const e=new Map,t=new Map,n=i.clone();return yp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function yp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)yp(i.children[n],e.children[n],t)}class M1 extends Ss{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new T1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new A1(t)}),this.register(function(t){return new F1(t)}),this.register(function(t){return new O1(t)}),this.register(function(t){return new k1(t)}),this.register(function(t){return new C1(t)}),this.register(function(t){return new P1(t)}),this.register(function(t){return new L1(t)}),this.register(function(t){return new I1(t)}),this.register(function(t){return new E1(t)}),this.register(function(t){return new D1(t)}),this.register(function(t){return new R1(t)}),this.register(function(t){return new U1(t)}),this.register(function(t){return new N1(t)}),this.register(function(t){return new S1(t)}),this.register(function(t){return new Fu(t,je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fu(t,je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new z1(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Hi.extractUrlBase(e);a=Hi.resolveURL(c,this.path)}else a=Hi.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Co(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Sp){try{a[je.KHR_BINARY_GLTF]=new B1(e)}catch(u){s&&s(u);return}r=JSON.parse(a[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new j1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case je.KHR_MATERIALS_UNLIT:a[u]=new b1;break;case je.KHR_DRACO_MESH_COMPRESSION:a[u]=new H1(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:a[u]=new G1;break;case je.KHR_MESH_QUANTIZATION:a[u]=new V1;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function y1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function wt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class S1{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new we(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],xn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ro(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ap(h),c.distance=u;break;case"spot":c=new Xg(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class b1{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return oi}extendParams(e,t,n){const s=[];e.color=new we(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],xn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(s)}}class E1{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class T1{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Pe(r,r)}return Promise.all(s)}}class w1{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class A1{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class R1{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class C1{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ut)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class P1{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class L1{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(r[0],r[1],r[2],xn),Promise.all(s)}}class I1{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class D1{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(r[0],r[1],r[2],xn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ut)),Promise.all(s)}}class N1{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class U1{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class F1{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class O1{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class k1{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Fu{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}}class z1{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Fn.TRIANGLES&&c.mode!==Fn.TRIANGLE_STRIP&&c.mode!==Fn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(const _ of u){const y=new Ze,m=new I,f=new mn,x=new I(1,1,1),E=new Yf(_.geometry,_.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,v),l.SCALE&&x.fromBufferAttribute(l.SCALE,v),E.setMatrixAt(v,y.compose(m,f,x));let b=null;for(const v in l)if(v==="_COLOR_0"){const M=l[v];E.instanceColor=new ta(M.array,M.itemSize,M.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"){if(b===null){const g=E.geometry;b=new Ot,b.name=g.name;for(const S in g.attributes)b.setAttribute(S,g.attributes[S]);for(const S in g.morphAttributes)b.morphAttributes[S]=g.morphAttributes[S];g.index!==null&&b.setIndex(g.index),b.morphTargetsRelative=g.morphTargetsRelative;for(const S of g.groups)b.addGroup(S.start,S.count,S.materialIndex);g.boundingBox!==null&&(b.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(b.boundingSphere=g.boundingSphere.clone()),b.drawRange.start=g.drawRange.start,b.drawRange.count=g.drawRange.count,b.userData=Object.assign({},g.userData),E.geometry=b}const M=l[v];b.setAttribute(v,new ta(M.array,M.itemSize,M.normalized))}Ft.prototype.copy.call(E,_),this.parser.assignFinalMaterial(E),p.push(E)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const Sp="glTF",Rr=12,Ou={JSON:1313821514,BIN:5130562};class B1{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Rr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Rr,r=new DataView(e,Rr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Ou.JSON){const c=new Uint8Array(e,Rr+a,o);this.content=n.decode(c)}else if(l===Ou.BIN){const c=Rr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class H1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=Uc[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Uc[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],p=js[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(const _ in p.attributes){const y=p.attributes[_],m=l[_];m!==void 0&&(y.normalized=m)}u(p)},o,c,xn,d)})})}}class G1{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class V1{constructor(){this.name=je.KHR_MESH_QUANTIZATION}}class bp extends dr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,p=d*u,_=e*c,y=_-c,m=-2*p+3*d,f=p-d,x=1-m,E=f-d+u;for(let b=0;b!==o;b++){const v=a[y+b+o],M=a[y+b+l]*h,g=a[_+b+o],S=a[_+b]*h;r[b]=x*v+E*M+m*g+f*S}return r}}const W1=new mn;class X1 extends bp{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return W1.fromArray(r).normalize().toArray(r),r}}const Fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ku={9728:yt,9729:Jt,9984:eo,9985:Rf,9986:jl,9987:Xi},zu={33071:ai,33648:xo,10497:nr},Nl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Uc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$1={CUBICSPLINE:void 0,LINEAR:Qr,STEP:Jr},Ul={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function q1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ah({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vi})),i.DefaultMaterial}function rs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Y1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function K1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Z1(i){let e;const t=i.extensions&&i.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fl(t.attributes):e=i.indices+":"+Fl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Fl(i.targets[n]);return e}function Fl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Fc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function J1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Q1=new Ze;class j1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new y1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Vg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Kg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Co(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return rs(r,o,s),si(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Hi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Nl[s.type],o=js[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new sn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Nl[s.type],c=js[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0;let y,m;if(p&&p!==u){const f=Math.floor(d/p),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count;let E=t.cache.get(x);E||(y=new c(o,f*p,s.count*p/h),E=new $f(y,p/h),t.cache.add(x,E)),m=new zo(E,l,d%p/h,_)}else o===null?y=new c(s.count*l):y=new c(o,d,s.count*l),m=new sn(y,l,_);if(s.sparse!==void 0){const f=Nl.SCALAR,x=js[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,v=new x(a[1],E,s.sparse.count*f),M=new c(a[2],b,s.sparse.count*l);o!==null&&(m=new sn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,S=v.length;g<S;g++){const R=v[g];if(m.setX(R,M[g*l]),l>=2&&m.setY(R,M[g*l+1]),l>=3&&m.setZ(R,M[g*l+2]),l>=4&&m.setW(R,M[g*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=ku[d.magFilter]||Jt,h.minFilter=ku[d.minFilter]||Xi,h.wrapS=zu[d.wrapS]||nr,h.wrapT=zu[d.wrapT]||nr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==yt&&h.minFilter!==Jt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,_){t.parse(d,p,_)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(p,_){let y=p;t.isImageBitmapLoader===!0&&(y=function(m){const f=new Xt(m);f.needsUpdate=!0,p(f)}),t.load(Hi.resolveURL(d,r.path),y,void 0,_)})})}const u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),si(d,a),d.userData.mimeType=a.mimeType||J1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Zf,hi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Kf,hi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ah}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[je.KHR_MATERIALS_UNLIT]){const u=s[je.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new we(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],xn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ut)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=kn);const h=r.alphaMode||Ul.OPAQUE;if(h===Ul.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ul.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==oi&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Pe(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==oi&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==oi){const u=r.emissiveFactor;o.emissive=new we().setRGB(u[0],u[1],u[2],xn)}return r.emissiveTexture!==void 0&&a!==oi&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),si(u,r),t.associations.set(u,{materials:e}),r.extensions&&rs(s,u,r),u})}createUniqueName(e){const t=ht.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){const n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Bu(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Z1(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Bu(new Ot,c,t),c.mode===Fn.TRIANGLE_STRIP?d=d.then(p=>Uu(p,Uf)):c.mode===Fn.TRIANGLE_FAN&&(d=d.then(p=>Uu(p,Pc))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?q1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,_=h.length;p<_;p++){const y=h[p],m=a[p];let f;const x=c[p];if(m.mode===Fn.TRIANGLES||m.mode===Fn.TRIANGLE_STRIP||m.mode===Fn.TRIANGLE_FAN||m.mode===void 0){const E=r.isSkinnedMesh===!0,b=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");E&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=E&&b?new vh(y,x):new Pt(y,x),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(m.mode===Fn.LINES)f=new yg(y,x);else if(m.mode===Fn.LINE_STRIP)f=new bh(y,x);else if(m.mode===Fn.LINE_LOOP)f=new Sg(y,x);else if(m.mode===Fn.POINTS)f=new bg(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&K1(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),si(f,r),m.extensions&&rs(s,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,_=u.length;p<_;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&rs(s,u[0],r),u[0];const d=new Zn;r.extensions&&rs(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,_=u.length;p<_;p++)d.add(u[p]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hn(Z0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Wo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),si(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new Ze;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new yh(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){const p=s.channels[u],_=s.samplers[p.sampler],y=p.target,m=y.node,f=s.parameters!==void 0?s.parameters[_.input]:_.input,x=s.parameters!==void 0?s.parameters[_.output]:_.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",x)),c.push(_),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],p=u[1],_=u[2],y=u[3],m=u[4],f=[];for(let E=0,b=d.length;E<b;E++){const v=d[E],M=p[E],g=_[E],S=y[E],R=m[E];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const A=n._createAnimationTracks(v,M,g,S,R);if(A)for(let L=0;L<A.length;L++)f.push(A[L])}const x=new Ro(r,void 0,f);return si(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Q1)});for(let p=0,_=u.length;p<_;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){const p=h.userData.pivot,_=u[0];h.pivot=new I().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],_.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new qf:c.length>1?h=new Zn:c.length===1?h=c[0]:h=new Ft,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),si(h,r),r.extensions&&rs(n,h,r),r.matrix!==void 0){const u=new Ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Zn;n.name&&(r.name=s.createUniqueName(n.name)),si(r,n),n.extensions&&rs(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){const d=l[h];d.parent!==null?r.add(Uh(d)):r.add(d)}const c=h=>{const u=new Map;for(const[d,p]of s.associations)(d instanceof hi||d instanceof Xt)&&u.set(d,p);return h.traverse(d=>{const p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Ui[r.path]===Ui.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ui[r.path]){case Ui.weights:h=sa;break;case Ui.rotation:h=ra;break;case Ui.translation:case Ui.scale:h=Ao;break;default:switch(n.itemSize){case 1:h=sa;break;case 2:case 3:default:h=Ao;break}break}const u=s.interpolation!==void 0?$1[s.interpolation]:Qr,d=this._getArrayFromAccessor(n);for(let p=0,_=l.length;p<_;p++){const y=new h(l[p]+"."+Ui[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Fc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof ra?X1:bp;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function eS(i,e,t){const n=e.attributes,s=new Ri;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const h=Fc(js[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],p=d.min,_=d.max;if(p!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),d.normalized){const y=Fc(js[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Jn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Bu(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Uc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Qe.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),si(i,e),eS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Y1(i,e.targets,t):i})}const Ol=new WeakMap,tS=new URL(""+new URL("draco_decoder-C32yEggz.wasm",import.meta.url).href,import.meta.url).toString(),nS=new URL(""+new URL("draco_wasm_wrapper-DxJM36Ib.js",import.meta.url).href,import.meta.url).toString(),iS=new URL(""+new URL("draco_decoder-fzg4nYZr.js",import.meta.url).href,import.meta.url).toString();new URL(""+new URL("draco_wasm_wrapper-fZCQGLGb.js",import.meta.url).href,import.meta.url).toString(),new URL(""+new URL("draco_decoder-Z1_iN-Ht.wasm",import.meta.url).href,import.meta.url).toString();class sS extends Ss{constructor(e){super(e),this.decoderPaths={js:nS,wasm:tS,dep_js:iS},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){const{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Hi.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Hi.resolveURL("draco_decoder.wasm",e),t.dep_js=Hi.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){const r=new Co(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,a=>{this.parse(a,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Ut,n).catch(n)}decodeDracoFile(e,t,n,s,r=xn,a=()=>{}){const o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){const n=JSON.stringify(t);if(Ol.has(e)){const l=Ol.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s;const r=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(r,a).then(l=>(s=l,new Promise((c,h)=>{s._callbacks[r]={resolve:c,reject:h},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),Ol.set(e,{key:n,promise:o}),o}_createGeometry(e){const t=new Ot;e.index&&t.setIndex(new sn(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const{name:s,array:r,itemSize:a,stride:o,vertexColorSpace:l}=e.attributes[n];let c;if(a===o)c=new sn(r,a);else{const h=new $f(r,o);c=new zo(h,a,0)}s==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(r instanceof Float32Array)),t.setAttribute(s,c)}return t}_assignVertexColorSpace(e,t){if(t!==Ut)return;const n=new we;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),Qe.colorSpaceToWorking(n,Ut),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new Co(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(s=>{const r=s[0];e||(this.decoderConfig.wasmBinary=s[1]);const a=rS.toString(),o=["/* draco decoder */",r,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){const a=r.data;switch(a.type){case"decode":s._callbacks[a.id].resolve(a);break;case"error":s._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function rS(){let i,e;onmessage=function(a){const o=a.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(h){i.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(i)});break;case"decode":const l=o.buffer,c=o.taskConfig;e.then(h=>{const u=h.draco,d=new u.Decoder;try{const p=t(u,d,new Int8Array(l),c),_=p.attributes.map(y=>y.array.buffer);p.index&&_.push(p.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:p},_)}catch(p){console.error(p),self.postMessage({type:"error",id:o.id,error:p.message})}finally{u.destroy(d)}});break}};function t(a,o,l,c){const h=c.attributeIDs,u=c.attributeTypes;let d,p;const _=o.GetEncodedGeometryType(l);if(_===a.TRIANGULAR_MESH)d=new a.Mesh,p=o.DecodeArrayToMesh(l,l.byteLength,d);else if(_===a.POINT_CLOUD)d=new a.PointCloud,p=o.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!p.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+p.error_msg());const y={index:null,attributes:[]};for(const m in h){const f=self[u[m]];let x,E;if(c.useUniqueIDs)E=h[m],x=o.GetAttributeByUniqueId(d,E);else{if(E=o.GetAttributeId(d,a[h[m]]),E===-1)continue;x=o.GetAttribute(d,E)}const b=s(a,o,d,m,f,x);m==="color"&&(b.vertexColorSpace=c.vertexColorSpace),y.attributes.push(b)}return _===a.TRIANGULAR_MESH&&(y.index=n(a,o,d)),a.destroy(d),y}function n(a,o,l){const h=l.num_faces()*3,u=h*4,d=a._malloc(u);o.GetTrianglesUInt32Array(l,u,d);const p=new Uint32Array(a.HEAPF32.buffer,d,h).slice();return a._free(d),{array:p,itemSize:1}}function s(a,o,l,c,h,u){const d=l.num_points(),p=u.num_components(),_=r(a,h),y=p*h.BYTES_PER_ELEMENT,m=Math.ceil(y/4)*4,f=m/h.BYTES_PER_ELEMENT,x=d*y,E=d*m,b=a._malloc(x);o.GetAttributeDataArrayForAllPoints(l,u,_,x,b);const v=new h(a.HEAPF32.buffer,b,x/h.BYTES_PER_ELEMENT);let M;if(y===m)M=v.slice();else{M=new h(E/h.BYTES_PER_ELEMENT);let g=0;for(let S=0;S<d;S++){for(let R=0;R<p;R++)M[g+R]=v[S*p+R];g+=f}}return a._free(b),{name:c,count:d,itemSize:p,array:M,stride:f}}function r(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}const aS=/^(Root|pelvis|thigh|calf|foot|ball)/,kl={Run_F:3.33,Run_B:2,Strafe_L:2.22,Strafe_R:2.22},zl=["Idle","Run_F","Run_B","Strafe_L","Strafe_R","Jump_Air"],An=(i,e,t,n)=>e+(i-e)*Math.exp(-t*n);function oS(i,e,t,n){i.onBeforeCompile=s=>{s.uniforms.rimC={value:e},s.uniforms.rimP=t,s.uniforms.hitF=n,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 rimC;uniform float rimP;uniform float hitF;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float rimK=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.);totalEmissiveRadiance+=rimC*rimK*rimP+vec3(1.,.82,.7)*hitF*(.35+rimK);`)},i.customProgramCacheKey=()=>"rim"}class lS{constructor(){O(this,"loader",new M1().setDRACOLoader(new sS().setDecoderPath("./draco/")));O(this,"cache",new Map);O(this,"props",new Map);O(this,"missing",[])}get(e){return this.cache.has(e)||this.cache.set(e,this.loader.loadAsync("./assets/models/"+e+".glb").catch(t=>{throw this.missing.push(e),t})),this.cache.get(e)}map(e,t){this.get("maps/urban_arena").then(n=>{n.scene.traverse(s=>{if(!(s instanceof Pt))return;const r=s.material,a=r.name.startsWith("Glow")||r.name==="Signs";s.castShadow=!a&&!["Paint","Skyline"].includes(r.name),s.receiveShadow=!a&&r.name!=="Skyline",(r.name==="Paint"||a)&&(r.polygonOffset=!0,r.polygonOffsetFactor=-4,r.polygonOffsetUnits=-4,r.name.startsWith("Glow")&&(r.emissiveIntensity*=.55),r.name==="Signs"&&(r.emissiveIntensity*=.8));for(const o of[r.map,r.normalMap,r.roughnessMap])o&&(o.anisotropy=8);r.name==="Skyline"&&(r.fog=!0)}),e.add(n.scene),t(n.scene)}).catch(console.warn),this.get("props/props").then(n=>{for(const s of n.scene.children)this.props.set(s.name,s)}).catch(console.warn)}prop(e){const t=this.props.get(e),n=new Zn,s=[];if(!t)return{g:n,glow:s};const r=t.clone(!0);return r.traverse(a=>{a instanceof Pt&&(a.castShadow=!0,a.material.name.startsWith("Glow")&&(a.material=a.material.clone(),s.push(a.material),a.castShadow=!1))}),n.add(r),{g:n,glow:s}}actor(e){return new cS(this,e)}hands(e){return new hS(this,e)}}function Ep(i){const e=new Zn,t=new Pt(new Eh(.36,1,4,12),new oi({color:16711935,wireframe:!0}));return t.position.y=.86,e.add(t),e.name="PLACEHOLDER_"+i,e}class cS{constructor(e,t){O(this,"root",new Zn);O(this,"mixer");O(this,"clips",{});O(this,"bones",{});O(this,"sockets",{});O(this,"rimColor",new we);O(this,"rimPower",{value:.5});O(this,"flash",{value:0});O(this,"phase",0);O(this,"idle",0);O(this,"shot","");O(this,"time",0);O(this,"weight",0);O(this,"air",0);O(this,"w",{Idle:1});O(this,"lean",0);O(this,"hold",!1);this.a=t;const n=Ep(Be[t].name);this.root.add(n),e.get("agents/"+t).then(s=>{const r=Uh(s.scene);this.root.remove(n),this.root.add(r),r.traverse(a=>{if(this.bones[a.name]=a,/^(Weapon_|Muzzle|VFX_)/.test(a.name)&&(this.sockets[a.name]=a),a instanceof vh){a.castShadow=!0,a.receiveShadow=!0,a.boundingSphere=new Jn(new I(0,1,0),2.4);const o=a.material.clone();a.material=o,o.name.startsWith("Glow")||oS(o,this.rimColor,this.rimPower,this.flash)}}),this.mixer=new op(r);for(const a of s.animations){const o=l=>{const c=this.mixer.clipAction(new Ro(a.name+(l?"_L":"_U"),a.duration,a.tracks.filter(h=>aS.test(h.name)===l)));return c.play(),c.setEffectiveWeight(0),c.setEffectiveTimeScale(0),c};this.clips[a.name]={low:o(!0),up:o(!1),len:a.duration}}}).catch(console.warn)}play(e,t=!1){this.clips[e]&&(this.shot&&this.shot!==e&&this.fade(this.shot),this.shot=e,this.time=0,this.hold=t)}fade(e){const t=this.clips[e];t.low.setEffectiveWeight(0),t.up.setEffectiveWeight(0)}twist(e,t){const n=this.bones[e];if(!n)return;const s=new mn;for(let r=n.parent;r&&r!==this.root;r=r.parent)s.premultiply(r.quaternion);n.quaternion.premultiply(s.clone().invert().multiply(t).multiply(s))}update(e,t,n,s,r,a){if(!this.mixer)return;const o=Math.hypot(t,n),l=Math.min(1,o/1.6),c=Math.abs(t)+Math.abs(n)||1,h={Idle:1-l,Run_F:l*Math.max(0,t)/c,Run_B:l*Math.max(0,-t)/c,Strafe_R:l*Math.max(0,n)/c,Strafe_L:l*Math.max(0,-n)/c,Jump_Air:0};this.air=An(this.air,s?0:1,14,e);let u=0,d=0;for(const g of zl){const S=this.w[g]??0;this.w[g]=An(S,h[g]*(1-this.air)+(g==="Jump_Air"?this.air:0),13,e),kl[g]&&(u+=kl[g]*h[g],d+=h[g])}if(this.phase=(this.phase+o*e/(d>.01?u/d:2.4))%1,this.idle+=e,this.shot){this.time+=e;const g=this.clips[this.shot];!this.hold&&this.time>g.len&&(this.fade(this.shot),this.shot="",this.weight=0)}const p=this.shot?this.clips[this.shot]:void 0,_=p&&!this.hold?Math.min(1,(p.len-this.time)/.13):1;this.weight=p?Math.min(_,An(this.weight,1,34,e)):0;const y=this.shot==="Death",m=this.weight,f=y?m:m*(1-l*(this.shot==="Dodge"?.35:1))*(1-this.air),x=this.shot==="Land"?m*(1-l)*.8:m;let E=0;for(const g of zl)E+=this.w[g];for(const g of zl){const S=this.clips[g];if(!S)continue;const R=this.w[g]/(E||1),A=kl[g]?this.phase*S.len:this.idle%S.len;S.low.time=S.up.time=A,S.low.setEffectiveWeight(R*(1-f)),S.up.setEffectiveWeight(R*(1-x))}if(p&&(p.low.time=p.up.time=Math.min(this.time,p.len-.001),p.low.setEffectiveWeight(f),p.up.setEffectiveWeight(x)),this.mixer.update(0),this.flash.value=An(this.flash.value,0,12,e),a)return;this.lean=An(this.lean,Math.max(-1.1,Math.min(1.1,r)),18,e);const b=new I(1,0,0),v=new I(0,1,0),M=(this.w.Strafe_L-this.w.Strafe_R)*-.36*m;for(const[g,S]of[["spine_01",.22],["spine_02",.3],["spine_03",.33]])this.twist(g,new mn().setFromAxisAngle(b,-this.lean*S).multiply(new mn().setFromAxisAngle(v,M*S)));this.root.updateMatrixWorld(!0)}at(e){const t=this.sockets[e];return t?t.getWorldPosition(new I):this.root.position.clone().add(new I(0,1.2,0))}}class hS{constructor(e,t){O(this,"root",new Zn);O(this,"mixer");O(this,"clips",{});O(this,"sockets",{});O(this,"glow",[]);O(this,"shot","");O(this,"time",0);O(this,"idle",0);O(this,"sprint",0);O(this,"charge",0);O(this,"prev","");O(this,"mix",1);O(this,"hold",0);this.a=t,e.get("agents/"+t+"_fp").then(n=>{const s=Uh(n.scene);s.rotation.y=Math.PI,this.root.add(s),s.traverse(r=>{if(r.name.startsWith("FP_")&&(this.sockets[r.name]=r),r instanceof vh){r.frustumCulled=!1;const a=r.material.clone();r.material=a,a.name.startsWith("Glow")&&(a.userData.base=a.emissiveIntensity,this.glow.push(a))}}),this.mixer=new op(s);for(const r of n.animations){const a=this.mixer.clipAction(r);a.play(),a.setEffectiveWeight(0),a.setEffectiveTimeScale(0),this.clips[r.name]=a}}).catch(n=>{console.warn(n);const s=Ep("FP");s.scale.setScalar(.25),s.position.set(.25,-.45,-.6),this.root.add(s)})}len(e){var t;return((t=this.clips[e])==null?void 0:t.getClip().duration)??0}play(e){this.clips[e]&&(this.prev=this.shot,this.hold=this.time,this.mix=0,this.shot=e,this.time=0)}update(e,t){if(!this.mixer)return;this.idle+=e,this.time+=e,this.mix=Math.min(1,this.mix+e/.05),this.sprint=An(this.sprint,t&&!this.shot?1:0,11,e);const n=this.len(this.shot);this.shot&&this.time>=n&&(this.shot="",this.prev="",this.mix=1);const s=this.shot?Math.min(1,(n-this.time)/.12)*this.mix:0,r=this.prev&&this.mix<1?1-this.mix:0;for(const[a,o]of Object.entries(this.clips)){const l=(1-s)*(1-r),c=a==="Idle"?l*(1-this.sprint):a==="Sprint"?l*this.sprint:a===this.shot?s:a===this.prev?r*(1-s):0;o.time=a===this.shot?Math.min(this.time,n-.001):a===this.prev?Math.min(this.hold,this.len(a)-.001):this.idle%o.getClip().duration,o.setEffectiveWeight(c)}this.mixer.update(0),this.charge=An(this.charge,0,5,e);for(const a of this.glow)a.emissiveIntensity=a.userData.base*(this.a===5?.6:1)*(.42+Math.min(1.2,this.charge)*.5);this.root.updateMatrixWorld(!0)}at(e){var t;return((t=this.sockets[e])==null?void 0:t.getWorldPosition(new I))??new I(.2,-.2,-.6)}}const as=(i,e,t,n,s)=>{for(let r=0,a=s/3;r<3;r++)i.v+=((e-i.x)*t-i.v*n)*a,i.x+=i.v*a;return i.x};class dS{constructor(){O(this,"stride",0);O(this,"y",0);O(this,"roll",0);O(this,"fov",0);O(this,"bob",0);O(this,"amount",Number(localStorage.yhMotion??1));O(this,"dip",{x:0,v:0});O(this,"swayX",{x:0,v:0});O(this,"swayY",{x:0,v:0});O(this,"slide",{x:0,v:0});O(this,"push",{x:0,v:0});O(this,"kick",{x:0,v:0});O(this,"lift",{x:0,v:0});O(this,"ground",!0);O(this,"fall",0);O(this,"yaw",0);O(this,"pitch",0);O(this,"first",!0);O(this,"step",0);O(this,"steps",0);O(this,"shake",0);O(this,"ultT",0);O(this,"ultD",1);O(this,"cam",{x:0,y:0,roll:0,pitch:0,yaw:0,fov:0});O(this,"hand",{x:0,y:0,z:0,rx:0,ry:0,rz:0});O(this,"landed",0)}reset(e){this.y=e.y,this.first=!0}recoil(e){this.kick.v+=e*5.2,this.push.v+=e*1.5}update(e,t,n,s,r){const a=this.amount,o=Math.sin(t),l=Math.cos(t),c=e.vx*o-e.vz*l,h=e.vx*l+e.vz*o,u=Math.hypot(c,h),d=Math.min(1,u/5)*(e.ground?1:0);this.first&&(this.yaw=t,this.pitch=n,this.first=!1,this.ground=e.ground),this.landed=0,!this.ground&&e.ground&&(this.landed=Math.min(1,Math.abs(this.fall)/13),this.dip.v-=this.landed*2.6,this.lift.v-=this.landed*1.9),this.ground&&!e.ground&&e.vy>3&&(this.lift.v-=.7),this.ground=e.ground,this.fall=e.vy,this.y=e.ground&&Math.abs(this.y-e.y)<.7?An(this.y,e.y,20,s):e.y,this.stride+=u*s*(e.ground?1:0)/(r?1.95:1.62),Math.floor(this.stride)!==this.steps&&(this.steps=Math.floor(this.stride),this.step++),this.bob=An(this.bob,d*(r?1.35:1)*(e.t.dodge?0:1),12,s);const p=this.stride*Math.PI,_=Math.cos(p),y=Math.abs(Math.sin(p));this.roll=An(this.roll,-h/7*.036*(e.ground?1:.4)+(e.t.dodge?-Math.sign(h)*.035*(Math.abs(h)>4?1:0):0),11,s);const m=Math.atan2(Math.sin(t-this.yaw),Math.cos(t-this.yaw))/s,f=(n-this.pitch)/s;this.yaw=t,this.pitch=n;const x=(S,R)=>Math.max(-R,Math.min(R,S));as(this.swayX,x(-m*.0105,.075),190,19,s),as(this.swayY,x(-f*.0095,.06),190,19,s),as(this.slide,x(-h*.0072,.055),230,17,s),as(this.push,x(-c*.0026,.024),210,20,s),as(this.dip,0,150,15,s),as(this.lift,e.ground?0:x(-e.vy*.006,.05),170,16,s),as(this.kick,0,260,24,s),this.shake=An(this.shake,0,13,s),this.ultT=Math.max(0,this.ultT-s);const E=this.ultT?1-this.ultT/this.ultD:0,b=this.ultT?-9*Math.min(1,E*3)*(E<.86?1:(1-E)/.14):0;this.fov=An(this.fov,(r?4.5:0)+(e.t.dodge?15:0)+b,e.t.dodge?26:9,s);const v=()=>(Math.random()-.5)*this.shake;this.cam.x=_*.017*this.bob*a+v()*.5,this.cam.y=(y*.034-.017)*this.bob*a+this.dip.x+v()*.5,this.cam.roll=(this.roll+_*.0035*this.bob)*a+v()*.25,this.cam.pitch=this.kick.x*.055+this.dip.x*.14*a+v()*.12+(this.ultT?.018*Math.sin(Math.min(1,E*1.2)*Math.PI):0),this.cam.yaw=v()*.12,this.cam.fov=this.fov;const M=this.bob*(.55+.45*a),g=Math.sin(performance.now()*.0017)*.0025;this.hand.x=this.swayX.x+this.slide.x+_*.02*M,this.hand.y=this.swayY.x+this.lift.x-Math.abs(_)*.021*M+.008*M+g+this.dip.x*.35,this.hand.z=this.push.x+this.kick.x*.055+(e.t.dodge?.035:0),this.hand.rx=-this.swayY.x*1.3+this.kick.x*.2+Math.sin(p*2)*.012*M-this.lift.x*.9,this.hand.ry=this.swayX.x*1.5+_*.018*M,this.hand.rz=-this.slide.x*2.1+this.roll*-.9+_*.022*M}}let Je,hs,lo,co,Oc,kc,Ys=!1;const Hu={},zc={};function ua(){if(!Je){Je=new AudioContext;const i=Je.sampleRate;hs=Je.createGain(),hs.gain.value=.85;const e=Je.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.attack.value=.002,e.release.value=.16,hs.connect(e).connect(Je.destination),Oc=Je.createBuffer(1,i*2,i);const t=Oc.getChannelData(0);for(let a=0;a<t.length;a++)t[a]=Math.random()*2-1;const n=Je.createBuffer(2,i*1.5,i);for(const a of[0,1]){const o=n.getChannelData(a);let l=0;for(let c=0;c<o.length;c++)l+=(Math.random()*2-1-l)*.42,o[c]=l*Math.pow(1-c/o.length,3.4)*(c<i*.012?0:1)}const s=Je.createConvolver();s.buffer=n,lo=Je.createGain(),lo.gain.value=.42,lo.connect(s).connect(hs),kc=Je.createWaveShaper();const r=new Float32Array(512);for(let a=0;a<512;a++){const o=a/256-1;r[a]=Math.tanh(o*2.6)}kc.curve=r,co=Je.createGain(),co.gain.value=.5,co.connect(hs),fetch("./assets/audio/index.json").then(a=>a.ok?a.json():[]).then(a=>{for(const o of a)fetch("./assets/audio/"+o).then(l=>l.arrayBuffer()).then(l=>Je.decodeAudioData(l)).then(l=>zc[o.replace(/\.\w+$/,"")]=l)}).catch(()=>{})}Je.resume()}function de(i,e,t,n,s,r,a,o=0,l=.002){const c=Je.createBufferSource(),h=Je.createBiquadFilter(),u=Je.createGain(),d=i.t+o;c.buffer=Oc,c.loop=!0,h.type=e,h.Q.value=s,h.frequency.setValueAtTime(t,d),h.frequency.exponentialRampToValueAtTime(Math.max(20,n),d+r),u.gain.setValueAtTime(1e-4,d),u.gain.exponentialRampToValueAtTime(a*i.g,d+l),u.gain.exponentialRampToValueAtTime(1e-4,d+r),c.connect(h).connect(u).connect(i.out),c.start(d,Math.random()),c.stop(d+r+.02)}function Oe(i,e,t,n,s,r=0,a="sine"){const o=Je.createOscillator(),l=Je.createGain(),c=i.t+r,h=Je.createWaveShaper();h.curve=kc.curve,o.type=a,o.frequency.setValueAtTime(e,c),o.frequency.exponentialRampToValueAtTime(t,c+n*.7),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(s*i.g,c+.004),l.gain.exponentialRampToValueAtTime(1e-4,c+n),o.connect(h).connect(l).connect(i.out),o.start(c),o.stop(c+n+.02)}function Te(i,e,t,n,s,r=0,a=0){t.forEach((o,l)=>{const c=Je.createOscillator(),h=Je.createGain(),u=i.t+r,d=n/(1+l*.45);c.type=l%2?"triangle":"sine",c.frequency.setValueAtTime(e*o*(1+(Math.random()-.5)*.012),u),a&&c.frequency.exponentialRampToValueAtTime(e*o*a,u+d),h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(s*i.g/(1+l*.7),u+.003),h.gain.exponentialRampToValueAtTime(1e-4,u+d),c.connect(h).connect(i.out),c.start(u),c.stop(u+d+.02)})}const Yt=[1,2.76,5.4,8.93],yi=[.5,1,1.19,1.56,2,2.74,3.76],Mi=[1,2.32,4.25,6.63],ks=[1,1.37,1.83],Lo={swing_blade:i=>{de(i,"bandpass",700,3600,1.6,.17,.5,.03,.06),de(i,"highpass",5200,8200,.7,.11,.12,.06,.03),Te(i,2100,[1,1.5],.18,.025,.05)},swing_mace:i=>{de(i,"bandpass",260,1100,1.2,.32,.75,.05,.12);for(let e=0;e<5;e++)Te(i,1500+Math.random()*900,Yt,.07,.035,e*.045);Oe(i,90,60,.25,.2,.08)},swing_crossbow:i=>de(i,"bandpass",2400,1800,3,.03,.1),swing_boulder:i=>{de(i,"lowpass",300,900,1,.16,.4,0,.1),Te(i,320,ks,.12,.05)},swing_bell:i=>de(i,"bandpass",500,1300,1.4,.13,.3,0,.06),swing_halo:i=>de(i,"highpass",3e3,6e3,1,.05,.08),fire_crossbow:i=>{de(i,"highpass",2600,1200,.7,.07,.75),Oe(i,210,48,.2,.75),Te(i,880,Yt,.16,.1),de(i,"bandpass",1500,420,1.5,.28,.3,.012),Te(i,1900,[1,1.4],.04,.1,.42),de(i,"bandpass",1800,2600,4,.07,.22,.56)},fire_boulder:i=>{Oe(i,150,34,.42,1),de(i,"lowpass",1400,130,.8,.4,.95),Te(i,210,ks,.25,.16),de(i,"highpass",3200,900,.5,.09,.3)},fire_bell:i=>{Te(i,392,yi,.7,.12),de(i,"bandpass",1900,700,2,.13,.25),Oe(i,130,72,.2,.3)},fire_halo:i=>{Te(i,1240,Mi,.13,.08,0,1.4),de(i,"bandpass",4200,2100,2.5,.09,.3),Oe(i,190,90,.07,.25)},fire_heavy:i=>{Oe(i,180,30,.6,1.2),de(i,"lowpass",5200,160,.8,.55,1.1),de(i,"highpass",3800,1400,.7,.12,.7),Te(i,520,Yt,.5,.16,0,.7)},impact_blade:i=>{de(i,"highpass",3400,1600,.8,.09,.75),de(i,"lowpass",900,180,1,.14,.8),Oe(i,170,52,.15,.7),Te(i,1700,Yt,.22,.08)},impact_mace:i=>{Oe(i,130,32,.36,1.3),de(i,"lowpass",1600,140,.9,.26,1.1),Te(i,430,Yt,.42,.17),de(i,"highpass",2800,1500,.7,.06,.6)},impact_crossbow:i=>{de(i,"bandpass",2600,700,1.1,.1,.8),Oe(i,190,55,.15,.7),Te(i,1250,Yt,.12,.08)},impact_boulder:i=>{Oe(i,120,30,.4,1.2),de(i,"lowpass",2200,150,.7,.36,1.1);for(let e=0;e<5;e++)Te(i,260+Math.random()*380,ks,.08,.08,.03+e*.045)},impact_bell:i=>{Te(i,330,yi,.6,.12),de(i,"lowpass",1300,220,1,.13,.7),Oe(i,150,60,.18,.6)},impact_halo:i=>{de(i,"highpass",3800,2200,.9,.06,.5),Te(i,1500,Mi,.12,.07),Oe(i,220,90,.08,.45)},impact_energy:i=>{de(i,"bandpass",1700,320,.9,.22,.9),Oe(i,150,40,.26,.9),Te(i,620,Mi,.28,.08,0,.6)},impact_wall:i=>{de(i,"bandpass",1500,520,.8,.11,.6),Te(i,540,ks,.07,.09),Oe(i,120,60,.09,.3)},charge:i=>{de(i,"bandpass",300,2600,3,.4,.3,0,.3),Te(i,180,[1,1.5,2.02],.42,.06,0,2.2)},cast_0Q:i=>{for(const e of[0,.05])de(i,"bandpass",900,5200,1.4,.16,.8,e,.04);de(i,"highpass",5e3,2400,.6,.1,.8,.09),Oe(i,160,45,.24,.6,.07)},cast_0E:i=>{de(i,"bandpass",2600,1500,5,.6,.35,0,.03),Te(i,1500,Yt,.55,.08)},cast_0R:i=>{for(const e of[0,.24])de(i,"bandpass",500,4200,.9,.3,1.1,e,.05),Oe(i,140,36,.4,.9,e+.03),Te(i,760,Yt,.6,.09,e)},cast_1Q:i=>{for(let e=0;e<6;e++)Te(i,900+e*130,Yt,.4,.06,e*.05),de(i,"highpass",4200,3e3,1,.05,.25,e*.05);Oe(i,110,55,.4,.5)},cast_1E:i=>{Oe(i,95,38,1.1,1),de(i,"lowpass",700,220,1.4,1.2,1.1,0,.05),Te(i,250,Yt,.5,.14)},cast_1R:i=>{Oe(i,120,24,1.1,1.5),de(i,"lowpass",3400,90,.7,.9,1.4),de(i,"highpass",2600,900,.6,.1,.8),Te(i,190,yi,1.4,.16)},cast_2Q:i=>{for(let e=0;e<4;e++)Te(i,700+e*160,Yt,.09,.1,e*.07),de(i,"bandpass",2200,1400,3,.04,.4,e*.07);Oe(i,140,60,.18,.7,.26)},cast_2E:i=>{de(i,"bandpass",420,900,1.2,.25,.5,0,.1),Te(i,240,yi,.3,.1,.16),Oe(i,110,55,.2,.6,.18)},cast_2R:i=>Lo.fire_heavy(i),cast_3Q:i=>{Oe(i,100,28,.7,1.3),de(i,"lowpass",1700,130,.8,.7,1.2);for(let e=0;e<9;e++)Te(i,180+Math.random()*320,ks,.1,.09,.04+e*.05)},cast_3E:i=>{Oe(i,80,34,1.6,.9),de(i,"lowpass",480,240,2.2,1.7,1,0,.04),de(i,"bandpass",1300,700,.8,1.3,.28)},cast_3R:i=>{for(let e=0;e<5;e++)Te(i,1100+Math.random()*700,Yt,.24,.07,e*.5),de(i,"highpass",3400,1800,.8,.09,.5,e*.5),Oe(i,120,40,.28,.8,e*.5)},cast_4Q:i=>{for(let e=0;e<7;e++)Te(i,1300+e%3*420,Yt,.12,.06,e*.045);Te(i,260,yi,1,.08),de(i,"bandpass",2600,500,2,.5,.4)},cast_4E:i=>{for(const[e,t]of[262,294,392].entries())Te(i,t,yi,1.1,.13+e*.03,e*.24),de(i,"bandpass",900,300,1,.24,.5,e*.24),Oe(i,130,58,.3,.6,e*.24)},cast_4R:i=>{Oe(i,46,30,3.2,1.1,0,"triangle"),de(i,"lowpass",180,900,5,3.3,.7,0,2.6),Te(i,110,[1,1.06,1.5],3,.09,0,.6),de(i,"lowpass",5e3,120,.7,.6,1.2,3.45),Oe(i,150,26,.8,1.3,3.45)},cast_5Q:i=>{Te(i,523,[1,1.26,1.5,2],1.3,.07),de(i,"bandpass",500,1500,1,.45,.45,0,.12),Oe(i,120,70,.3,.4)},cast_5E:i=>{Te(i,440,Mi,.9,.08,0,1.12),de(i,"bandpass",3e3,600,1.4,.45,.6),Oe(i,140,50,.35,.7)},cast_5R:i=>{Te(i,330,[1,1.5,2.01,3.02],2.6,.07);for(let e=0;e<9;e++)de(i,"bandpass",3600,3200,8,.03,.5,e*.36),Te(i,1800,[1,2.4],.05,.03,e*.36);Oe(i,90,44,.6,.7)},boom:i=>{Oe(i,130,24,.95,1.6),de(i,"lowpass",6500,80,.7,.95,1.7),de(i,"highpass",2400,700,.6,.12,.9),de(i,"bandpass",700,240,.7,1.3,.4,.08)},ricochet:i=>{Te(i,1900,Yt,.4,.09,0,.72),de(i,"highpass",4200,2800,1,.05,.4)},parry:i=>{de(i,"highpass",3e3,6500,.8,.06,1),Te(i,1180,[1,1.51,2.76,4.07,5.4],1.1,.15),Te(i,1187,Yt,.8,.09),Oe(i,230,60,.2,.8)},guard:i=>{Te(i,620,Yt,.16,.09),de(i,"bandpass",1400,2300,1.6,.09,.3)},dash:i=>{de(i,"bandpass",420,1900,.9,.24,.8,0,.05),Oe(i,120,62,.13,.35)},hurt:i=>{de(i,"lowpass",900,150,1,.18,1),Oe(i,110,38,.24,1),Te(i,340,ks,.08,.07)},confirm:i=>{de(i,"bandpass",3200,2400,4,.035,.5),Te(i,1500,[1,1.5],.05,.055)},headshot:i=>{Te(i,2100,Mi,.3,.1),de(i,"highpass",5e3,3500,1,.05,.5),Oe(i,210,80,.09,.4)},kill:i=>{Te(i,587,[1,1.5,2,3],.55,.08),Te(i,880,[1,1.5,2],.7,.07,.09),Oe(i,140,42,.36,.8),de(i,"highpass",4200,1800,.7,.13,.4)},kill_world:i=>{de(i,"bandpass",1300,200,1,.55,.5),Te(i,480,Mi,.6,.06,0,.4)},loot:i=>{Te(i,784,Mi,.35,.07),Te(i,1175,Mi,.4,.06,.07),de(i,"highpass",6e3,5e3,1,.07,.15)},rare:i=>[784,988,1175,1568].forEach((e,t)=>Te(i,e,Mi,.6,.07,t*.07)),bank:i=>{[392,494,587,784].forEach((e,t)=>Te(i,e,[1,2,3.01],1,.075,t*.075)),Oe(i,98,49,.6,.6),de(i,"highpass",5e3,7e3,.8,.5,.12,.1,.2)},med:i=>{Te(i,523,[1,1.5,2],.5,.07),Te(i,784,[1,2],.6,.06,.1)},alarm:i=>{for(const e of[0,.17])Te(i,415,[1,1.41,2],.15,.09,e),de(i,"bandpass",830,830,8,.12,.3,e)},rotate:i=>{Te(i,494,[1,1.5,2],.4,.06),Te(i,370,[1,1.5,2],.6,.06,.15)},start:i=>{Oe(i,65,62,1.2,.8,0,"sawtooth"),Te(i,131,yi,1.8,.12),de(i,"lowpass",2500,300,1,.6,.6)},over:i=>{Te(i,196,yi,2.2,.14),Oe(i,98,49,1,.6)},ready:i=>{Te(i,988,[1,2.01],.22,.045),Te(i,1319,[1,2.01],.26,.04,.05)},ui:i=>{de(i,"bandpass",2600,1900,5,.03,.4),Te(i,660,[1,2],.05,.04)},pick:i=>{Te(i,659,[1,1.5,2],.4,.07),de(i,"highpass",4500,6500,1,.14,.18),Oe(i,160,80,.12,.4)},step_stone:i=>{de(i,"bandpass",850+Math.random()*260,420,1.1,.075,.42),Oe(i,95,55,.07,.3),de(i,"highpass",3600,2600,.8,.03,.09,.012)},step_metal:i=>{Te(i,260+Math.random()*50,Yt,.13,.055),de(i,"bandpass",1300,600,1.3,.06,.38),Oe(i,110,62,.07,.28)},step_wet:i=>{de(i,"bandpass",620,1700,1.6,.11,.36),Oe(i,90,55,.07,.3)},step_soft:i=>de(i,"lowpass",700,240,.8,.1,.42),land:i=>{Oe(i,100,36,.2,.85),de(i,"lowpass",1100,170,.8,.17,.75)},jump:i=>de(i,"bandpass",340,760,1,.13,.3,0,.04)};for(let i=0;i<6;i++)Lo["ult_"+i]=e=>{const t=[110,82,98,73,65,131][i];Oe(e,t*.5,t*.75,.75,.9,0,"sawtooth"),de(e,"bandpass",220,4200,1.2,.72,.7,0,.62),Te(e,t*2,i===4?yi:[1,1.5,2.01,3],1,.1,0,1.5),de(e,"highpass",2800,5500,.8,.1,.5)};function Hr(i,e=1,t=0,n=0){if(!Je||Ys||e<.02||!Lo[i]||Je.currentTime-(Hu[i]??-1)<.035)return;Hu[i]=Je.currentTime;const s=Je.createGain(),r=Je.createBiquadFilter(),a=Je.createStereoPanner(),o=Je.createGain();s.gain.value=.62,r.type="lowpass",r.frequency.value=Math.max(900,17e3*Math.exp(-n/17)),a.pan.value=Math.max(-.92,Math.min(.92,t)),o.gain.value=Math.min(.75,.14+n/55),s.connect(r).connect(a),a.connect(hs),a.connect(o).connect(lo);const l=Je.currentTime+.004+Math.min(.1,n/340);if(zc[i]){const c=Je.createBufferSource(),h=Je.createGain();c.buffer=zc[i],c.playbackRate.value=.96+Math.random()*.08,h.gain.value=e,c.connect(h).connect(s),c.start(l)}else Lo[i]({t:l,g:e,out:s});setTimeout(()=>{a.disconnect(),o.disconnect()},6e3)}const _n=(i,e=1)=>Hr(i,e,0,0);let Cr=0,Pr=0;const uS=[55,55,65.4,49],fS=[1,1.2,1.5,1.8,2,2.4,3];function pS(i,e){if(!Je||Je.state!=="running"||Ys)return;const t=Je.currentTime;Cr<t-.5&&(Cr=t+.05);const n=i?.3:.254-e*.03;for(;Cr<t+.12;){const s={t:Cr,g:i?.55:.34+e*.3,out:co},r=Pr%16,a=Math.floor(Pr/16),o=uS[a%4];if(r===0)for(const l of[1,1.5,2.4])mS(s,o*2*l,n*16,.05);(!i||a%2)&&(r%8===0&&Oe(s,88,38,.24,.6),r%8===4&&de(s,"bandpass",1500,900,1,.09,.2),r%4===2&&de(s,"highpass",7e3,6e3,1,.03,.08)),e>.5&&(r%2===0&&de(s,"highpass",8e3,7e3,1,.025,.1),(r===6||r===11)&&Oe(s,88,38,.2,.6),r%2&&Oe(s,o*2,o*2,.1,.2,0,"sawtooth")),(Pr*7+a*3)%(i?5:7)===0&&Te(s,o*8*fS[(Pr*5+a)%7],[1,2.01],.5,.022),r%4===0&&Oe(s,o,o,n*2.6,.3,0,"triangle"),Pr++,Cr+=n}}function mS(i,e,t,n){for(const s of[.996,1.004]){const r=Je.createOscillator(),a=Je.createBiquadFilter(),o=Je.createGain();r.type="sawtooth",r.frequency.value=e*s,a.type="lowpass",a.frequency.setValueAtTime(260,i.t),a.frequency.linearRampToValueAtTime(760,i.t+t*.5),a.frequency.linearRampToValueAtTime(280,i.t+t),o.gain.setValueAtTime(1e-4,i.t),o.gain.linearRampToValueAtTime(n*i.g,i.t+t*.3),o.gain.linearRampToValueAtTime(1e-4,i.t+t*1.05),r.connect(a).connect(o).connect(i.out),r.start(i.t),r.stop(i.t+t*1.06)}}function gS(){return Ys=!Ys,Je&&(hs.gain.value=Ys?0:.85),Ys}const He={danger:"#ff1f3d",parry:"#ffc02e",control:"#a95bff",ally:"#2ff0c0",loot:"#ffca4a"},Fh=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
float line(float d,float w){return smoothstep(w,0.,abs(d));}
vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c)*p;}`,_S={parry:0,danger:1,net:2,fire:3,spikes:4,sanctum:5,stasis:6,flag:7,void:8,quake:9,exit:10,aim:11,swords:12,lane:13,bell:14},xS={vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec2 p;uniform vec3 color;uniform float t,k,a,size;uniform int mode;${Fh}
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
else {d=line(fract(r*4.-t*3.)-.5,.07)*(1.-r)*1.8+line(r-.97,px*1.5)*1.5;}
gl_FragColor=vec4(c*d*a,.0+min(.32,d*.2)*min(a,1.)*.6);}`},vS={vertexShader:"varying vec3 n,v,o;void main(){o=position;vec4 m=modelViewMatrix*vec4(position,1.);v=-m.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*m;}",fragmentShader:`precision highp float;varying vec3 n,v,o;uniform vec3 color;uniform float t,a;uniform int mode;${Fh}
void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float an=atan(o.z,o.x);float d=0.;
if(mode==0){vec2 q=vec2(an*4.,o.y*7.);float e=min(abs(fract(q.x+floor(q.y)*.5)-.5),abs(fract(q.y)-.5));d=pow(f,2.4)*1.3+smoothstep(.06,.0,e)*.35*(.5+.5*sin(o.y*9.-t*4.))+line(fract(o.y*1.2-t*.35)-.5,.02)*.8;}
else if(mode==1){d=(1.-o.y)*(1.-o.y)*(.35+.4*fbm(vec2(an*5.,o.y*3.-t*1.1)))+line(fract(o.y*2.-t*.5)-.5,.015)*.35*(1.-o.y);}
else if(mode==2){float g=step(.93,fract(an*3.8197+t*.1))+step(.95,fract(o.y*8.+t*.2));d=pow(f,2.)*1.1+g*.28;}
else {d=pow(f,1.6)*(.8+.6*fbm(vec2(an*3.+t,o.y*4.-t*2.)));}
gl_FragColor=vec4(color*d*a,min(.25,d*.12)*a);}`},Oh={transparent:!0,depthWrite:!1,side:kn,blending:bf,blendSrc:Ef,blendDst:jc},MS=i=>new Qt({...i,...Oh,uniforms:{color:{value:new we},t:{value:0},k:{value:0},a:{value:1},size:{value:1},mode:{value:0}}}),yS=new Ms(2,2).rotateX(-Math.PI/2),SS=new Go(1,40,18,0,Math.PI*2,0,Math.PI/2),bS=new Ho(1,1,1,48,1,!0).translate(0,.5,0),ES=new da(1,4);class TS{constructor(e){O(this,"mesh");O(this,"n",0);O(this,"life");O(this,"max");O(this,"pos");O(this,"vel");O(this,"col");O(this,"par");O(this,"ext");this.cap=e;const t=new Yg;t.index=new Ms(1,1).index,t.setAttribute("position",new Ms(1,1).getAttribute("position")),this.life=new Float32Array(e),this.max=new Float32Array(e),this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.col=new Float32Array(e*4),this.par=new Float32Array(e*4),this.ext=new Float32Array(e*2);for(const[s,r,a]of[["iP",this.pos,3],["iV",this.vel,3],["iC",this.col,4],["iS",this.par,4]])t.setAttribute(s,new ta(r,a).setUsage(Ic));const n=new Qt({...Oh,uniforms:{},vertexShader:"attribute vec3 iP,iV;attribute vec4 iC,iS;varying vec2 q;varying vec4 c;varying float k;void main(){q=position.xy*2.;c=iC;k=iS.z;vec4 m=viewMatrix*vec4(iP,1.);vec3 v=(viewMatrix*vec4(iV,0.)).xyz;float l=length(v.xy);vec2 d=l>.01?v.xy/l:vec2(0.,1.);float s=iS.x;float e=s+min(l*iS.y,3.);float a=iS.w;vec2 o=iS.y>0.?d*position.y*e+vec2(-d.y,d.x)*position.x*s:mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*s;m.xy+=o;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 q;varying vec4 c;varying float k;void main(){float r=length(q);float d=max(0.,1.-r);d*=d;if(k>.5)gl_FragColor=vec4(c.rgb*d*c.a,d*c.a*.9);else gl_FragColor=vec4(c.rgb*(d*1.6+pow(d,5.)*2.5)*c.a,0.);}"});this.mesh=new Yf(t,n,0),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(e,t,n,s,r,a=0,o=0,l=0,c=0){if(this.n>=this.cap)return;const h=this.n++;this.pos.set([e.x,e.y,e.z],h*3),this.vel.set([t.x,t.y,t.z],h*3),this.col.set([n.r,n.g,n.b,1],h*4),this.par.set([s,a,l,Math.random()*6],h*4),this.ext.set([o,c],h*2),this.life[h]=this.max[h]=r}update(e){for(let t=0;t<this.n;t++){if((this.life[t]-=e)<=0){const r=--this.n;if(t===r)break;for(const[a,o]of[[this.pos,3],[this.vel,3],[this.col,4],[this.par,4],[this.ext,2],[this.life,1],[this.max,1]])a.copyWithin(t*o,r*o,(r+1)*o);t--;continue}const n=Math.exp(-this.ext[t*2+1]*e);for(let r=0;r<3;r++)this.vel[t*3+r]*=n,this.pos[t*3+r]+=this.vel[t*3+r]*e;this.vel[t*3+1]-=this.ext[t*2]*e;const s=this.life[t]/this.max[t];this.col[t*4+3]=this.par[t*4+2]?Math.min(1,(1-s)*6)*s*.55:Math.min(1,s*1.8),this.par[t*4+2]&&(this.par[t*4]+=e*1.1)}this.mesh.count=this.n;for(const t of["iP","iV","iC","iS"]){const n=this.mesh.geometry.getAttribute(t);n.clearUpdateRanges(),n.addUpdateRange(0,this.n*n.itemSize),n.needsUpdate=!0}}}class Gu{constructor(e=.2){O(this,"mesh");O(this,"pts",[]);O(this,"color",new we);O(this,"cap",26);O(this,"sub",4);this.life=e;const t=this.cap*this.sub*2+4,n=new Ot;n.setAttribute("position",new sn(new Float32Array(t*3),3).setUsage(Ic)),n.setAttribute("uv",new sn(new Float32Array(t*2),2).setUsage(Ic));const s=[];for(let r=0;r<t/2-1;r++)s.push(r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2);n.setIndex(s),this.mesh=new Pt(n,new Qt({...Oh,uniforms:{color:{value:this.color}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform vec3 color;${Fh}void main(){float u=q.x,v=q.y;float s=vn(vec2(v*22.,u*3.));float d=u*u*(.35+.9*smoothstep(.35,1.,v)*(.5+s*.7));float e=smoothstep(.9,.985,v)*u*2.6;gl_FragColor=vec4(color*d*1.7+(color*.45+.55)*e,d*.18);}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(e,t,n){for(const h of this.pts)h.t-=e;this.pts=this.pts.filter(h=>h.t>0),t&&n&&this.pts.push({a:t,b:n,t:this.life}),this.pts.length>this.cap&&this.pts.shift();const s=this.pts,r=this.mesh.geometry.getAttribute("position"),a=this.mesh.geometry.getAttribute("uv");let o=0;const l=new I,c=(h,u,d)=>{const[p,_,y,m]=[s[Math.max(0,u-1)][h],s[u][h],s[u+1][h],s[Math.min(s.length-1,u+2)][h]],f=x=>.5*(2*_[x]+(y[x]-p[x])*d+(2*p[x]-5*_[x]+4*y[x]-m[x])*d*d+(3*_[x]-p[x]-3*y[x]+m[x])*d*d*d);return l.set(f("x"),f("y"),f("z"))};for(let h=0;h<s.length-1;h++)for(let u=0;u<this.sub;u++){const d=u/this.sub,p=(s[h].t+(s[h+1].t-s[h].t)*d)/this.life;c("a",h,d),r.setXYZ(o,l.x,l.y,l.z),a.setXY(o++,p,0),c("b",h,d),r.setXYZ(o,l.x,l.y,l.z),a.setXY(o++,p,1)}if(s.length>1){const h=s[s.length-1];r.setXYZ(o,h.a.x,h.a.y,h.a.z),a.setXY(o++,1,0),r.setXYZ(o,h.b.x,h.b.y,h.b.z),a.setXY(o++,1,1)}this.mesh.geometry.setDrawRange(0,Math.max(0,(o/2-1)*6)),this.mesh.visible=o>3,r.needsUpdate=a.needsUpdate=!0}}class wS{constructor(e){O(this,"slots",new Map);O(this,"time",0);O(this,"gain",1);this.scene=e}begin(e){this.time+=e;for(const t of this.slots.values())t.used=0}end(){for(const e of this.slots.values())for(let t=e.used;t<e.list.length;t++)e.list[t].visible=!1}use(e,t){let n=this.slots.get(e);n||this.slots.set(e,n={list:[],used:0});let s=n.list[n.used++];return s||(s=t(),n.list.push(s),this.scene.add(s)),s.visible=!0,s}mesh(e,t,n){return this.use(e,()=>{const s=new Pt(t,MS(n));return s.renderOrder=2,s.frustumCulled=!1,s})}field(e,t,n,s,r=1,a=0,o=0,l=0,c=0){const h=this.mesh("field",yS,xS),u=h.material.uniforms;return h.position.set(t.x,t.y+.055,t.z),h.rotation.set(c,-o,0,"YXZ"),h.scale.set(n,1,l||n),u.color.value.set(s),u.t.value=this.time,u.k.value=a,u.a.value=r,u.size.value=l||n,u.mode.value=_S[e],h}shell(e,t,n,s,r,a,o=1){const l=this.mesh("shell"+e,e==="dome"?SS:e==="pipe"?bS:ES,vS),c=l.material.uniforms;return l.position.set(n.x,n.y,n.z),l.scale.set(s,r,s),c.color.value.set(a),c.t.value=this.time,c.a.value=o,c.mode.value=t,l}glow(e,t,n,s,r,a,o=2,l=1){const c=this.use("glow"+e,()=>{const h=e==="ball"?new da(1,2):e==="beam"?new Ho(1,1,1,8,1,!0).rotateX(Math.PI/2):new wh(1,.026,8,56),u=new Pt(h,new oi({transparent:!0,blending:_o,depthWrite:!1,side:kn}));return u.renderOrder=3,u});return c.position.set(t.x,t.y,t.z),c.rotation.set(0,0,0),c.scale.set(n,s,r),c.material.color.set(a).multiplyScalar(1+(o-1)*this.gain),c.material.opacity=l,c}}const AS=["hit","head","counter","crit","burst"];class RS{constructor(e){O(this,"seq",0);O(this,"stop",0);O(this,"slow",0);O(this,"confirm",0);O(this,"heavy",!1);O(this,"kill",0);O(this,"spread",0);O(this,"flash",0);O(this,"flashColor","#fff");O(this,"pulse",0);O(this,"pulseColor","#fff");O(this,"hurt",0);O(this,"speed",0);O(this,"incoming",[]);O(this,"labels",[]);O(this,"shocks",[]);O(this,"title",{text:"",sub:"",t:0,color:""});this.view=e}reset(){this.seq=0,this.stop=this.slow=this.kill=this.confirm=this.pulse=this.hurt=this.flash=0,this.labels=[],this.incoming=[],this.shocks=[],this.title.t=0}tick(e){for(const t of["stop","slow","confirm","kill","flash","pulse","hurt","speed"])this[t]=Math.max(0,this[t]-e);this.spread*=Math.exp(-e*9),this.title.t=Math.max(0,this.title.t-e),this.incoming=this.incoming.filter(t=>(t.t-=e)>0),this.labels=this.labels.filter(t=>(t.t-=e)>0),this.shocks=this.shocks.filter(t=>(t.t-=e)>0)}run(e,t,n){this.tick(n);for(const s of e.events)s.seq>this.seq&&(this.seq=s.seq,e.tick-s.tick<40&&this.handle(e,t,s))}shock(e,t,n,s=.35,r=!0){this.shocks.push({v:e,t:s,d:s,c:t,r:n,face:r})}handle(e,t,n){const s=this.view,r=e.ps[t],a=e.ps[n.id],o=e.ps[n.target],l=n.kind,c=n.id===t,h=n.target===t,u=new I(n.x,n.y,n.z),d=s.kin,p=s.skills,_=Math.max(0,1-Tt(r,n)/46),y=c||rt(r,n)<.5?0:Math.sin(ci(Bt(r,n)-s.yaw)),m=Tt(r,n),f=(v,M=1)=>Hr(v,(c||h?1:_*_*.9)*M,y,m),x=s.actors.get(a.id*20+a.a),E=s.actors.get(o.id*20+o.a),b=v=>{var M;c&&((M=s.hands)==null||M.play(v)),x==null||x.play(v)};if(l==="swing"){const v=cn[a.a].chain.length>1;b("Attack_"+((v?n.n:0)+1)),f("swing_"+cn[a.a].sound,n.n===2?1.25:1),c&&(this.spread=Math.min(1,this.spread+cn[a.a].recoil*.6),a.a<2&&(d.shake=Math.max(d.shake,.006)))}else if(l==="release")n.source==="A"&&a.a>=2&&(f("fire_"+cn[a.a].sound),c&&(d.recoil(cn[a.a].recoil),d.shake=Math.max(d.shake,cn[a.a].recoil*.02)),s.muzzleFlash(a)),n.source!=="A"&&(f("cast_"+a.a+n.source),c&&(d.recoil(n.source==="R"?1.5:.8),d.shake=Math.max(d.shake,n.source==="R"?.1:.04),s.hands&&(s.hands.charge=1)),n.source==="R"&&s.light(u.clone().setY(u.y+1.5),Be[a.a].color,30,.45));else if(l==="warn")b(n.source==="Q"?"Skill_Q":"Skill_E"),f("charge",.7),c&&s.hands&&(s.hands.charge=.7);else if(l==="ult"){b("Ult_Cast"),f("ult_"+a.a,1.2);const v=Be[a.a].skills.R;c&&(d.ultT=d.ultD=v.wind+.12,this.pulse=1.15,this.pulseColor=Be[a.a].color,this.title={text:v.name,sub:Be[a.a].name,t:1.25,color:Be[a.a].color},s.hands&&(s.hands.charge=2.2),d.shake=.03),this.shock(u.clone().setY(u.y+.2),Be[a.a].color,5,.6,!1)}else if(l==="shot")f("fire_heavy"),c&&(d.recoil(1.6),d.shake=.08),s.muzzleFlash(a,2);else if(l==="dash"){b("Dodge"),f("dash"),c&&(this.speed=.3);for(let v=0;v<14;v++)p.dust.add({x:a.x+(Math.random()-.5)*.7,y:a.y+.2+Math.random()*1.5,z:a.z+(Math.random()-.5)*.7},{x:a.vx*.3,y:0,z:a.vz*.3},new we(Be[a.a].color),.06,.3,.12)}else if(l==="guard")b("Block"),f("guard");else if(l==="parry"){b("Parry_Success"),f("parry",1.3);const v=new I(o.x-a.x,0,o.z-a.z).normalize(),M=new I(a.x,a.y+1.35,a.z).addScaledVector(v,.8);p.burst(M,He.parry,34,9,8,.075),this.shock(M,He.parry,2.6,.38),this.shock(M.clone(),"#ffffff",1.3,.2),s.light(M,He.parry,40,.3),E==null||E.play("Hit"),c&&(this.flash=.13,this.flashColor="#fff3cf",this.stop=.1,this.slow=.26,d.shake=.05,this.label(M,"完美彈反",He.parry,!0,0)),h&&(this.stop=.06,d.shake=.06,this.label(M,"遭彈反","#ff8f9c",!0,0))}else if(AS.includes(l)){const v=new I(o.x,o.y+(l==="head"?1.62:1.15),o.z),M=Math.min(1,n.n/70),g=new I(o.x-a.x,.2,o.z-a.z).normalize(),S=l==="burst"?"#ff4065":l==="hit"?"#ffe2b8":He.loot;p.burst(v,S,8+Math.round(M*22),5+M*6,10,.05+M*.03,g),(M>.45||l!=="hit")&&this.shock(v,S,.8+M,.2),E&&(E.flash.value=1,n.n>14&&!o.dead&&(["Block","Ult_Cast","Skill_Q","Skill_E"].includes(E.shot)||E.play("Hit"))),f(n.source==="basic"?"impact_"+cn[a.a].sound:"impact_energy",.7+M*.6),c&&(this.confirm=.2,this.heavy=l!=="hit",_n(l==="head"?"headshot":"confirm",.8),this.stop=Math.max(this.stop,a.a<2&&n.source==="basic"?.03+M*.055:M>.5?.035:0),d.shake=Math.max(d.shake,.012+M*.045),this.label(v,(l==="burst"?"引爆 ":l==="counter"?"反擊 ":"")+n.n,l==="hit"?"#ffffff":S,l!=="hit",(n.seq%3-1)*28)),h&&(this.incoming.push({angle:Bt(r,a),t:.75}),this.incoming=this.incoming.slice(-4),this.hurt=Math.min(.8,.3+M*.5),d.shake=Math.max(d.shake,.03+M*.07),s.hands&&!s.hands.shot&&s.hands.play("Hit"),_n("hurt",.7+M*.5))}else if(l==="kill"){E==null||E.play("Death",!0);const v=new I(o.x,o.y+1.1,o.z);p.burst(v,Be[o.a].color,46,8,5,.09),this.shock(v,Be[o.a].color,3,.5),s.light(v,Be[o.a].color,26,.35),f("kill_world"),c&&(this.kill=.9,this.stop=.075,this.slow=.3,_n("kill"))}else if(l==="impact"){p.burst(u,Be[a.a].color,n.source==="bolt"?5:14,5,9,.055),this.shock(u,Be[a.a].color,.7,.2);for(let v=0;v<3;v++)p.dust.add(u,{x:(Math.random()-.5)*1.5,y:.7,z:(Math.random()-.5)*1.5},new we("#8b8378"),.35,.6,0,0,1);f("impact_wall",.7)}else if(l==="ricochet")p.burst(u,Be[a.a].color,18,7,7),this.shock(u,Be[a.a].color,1,.22),f("ricochet");else if(l==="boom")f("boom",1.3),s.light(u.clone().setY(u.y+1),"#ff8a3a",60,.45),this.shock(u.clone().setY(u.y+.15),"#ffb060",6,.5,!1),d.shake=Math.max(d.shake,.12*_*_);else if(l==="bank"||l==="loot"||l==="rare"||l==="med"){const v=l==="med"?He.ally:He.loot,M=u.clone().setY(u.y+.9);for(let g=0;g<24;g++)p.dust.add({x:u.x+(Math.random()-.5),y:u.y+.1,z:u.z+(Math.random()-.5)},{x:0,y:2+Math.random()*3.5,z:0},new we(v),.09,.7,.05);this.shock(M,v,l==="bank"?4:1.6,.45,!1),a.team===r.team?_n(l,c?1:.6):l!=="med"&&_n("alarm",.6),c&&(this.pulse=.35,this.pulseColor=v,l==="bank"&&this.label(M,"+"+n.n+" 入庫",He.loot,!0,0))}else l==="aegis"?(this.shock(u.clone().setY(u.y+1),"#9fe8ff",2.2,.5),f("guard",1.2)):l==="start"?_n("start"):l==="rotate"?_n("rotate",.7):l==="over"&&_n("over")}label(e,t,n,s,r){this.labels.push({v:e.clone().setY(e.y+.35),n:t,t:.7,color:n,big:s,dx:r}),this.labels=this.labels.slice(-6)}}const De=(i=1)=>(Math.random()-.5)*2*i,bn=(i,e,t)=>new I(i,e,t),Nt=new we,CS=["net","sanctum","void","sound","chime"],Vu=["4Q","4E","4R","5E"];class PS{constructor(e,t,n){O(this,"dt",0);O(this,"seen",new WeakMap);this.stage=e,this.dust=t,this.assets=n}prop(e,t,n=3){const s=this.stage.use("prop"+e,()=>{const r=this.assets.prop(e);return r.g.userData.glow=r.glow,r.g.userData.empty=!r.g.children.length,r.g});if(s.userData.empty){const r=this.assets.prop(e);r.g.children.length&&(s.add(...r.g.children),s.userData.glow=r.glow,s.userData.empty=!1)}if(s.rotation.set(0,0,0),s.scale.setScalar(1),t)for(const r of s.userData.glow)r.emissive.set(t),r.emissiveIntensity=n;return s}emit(e,t){let n=e*this.dt;for(n=Math.floor(n)+(Math.random()<n%1?1:0);n-- >0;)t()}aimed(e,t,n){e.rotation.set(-n,Math.PI-t,0,"YXZ")}items(e,t){const n=this.stage,s=ys[e.exit],r=n.time;n.field("exit",s,e.r.radius,He.loot,1.2),n.shell("pipe",1,s,e.r.radius,3.4,He.loot,.55),n.glow("beam",{x:s.x,y:16,z:s.z},.16,.16,32,He.loot,1.6,.5).rotation.x=Math.PI/2,this.emit(7,()=>this.dust.add({x:s.x+De(2.6),y:.1,z:s.z+De(2.6)},{x:0,y:1.4,z:0},Nt.set(He.loot),.13,1.8));for(const a of e.packs)if(!a.cd){const o=this.prop("P_Med",He.ally,2.6);o.position.set(a.x,a.y+.12+.05*Math.sin(r*2),a.z),o.rotation.y=r*.7,n.field("aim",a,.8,He.ally,.35)}for(const a of e.loot){const o=a.value>=350?2:a.value>=200?1:0,l=o===2?He.loot:o===1?"#ffb0ff":"#ffe9b0",c=this.prop("P_Loot"+o,l,2.4+o),h=Math.min(1,rt(a,t)/14);c.position.set(a.x,a.y+.92+.08*Math.sin(r*2.2+a.x),a.z),c.rotation.y=r*1.1,n.field("aim",a,.6+o*.12,l,.5),n.glow("beam",{x:a.x,y:a.y+2.6+o,z:a.z},.03+o*.016,.03+o*.016,3.6+o*2,l,1.7,.2+h*.45).rotation.x=Math.PI/2,this.emit(2+o*4,()=>this.dust.add({x:a.x+De(.4),y:a.y+.5,z:a.z+De(.4)},{x:0,y:.8,z:0},Nt.set(l),.07,1))}}tell(e,t,n,s){const r=e.ps[n.owner],a=r.team===t.team,o=n.kind.slice(-1),l=r.a+o,c=n.time/(n.time+Math.max(n.life,0)+.001),h=this.stage;if(r===t&&o==="A")return;const u=a?Be[r.a].color:n.b?He.parry:Vu.includes(l)?He.control:He.danger;if(!a){const _=o==="A"?1:1.5;if(o!=="A"||r.a<2||!n.b){h.glow("ball",s,.07*_*(.6+c),.07*_*(.6+c),.07*_*(.6+c),u,4).scale.multiplyScalar(1+.4*Math.sin(h.time*50));const m=h.glow("ring",s,1,1,1,u,2.4,1-c);m.scale.setScalar(.12+.5*_*(1-c)),m.userData.face=!0}}if(o==="A")return;this.emit(60,()=>{const _=Math.random()*6.28,y=.7+Math.random()*.6,m=bn(Math.cos(_)*y,De(.6),Math.sin(_)*y);this.dust.add(s.clone().add(m),m.multiplyScalar(-3.4),Nt.set(u),.045,.28,.05)});const d=a?"aim":n.b?"parry":Vu.includes(l)?"net":"danger",p=a?.55:1.15;if(l==="1R"){const _=Et(n.yaw);for(const y of[-4.6,4.6])h.field(d,{x:r.x+_.x*y,y:r.y,z:r.z+_.z*y},4.7,u,p,c)}else if(l==="0Q")for(const _ of[0,Math.PI/2])h.field("lane",r,1.25,u,p,c,n.yaw+_,6.4);else if(l==="1E"||l==="3E"){const _=l==="1E"?2.1:.95,y=Et(n.yaw);h.field("lane",{x:r.x+y.x*9,y:r.y,z:r.z+y.z*9},_,u,p,c,n.yaw,9)}else if(l in Zs&&l!=="2Q")h.field(d,n,Zs[l],u,p,c);else if(l==="3Q")h.field(d,r,5.4,u,p*.8,c);else if(!a&&o!=="Q"){const _=Et(r.yaw,r.pitch),y=h.glow("beam",{x:r.x+_.x*8,y:r.y+1.45+_.y*8,z:r.z+_.z*8},.02+c*.03,.02+c*.03,15,u,2.2,.25+c*.6);this.aimed(y,r.yaw,r.pitch)}}draw(e,t,n,s){const r=e.ps[n.owner],a=r.team===t.team,o=Be[r.a].color,l=this.stage,c=l.time,h=n.kind,u=Et(n.yaw,n.pitch),d=this.dust,p=a?o:CS.includes(h)?He.control:n.b?He.parry:He.danger,_=!this.seen.has(n);_&&this.seen.set(n,c);const y=a?["flag","sanctum","stasis"].includes(h)?He.ally:o:p,m=Math.min(1,n.time*5),f=Math.min(1,n.life*3),x=bn(n.x,n.y,n.z);if(s&&n.time<.14&&x.lerp(s,1-n.time/.14),n.speed&&n.time<.012&&!s)return;const E=(v,M,g,S=.04,R=0)=>this.emit(v,()=>d.add({x:x.x+De(S)-u.x*Math.random()*n.speed*this.dt,y:x.y+De(S)-u.y*Math.random()*n.speed*this.dt,z:x.z+De(S)-u.z*Math.random()*n.speed*this.dt},{x:De(S*8),y:De(S*8),z:De(S*8)},Nt.set(p),M,g,0,R)),b=(v,M,g=p,S=3)=>{const R=l.glow("beam",{x:x.x-u.x*v*.5,y:x.y-u.y*v*.5,z:x.z-u.z*v*.5},M,M,v,g,S);return this.aimed(R,n.yaw,n.pitch),R};switch(h){case"basic":if(r.a===2){const v=this.prop("P_Dragon",p,4);v.position.copy(x),v.scale.set(.35,.35,.5),this.aimed(v,n.yaw,n.pitch),b(3.4,.018),b(1.4,.04,"#ffffff",2.5),E(70,.07,.25)}if(r.a===3){const v=this.prop("P_Boulder",p,3);v.position.copy(x),v.scale.setScalar(.3),v.rotation.set(-c*9,Math.PI-n.yaw,0),E(60,.14,.35,.12,-1),this.emit(22,()=>d.add(x,{x:De(.3),y:.4,z:De(.3)},Nt.set("#4d4540"),.35,.7,0,0,1))}if(r.a===4)for(const v of[0,1,2]){const M=l.glow("ring",x,1,1,1,p,2.6-v*.6,.95-v*.25),g=(.16+Math.min(n.time*1.6,.34))*(1-v*.24);M.position.addScaledVector(bn(u.x,u.y,u.z),-v*.3),M.scale.set(g,g,g*2),this.aimed(M,n.yaw,n.pitch)}r.a===5&&(l.glow("ring",x,.2,.2,.2,p,3.6).rotation.set(Math.PI/2-n.pitch,0,c*20+n.yaw,"YXZ"),l.glow("ball",x,.07,.05,.07,"#ffffff",3),b(1.5,.03,p,2),E(40,.06,.2));break;case"splash":l.shell("ball",3,x,n.r*(.35+n.time*5),n.r*(.35+n.time*5),"#ff8a30",1-n.time/.16);break;case"whip":{const v=n.time/.24;for(const M of[0,Math.PI/2])l.field("lane",r,1.1,p,.7*(1-v),1,n.yaw+M,6.4);for(let M=0;M<4;M++){const g=n.yaw+M*Math.PI/2,S=Et(g),R=this.prop("P_Crescent",p,4*(1-v*.5)),A=1.8+v*4.2;R.position.set(r.x+S.x*A,r.y+1.05,r.z+S.z*A),this.aimed(R,g,0),R.rotation.z=M%2?1.15:-1.15,R.scale.set(1.15,1,1.15)}this.emit(r===t?160:380,()=>{const M=Math.floor(Math.random()*4),g=Et(n.yaw+M*Math.PI/2),S=2+Math.random()*4;d.add({x:r.x+g.x*S+De(.3),y:r.y+.9+De(.3),z:r.z+g.z*S+De(.3)},{x:g.x*7,y:1+De(2),z:g.z*7},Nt.set(p),.06,.35,.06,6)});break}case"ring":{for(let M=0;M<3;M++){const g=this.prop("P_Crescent",p,4.5);g.position.copy(x),g.rotation.set(.35,c*22+M*Math.PI*2/3,0),g.scale.setScalar(.3)}const v=l.glow("ring",x,.42,.42,.42,p,2.4);v.rotation.x=Math.PI/2+.35,E(110,.07,.3,.3);break}case"moon":{const v=this.prop("P_Crescent",p,6),M=n.r*1.05;v.position.copy(x),this.aimed(v,n.yaw,n.pitch),v.rotation.z=n.stage?.7:-.7,v.scale.set(M,1,M);const g=this.prop("P_Crescent","#ffffff",1.6);g.position.copy(x).addScaledVector(bn(u.x,u.y,u.z),-.5),g.rotation.copy(v.rotation),g.scale.set(M*.85,.5,M*.7),E(170,.09,.45,.9,2);break}case"swords":l.field("swords",{x:r.x,y:r.y,z:r.z},n.r,y,1.1*f);for(let v=0;v<7;v++){const M=c*2.4+v*Math.PI*2/7,g=this.prop("P_Sword",y,3.5);g.position.set(r.x+Math.cos(M)*n.r*.86*m,r.y+.75+.12*Math.sin(c*3+v),r.z+Math.sin(M)*n.r*.86*m),g.rotation.y=-M,g.scale.setScalar(.92*m*f)}break;case"reflect":{const v=this.prop("P_Sword",p,4);v.position.copy(x),this.aimed(v,n.yaw,n.pitch),v.rotateX(Math.PI/2),v.scale.setScalar(.85),b(2.6,.04),E(60,.07,.25);break}case"ram":{for(let v=-2;v<=2;v++){const M=Et(n.yaw+Math.PI/2),g=this.prop("P_Rock"+(v+3)%3,y,2.6),S=.8-Math.abs(v)*.12+.1*Math.sin(c*30+v*2);g.position.set(x.x+M.x*v*.85,x.y-.25,x.z+M.z*v*.85),g.rotation.set(-.35,Math.PI-n.yaw+v,0),g.scale.set(.8,S,.8)}l.field("lane",{x:x.x-u.x*2.2,y:x.y,z:x.z-u.z*2.2},2.1,y,1,1,n.yaw,2.6),this.emit(130,()=>{const v=Et(n.yaw+Math.PI/2),M=De(2);d.add({x:x.x+v.x*M,y:x.y+.2,z:x.z+v.z*M},{x:u.x*5+De(2),y:2+Math.random()*4,z:u.z*5+De(2)},Nt.set(Math.random()<.5?y:"#8d7a5e"),.09,.5,.03,12)}),this.emit(30,()=>d.add({x:x.x+De(1.8),y:x.y+.3,z:x.z+De(1.8)},{x:De(1),y:1,z:De(1)},Nt.set("#7a6c58"),.8,.9,0,0,1));break}case"quake":{const v=n.time/.38;l.field("quake",n,n.r,y,1.4*(1-v*.7),v),l.shell("pipe",1,x,n.r*(.5+v*.5),2.6*(1-v),y,1);const M=this.prop("P_Sword",y,5);if(M.position.set(n.x,n.y+1.2+Math.max(0,.12-n.time)*60,n.z),M.rotation.set(Math.PI,1,.08),M.scale.setScalar(2.1*Math.min(1,(1-v)*3)),_)for(let g=0;g<46;g++){const S=Math.random()*6.28,R=Math.random()*n.r;d.add({x:n.x+Math.cos(S)*R,y:n.y+.1,z:n.z+Math.sin(S)*R},{x:Math.cos(S)*3,y:4+Math.random()*6,z:Math.sin(S)*3},Nt.set(g%3?"#8d7a5e":y),.13,.8,.04,14)}break}case"tower":{const v=this.prop("P_TowerBase",y,3),M=this.prop("P_TowerHead",y,3),g=n.y+.93;v.position.copy(x),v.scale.setScalar(m),M.position.set(n.x,g*m+n.y*(1-m),n.z),M.rotation.y=Math.PI-n.yaw+(n.period>0?0:Math.sin(c)*.7),M.scale.setScalar(m),l.field("aim",n,.9,a?o:He.danger,.5);break}case"bolt":b(1.3,.02),b(.5,.045,"#ffffff",2.4),E(24,.05,.16);break;case"barrel":{const v=this.prop("P_Barrel",p,2+3*(Math.sin(n.time*n.time*34)>0?1:0)),M=Math.max(0,1-n.time*5);v.position.set(n.x,n.y+M*M*2.4,n.z),v.rotation.set(M*3,n.yaw,0),l.field(a?"aim":"danger",n,4,a?o:He.danger,.9,1-n.life/1.2),this.emit(40,()=>d.add({x:n.x+.09,y:n.y+1.1,z:n.z+.03},{x:De(1),y:1.6,z:De(1)},Nt.set("#ffb03a"),.05,.3,.04,5));break}case"blast":case"riposte":case"decoyburst":{const v=Math.min(1,n.time/.16),M=n.r*(.4+v*.6),g=h==="blast"?"#ff7a26":h==="riposte"?He.parry:o;if(l.shell("ball",h==="blast"?3:2,{...n,y:n.y+.6},M,M*.8,g,1.6*(1-v)),l.field(h==="blast"?"quake":"bell",n,n.r,g,1.5*(1-v),v),_)for(let S=0;S<(n.r>3?60:24);S++){const R=Math.random()*6.28,A=Math.random()*1.4,L=(3+Math.random()*8)*(n.r/3.5);d.add({x:n.x,y:n.y+.5,z:n.z},{x:Math.cos(R)*Math.cos(A)*L,y:Math.sin(A)*L,z:Math.sin(R)*Math.cos(A)*L},Nt.set(h==="blast"?S%3?"#ff8a2a":"#ffe08a":g),.13,.55,.06,7,0,2),h==="blast"&&S%4===0&&d.add({x:n.x+De(1),y:n.y+.6,z:n.z+De(1)},{x:De(1.6),y:1.6,z:De(1.6)},Nt.set("#3d3633"),1.3,1.2,0,0,1)}break}case"fire":l.field("fire",n,n.r*1.1,a?"#ff9a3a":He.danger,f),!a&&n.r>2&&l.field("danger",n,n.r,He.danger,.4,1),this.emit(n.r*6,()=>d.add({x:n.x+De(n.r*.7),y:n.y+.1,z:n.z+De(n.r*.7)},{x:De(.3),y:1.4+Math.random(),z:De(.3)},Nt.set(Math.random()<.6?"#ff7a26":"#ffd070"),.12,.7));break;case"dragon":{const v=this.prop("P_Dragon",p,6);v.position.copy(x),this.aimed(v,n.yaw,n.pitch),v.rotateZ(c*16),v.scale.set(2.1,2.1,1.9),b(7,.07,p,3.4),b(3,.13,"#ffffff",1.6);for(let M=0;M<5;M++){const g=c*34+M*1.25,S=bn(-u.z,0,u.x),R=bn(u.x,u.y,u.z).cross(S);d.add(x.clone().addScaledVector(S,Math.cos(g)*.55).addScaledVector(R,Math.sin(g)*.55),{x:0,y:0,z:0},Nt.set(p),.12,.42)}break}case"wall":{const v=this.prop("P_Rock"+Math.round(Math.abs(n.x*7))%3,y,2.2),M=Math.min(1,n.time*7)*Math.min(1,n.life*4);if(v.position.set(n.x,n.y-(1-M)*2.2,n.z),v.rotation.y=n.x*3,v.scale.set(.98,1,.98),_)for(let g=0;g<12;g++)d.add({x:n.x+De(.5),y:n.y+.2,z:n.z+De(.5)},{x:De(2),y:2+Math.random()*3,z:De(2)},Nt.set("#8a7460"),.5,.8,0,6,1);break}case"spike":l.field("spikes",n,n.r,y,1.5*(1-n.time/.22),n.time/.2),_&&this.burst({x:r.x+u.x*1.5,y:r.y+.2,z:r.z+u.z*1.5},y,30,7,10);break;case"spikes":l.field("spikes",n,5.4,y,1.1*f),a||l.field("danger",n,n.r,He.danger,.6,1);for(let v=0;v<17;v++){const M=v*2.39996,g=5*Math.sqrt((v+.5)/17),S=(n.time*2+v*.13)%1,R=S<.14?S/.14:Math.max(0,1-(S-.14)*1.5),A=this.prop("P_Spike",y,3);A.position.set(n.x+Math.cos(M)*g,n.y-2.1*(1-R*f),n.z+Math.sin(M)*g),A.rotation.y=M*3}break;case"meteor":{const v=this.prop("P_Boulder",p,4);v.position.set(x.x,x.y+.9,x.z),v.rotation.set(0,Math.PI-n.yaw,0,"YXZ"),v.rotateX(n.time*17),v.scale.setScalar(.95),this.emit(90,()=>d.add({x:x.x+De(.7),y:x.y+Math.random()*1.7,z:x.z+De(.7)},{x:-u.x*3+De(1),y:1.5+De(1),z:-u.z*3+De(1)},Nt.set(Math.random()<.5?"#ff6a1c":"#ffc04a"),.2,.6)),this.emit(20,()=>d.add({x:x.x,y:x.y+1.3,z:x.z},{x:De(.6),y:1.4,z:De(.6)},Nt.set("#352e2b"),1,1.2,0,0,1));break}case"shard":{const v=this.prop("P_Boulder",p,4);v.position.copy(x),v.scale.setScalar(.28),v.rotation.set(c*12,n.yaw,0),E(40,.1,.3,.1);break}case"net":l.field("net",n,n.r,y,1.3*m*f);for(let v=0;v<6;v++){const M=v*Math.PI/3+c*.25,g=bn(n.x+Math.cos(M)*n.r*.94,n.y,n.z+Math.sin(M)*n.r*.94),S=bn(n.x,n.y+3.4*m,n.z),R=g.clone().lerp(S,.5),A=g.distanceTo(S);l.glow("beam",R,.02,.02,A,y,2.6,.8*f).lookAt(S);for(let F=0;F<5;F++){const D=l.glow("ring",g.clone().lerp(S,(F+c*.7%1)/5),.12,.12,.12,y,2,f);D.lookAt(S),D.rotateY(F%2?Math.PI/2:0)}}l.glow("ball",{x:n.x,y:n.y+3.4*m,z:n.z},.16,.16,.16,y,4);break;case"sound":case"chime":{const v=h==="chime";for(let M=0;M<4;M++){const g=l.glow("ring",x,1,1,1,v?"#f3d8ff":p,(v?4:2.6)*(1-M*.2),.9-M*.2),S=n.r*(.5+Math.min(.5,n.time*1.6))*(1-M*.12);g.position.addScaledVector(bn(u.x,u.y,u.z),-M*.42),g.scale.set(S,S,S*1.6),this.aimed(g,n.yaw,n.pitch)}v&&l.shell("ball",3,x,n.r*.8,n.r*.8,p,.35),E(v?90:40,.07,.35,n.r*.7);break}case"void":{const v=n.r,M=n.y+1.7;l.field("void",n,v,a?o:He.control,1.2*f);const g=l.use("hole",()=>new Pt(new da(1,4),new oi({color:196616})));g.position.set(n.x,M,n.z),g.scale.setScalar(.35+v*.13),l.shell("ball",3,{x:n.x,y:M,z:n.z},.42+v*.155,.42+v*.155,o,1.5);for(let S=0;S<3;S++){const R=l.glow("ring",{x:n.x,y:M,z:n.z},1,1,1,S?o:"#ffd9ff",3-S,.9);R.scale.set(.6+v*(.2+S*.09),.6+v*(.2+S*.09),1.4),R.rotation.set(1.25+S*.12,.2,c*(4-S))}this.emit(110,()=>{const S=Math.random()*6.28,R=v*(.7+Math.random()*.5),A=bn(n.x+Math.cos(S)*R,n.y+Math.random()*3,n.z+Math.sin(S)*R),L=bn(n.x,M,n.z).sub(A).multiplyScalar(1.7).add(bn(-Math.sin(S)*4,0,Math.cos(S)*4));d.add(A,L,Nt.set(o),.06,.5,.07)});break}case"flag":{const v=Et(r.yaw+2.4),M=this.prop("P_Banner",y,2.6);M.position.set(r.x+v.x*.9,r.y+(1-m)*3,r.z+v.z*.9),M.rotation.y=Math.PI-r.yaw,l.field("flag",r,n.r,y,.95*f),l.shell("pipe",1,r,n.r,1.5,y,.45*f),this.emit(16,()=>d.add({x:r.x+De(n.r*.7),y:r.y+.1,z:r.z+De(n.r*.7)},{x:0,y:1.6,z:0},Nt.set(y),.09,1.2));break}case"sanctum":l.field("sanctum",n,n.r,y,1.15*f),l.shell("dome",0,n,n.r*m,n.r*.72*m,y,.55*f);break;case"stasis":{l.field("stasis",n,n.r,y,1.2*f),l.shell("dome",2,n,n.r*m,n.r*.8*m,y,.6*f);for(const[v,M]of[[0,.72],[1,.5]]){const g=this.prop("P_Dial",y,2.4);g.position.set(n.x,n.y+2.5+v*.9,n.z),g.scale.setScalar(n.r*M*m),g.rotation.set(v?.18:-.12,c*(v?-1.4:.8),.1)}break}case"decoy":l.shell("ball",2,{x:n.x,y:n.y+.95,z:n.z},.42,.95,o,.7+.5*Math.sin(c*30)),l.field("aim",n,3.2*(1-n.life/.8),o,.7);break}}burst(e,t,n,s,r=9,a=.07,o){for(let l=0;l<n;l++){const c=bn(De(),De(),De()).normalize().multiplyScalar(s*(.3+Math.random()*.7));o&&c.addScaledVector(o,s*.6),this.dust.add(e,c,Nt.set(l%4?t:"#ffffff"),a*(.6+Math.random()*.8),.22+Math.random()*.3,.075,r,0,2.5)}}}const St=matchMedia("(hover: none) and (pointer: coarse)").matches||navigator.maxTouchPoints>0&&!matchMedia("(pointer: fine)").matches,Wu={ShiftLeft:"D",ShiftRight:"D",KeyF:"F"},Xu={KeyQ:"Q",KeyE:"E",KeyR:"R"};class LS{constructor(e,t){O(this,"fingers",new Map);O(this,"yaw",0);O(this,"pitch",0);O(this,"held",!1);O(this,"down",new Set);O(this,"queue",[]);O(this,"hop",0);O(this,"buy");O(this,"stick",{x:0,z:0});O(this,"aim","");O(this,"active",!1);O(this,"hero",2);O(this,"sens",Number(localStorage.yhSens??1));O(this,"assist",localStorage.yhAssist!=="0");O(this,"canceled",!1);O(this,"ready",e=>!0);const n=document.querySelector("#controls"),s=document.querySelector("#nub"),r=this.fingers;addEventListener("keydown",o=>{if(["F3","Tab","Space"].includes(o.code)&&o.preventDefault(),o.repeat||(["F3","KeyB","Tab","Escape"].includes(o.code)&&t(o.code,!0),!this.active))return;this.down.add(o.code),o.code==="Space"&&this.jump(),Wu[o.code]&&this.press(Wu[o.code]),o.code==="KeyX"&&this.cancel();const l=Xu[o.code];l&&this.begin(l)}),addEventListener("keyup",o=>{this.down.delete(o.code),o.code==="Tab"&&t("Tab",!1);const l=Xu[o.code];l&&this.aim===l&&(this.aim="",this.active&&this.press(l))}),addEventListener("blur",()=>this.reset()),addEventListener("contextmenu",o=>o.preventDefault()),addEventListener("mousemove",o=>{this.active&&document.pointerLockElement&&Math.abs(o.movementX)<400&&this.turn(o.movementX,o.movementY)}),e.addEventListener("pointerdown",o=>{var l,c;if(!(!this.active||o.pointerType==="touch")){if(!document.pointerLockElement){try{(c=(l=e.requestPointerLock())==null?void 0:l.catch)==null||c.call(l,()=>{})}catch{}return}if(o.button===0)if(this.aim){const h=this.aim;this.aim="",this.press(h)}else this.held=!0,this.press("A");o.button===2&&(this.aim?this.cancel():this.press("B"))}}),addEventListener("pointerup",o=>{o.button===0&&o.pointerType!=="touch"&&(this.held=!1)}),n.addEventListener("pointerdown",o=>{var c;if(!this.active)return;o.preventDefault();const l=((c=o.target.closest("[data-k]"))==null?void 0:c.dataset.k)??(o.clientX<innerWidth*.42?"walk":"look");if(!(l==="walk"&&[...r.values()].some(h=>h.k==="walk"))){try{n.setPointerCapture(o.pointerId)}catch{}r.set(o.pointerId,{x:o.clientX,y:o.clientY,k:l,yaw:this.yaw,pitch:this.pitch,moved:0,t:performance.now()}),l==="walk"?(s.style.display="block",s.style.left=o.clientX+"px",s.style.top=o.clientY+"px",s.firstElementChild.style.transform=""):l==="A"?(this.held=!0,this.press("A")):l==="J"?this.jump():l==="B"||l==="D"||l==="F"?this.press(l):(l==="Q"||l==="E"||l==="R")&&this.begin(l)}}),n.addEventListener("pointermove",o=>{const l=r.get(o.pointerId);if(!l)return;const c=o.clientX-l.x,h=o.clientY-l.y;if(l.k==="walk"){const y=Math.hypot(c,h),m=Math.max(46,y),f=y<7?0:1;this.stick={x:c/m*f,z:h/m*f},s.firstElementChild.style.transform=`translate(${c/m*42}px,${h/m*42}px)`,s.classList.toggle("run",y>40&&h<-20);return}const u=document.getElementById("cancel").getBoundingClientRect();if("QER".includes(l.k)&&this.aim!==""&&o.clientX>u.left-14&&o.clientX<u.right+14&&o.clientY>u.top-14&&o.clientY<u.bottom+14){this.aim="取消",this.yaw=l.yaw,this.pitch=l.pitch,l.x=o.clientX,l.y=o.clientY,document.getElementById("cancel").classList.add("over");return}this.aim==="取消"&&"QER".includes(l.k)&&(this.aim=l.k,document.getElementById("cancel").classList.remove("over"));const p=Math.hypot(c,h),_=(this.aim?.0036:.0046)*(1+Math.min(.9,p/26));this.turn(c,h,_),l.moved+=p,l.x=o.clientX,l.y=o.clientY});const a=o=>{const l=r.get(o.pointerId);l&&(r.delete(o.pointerId),l.k==="walk"&&(this.stick={x:0,z:0},s.style.display="none"),l.k==="A"&&(this.held=!1),(l.k==="Q"||l.k==="E"||l.k==="R")&&(o.type==="pointerup"&&this.aim===l.k&&this.press(l.k),this.aim="",document.getElementById("cancel").classList.remove("over")))};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a)}press(e){const t=performance.now();this.queue=this.queue.filter(n=>t-n.time<170&&n.action!==e),e==="B"||e==="D"?this.queue.unshift({action:e,time:t}):this.queue.push({action:e,time:t}),this.queue=this.queue.slice(0,4),this.pop(e)}jump(){this.hop=performance.now(),this.pop("J")}pop(e){for(const t of[document.querySelector(`[data-k=${e}]`),document.getElementById("key"+e)])t==null||t.animate([{transform:"scale(.9)",filter:"brightness(1.9)"},{transform:"scale(1)",filter:"brightness(1)"}],{duration:140})}consume(){const e=performance.now();for(;this.queue.length;){const t=this.queue.shift();if(e-t.time<170)return t.action}return this.held&&!this.aim?"A":void 0}reset(){this.fingers.clear(),this.held=!1,this.down.clear(),this.queue=[],this.stick={x:0,z:0},this.aim="",this.hop=0;const e=document.getElementById("nub");e&&(e.style.display="none")}turn(e,t,n=.0022){this.yaw=ci(this.yaw+e*n*this.sens),this.pitch=Math.max(-1.42,Math.min(1.42,this.pitch-t*n*this.sens))}begin(e){this.ready(e)?this.aim=e:this.pop(e)}cancel(){this.aim=""}read(e,t){const n=e.ps[t],s=d=>Number(this.down.has(d));this.ready=d=>n.cd[d]<.17&&!n.dead&&e.phase==="play",n.dead&&(this.aim="");let r=this.active?s("KeyD")-s("KeyA")+this.stick.x:0,a=this.active?s("KeyS")-s("KeyW")+this.stick.z:0;const o=Math.hypot(r,a);if(o>1&&(r/=o,a/=o),St&&this.active&&this.assist&&!n.dead&&!(this.aim&&n.a+this.aim in ms)){let d=this.held?.16:.09,p=0,_=0;const y=wi(n);for(const f of e.ps)if(!f.dead&&f.team!==n.team&&Tt(f,n)<Math.min(46,cn[n.a].range*1.6)){const x=ci(Bt(n,f)-this.yaw),E=$r(y,fs(f))-this.pitch,b=Math.hypot(x,E);b<d&&la(n,f,e.fx)&&(d=b,p=x,_=E)}const m=this.held?.09:.03;this.yaw=ci(this.yaw+p*m),this.pitch+=_*m}const l=Math.cos(this.yaw),c=Math.sin(this.yaw),h=this.buy,u=this.active&&performance.now()-this.hop<130;return this.buy=void 0,u&&(n.ground||n.jumps===1)&&(this.hop=0),{yaw:this.yaw,pitch:this.pitch,x:l*r-c*a,z:c*r+l*a,act:this.active?this.consume():void 0,jump:u||void 0,buy:h}}}let os;function IS(){if(os)return os;os=document.createElement("canvas"),os.width=os.height=832;const i=os.getContext("2d");i.scale(8,8),i.translate(52,52),i.fillStyle="#1b2430",i.fillRect(-52,-52,104,104),i.fillStyle="#101720",i.fillRect(-31,-2,14,4),i.fillRect(17,-2,14,4);for(const e of[...Xc].sort((t,n)=>t.t-n.t))e.t>.5&&Math.abs(e.x)<52&&Math.abs(e.z)<52&&(i.fillStyle=e.k==="deck"||e.k==="terrace"||e.k==="roof"?"#40576a":e.t>6.5&&e.k==="tower"?"#5d7a8f":e.t<1.6?"#4a4d55":"#7d8794",i.globalAlpha=e.k==="deck"?.8:1,i.fillRect(e.x-e.w,e.z-e.h,e.w*2,e.h*2));i.globalAlpha=1;for(const e of $c){const t=i.createLinearGradient(e.x-e.w*e.dx,e.z-e.h*e.dz,e.x+e.w*e.dx,e.z+e.h*e.dz);t.addColorStop(0,"#26323f"),t.addColorStop(1,"#6d8799"),i.fillStyle=t,i.fillRect(e.x-e.w,e.z-e.h,e.w*2,e.h*2)}return os}const $u=new Map;function DS(i,e,t,n,s,r){const a=e.w,o=e.h,l=a/2,c=o/2,h=o<560,u=h?.8:1,d=e.fb,p=e.cam,_=e.time;if(i.clearRect(0,0,a,o),r)return;i.textAlign="center",i.textBaseline="middle",i.lineCap="round";const y=(x,E,b)=>{const v=new I(x,E,b).project(p);return{x:l*(1+v.x),y:c*(1-v.y),ok:v.z<1&&Math.abs(v.x)<.96&&Math.abs(v.y)<.92,front:v.z<1}},m=(x,E,b,v,M,g=700)=>{i.font=`${g} ${M*u}px "Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui`,i.lineWidth=3,i.strokeStyle="#0a0d12c8",i.lineJoin="round",i.strokeText(b,x,E),i.fillStyle=v,i.fillText(b,x,E)},f=(x,E,b=.55)=>{if(E<=.01)return;const v=i.createRadialGradient(l,c,Math.min(a,o)*b,l,c,Math.hypot(a,o)*.56);v.addColorStop(0,x+"00"),v.addColorStop(1,x+Math.round(Math.min(1,E)*255).toString(16).padStart(2,"0")),i.fillStyle=v,i.fillRect(0,0,a,o)};if(d.pulse&&f(d.pulseColor,Math.min(1,d.pulse*1.6)*(.4+.12*Math.sin(_*24)),.42),d.hurt&&f("#ff2038",d.hurt*.75,.4),e.fpv&&s.hp<s.max*.3&&f("#c40f28",.28+.1*Math.sin(_*5),.5),e.fpv&&s.t.block&&f(He.parry,.28,.5),e.fpv&&(s.t.mute||s.t.jam||s.t.slow)&&f(He.control,.32,.45),d.flash&&(i.globalAlpha=d.flash*3.2,i.fillStyle=d.flashColor,i.fillRect(0,0,a,o),i.globalAlpha=1),d.speed>0){i.strokeStyle="#ffffff";for(let x=0;x<26;x++){const E=x*2.39996+Math.floor(_*30),b=Math.min(a,o)*(.5+x*37%17/60),v=b+60+x*53%90;i.globalAlpha=d.speed*1.3*(.3+x*29%10/16),i.lineWidth=1.2,i.beginPath(),i.moveTo(l+Math.cos(E)*b*1.35,c+Math.sin(E)*b),i.lineTo(l+Math.cos(E)*v*1.35,c+Math.sin(E)*v),i.stroke()}i.globalAlpha=1}for(const x of t.ps){if(x===s||x.dead)continue;const E=y(x.x,x.y+2.05,x.z),b=x.team===n.team,v=Tt(s,x);if(!E.ok)continue;if(!b){const R=y(x.x,x.y+1.1,x.z);if((Math.hypot(R.x-l,R.y-c)<90||t.tick-(x.assist[n.id]??-999)<150||x.bag)&&la(s,x,t.fx)&&$u.set(x.id,_),_-($u.get(x.id)??-9)>.6)continue}const M=Math.max(.7,Math.min(1,16/v)),g=58*M*u,S=b?"#46f0d2":"#ff4a5e";m(E.x,E.y-9*M,Be[x.a].name+(x.bleed?" ·"+x.bleed:""),x.bag?He.loot:"#fff",12.5*M,800),i.fillStyle="#0a0d12b0",i.fillRect(E.x-g/2-1,E.y-1,g+2,6*M),i.fillStyle=S,i.fillRect(E.x-g/2,E.y,g*x.hp/x.max,4*M),x.shield&&(i.fillStyle="#dff",i.fillRect(E.x-g/2,E.y,Math.min(g,g*x.shield/x.max),1.6*M))}if(!n.dead){const x=Nh(t,s),E=y(x.v.x,x.v.y+1.9,x.v.z),b=Math.round(Tt(s,x.v)),v=x.v.y-s.y,M=v>2?" ▲":v<-2?" ▼":"";if(b>3){const S=E.front&&E.x>46&&E.x<a-46&&E.y>70&&E.y<o-90;let R=E.x,A=E.y;if(S)i.save(),i.translate(R,A),i.rotate(Math.PI/4),i.strokeStyle=x.color,i.lineWidth=2,i.strokeRect(-5,-5,10,10),i.restore();else{const L=ci(Bt(s,x.v)-e.yaw);R=Math.abs(L)>2.7?l:L>0?a-46:46,A=Math.abs(L)>2.7?o*.72:c-Math.cos(L)*o*.12,i.save(),i.translate(R,A-20),i.rotate(L),i.fillStyle=x.color,i.beginPath(),i.moveTo(0,-8),i.lineTo(6,6),i.lineTo(-6,6),i.fill(),i.restore()}m(R,A+16,b+"m"+M,x.color,12,800)}}for(const x of d.labels){const E=y(x.v.x,x.v.y+(.7-x.t)*1.1,x.v.z);E.ok&&(i.globalAlpha=Math.min(1,x.t*4),m(E.x+x.dx,E.y,x.n,x.color,(x.big?24:17)*(1+Math.max(0,x.t-.58)*3),900),i.globalAlpha=1)}for(const x of d.incoming){const E=ci(x.angle-e.yaw)-Math.PI/2,b=Math.min(110,o*.19);i.globalAlpha=Math.min(1,x.t*2.4),i.strokeStyle="#ff3a50",i.lineWidth=6,i.beginPath(),i.arc(l,c,b,E-.34,E+.34),i.stroke(),i.globalAlpha=1}if(e.fpv&&NS(i,e,t,s,l,c,u),d.title.t>0){const x=1.25-d.title.t,E=Math.min(1,x*9)*Math.min(1,d.title.t*3),b=o*.29,v=l+(1-Math.min(1,x*7))*60;i.globalAlpha=E,i.save(),i.translate(v,b),i.transform(1,0,-.14,1,0,0),i.fillStyle=d.title.color;const M=Math.min(a*.7,460*u)*Math.min(1,x*5);i.globalAlpha=E*.85,i.fillRect(-M/2,25*u,M,3),i.globalAlpha=E,i.font=`900 ${46*u}px "Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui`,i.lineWidth=7,i.strokeStyle="#0a0d12d0",i.strokeText(d.title.text,0,0),i.fillStyle="#fff",i.fillText(d.title.text,0,0),i.restore(),i.globalAlpha=1}US(i,e,t,n,s,h)}function NS(i,e,t,n,s,r,a){var y;const o=e.fb,l=cn[n.a],c=Math.hypot(n.vx,n.vz),h=(4+o.spread*15+Math.min(1,c/7)*4+(n.ground?0:5))*a,u=n.cd.A/Math.max(.01,((y=l.chain[n.stage])==null?void 0:y.gap)??1),d=(m,f,x,E,b)=>{i.beginPath(),i.moveTo(s+Math.cos(m)*f,r+Math.sin(m)*f),i.lineTo(s+Math.cos(m)*x,r+Math.sin(m)*x),i.strokeStyle=E,i.lineWidth=b,i.stroke()},p=n.t.charge>0||n.t.counter>0,_=p?He.loot:"#ffffff";if(i.lineCap="butt",n.a<2)for(const m of[Math.PI*.25,Math.PI*.75])for(const[f,x]of[["#0a0d12a0",4],[_,2]])d(m,h+2,h+9*a,f,x);else for(let m=0;m<4;m++)for(const[f,x]of[["#0a0d12a0",4],[_,2]])n.a===3&&m===3||d(m*Math.PI/2,h+2,h+8*a,f,x);if(i.fillStyle="#0a0d12a0",i.fillRect(s-2,r-2,4,4),i.fillStyle=_,i.fillRect(s-1,r-1,2,2),n.a===3)for(const m of[1,2])d(Math.PI/2,h+8+m*9,h+10+m*9,"#ffffffb0",8);if(u>.02&&l.chain[0].gap>.8&&(i.strokeStyle="#ffffffb8",i.lineWidth=2,i.beginPath(),i.arc(s,r,h+13*a,Math.PI*.75,Math.PI*(.75+1.5*(1-u))),i.stroke()),o.confirm>0){const m=o.confirm/.2,f=o.heavy?He.loot:"#fff";for(let x=0;x<4;x++)d(Math.PI/4+x*Math.PI/2,7+(1-m)*5,15+(1-m)*5,f,o.heavy?3.4:2.4)}if(o.kill>0){const m=1-o.kill/.9,f=20+m*16;i.globalAlpha=Math.min(1,o.kill*2.4),i.strokeStyle=He.danger,i.lineWidth=3;for(let x=0;x<4;x++){const E=Math.PI/4+x*Math.PI/2+m*.4;i.beginPath(),i.arc(s,r,f,E-.35,E+.35),i.stroke()}i.globalAlpha=1}if(n.bar){const m=n.bar/t.extractTime(n);i.lineWidth=5,i.strokeStyle="#0a0d1290",i.beginPath(),i.arc(s,r,40,0,7),i.stroke(),i.strokeStyle=He.loot,i.beginPath(),i.arc(s,r,40,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,m)),i.stroke()}}function US(i,e,t,n,s,r){const a=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--safe-l"))||0,o=Math.min(r?104:168,e.h*.27),l=o/2,c=14+a+l,h=12+l,u=l/30,d=(_,y,m,f=!1)=>{let x=_.x-s.x,E=_.z-s.z;const b=Math.hypot(x,E);if(b>28){if(!f)return;x*=28/b,E*=28/b}i.fillStyle=m,i.beginPath(),i.arc(x,E,y,0,7),i.fill()};i.save(),i.translate(c,h),i.beginPath(),i.arc(0,0,l,0,7),i.fillStyle="#0c1218",i.fill(),i.lineWidth=2,i.strokeStyle="#ffffff38",i.stroke(),i.clip(),i.scale(u,u),i.rotate(-e.yaw),i.globalAlpha=.92,i.drawImage(IS(),-52-s.x,-52-s.z,104,104),i.globalAlpha=1;const p=ys[t.exit];d(p,3,He.loot,!0),d(p,1.8,"#3a2c0c",!0);for(const _ of t.loot)d(_,_.value>=350?1.9:1.2,_.value>=350?"#ffe08a":"#d9b45a",_.value>=350);for(const _ of t.packs)_.cd||d(_,1,He.ally);for(const _ of t.ps){if(_.dead||_===s)continue;const y=_.team===n.team;!y&&!_.bag&&!(rt(s,_)<30&&la(s,_,t.fx))||(_.bag&&d(_,2.7,He.loot,!0),d(_,1.7,y?"#46f0d2":"#ff4a5e",!!_.bag||y),Math.abs(_.y-s.y)>2.4&&rt(s,_)<28&&(i.save(),i.translate(_.x-s.x,_.z-s.z),i.rotate(e.yaw),i.fillStyle="#fff",i.font="bold 3.6px system-ui",i.fillText(_.y>s.y?"▲":"▼",0,-3),i.restore()))}i.restore(),i.save(),i.translate(c,h),i.fillStyle="#fff",i.beginPath(),i.moveTo(0,-6),i.lineTo(4.4,5),i.lineTo(0,2.6),i.lineTo(-4.4,5),i.fill(),i.restore(),i.font=`700 ${r?10:12}px "Noto Sans TC",system-ui`,i.fillStyle="#fff",i.strokeStyle="#0a0d12c0",i.lineWidth=3,i.strokeText(cd(s),c,h+l+10),i.fillText(cd(s),c,h+l+10)}const zs=new I(-.52,.74,.43).normalize(),Tp=()=>Number(localStorage.yhQuality??(St?0:1));class FS{constructor(e,t){O(this,"renderer");O(this,"scene",new fl);O(this,"cam",new hn(66,1,.06,260));O(this,"hand",new fl);O(this,"eyeCam",new hn(62,1,.02,6));O(this,"manager",new lS);O(this,"actors",new Map);O(this,"hands");O(this,"handsOf",-1);O(this,"pool",new Map);O(this,"stage",new wS(this.scene));O(this,"dust",new TS(St?700:1500));O(this,"skills",new PS(this.stage,this.dust,this.manager));O(this,"kin",new dS);O(this,"fb",new RS(this));O(this,"sun",new ro(16769725,3));O(this,"vmSun",new ro(16771279,2.6));O(this,"vmSky",new au(13624063,9075306,1.5));O(this,"shade",1);O(this,"ribbon",new Gu(.17));O(this,"ribbons",new Map);O(this,"lamps",[]);O(this,"composer");O(this,"bloom");O(this,"ctx");O(this,"w",1);O(this,"h",1);O(this,"dpr",1);O(this,"level",-1);O(this,"frame",0);O(this,"yaw",0);O(this,"preview",0);O(this,"time",0);O(this,"prev",new Map);O(this,"lastDead",0);O(this,"camPos",new I);O(this,"fpv",!0);O(this,"route",[]);O(this,"routeT",0);O(this,"meId",0);this.overlayCanvas=t,this.renderer=new l1({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Oo,this.renderer.toneMappingExposure=1.12,this.renderer.autoClear=!1,this.renderer.shadowMap.type=Or,this.ctx=t.getContext("2d");const n=new Pt(new Go(200,32,16),new Qt({side:fn,depthWrite:!1,fog:!1,uniforms:{sun:{value:zs}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 sun;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec3 v=normalize(d);float y=max(0.,v.y);vec3 c=mix(vec3(1.,.74,.52),vec3(.42,.66,.9),smoothstep(0.,.32,y));c=mix(c,vec3(.12,.3,.62),smoothstep(.25,.95,y));vec2 q=v.xz/(y+.22)*1.6;float f=n(q)*.5+n(q*2.1+3.)*.3+n(q*4.3)*.2;c=mix(c,vec3(1.,.93,.86),smoothstep(.5,.82,f)*.75*smoothstep(.02,.2,y));float s=max(0.,dot(v,sun));c+=vec3(1.,.75,.45)*(pow(s,14.)*.35+pow(s,900.)*6.);gl_FragColor=vec4(c,1.);}"}));n.renderOrder=-1,n.frustumCulled=!1,n.onBeforeRender=(c,h,u)=>{n.position.setFromMatrixPosition(u.matrixWorld),n.updateMatrixWorld(),n.modelViewMatrix.multiplyMatrices(u.matrixWorldInverse,n.matrixWorld)},this.scene.add(n);const s=new fl;s.add(n.clone());const r=new aa(this.renderer),a=r.fromScene(s,.02).texture;r.dispose(),this.scene.environment=this.hand.environment=a,this.scene.environmentIntensity=.8,this.hand.environmentIntensity=.65,this.scene.fog=new xh(14861744,55,235),this.scene.add(new au(15133685,11771016,2.25));const o=this.sun.shadow;o.camera.left=o.camera.bottom=-42,o.camera.right=o.camera.top=42,o.camera.near=10,o.camera.far=150,o.bias=-.0012,o.normalBias=.12,this.scene.add(this.sun,this.sun.target);const l=new ro(8373503,.5);l.position.set(4,3,-6),this.scene.add(l),this.hand.add(this.vmSun,this.vmSun.target,this.vmSky,this.ribbon.mesh),this.scene.add(this.dust.mesh);for(let c=0;c<(St?1:3);c++){const h=new ap(16777215,0,16,1.8);this.scene.add(h),this.lamps.push({l:h,t:0,d:1,p:0})}this.manager.map(this.scene,()=>this.renderer.shadowMap.needsUpdate=!0),this.resize(),addEventListener("resize",()=>this.resize()),visualViewport==null||visualViewport.addEventListener("resize",()=>this.resize())}resize(){var r,a,o,l,c;const e=Math.round((visualViewport==null?void 0:visualViewport.width)??innerWidth),t=Math.round((visualViewport==null?void 0:visualViewport.height)??innerHeight),n=Tp();if(e<2||t<2)return;this.w=e,this.h=t,document.documentElement.style.setProperty("--vh",t+"px"),document.documentElement.style.setProperty("--vw",e+"px"),this.renderer.setPixelRatio(Math.min(devicePixelRatio,[St?1:.8,St?1.4:1.5,2][n])),this.renderer.setSize(e,t,!1);for(const h of[this.renderer.domElement,this.overlayCanvas])h.style.width=e+"px",h.style.height=t+"px";this.dpr=Math.min(devicePixelRatio,2),this.overlayCanvas.width=e*this.dpr,this.overlayCanvas.height=t*this.dpr;const s=e/t;for(const h of[this.cam,this.eyeCam])h.aspect=s,h.updateProjectionMatrix();if(n!==this.level&&(this.level=n,this.renderer.shadowMap.enabled=this.sun.castShadow=n>0,this.sun.shadow.mapSize.setScalar(n>1?3072:St?1024:2048),(r=this.sun.shadow.map)==null||r.dispose(),this.sun.shadow.map=null,this.renderer.shadowMap.autoUpdate=n>1,this.scene.traverse(h=>{if(h instanceof Pt)for(const u of Array.isArray(h.material)?h.material:[h.material])u.needsUpdate=!0}),(a=this.composer)==null||a.dispose(),this.composer=void 0,this.stage.gain=n>0?1:.12,n>0)){const h=new gn(4,4,{type:pn,samples:n>1||!St?4:2}),u=this.composer=new p1(this.renderer,h),d=new Nu(this.hand,this.eyeCam);d.clear=!1,d.clearDepth=!0,this.bloom=new or(new Pe(e/2,t/2),.2,.42,1.25),u.addPass(new Nu(this.scene,this.cam)),u.addPass(d),u.addPass(this.bloom),u.addPass(new g1)}(o=this.composer)==null||o.setPixelRatio(this.renderer.getPixelRatio()),(l=this.composer)==null||l.setSize(e,t),(c=this.bloom)==null||c.setSize(e*.6,t*.6)}async warm(){const e=this.stage,t={x:0,y:-40,z:0};e.begin(0),e.field("aim",t,1,"#fff");for(const s of["dome","pipe","ball"])e.shell(s,0,t,1,1,"#fff");for(const s of["ball","beam","ring"])e.glow(s,t,1,1,1,"#fff");for(const s of this.manager.props.keys())this.skills.prop(s,"#fff").position.set(0,-40,0);for(let s=0;s<6;s++)this.pre(s);await new Promise(s=>setTimeout(s,30));const n=[...this.pool.values()];for(const s of n)this.hand.add(s.root);await this.renderer.compileAsync(this.scene,this.cam).catch(()=>{}),await this.renderer.compileAsync(this.hand,this.eyeCam).catch(()=>{});for(const s of n)s.root.removeFromParent();this.handsOf=-1,e.begin(0),e.end()}snap(e){for(const t of e.ps){const n=this.prev.get(t.id);n?n.set(t.x,t.y,t.z):this.prev.set(t.id,new I(t.x,t.y,t.z))}}light(e,t,n,s){const r=this.lamps.reduce((a,o)=>a.t<o.t?a:o);r.l.position.set(e.x,e.y,e.z),r.l.color.set(t),r.p=n,r.t=r.d=s}pre(e){if(!this.pool.has(e)){const t=this.manager.hands(e);this.pool.set(e,t)}return this.pool.get(e)}fpWorld(e){const t=this.hands.at(e);return this.cam.updateMatrixWorld(),this.cam.localToWorld(t.multiplyScalar(.9))}muzzle(e,t){var n;return e===t&&this.fpv&&this.hands?this.fpWorld("FP_Muzzle"):((n=this.actors.get(e.id*20+e.a))==null?void 0:n.at("Muzzle_Socket"))??new I(e.x,e.y+1.3,e.z)}muzzleFlash(e,t=1){var o;const n=this.fpv&&e.id===this.meId,s=n?this.fpWorld("FP_Muzzle"):(o=this.actors.get(e.id*20+e.a))==null?void 0:o.at("Muzzle_Socket");if(!s)return;const r=Be[e.a].color,a=Et(e.yaw,e.pitch);this.skills.burst(s,r,(e.a===5?4:10)*t,5*t,2,.045*t,new I(a.x,a.y,a.z)),e.a!==5&&(this.light(s,r,9*t,.12),this.fb.shock(s.clone(),r,.35*t,.12))}draw(e,t,n,s,r=!1,a=1){var m;this.frame++,this.time+=s,this.meId=t;const o=e.ps[t],l=this.fb,c=this.stage,h=l.stop>0?.04:1,u=s*h,d=o.dead?void 0:o,p=o.dead?e.ps.find(f=>f.team===o.team&&!f.dead&&f!==o):void 0;this.lastDead=o.dead?this.lastDead+s:0;const _=d??(this.lastDead>1.6&&p?p:o);this.fpv=!r&&!!d,this.yaw=d?n.yaw:_.yaw,c.begin(s),this.skills.dt=s,r?l.tick(s):l.run(e,t,s);for(const f of this.actors.values())f.root.visible=!1;const y=f=>{const x=this.prev.get(f.id);return x&&rt(f,x)<2&&e.phase==="play"?new I(x.x+(f.x-x.x)*a,x.y+(f.y-x.y)*a,x.z+(f.z-x.z)*a):new I(f.x,f.y,f.z)};for(const f of e.ps){if(r&&f!==o)continue;const x=f.id*20+f.a;let E=this.actors.get(x);E||(E=this.manager.actor(f.a),this.scene.add(E.root),this.actors.set(x,E)),E.root.visible=!(f===o&&this.fpv),E.rimColor.set(r?Be[f.a].color:f.team===o.team?"#38f0d0":"#ff2740"),E.rimPower.value=r?.8:f.team===o.team?.45:.8;const b=f===o&&d?n.yaw:f.yaw,v=Math.sin(b),M=Math.cos(b),g=f.vx*v-f.vz*M,S=f.vx*M+f.vz*v;if(r){E.root.position.set(0,0,19),E.root.rotation.y=.32+Math.sin(this.time*.4)*.12,E.update(s,0,0,!0,0,!1);continue}if(E.root.position.copy(y(f)),E.root.rotation.y=Math.PI-b,f.dead)E.shot!=="Death"&&E.play("Death",!0),E.time>2.6&&(E.root.position.y-=(E.time-2.6)*.7);else if(E.shot==="Death"){E.shot="";for(const A of Object.values(E.clips))A.low.setEffectiveWeight(0),A.up.setEffectiveWeight(0)}const R=e.phase==="play"&&!f.dead;if(R&&!f.ground&&f.vy>5&&E.air<.1&&!E.shot&&E.play("Jump_Start"),R&&f.ground&&E.air>.75&&!E.shot&&E.play("Land"),E.update(u,R?g:0,R?S:0,f.ground,f.pitch,!!f.dead),f.a<2&&!(f===o&&this.fpv)){let A=this.ribbons.get(f.id);A||(A=new Gu(.2),this.scene.add(A.mesh),this.ribbons.set(f.id,A)),A.color.set(f.team===o.team?Be[f.a].color:E.shot==="Attack_3"&&f.a===1?He.danger:He.parry),this.slash(A,E.shot,E.time,f.a,u,()=>[E.at("Weapon_Base"),E.at("Weapon_Tip")])}if(!f.dead){const A=E.root.position;if(f.bag){const L=this.skills.prop("P_Loot"+(f.bag>=350?2:f.bag>=200?1:0),He.loot,4);f!==o||!this.fpv?(L.position.set(A.x,A.y+2.35,A.z),L.rotation.y=this.time*2,L.scale.setScalar(.8)):L.visible=!1}(f!==o||!this.fpv)&&(f.t.safe&&c.shell("ball",2,{x:A.x,y:A.y+.95,z:A.z},.75,1.1,"#a8d8ff",.6),f.shield&&c.shell("ball",0,{x:A.x,y:A.y+.95,z:A.z},.8,1.15,He.ally,.9),f.t.block&&c.shell("ball",2,{x:A.x,y:A.y+1.05,z:A.z},.72,.95,He.parry,1.1),f.t.buff&&this.frame%4===0&&this.dust.add({x:A.x+(Math.random()-.5),y:A.y+.2,z:A.z+(Math.random()-.5)},{x:0,y:1.5,z:0},new we(He.ally),.08,.7),f.bleed&&this.frame%9===0&&this.dust.add({x:A.x,y:A.y+1.1,z:A.z},{x:0,y:-.5,z:0},new we("#ff2747"),.07,.6,.05,5))}}if(r?this.lobbyCam(s,o):d?this.fpCam(e,d,n,s,u,y(d)):this.tpCam(_,y(_),s),!r){this.skills.items(e,_),d&&this.aim(e,d,n),d&&this.guide(e,d,s);for(const f of e.fx){const x=e.ps[f.owner];f.wait>0||(f.kind.startsWith("cast")?this.skills.tell(e,o,f,this.muzzle(x,o)):this.skills.draw(e,o,f,f.speed&&f.time<.14&&!["ram","meteor","reflect","shard","bolt"].includes(f.kind)&&!f.stage?this.muzzle(x,o):void 0))}}for(const f of l.shocks){const x=1-f.t/f.d,E=f.r*(.15+.85*(1-(1-x)**3)),b=c.glow("ring",f.v,E,E,E*(1-x)+.01,f.c,3*(1-x),1-x);f.face?b.quaternion.copy(this.cam.quaternion):b.rotation.x=Math.PI/2}for(const f of((m=c.slots.get("glowring"))==null?void 0:m.list)??[])f.visible&&f.userData.face&&(f.quaternion.copy(this.cam.quaternion),f.userData.face=!1);c.end(),this.dust.update(u);for(const f of this.lamps)f.t=Math.max(0,f.t-s),f.l.intensity=f.p*(f.t/f.d)**1.5;if(this.level>0){const f=84/this.sun.shadow.mapSize.x,x=Math.round(this.cam.position.x/f)*f,E=Math.round(this.cam.position.z/f)*f;this.sun.target.position.set(x,0,E),this.sun.position.set(x+zs.x*80,zs.y*80,E+zs.z*80),this.level===1&&this.frame%(St?3:2)===0&&(this.renderer.shadowMap.needsUpdate=!0)}this.hand.visible=this.fpv,this.composer?(this.composer.passes[1].enabled=this.fpv,this.composer.render(s)):(this.renderer.clear(),this.renderer.render(this.scene,this.cam),this.fpv&&(this.renderer.clearDepth(),this.renderer.render(this.hand,this.eyeCam))),this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0),DS(this.ctx,this,e,o,_,r)}slash(e,t,n,s,r,a){const o=Number(t.slice(-1))-1,l=t.startsWith("Attack")?cn[s].chain[Math.min(o,2)].wind:0,c=Be[s].skills.R.wind;if(t.startsWith("Attack")?n>l*.45&&n<l+.16:t==="Ult_Cast"?n>c-.1&&n<c+.14||s===0&&n>c+.17&&n<c+.36:t==="Skill_Q"?s===0&&n>.3&&n<.54:t==="Skill_E"?s===0&&n>.27&&n<.5:!1){const[u,d]=a();e.update(r,u,d)}else e.update(r)}fpCam(e,t,n,s,r,a){var v;this.handsOf!==t.a&&((v=this.hands)==null||v.root.removeFromParent(),this.hands=this.pre(t.a),this.hand.add(this.hands.root),this.handsOf=t.a,this.kin.reset(t),this.ribbon.pts=[]);const o=this.kin,l=this.hands,c=e.phase==="play",h=c&&Math.hypot(t.vx,t.vz)>3&&pf(t,{x:t.vx/7,z:t.vz/7,yaw:n.yaw});Math.abs(o.y-t.y)>6&&o.reset(t),o.update(c?t:{...t,vx:0,vz:0},n.yaw,n.pitch,s,h);const u=this.cam,d=n.yaw,p=o.cam;u.position.set(a.x+Math.cos(d)*p.x,(t.ground?o.y:a.y)+1.55+p.y,a.z+Math.sin(d)*p.x),u.rotation.set(n.pitch+p.pitch,-d+p.yaw,p.roll,"YXZ");const _=Math.max(66,Math.min(82,2*Math.atan(Math.tan(94*Math.PI/360)/u.aspect)*180/Math.PI)),y=_+p.fov;Math.abs(u.fov-y)>.02&&(u.fov=y,u.updateProjectionMatrix()),l.update(r,h&&o.bob>.4);const m=l.root,f=l.sprint,x=o.stride*Math.PI;m.position.set(o.hand.x+f*Math.cos(x)*.03,o.hand.y-f*Math.abs(Math.sin(x))*.035,o.hand.z),m.rotation.set(o.hand.rx+f*Math.sin(x*2)*.03,o.hand.ry+f*Math.cos(x)*.05,o.hand.rz,"YXZ"),m.updateMatrixWorld(!0);const E=wi(t),b=Js(E,zs,70,e.fx).hit?.16:1;if(this.shade=An(this.shade,b,7,s),this.vmSun.intensity=.7+2.3*this.shade,this.vmSky.intensity=1.7+.5*this.shade,this.vmSun.position.copy(zs).applyQuaternion(u.quaternion.clone().invert()),t.a<2?(this.ribbon.color.set(Be[t.a].color),this.slash(this.ribbon,l.shot,l.time,t.a,r,()=>[l.at("FP_Weapon_Base"),l.at("FP_Weapon_Tip")])):this.ribbon.update(s),["Skill_Q","Skill_E","Ult_Cast"].includes(l.shot)&&l.time<.8&&this.frame%2===0)for(const M of["FP_LeftHand_VFX","FP_Weapon_Tip"]){const g=this.fpWorld(M);this.dust.add({x:g.x+(Math.random()-.5)*.12,y:g.y+(Math.random()-.5)*.12,z:g.z+(Math.random()-.5)*.12},{x:t.vx,y:.5+t.vy*.5,z:t.vz},new we(Be[t.a].color),.03,.25)}}tpCam(e,t,n){const s=Et(e.yaw),r={x:t.x,y:t.y+1.75,z:t.z},a=new I(-s.x*3.6+Math.cos(e.yaw)*.7,1.05,-s.z*3.6+Math.sin(e.yaw)*.7),o=a.length();a.normalize();const l=Math.max(.4,Js(r,a,o).t-.25),c=new I(r.x+a.x*l,r.y+a.y*l,r.z+a.z*l);this.cam.position.lerp(c,1-Math.exp(-9*n)),this.cam.position.distanceTo(c)>8&&this.cam.position.copy(c),this.cam.lookAt(t.x+s.x*3,t.y+1.1,t.z+s.z*3),this.cam.fov!==62&&(this.cam.fov=62,this.cam.updateProjectionMatrix())}lobbyCam(e,t){const n=this.cam,s=this.preview;this.preview=Math.max(0,this.preview-e);const r=this.actors.get(t.id*20+t.a);this.preview&&!s&&(r==null||r.play("Ult_Cast"));const a=this.preview?Math.sin(Math.min(1,(2.4-this.preview)/.5)*Math.PI*.5)*Math.min(1,this.preview/.4):0,o=n.aspect>1.2;if(n.position.set(1-a*.5+Math.sin(this.time*.22)*.12,1.42-a*.35,22.9-a*.75),n.lookAt((o?-1.35:0)*(1-a*.4),1.05+(o?0:-.55),19),n.fov!==42&&(n.fov=42,n.updateProjectionMatrix()),r&&this.preview&&r.shot==="Ult_Cast"){const l=r.at("Weapon_Tip");for(let c=0;c<2;c++)this.dust.add(l,{x:Math.random()-.5,y:Math.random(),z:Math.random()-.5},new we(Be[t.a].color),.07,.5)}}aim(e,t,n){const s=n.aim;if(!s||s==="取消")return;const r=t.a+s,a=this.stage,o=!t.cd[s]&&!t.t.mute,l=o?Be[t.a].color:"#8a8f98",c=o?1.2:.6;if(r in ms){const h=yf(t,r,e.fx,n.yaw,n.pitch),u=this.fpWorld("FP_LeftHand_VFX"),d=14,p=u.distanceTo(new I(h.x,h.y,h.z));a.field("aim",h,Zs[r],l,c);const _=ms[r];a.field("bell",{x:t.x,y:t.y,z:t.z},_,l,.16),a.glow("beam",{x:h.x,y:h.y+1.2,z:h.z},.03,.03,2.4,l,2,.8).rotation.x=Math.PI/2;for(let y=1;y<d;y++){const m=(y+this.time*2%1)/d;if(m>.98)continue;const f=u.clone().lerp(new I(h.x,h.y,h.z),m);f.y+=Math.sin(m*Math.PI)*p*.13,a.glow("ball",f,.035,.035,.035,l,2.6,.9)}}else if(r==="1E"||r==="3E"){const h=r==="1E"?2.1:.95,u=Et(n.yaw);a.field("lane",{x:t.x+u.x*8,y:t.y,z:t.z+u.z*8},h,l,c,1,n.yaw,8)}else if(r==="1R"){const h=Et(n.yaw);for(const u of[4.6,-4.6])a.field("aim",{x:t.x+h.x*u,y:qi(t.x+h.x*u,t.z+h.z*u,t.y+.3),z:t.z+h.z*u},4.7,l,c)}else if(r in Zs)a.field("aim",t,Zs[r],l,c);else{const h=Et(n.yaw,n.pitch),u=wi(t),d=Js(u,h,60,e.fx),p={x:u.x+h.x*d.t,y:u.y+h.y*d.t,z:u.z+h.z*d.t};a.glow("ring",p,.5,.5,.5,l,2.4).lookAt(p.x+d.n.x,p.y+d.n.y,p.z+d.n.z)}}guide(e,t,n){if((this.routeT-=n)<=0){this.routeT=.35;const r=Nh(e,t);this.route=rt(t,r.v)<5?[]:vf(t,r.v,16).map((a,o,l)=>({v:new I(a.x,a.y,a.z),y:Math.atan2((l[o+1]??r.v).x-a.x,a.z-(l[o+1]??r.v).z)}))}const s=t.bag?He.loot:t.team===e.attack?"#ffdf9a":"#8fe9ff";this.route.forEach((r,a)=>{if(a%2&&a>1){const o=(this.time*1.6-a*.16)%1,l=this.stage.field("lane",r.v,.16,s,.55*(1-a/18)*(.4+.6*(o<0?o+1:o)),-1,r.y,.42);l.position.y+=.02}})}}const ve=i=>document.getElementById(i),Bc=new Map;function Bs(i,e){Bc.get(i)!==e&&(Bc.set(i,e),ve(i).innerHTML=e)}const qu=["Q","E","R","B","D"],OS={Q:"Q",E:"E",R:"R",B:"右鍵",D:"Shift"};let Bl=0,Ka=0,Za=0,Ja="",Yu,Hs=[],Hl=0,Ku=-1,Gl="";const kS=i=>ve(i).animate([{transform:"translateX(-50%) scale(1.12)"},{transform:"translateX(-50%) scale(1)"}],{duration:220});function zS(i,e,t){const n=i.ps[e],s=Be[n.a];if(Yu!==i||Ku!==n.a){Yu=i,Ku=n.a,Bl=i.seq,Ka=Za=Hl=0,Hs=[],Ja="",Gl="x",Bc.clear(),ve("guide").innerHTML=qu.map(m=>`<div class="ability" id="key${m}"><b>${OS[m]}</b>${On(m.length===1&&"QER".includes(m)?n.a+m:m)}<em></em></div>`).join("");for(const m of["A","B","D","J","F","Q","E","R"]){const f=document.querySelector(`[data-k=${m}]`);f.innerHTML=On(m==="A"?"A"+n.a:"QER".includes(m)?n.a+m:m)+"<em></em>"}document.documentElement.style.setProperty("--tone",s.color)}const r=n.team===i.attack,a=performance.now(),o=i.phase==="prep",l=i.phase==="play",c=i.reach(n),h=l&&!!c&&rt(c,n)<i.r.pickup,u=Math.max(0,Math.ceil(i.time));Bs("score",`<strong>${i.scores[n.team]}</strong><div><time class="${l&&u<=10?"urgent":""}">${Math.floor(u/60)}:${String(u%60).padStart(2,"0")}</time><span class="${r?"atk":"def"}">${r?"奪寶":"防守"}　${i.leg+1}/${i.r.rounds*2}</span></div><strong class="foe">${i.scores[1-n.team]}</strong>`),Ja!==i.scores.join()&&(Ja&&kS("score"),Ja=i.scores.join());for(const m of i.events){if(m.seq<=Bl)continue;Bl=m.seq;const f=i.ps[m.id],x=Be[f.a].name,E=f.team!==n.team;m.kind==="kill"&&(a>Za&&(Hs=[]),Hs.unshift(`<div><span class="${E?"foe":""}">${x}</span><i>${Mp(f,m.source)}</i><span class="${E?"":"foe"}">${Be[i.ps[m.target].a].name}</span></div>`),Hs=Hs.slice(0,3),Za=a+4200);let b="",v=1;m.kind==="bank"?(b=E?`敵方交付 +${m.n}`:`${m.id===e?"":x+" "}交付 +${m.n}`,v=3):m.kind==="rare"||m.kind==="loot"?(b=f.team!==i.attack?"":E?`${x} 攜寶逃離`:"",v=2):m.kind==="rotate"&&l&&(b="撤離點轉移",v=1),b&&(v>=Hl||a>Ka)&&(Hl=v,Ka=a+1700,Bs("notice",`<span class="${E?"foe":""}">${b}</span>`))}ve("notice").hidden=a>Ka||!!n.dead,Bs("feed",a<Za?Hs.join(""):"");const d=Nh(i,n),p=n.t.mute?"沉默":n.t.air?"擊飛":n.t.jam?"引力干擾":"",_=o?r?"奪取寶物，送進金色撤離點":"擋下攜寶者，直到時間結束":l?n.dead?n.dead<0?"本局陣亡　觀戰中":"重返戰場 "+Math.ceil(n.dead):p||(n.bar&&!i.inExit(n)?"回到金圈內":t.aim&&!St?"放開施放　右鍵取消":h&&!i.r.quick?(r?"拾取寶物":"回收掉落")+(St?"":"　F"):i.tick%600<0?d.name:""):"攻守互換";Bs("status",_),ve("status").hidden=!_||!ve("notice").hidden,Bs("recap",n.dead?x1(i,n):""),Bs("health",`<div class="who">${s.name}<span>${n.t.safe?"出生保護":n.t.counter?"反擊就緒":n.t.charge?"過載":n.bleed?"流血 "+n.bleed:""}</span></div><div class="hp"><strong>${Math.ceil(n.hp)}</strong><div><i style="width:${100*n.hp/n.max}%"></i><u style="width:${Math.min(100,100*n.shield/n.max)}%"></u></div></div><div class="bag">${n.bag?`<b>${On("F")}${n.bag}</b>`:""}<span>${n.gold} G</span>${n.mods.map(m=>`<s title="${cs[m].name}">${On(cs[m].icon)}</s>`).join("")}</div>`),ve("health").classList.toggle("low",n.hp<n.max*.3);const y=o?n.offer.join()+n.free+n.gold+n.mods.length:"";y!==Gl&&(Gl=y,ve("draft").hidden=!o,o&&(ve("draft").innerHTML=`<h3>戰術改裝<small>${n.free?"免費挑選一件":n.gold>=i.r.extra?`再加一件 ${i.r.extra} G`:"整備完成"}</small></h3><div>${n.offer.map((m,f)=>m<0?'<button disabled class="done">已裝備</button>':`<button data-pick="${f}" ${n.free||n.gold>=i.r.extra&&n.mods.length<i.r.maxMods?"":"disabled"}>${St?"":`<kbd>${f+1}</kbd>`}${On(cs[m].icon)}<b>${cs[m].name}</b><span>${cs[m].text}</span></button>`).join("")}</div>`,ve("draft").querySelectorAll("[data-pick]").forEach(m=>m.onclick=()=>{t.buy=+m.dataset.pick,_n("pick")}))),document.body.classList.toggle("prep",o),ve("go").hidden=!o||!ve("go").dataset.solo;for(const m of qu){const f=St?document.querySelector(`[data-k=${m}]`):ve("key"+m),x=n.cd[m],E=m==="B"?i.r.blockCD:m==="D"?i.r.dodgeCD:s.skills[m].cd,b=x?x<1?x.toFixed(1):String(Math.ceil(x)):"";f.dataset.v!==b&&(!b&&f.dataset.v&&(f.animate([{boxShadow:`0 0 0 3px ${s.color}`},{boxShadow:"0 0 0 14px transparent"}],{duration:420}),"QER".includes(m)&&l&&_n("ready",m==="R"?1:.6)),f.dataset.v=b,f.classList.toggle("cool",!!x),f.querySelector("em").textContent=b),f.style.setProperty("--cd",String(1-Math.min(1,x/E))),f.classList.toggle("armed",t.aim===m),f.classList.toggle("lock",!!n.t.mute)}ve("cancel").hidden=!(St&&t.aim),ve("help").hidden=St||!!document.pointerLockElement||!!n.dead||!t.active,document.querySelector("[data-k=F]").hidden=!h||i.r.quick||!!n.dead}function wp(i,e){return sf(i,e,!1)}St&&document.body.classList.add("touch");const kh=document.createElement("div");kh.style.cssText="position:fixed;visibility:hidden;padding-left:env(safe-area-inset-left,0px)";document.body.append(kh);const Ap=()=>document.documentElement.style.setProperty("--safe-l",getComputedStyle(kh).paddingLeft);Ap();addEventListener("resize",Ap);const zh=ve("world"),Wt=ve("panel"),En={...cr};let di=Number(localStorage.yhHero??0)%6||0,Ke=new ca({...cr,bots:0,size:1},[di]),dn=0,Rn=!0,Kt="",ln,bs=!1,Nr="",Ws=0,Hc=performance.now(),Ur=!1,Vl=0,Wl=Hc,Zu=0;if(!document.createElement("canvas").getContext("webgl2"))throw ve("loading").textContent="這個瀏覽器無法顯示 3D。請開啟硬體加速，或改用新版 Chrome、Safari、Edge。",new Error("WebGL2 unavailable");const bt=new FS(zh,ve("overlay")),Ct=new LS(zh,Yo),Ju=new Map,BS=["maps/urban_arena","props/props",...[0,1,2,3,4,5].flatMap(i=>["agents/"+i,`agents/${i}_fp`])];for(const i of["solo","net","preview"])ve(i).disabled=!0;let HS=0;Promise.allSettled(BS.map(i=>bt.manager.get(i).finally(()=>{document.querySelector("progress").value=++HS}))).then(async()=>{ve("loading").textContent="編譯特效",await bt.warm();for(const i of["solo","net","preview"])ve(i).disabled=!1;ve("boot").style.opacity="0",setTimeout(()=>ve("boot").hidden=!0,420),bt.manager.missing.length&&(ve("hint").textContent="缺少資產："+bt.manager.missing.join("、")+"，以洋紅線框標示。")});addEventListener("pointerdown",()=>{try{ua()}catch{}});document.addEventListener("click",i=>{var e,t;(t=(e=i.target)==null?void 0:e.closest)!=null&&t.call(e,"button")&&_n("ui",.6)});const GS=["三段連斬疊加流血，鎖定殘血目標一口氣收割。","全場最厚的盾。第三擊與山崩無法格擋，專門破陣。","遠距重弩一箭定生死，爆頭加成最高。適合佔高台架點。","擲出帶弧度的熔岩巨礫，用岩牆改變地形。","鐘波逼退敵人，鎖鏈與黑洞控制撤離點。","高速光輪持續輸出，王旗與聖域守住隊友。"],VS=[["十字鞭斬，引爆流血並回血","牆面彈射的旋環，越彈越痛","兩道巨型月牙劍氣"],["環身劍陣，反射所有飛行物","推倒一路敵人與岩牆","前後墜落巨劍，擊飛敵人"],["架設自動弩塔","投擲延時爆桶","三連貫穿巨矢"],["隆起岩牆阻擋去路與視線","沿地形滾動的火球，留下火徑","萬釘反覆穿刺地面"],["鎖鏈天網拉住區域內敵人","三響鐘波，末響沉默","持續吸引後內爆"],["隨身王旗，治療並強化隊友","聖域緩速並推開入侵者","吸收傷害後一次返還"]];function Rp(i){di=i,localStorage.yhHero=i,bt.preview=0,Ke=new ca({...En,bots:0,size:1},[i]);const e=Be[i];bt.pre(i),ve("heroes").innerHTML=Be.slice(0,6).map(t=>`<button style="--c:${t.color}" class="${i===t.id?"active":""}" aria-pressed="${i===t.id}">${On("A"+t.id)}${t.name}<small>${t.role}</small></button>`).join(""),[...ve("heroes").children].forEach((t,n)=>t.onclick=()=>Rp(n)),document.documentElement.style.setProperty("--tone",e.color),ve("title").innerHTML=`${e.name}<span>${e.weapon}　${e.hp} 生命</span>`,ve("info").textContent=GS[i],ve("kit").innerHTML=["Q","E","R"].map((t,n)=>`<li>${On(i+t)}<b>${t}</b><div>${e.skills[t].name}<span>${VS[i][n]}</span></div></li>`).join("")}Rp(di);ve("preview").onclick=()=>{ua(),Rn&&(bt.preview=2.4,_n("ult_"+di),setTimeout(()=>Rn&&_n(`cast_${di}R`),Be[di].skills.R.wind*1e3))};const Io=ve("size"),Do=ve("mode"),Cp=ve("ai"),Cn=Kp();let ls=-1;const ho={rounds:3,duration:120,prep:8,respawn:4,gold:200,quick:!0,...(()=>{try{return JSON.parse(localStorage.yhCustom??"{}")}catch{return{}}})()};function qo(){const i=Do.value,e=+Io.value;Object.assign(En,cr,i==="quick"?qp:i==="custom"?ho:{},{std:i!=="custom",size:e,bots:e*2-1,ai:+Cp.value}),ve("hint").textContent=`${En.rounds*2} 局，每局 ${En.duration} 秒，最長約 ${Math.ceil(En.rounds*2*(En.duration+En.prep+En.break)/60)} 分鐘。${Gr[En.ai].note}。${En.std?"":"自訂賽制不計積分。"}`}Do.onchange=()=>{Do.value==="classic"&&+Io.value<3&&(Io.value="3"),qo()};Io.onchange=Cp.onchange=qo;qo();function Pp(){const i=[["duration","每局時間",30,600,10,n=>n<60?n+" 秒":mo(n)],["rounds","回合數",1,15,1,n=>`${n} 回合（${n*2} 局）`],["prep","備戰時間",3,60,1,n=>n+" 秒"],["respawn","復活時間",1,30,1,n=>n+" 秒"],["gold","起始金幣",0,2e3,50,n=>n+" G"]],e={...ho};Bi("custom","時間與回合",i.map(([n,s,r,a,o,l])=>`<label>${s}<output id="o${n}">${l(+e[n])}</output><input type="range" id="c${n}" min="${r}" max="${a}" step="${o}" value="${+e[n]}"></label>`).join("")+`<label>攻方陣亡<select id="cquick"><option value="1">可復活</option><option value="0" ${e.quick?"":"selected"}>每局一條命</option></select></label><p id="len"></p><button class="primary" id="use">套用自訂</button>`);const t=()=>ve("len").textContent=`一回合是雙方各攻守一次。全場最長約 ${Math.ceil(e.rounds*2*(e.duration+e.prep+4)/60)} 分鐘。`;t();for(const[n,,,,,s]of i)ve("c"+n).oninput=r=>{Object.assign(e,{[n]:+r.target.value}),ve("o"+n).textContent=s(+e[n]),t()};ve("cquick").onchange=n=>e.quick=n.target.value==="1",ve("use").onclick=()=>{Object.assign(ho,e),localStorage.yhCustom=JSON.stringify(ho),Do.value="custom",qo(),lr()}}ve("custom").onclick=Pp;function WS(i=0){Bi("career","生涯",gm(Cn,i)),Wt.classList.add("large"),_m(Wt,Cn,Lp,i)}ve("career").onclick=()=>WS();function Lp(i){ua();const e=Xr[i],t=Array.from({length:e.size*2},(n,s)=>{var r,a;return s===0?di:(s%2?(r=e.foes)==null?void 0:r[(s-1)/2]:(a=e.allies)==null?void 0:a[s/2-1])??-1});Ko(new ca({...im(e),seed:Math.floor(Math.random()*1e6)},t,1),void 0,i)}function Ip(){var i,e;if(!St&&!document.pointerLockElement)try{(e=(i=zh.requestPointerLock())==null?void 0:i.catch)==null||e.call(i,()=>{})}catch{}}function lr(){Wt.close();const i=Kt;Kt="",Ct.active=!Rn&&!bs,Ct.reset(),Ct.active&&i!=="Tab"&&Ip()}Wt.oncancel=i=>{i.preventDefault(),!bs&&Kt!=="waiting"&&lr()};function Bi(i,e,t,n=!0){var s;Kt=i,Ct.reset(),Ct.active=!1,(s=document.exitPointerLock)==null||s.call(document),Wt.classList.remove("large"),Wt.scrollTop=0,Wt.innerHTML=`<h2>${e}</h2>${t}${n?'<button id="close">返回</button>':""}`,n&&(ve("close").onclick=lr),Wt.open||Wt.showModal()}const Ks='<button onclick="location.reload()">回到大廳</button>';function Dp(i,e,t=""){Bi(i,e,`<label>畫質<select id="sq">${["流暢","均衡","精緻"].map((s,r)=>`<option value="${r}" ${Tp()===r?"selected":""}>${s}</option>`).join("")}</select></label><label>視角靈敏度<input id="ss" type="range" min="0.3" max="2.5" step="0.05" value="${Ct.sens}"></label><label>鏡頭晃動<input id="sm" type="range" min="0" max="1.2" step="0.1" value="${bt.kin.amount}"></label>${St?`<label>輔助瞄準<select id="sa"><option value="1">開啟</option><option value="0" ${Ct.assist?"":"selected"}>關閉</option></select></label>`:""}
<dl>${St?"<dt>左側</dt><dd>拖曳移動，推到底收武衝刺</dd><dt>右側</dt><dd>拖曳轉向；按住技能可拖曳瞄準，移到取消圈放棄</dd>":"<dt>WASD　滑鼠</dt><dd>移動與瞄準，反向鍵急停</dd><dt>左鍵　右鍵</dt><dd>普攻　格擋金光攻擊</dd><dt>空白　Shift</dt><dd>跳躍　閃避</dd><dt>Q　E　R</dt><dd>按住預覽落點，放開施放，右鍵取消</dd><dt>F　Tab</dt><dd>拾取　戰況</dd>"}</dl><button id="fps">${Ur?"隱藏":"顯示"}幀率</button><button id="snd">音效開關</button>${t}`),ve("sq").onchange=s=>{localStorage.yhQuality=s.target.value,bt.resize()},ve("ss").oninput=s=>localStorage.yhSens=Ct.sens=+s.target.value,ve("sm").oninput=s=>localStorage.yhMotion=bt.kin.amount=+s.target.value,St&&(ve("sa").onchange=s=>{Ct.assist=s.target.value==="1",localStorage.yhAssist=Ct.assist?"1":"0"}),ve("fps").onclick=()=>{Ur=!Ur,ve("perf").textContent="",ve("fps").textContent=(Ur?"隱藏":"顯示")+"幀率"},ve("snd").onclick=()=>ve("snd").textContent=gS()?"開啟音效":"關閉音效"}function Yo(i,e=!0){if(!(bs||Kt==="waiting")){if(i==="Tab"){if(Rn)return;e&&!Kt?(Kt="Tab",Wt.classList.add("large"),Wt.innerHTML=wp(Ke,dn),Wt.show()):Kt==="Tab"&&(!e||St)&&lr();return}if(Kt===i||Kt&&i==="Escape")return lr();i==="F3"?Rn&&Pp():i==="Escape"&&!Rn&&Dp(i,ln?"選單":"暫停",Ks)}}ve("options").onclick=()=>Dp("options","設定");Wt.addEventListener("click",()=>{Kt==="Tab"&&lr()});ve("board").onclick=()=>Yo("Tab",Kt!=="Tab");ve("menu").onclick=()=>Yo("Escape");document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&Ct.active&&!Kt&&!bs&&!St&&Yo("Escape")});addEventListener("keydown",i=>{const e=["Digit1","Digit2","Digit3"].indexOf(i.code);e>=0&&!Rn&&Ke.phase==="prep"&&Ke.ps[dn].offer[e]>=0&&(Ct.buy=e,_n("pick"))});ve("go").onclick=()=>{!ln&&Ke.phase==="prep"&&(Ke.time=0)};function Ko(i,e,t=-1){ls=t,bt.preview=0,Ke=i,ln=e,Nr="",bs=!1,Ws=0,bt.fb.reset(),bt.fb.seq=Ke.seq,bt.prev.clear(),ve("go").dataset.solo=e?"":"yes",dn=(e==null?void 0:e.id)??0,Rn=!1,document.body.classList.add("playing"),ve("lobby").hidden=!0,ve("hud").hidden=!1,Kt="",Wt.open&&Wt.close(),Ct.active=!0,Ct.reset(),Np(),Ip()}function Np(){const i=Ke.ps[dn];Ct.yaw=i.team?Math.PI:0,Ct.pitch=0,bt.kin.reset(i)}ve("solo").onclick=()=>{var i,e;ua(),St&&((e=(i=document.documentElement).requestFullscreen)==null||e.call(i).then(()=>{var t,n;return(n=(t=screen.orientation).lock)==null?void 0:n.call(t,"landscape")}).catch(()=>{})),Ko(new ca({...En,seed:Math.floor(Math.random()*1e6)},[di]))};ve("net").onclick=()=>{Bi("net","多人房",'<p>留空建立新房，或輸入七碼房號加入。</p><input placeholder="房號" aria-label="房號" maxlength="7" id="code"><button id="connect" class="primary">連線</button>'),ve("connect").onclick=async()=>{ua();try{const i=await fetch("./firebase.json",{cache:"no-store"}).then(n=>n.json());if(!i.databaseURL||!i.apiKey||!i.projectId)throw Error("多人房設定載入失敗");const e=ve("code").value.trim().toUpperCase();Bi("waiting","連線中",Ks,!1);const{connect:t}=await uo(async()=>{const{connect:n}=await import("./room-ByAdqoqm.js");return{connect:n}},__vite__mapDeps([0,1]),import.meta.url);await t(i,e,di,{...En},(n,s,r)=>{Bi("waiting",n,s?'<p>空位由 AI 補上。</p><button id="launch" class="primary">開始對戰</button>'+Ks:"<p>等待房主開始。</p>"+Ks,!1),s&&(ve("launch").onclick=r)},n=>Ko(n.game,n),{name:Cn.name,rating:Cn.rating})}catch(i){Bi("error","連線失敗",'<p id="err"></p>'+Ks);const e=String(i);ve("err").textContent=/admin-restricted-operation|ADMIN_ONLY_OPERATION|operation-not-allowed|configuration-not-found/.test(e)?"Firebase 尚未開放匿名登入。":/permission.denied/i.test(e)?"資料庫未授權此房間，請檢查 rooms 規則。":e.replace(/^Error: /,"")}}};function XS(i){const e=Ke.ps[dn],t=bt.kin;bt.fpv&&t.landed&&Hr("land",.4+t.landed*.9),bt.fpv&&t.step!==Zu&&(Zu=t.step,e.ground&&!e.dead&&Hr("step_"+fd(e.x,e.z,e.y),.55));for(const n of Ke.ps){if(n===e||n.dead||!n.ground)continue;const s=Math.hypot(n.vx,n.vz);if(s<3)continue;const r=(Ju.get(n.id)??0)+s*i/1.67;if(Ju.set(n.id,r%1),r>=1){const a=Tt(e,n);a<26&&Hr("step_"+fd(n.x,n.z,n.y),(1-a/26)**1.6*(n.team===e.team?.4:1),Math.sin(ci(Bt(e,n)-bt.yaw)),a)}}}async function $S(i){const e=t=>{const n=document.getElementById("sync");n&&(n.textContent=t)};if(!(!Ke.r.std&&!Cn.name))try{const t=await uo(()=>import("./cloud-KMYtKizx.js").then(r=>r.e),[],import.meta.url),n=await t.online(),s=[];Ke.r.std&&i&&s.push(t.countHeroes(Ke,n)),Cn.name&&s.push(t.publish(Cn,n)),await Promise.all(s),e(Cn.name?"已同步排名":"填寫暱稱可加入排名")}catch(t){const{explain:n}=await uo(async()=>{const{explain:s}=await import("./cloud-KMYtKizx.js").then(r=>r.e);return{explain:s}},[],import.meta.url);e("未同步："+n(t))}}function qS(){bs=!0;const i=Ke.ps[dn].team,e=Ke.scores[i]-Ke.scores[1-i],t=Xr[ls],n=jp(Cn,Ke,dn,{mode:t?"關卡":Ke.r.std?Ke.r.quick?"快速賽":"經典賽":"自訂",ranked:Ke.r.std,online:!!ln,rivals:(ln==null?void 0:ln.rivals)??[]});let s=!1;if(t){const r=nf(t,Ke,dn).stars;Cn.stages[ls]=Math.max(Cn.stages[ls]??0,r),s=r>0&&!!Xr[ls+1]}ju(Cn),Bi("end",`${t?t.name+"　":""}${e===0?"平手":e>0?"勝利":"落敗"}`,`${om(Ke,dn,n,Cn,t)}<div class="foot">${ln?"":`<button class="primary" id="again">${t&&!s?"再試一次":t?"下一關":"再來一場"}</button>`}${Ks}</div>`,!1),Wt.classList.add("large"),of(Wt),ln||(ve("again").onclick=()=>t?Lp(s?ls+1:ls):Ko(new ca({...En,seed:Math.floor(Math.random()*1e6)},[di]))),$S(!ln||ln.host)}function Up(i){requestAnimationFrame(Up);const e=Math.min(.1,(i-Hc)/1e3);Hc=i,Vl++,i-Wl>700&&(Ur&&(ve("perf").textContent=Math.round(1e3*Vl/(i-Wl))+" FPS"),Vl=0,Wl=i);const t=Ke.ps[dn],n=!Rn&&!bs,s=!ln&&(Kt&&Kt!=="Tab"||St&&innerHeight>innerWidth);if(pS(Rn,n&&Ke.phase==="play"?Math.min(1,(Ke.time<25?.6:.15)+(t.bag?.4:0)+(t.t.combat?.25:0)):0),n&&!s){Ws+=e*(!ln&&bt.fb.slow>0?.32:1);const r=1/Ke.r.hz;let a=0;for(;Ws>=r&&Ke.phase!=="end"&&a++<8;){bt.snap(Ke);const o=Ct.read(Ke,dn);ln?ln.step(o):Ke.step({0:o}),Ws-=r}a>=8&&(Ws=0),Kt==="Tab"&&Ke.tick%15===0&&(Wt.innerHTML=wp(Ke,dn)),Nr!==Ke.phase&&(Nr=Ke.phase,Nr==="prep"&&(Np(),Ct.reset(),bt.fb.shocks=[]),Nr==="end"&&qS()),Ke.phase==="play"&&XS(e)}Rn||zS(Ke,dn,Ct),bt.draw(Ke,dn,Ct,s&&!Rn?1e-4:e,Rn,Math.min(1,Ws*Ke.r.hz))}requestAnimationFrame(Up);Object.assign(window,{__yh:{get g(){return Ke},get id(){return dn},ctl:Ct,view:bt}});export{ca as G,ZS as a,fo as b,em as c,Gc as d,KS as h,Im as m,po as o,hd as p,cr as r};
