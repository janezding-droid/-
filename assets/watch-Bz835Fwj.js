const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cloud-DRQDAt58.js","./audit-CkiWUfUp.js","./audit-BkVyw2em.css","./version-DibR8fun.js"])))=>i.map(i=>d[i]);
import{_ as i,e as o}from"./audit-CkiWUfUp.js";import{auditPage as c}from"./audit-DAihSOhf.js";const n=document.getElementById("audit"),m=document.querySelector("#raw textarea");c(n,a=>{m.value=a.map(t=>`# ${t.name} ${JSON.stringify(t.rank)}
${t.recs.map(e=>JSON.stringify(e)).join(`
`)}`).join(`
`)}).catch(async a=>{const{explain:t}=await i(async()=>{const{explain:e}=await import("./cloud-DRQDAt58.js").then(r=>r.f);return{explain:e}},__vite__mapDeps([0,1,2,3]),import.meta.url);n.innerHTML=`<p>${o(t(a))}</p>`});
