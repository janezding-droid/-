import "./ui/style.css";
import { esc } from "./career/profile";
import { auditPage } from "./ui/audit";
const box = document.getElementById("audit")!, raw = document.querySelector<HTMLTextAreaElement>("#raw textarea")!;
auditPage(box, (men) => { raw.value = men.map((m) => `# ${m.name} ${JSON.stringify(m.rank)}\n${m.recs.map((r) => JSON.stringify(r)).join("\n")}`).join("\n"); }).catch(async (e) => { const { explain } = await import("./net/cloud"); box.innerHTML = `<p>${esc(explain(e))}</p>`; });
