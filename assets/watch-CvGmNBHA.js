const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cloud-VEgIAlAG.js","./audit-D4oboDco.js","./audit-CNL2WKp7.css","./version-DAoyt6dr.js"])))=>i.map(i=>d[i]);
import{_ as i,e as o}from"./audit-D4oboDco.js";import{auditPage as c}from"./audit-CdOVciIP.js";const n=document.getElementById("audit"),m=document.querySelector("#raw textarea");c(n,a=>{m.value=a.map(t=>`# ${t.name} ${JSON.stringify(t.rank)}
${t.recs.map(e=>JSON.stringify(e)).join(`
`)}`).join(`
`)}).catch(async a=>{const{explain:t}=await i(async()=>{const{explain:e}=await import("./cloud-VEgIAlAG.js").then(r=>r.p);return{explain:e}},__vite__mapDeps([0,1,2,3]),import.meta.url);n.innerHTML=`<p>${o(t(a))}</p>`});
