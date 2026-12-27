const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cloud-Bekew9mI.js","./audit-BrPuJFtJ.js","./audit-CU9NzQbJ.css"])))=>i.map(i=>d[i]);
import{_ as i,e as o}from"./audit-BrPuJFtJ.js";import{auditPage as c}from"./audit-DdRXjB3F.js";const n=document.getElementById("audit"),m=document.querySelector("#raw textarea");c(n,t=>{m.value=t.map(e=>`# ${e.name} ${JSON.stringify(e.rank)}
${e.recs.map(a=>JSON.stringify(a)).join(`
`)}`).join(`
`)}).catch(async t=>{const{explain:e}=await i(async()=>{const{explain:a}=await import("./cloud-Bekew9mI.js").then(r=>r.e);return{explain:a}},__vite__mapDeps([0,1,2]),import.meta.url);n.innerHTML=`<p>${o(e(t))}</p>`});
