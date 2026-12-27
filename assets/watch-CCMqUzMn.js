const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cloud-CrxfskS6.js","./audit-BeYOSPb5.js","./audit-BVYhlyWP.css","./version-aoCofjAF.js"])))=>i.map(i=>d[i]);
import{_ as i,e as o}from"./audit-BeYOSPb5.js";import{auditPage as c}from"./audit-DPRikKkM.js";const n=document.getElementById("audit"),m=document.querySelector("#raw textarea");c(n,a=>{m.value=a.map(t=>`# ${t.name} ${JSON.stringify(t.rank)}
${t.recs.map(e=>JSON.stringify(e)).join(`
`)}`).join(`
`)}).catch(async a=>{const{explain:t}=await i(async()=>{const{explain:e}=await import("./cloud-CrxfskS6.js").then(r=>r.p);return{explain:e}},__vite__mapDeps([0,1,2,3]),import.meta.url);n.innerHTML=`<p>${o(t(a))}</p>`});
