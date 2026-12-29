/* Lab Switcher config — auto detects local preview vs GitHub Pages. */
const LAB_CONFIG={mode:"auto",owner:"richardsyops",hubRepository:"december-projects-hub",pagesRoot:"https://richardsyops.github.io/",localSiblingPath:"../"};
const local=location.protocol==="file:"||["localhost","127.0.0.1"].includes(location.hostname),localMode=LAB_CONFIG.mode==="local"||(LAB_CONFIG.mode==="auto"&&local);
document.querySelectorAll("[data-lab-home]").forEach(a=>a.href=localMode?LAB_CONFIG.localSiblingPath+LAB_CONFIG.hubRepository+"/":LAB_CONFIG.pagesRoot+LAB_CONFIG.hubRepository+"/");

const root=document.documentElement,themeButton=document.querySelector(".theme-toggle");
let theme="light";try{theme=localStorage.getItem("spendwise-theme")||"light"}catch(e){}
root.dataset.theme=theme==="dark"?"dark":"light";
function paintTheme(){const dark=root.dataset.theme==="dark";themeButton.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme");themeButton.innerHTML='<i data-lucide="'+(dark?"sun":"moon")+'"></i>';if(window.lucide)lucide.createIcons()}
themeButton.addEventListener("click",()=>{root.dataset.theme=root.dataset.theme==="light"?"dark":"light";try{localStorage.setItem("spendwise-theme",root.dataset.theme)}catch(e){}paintTheme()});paintTheme();

const STORAGE="spendwise-dashboard-v2",seed={
 transactions:[
  {id:1,name:"Monthly salary",category:"Salary",date:"2026-12-01",type:"income",amount:350000},
  {id:2,name:"Paystack Payout",category:"Freelance",date:"2026-12-03",type:"income",amount:70000},
  {id:3,name:"Shoprite Ikeja",category:"Food",date:"2026-12-04",type:"expense",amount:32500},
  {id:4,name:"Bolt Ride",category:"Transport",date:"2026-12-06",type:"expense",amount:18900},
  {id:5,name:"Airtel Data",category:"Utilities",date:"2026-12-08",type:"expense",amount:12000},
  {id:6,name:"Figma Pro",category:"Subscriptions",date:"2026-12-10",type:"expense",amount:28000},
  {id:7,name:"Chicken Republic",category:"Food",date:"2026-12-11",type:"expense",amount:14500},
  {id:8,name:"Pharmacy",category:"Health",date:"2026-12-12",type:"expense",amount:9000},
  {id:9,name:"Fuel station",category:"Transport",date:"2026-12-13",type:"expense",amount:16500},
  {id:10,name:"IKEDC Prepaid",category:"Utilities",date:"2026-12-14",type:"expense",amount:22000}
 ],
 goals:[
  {id:1,name:"New laptop",saved:180000,target:450000,icon:"laptop"},
  {id:2,name:"Emergency fund",saved:95000,target:200000,icon:"shield-check"},
  {id:3,name:"Learning budget",saved:45000,target:100000,icon:"graduation-cap"}
 ]
};
let state;try{const saved=JSON.parse(localStorage.getItem(STORAGE)||"null");state=saved&&Array.isArray(saved.transactions)&&Array.isArray(saved.goals)?saved:structuredClone(seed)}catch(e){state=structuredClone(seed)}
const money=n=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",minimumFractionDigits:2,maximumFractionDigits:2}).format(n),compact=n=>"₦"+(n>=1000000?(n/1e6).toFixed(1)+"m":n>=1000?(n/1000).toFixed(n>=100000?0:1)+"k":n),sum=type=>state.transactions.filter(x=>x.type===type).reduce((total,x)=>total+Number(x.amount),0);
const spendwiseReportMonth=()=>state.transactions.reduce((latest,item)=>item.date.slice(0,7)>latest?item.date.slice(0,7):latest,"")||new Date().toISOString().slice(0,7);
const spendwiseMonthLabel=month=>new Date(month+"-01T12:00:00").toLocaleDateString("en-NG",{month:"long",year:"numeric"});
const spendwiseMonthTransactions=()=>state.transactions.filter(item=>item.date.slice(0,7)===spendwiseReportMonth());
const BUDGET=250000;
function persist(){try{localStorage.setItem(STORAGE,JSON.stringify(state))}catch(e){toast("Browser storage is unavailable.")}}
const categories={Food:{icon:"utensils",mark:"FO"},Transport:{icon:"car-front",mark:"TR"},Utilities:{icon:"zap",mark:"UT"},Shopping:{icon:"shopping-bag",mark:"SH"},Subscriptions:{icon:"monitor",mark:"FI"},Health:{icon:"heart-pulse",mark:"HE"},Salary:{icon:"wallet",mark:"SA"},Freelance:{icon:"laptop",mark:"PA"},Other:{icon:"circle-dollar-sign",mark:"OT"}};
const GOAL_ICONS=["target","laptop","shield-check","graduation-cap"];
function validDate(value){
 if(typeof value!=="string"||!/^([0-9]{4})-([0-9]{2})-([0-9]{2})$/.test(value))return false;
 const date=new Date(value+"T00:00:00Z");
 return !Number.isNaN(date.getTime())&&date.toISOString().slice(0,10)===value;
}
function validTransaction(item){
 return !!item&&typeof item==="object"&&!Array.isArray(item)&&Number.isSafeInteger(item.id)&&item.id>0&&typeof item.name==="string"&&item.name.trim().length>0&&item.name.length<=120&&Number.isFinite(item.amount)&&item.amount>0&&["income","expense"].includes(item.type)&&Object.prototype.hasOwnProperty.call(categories,item.category)&&validDate(item.date);
}
function validGoal(item){
 return !!item&&typeof item==="object"&&!Array.isArray(item)&&Number.isSafeInteger(item.id)&&item.id>0&&typeof item.name==="string"&&item.name.trim().length>0&&item.name.length<=80&&Number.isFinite(item.target)&&item.target>0&&Number.isFinite(item.saved)&&item.saved>=0&&item.saved<=item.target&&GOAL_ICONS.includes(item.icon);
}
function normalizeState(saved){
 if(!saved||typeof saved!=="object"||Array.isArray(saved))return structuredClone(seed);
 return{
  transactions:Array.isArray(saved.transactions)?saved.transactions.filter(validTransaction).map(item=>({...item})):structuredClone(seed.transactions),
  goals:Array.isArray(saved.goals)?saved.goals.filter(validGoal).map(item=>({...item})):structuredClone(seed.goals)
 };
}
state=normalizeState(state);
persist();
function renderMetrics(){
 const monthRows=spendwiseMonthTransactions(),income=monthRows.filter(x=>x.type==="income").reduce((total,x)=>total+Number(x.amount),0),spent=monthRows.filter(x=>x.type==="expense").reduce((total,x)=>total+Number(x.amount),0),saved=state.goals.reduce((total,g)=>total+Number(g.saved),0),left=Math.max(0,BUDGET-spent),used=Math.min(100,spent/BUDGET*100),balance=income-spent,monthLabel=spendwiseMonthLabel(spendwiseReportMonth());
 const dateContext=document.querySelector(".date-context"),periodSelect=document.querySelector(".period-select");dateContext.lastChild.textContent=" "+monthLabel;periodSelect.firstChild.textContent=monthLabel+" ";document.querySelector("#budget-title").parentElement.querySelector("p").textContent="Spending limit · "+monthLabel;
 document.querySelector("#income").textContent=money(income);document.querySelector("#spent").textContent=money(spent);document.querySelector("#balance").textContent=money(balance);document.querySelector("#saved").textContent=money(saved);
 document.querySelector("#income-count").textContent=state.transactions.filter(x=>x.type==="income").length+" deposits";
 document.querySelector("#budget-left").textContent=compact(left);document.querySelector("#budget-remain").textContent=compact(left);document.querySelector("#budget-spent").textContent=compact(spent);
 document.querySelector("#budget-percent-ring").textContent=Math.round(used)+"%";
 document.querySelector("#budget-ring").style.background="conic-gradient(var(--accent) 0 "+used+"%,var(--surface-soft) "+used+"% 100%)";
 document.querySelector("#budget-ring").setAttribute("aria-label","Monthly budget "+Math.round(used)+" percent used");
 document.querySelector("#budget-bar").style.width=used+"%";
 document.querySelector("#budget-note").textContent=left>0?Math.round(100-used)+"% of your monthly limit remains.": "You have reached your monthly spending limit.";
 document.querySelector("#cashflow-net").textContent="Net "+(balance>=0?"+":"−")+compact(Math.abs(balance));
}
function renderCashflow(){
 const host=document.querySelector("#cashflow-chart");host.replaceChildren();
 const weeks=[{label:"1–7 Dec",start:1,end:7},{label:"8–14 Dec",start:8,end:14},{label:"15–21 Dec",start:15,end:21},{label:"22–31 Dec",start:22,end:31}];
 const values=weeks.map(week=>{const tx=spendwiseMonthTransactions().filter(item=>{const day=Number(item.date.slice(8,10));return day>=week.start&&day<=week.end});return {label:week.label,income:tx.filter(x=>x.type==="income").reduce((s,x)=>s+Number(x.amount),0),expense:tx.filter(x=>x.type==="expense").reduce((s,x)=>s+Number(x.amount),0)}});
 const max=Math.max(1,...values.flatMap(x=>[x.income,x.expense]));
 values.forEach(week=>{
  const column=document.createElement("div");column.className="week-column";
  const pair=document.createElement("div");pair.className="bar-pair";
  [["income",week.income,"Money in"],["expense",week.expense,"Money out"]].forEach(([type,value,label])=>{
   const bar=document.createElement("div");bar.className="bar "+type;bar.style.height=(value?Math.max(4,value/max*100):2)+"%";bar.title=label+": "+money(value);bar.setAttribute("aria-label",label+" "+money(value));pair.append(bar);
  });
  const caption=document.createElement("span");caption.className="week-label";caption.textContent=week.label;column.append(pair,caption);host.append(column);
 });
}
let filter="all";
function renderRows(){
 const query=document.querySelector("#transaction-search").value.trim().toLowerCase(),items=state.transactions.filter(x=>(filter==="all"||x.type===filter)&&(!query||(x.name+" "+x.category).toLowerCase().includes(query))).sort((a,b)=>b.date.localeCompare(a.date)),host=document.querySelector("#rows");host.replaceChildren();
 items.forEach(item=>{
  const row=document.createElement("article");row.className="transaction-row";const category=categories[item.category]||categories.Other;
  const merchant=document.createElement("div");merchant.className="merchant";
  const mark=document.createElement("span");mark.className="merchant-mark";mark.textContent=category.mark;
  const copy=document.createElement("span");copy.className="merchant-copy";const name=document.createElement("b"),meta=document.createElement("small");name.textContent=item.name;meta.textContent=item.category;copy.append(name,meta);merchant.append(mark,copy);
  const date=document.createElement("time");date.className="transaction-date";date.dateTime=item.date;date.textContent=new Date(item.date+"T12:00:00").toLocaleDateString("en-NG",{day:"2-digit",month:"short"});
  const amount=document.createElement("strong");amount.className="transaction-amount "+item.type;amount.textContent=(item.type==="income"?"+":"−")+money(item.amount);
  const remove=document.createElement("button");remove.className="delete";remove.type="button";remove.setAttribute("aria-label","Delete "+item.name);remove.innerHTML='<i data-lucide="trash-2"></i>';
  remove.addEventListener("click",()=>{state.transactions=state.transactions.filter(tx=>tx.id!==item.id);persist();renderAll();toast("Transaction removed.")});
  row.append(merchant,date,amount,remove);host.append(row);
 });
 document.querySelector("#empty-table").hidden=items.length>0;document.querySelector("#row-count").textContent="Showing "+items.length+" of "+state.transactions.length+" transactions";
 if(window.lucide)lucide.createIcons();
}
function renderGoals(){
 const host=document.querySelector("#goal-grid");host.replaceChildren();
 state.goals.forEach(goal=>{
  const pct=Math.min(100,Math.round(Number(goal.saved)/Number(goal.target)*100)),card=document.createElement("article");card.className="pot";
  const top=document.createElement("div");top.className="pot-top";const icon=document.createElement("span");icon.className="pot-icon";icon.innerHTML='<i data-lucide="'+(goal.icon||"target")+'"></i>';
  const name=document.createElement("b");name.className="pot-name";name.textContent=goal.name;
  const remove=document.createElement("button");remove.className="pot-remove";remove.type="button";remove.setAttribute("aria-label","Delete "+goal.name);remove.innerHTML='<i data-lucide="x"></i>';remove.addEventListener("click",()=>{state.goals=state.goals.filter(x=>x.id!==goal.id);persist();renderAll();toast("Savings pot removed.")});
  top.append(icon,name,remove);
  const amounts=document.createElement("div");amounts.className="pot-amounts";const saved=document.createElement("span");saved.textContent=money(goal.saved)+" saved";const target=document.createElement("b");target.textContent=money(goal.target);amounts.append(saved,target);
  const track=document.createElement("div");track.className="pot-progress";const fill=document.createElement("i");fill.style.width=pct+"%";track.append(fill);
  const percent=document.createElement("small");percent.className="pot-percent";percent.textContent=pct+"% of target";
  card.append(top,amounts,track,percent);host.append(card);
 });
 if(window.lucide)lucide.createIcons();
}
function renderAll(){renderMetrics();renderCashflow();renderRows();renderGoals()}
let timer;function toast(message){const el=document.querySelector("#toast");el.textContent=message;el.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>el.classList.remove("show"),2200)}
const tx=document.querySelector("#transaction-modal"),goal=document.querySelector("#goal-modal"),txForm=document.querySelector("#transaction-form"),goalForm=document.querySelector("#goal-form");
document.querySelector("#open-transaction").addEventListener("click",()=>{txForm.reset();txForm.elements.date.value=new Date().toISOString().slice(0,10);tx.showModal()});
document.querySelector("#add-goal").addEventListener("click",()=>goal.showModal());
document.querySelectorAll("[data-close]").forEach(button=>button.addEventListener("click",()=> (button.dataset.close==="transaction"?tx:goal).close()));
txForm.addEventListener("submit",event=>{
 event.preventDefault();
 const form=new FormData(txForm),description=String(form.get("description")||"").trim(),amount=Number(form.get("amount")),type=form.get("type"),category=form.get("category"),date=form.get("date");
 if(!description||description.length>120||!Number.isFinite(amount)||amount<=0||!["income","expense"].includes(type)||!categories[category]||!validDate(date)){
  toast("Enter a description, valid amount, category and date.");
  return;
 }
 state.transactions.push({id:Date.now()+state.transactions.length,name:description,amount,type,category,date});
 persist();renderAll();tx.close();toast("Transaction added.");
});
goalForm.addEventListener("submit",event=>{
 event.preventDefault();
 const form=new FormData(goalForm),name=String(form.get("name")||"").trim(),target=Number(form.get("target")),saved=Number(form.get("saved"));
 if(!name||name.length>80||!Number.isFinite(target)||target<=0||!Number.isFinite(saved)||saved<0||saved>target){
  toast("Enter a valid goal and a saved amount between zero and its target.");
  return;
 }
 state.goals.push({id:Date.now()+state.goals.length,name,target,saved,icon:"target"});
 persist();renderAll();goalForm.reset();goal.close();toast("Savings pot created.");
});
document.querySelectorAll("[data-filter]").forEach(button=>button.addEventListener("click",()=>{filter=button.dataset.filter;document.querySelectorAll("[data-filter]").forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});renderRows()}));
document.querySelector("#transaction-search").addEventListener("input",renderRows);
document.querySelector("#reset").addEventListener("click",()=>{state=structuredClone(seed);persist();filter="all";document.querySelector("#transaction-search").value="";document.querySelectorAll("[data-filter]").forEach(button=>{const active=button.dataset.filter==="all";button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active))});renderAll();toast("Sample data restored.")});
document.querySelectorAll(".sidebar nav a").forEach(link=>link.addEventListener("click",()=>{document.querySelectorAll(".sidebar nav a").forEach(item=>item.classList.toggle("active",item===link))}));
renderAll();if(window.lucide)lucide.createIcons();
