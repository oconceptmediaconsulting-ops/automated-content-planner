const formats=["Educational carousel","Short video","Text post","FAQ","Case example"];
const angles={"Awareness":["Explain a common problem","Share a useful tip","Introduce your approach","Answer a common question","Show a routine process"],"Lead generation":["Describe an audience challenge","Explain a measurable benefit","Offer a useful checklist","Address a buying objection","Invite a discovery conversation"],"Customer retention":["Share onboarding guidance","Suggest a practical habit","Answer a support question","Highlight a product feature","Request feedback"]};
export function plan(brief){
 const {brand,audience,goal,start,weeks,frequency}=brief;
 const date=new Date(start+"T12:00:00Z");
 if(!brand.trim()||!audience.trim()||!angles[goal]||!Number.isFinite(date.getTime())||![1,2,4].includes(weeks)||![2,3,5].includes(frequency))throw Error("Enter a valid brief.");
 const rows=[];for(let w=0;w<weeks;w++)for(let d=0;d<frequency;d++){const n=w*frequency+d,day=new Date(date);day.setUTCDate(day.getUTCDate()+w*7+Math.floor(d*7/frequency));rows.push({id:n+1,date:day.toISOString().slice(0,10),format:formats[n%formats.length],topic:angles[goal][n%5]+" for "+audience+" — "+brand,status:"Draft"})}return rows;
}
export async function generateWithProvider(brief,provider={generate:async b=>plan(b)}){const rows=await provider.generate(brief);if(!Array.isArray(rows)||rows.length!==brief.weeks*brief.frequency||rows.some(r=>!r||typeof r.date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||typeof r.format!=="string"||typeof r.topic!=="string"||r.status!=="Draft"))throw Error("Invalid provider response");return rows}
export function approve(rows,id,status){if(!["Draft","In review","Approved"].includes(status))throw Error("Unknown status");return rows.map(r=>r.id===id?{...r,status}:r)}
const cell=s=>'"'+String(s).replace(/^[\s]*[=+@-]/,"'$&").replaceAll('"','""')+'"';
export function csv(rows){return [["date","format","topic","status"],...rows.filter(r=>r.status==="Approved").map(r=>[r.date,r.format,r.topic,r.status])].map(r=>r.map(cell).join(",")).join("\n")}
