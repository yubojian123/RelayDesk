function createStudio(){
  "use strict";
  const el=id=>document.getElementById(id);
  const models={claude:"Claude",openai:"GPT / Codex",deepseek:"DeepSeek",gemini:"Gemini",qwen:"通义千问",glm:"GLM",kimi:"Kimi",doubao:"豆包",minimax:"MiniMax",grok:"Grok",mistral:"Mistral"};
  const words={
    zh:{
      kicker:"多智能体协作",title:"你的智能体，",title2:"你来分工。",deck:"为每个环节选择模型，写下要求，再决定让它们依次接力，还是同时探索。",presets:["论文构思","产品发布","代码修复","自定义"],demo:"看一次代码修复回放",goal:"任务目标",seq:"顺序讨论",par:"并行分工",add:"添加环节",copy:"复制分工",notice:"离线体验 · 点击卡片编辑分工，不会调用模型。",name:"环节名称",model:"负责模型",instructions:"具体要求",position:"环节位置",result:"任务结果",summary:"只汇总方案",actions:"生成执行计划",remove:"移除环节",cancel:"取消",save:"确定",edit:"编辑环节",last:"最终交付",preview:"你的协作方案",doCopy:"复制文字",guide:"把这份分工用作任务说明。在桌面端「任务选项 → 自定义协作流程」中配置环节，可另存为本机模板。",copied:"已复制分工",select:"已选中文字，请手动复制",required:"请填写环节名称",fallback:"新任务",newRole:"新环节",missing:"点击编辑任务要求",seqInfo:"后面的智能体可以参考前面环节的输出。",parInfo:"各环节独立工作，最后合并结果。",limit:"最多同时调用 3 个不同模型，设 Token 阈值后逐个调用。",step:"第 ",unit:" 环节",finalLabel:"最终负责",editLabel:"编辑",empty:"填写你的任务目标",output:"汇总各环节的意见，交付一份完整方案。",actionOutput:"汇总建议，列出可执行的操作步骤。"
    },
    en:{
      kicker:"Multi-agent collaboration",title:"Your agents.",title2:"Your workflow.",deck:"Choose a model for each role. Give it a brief, then decide whether agents build on earlier work or explore in parallel.",presets:["Research","Launch","Code fix","Custom"],demo:"See a code fix in action",goal:"Task",seq:"In sequence",par:"In parallel",add:"Add step",copy:"Copy plan",notice:"Offline preview · Edit a card to try a different team. No models run here.",name:"Step name",model:"Model",instructions:"Instructions",position:"Position",result:"Deliverable",summary:"Summarize the work",actions:"Create an action plan",remove:"Remove step",cancel:"Cancel",save:"Apply",edit:"Edit step",last:"Final deliverable",preview:"Your workflow",doCopy:"Copy text",guide:"Use this brief when setting up your team in the desktop app. Configure each step under 任务选项 → 自定义协作流程, then save it as a local template.",copied:"Copied",select:"Text selected. Copy it manually.",required:"Give this step a name",fallback:"New task",newRole:"New step",missing:"Click to add instructions",seqInfo:"Each agent can use the work from earlier steps.",parInfo:"Agents work independently before the final synthesis.",limit:"Up to three different models run at once. Token caps make calls sequential.",step:"Step ",unit:"",finalLabel:"Final model",editLabel:"Edit",empty:"Enter your goal",output:"Combine the team’s findings into a single proposal.",actionOutput:"Turn the team’s findings into concrete next steps."
    }
  };
  const choices=[
    {goal:["把长篇研究整理成一篇短论文","Turn a thesis into a short paper"],rows:[
      ["kimi","提炼问题","找出一个能用现有数据回答的研究问题。","Frame the question","Pick one question the existing data can answer."],
      ["gemini","审查方法","检查证据是否充分，标出需要补充的对照。","Check methods","Flag unsupported claims and missing controls."]],lead:"claude"},
    {goal:["为新产品准备一次发布会","Plan a product launch"],parallel:true,rows:[
      ["qwen","发布文案","从目标用户最关心的问题切入。","Launch copy","Lead with the audience’s biggest problem."],
      ["doubao","演示脚本","设计一段两分钟的现场演示。","Live demo","Plan a two-minute walkthrough."],
      ["claude","风险预案","列出现场演示可能出错的地方。","Contingencies","Prepare for likely demo failures."]],lead:"deepseek",outcome:"actions"},
    {goal:["修复跨午夜的工时计算","Fix the night shift calculation"],parallel:true,rows:[
      ["claude","条件分支","处理跨午夜的班次，检查起止相同的情况。","Conditional fix","Check overnight shifts and equal times."],
      ["openai","取模计算","独立实现取模方案，说明边界条件。","Modulo fix","Use modulo and explain edge cases."]],lead:"deepseek"},
    {goal:["",""],rows:[["claude","初步分析","","First analysis",""]],lead:"openai"}
  ];
  let active=0,lang="zh",w=words.zh,editing=0;
  const plans=choices.map(x=>({parallel:!!x.parallel,goal:x.goal,lead:x.lead,outcome:x.outcome||"summary",rows:x.rows.map(([key,z,d,e,i])=>({key,name:[z,e],info:[d,i]}))}));
  const plan=()=>plans[active];
  const pick=value=>value[lang==="zh"?0:1];
  const display=key=> (lang==="en" && ({qwen:"Qwen",doubao:"Doubao"})[key])||models[key];
  const shapes=[
    '<path d="M3 5q4-2 9 1 5-3 9-1v15q-4-2-9 0-5-2-9 0zM12 6v14"/>',
    '<path d="M3 10l17-6v16L3 14zM6 15l1 6h4l-1-5"/>',
    '<path d="m7 6-5 6 5 6m10-12 5 6-5 6M14 4l-4 16"/>',
    '<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>'
  ];
  function icon(shape){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+shape+'</svg>'}
  const presets=shapes.map((shape,i)=>{
    const b=document.createElement("button");b.id="preset-"+i;b.innerHTML=icon(shape)+"<span></span>";b.onclick=()=>{active=i;render();if(i===3)el("goal").focus()};el("presets").append(b);return b;
  });
  function card(row,i){
    const last=i===-1,btn=document.createElement("button");
    btn.className="agent-card";btn.id=last?"deliver":"stage-"+i;btn.setAttribute("aria-haspopup","dialog");
    btn.innerHTML='<span class="num"></span><span class="content"><strong></strong><span class="info"></span></span><span class="model-name"><img alt=""><span></span></span>'+icon('<path d="M14 5l5 5M4 20l5-1L21 7a2 2 0 0 0-5-5L4 14z"/>');
    const node=sel=>btn.querySelector(sel);
    if(last)node(".num").innerHTML=icon('<path d="M5 21V4q3-2 7 0t7 0v10q-3 2-7 0t-7 0"/>');
    else node(".num").textContent=String(i+1).padStart(2,"0");
    const name=last?w[plan().outcome]:pick(row.name),info=last?(plan().outcome==="actions"?w.actionOutput:w.output):pick(row.info)||w.missing;
    node("strong").textContent=name;node(".info").textContent=info;
    node(".model-name span").textContent=display(row.key);node("img").src="assets/model-avatar-"+row.key+".png";
    btn.setAttribute("aria-label",[w.editLabel,name,display(row.key),info].join(" · "));
    btn.title=name+" · "+info;btn.onclick=()=>edit(i);
    return btn;
  }
  function render(){
    const p=plan(),n=p.rows.length;
    presets.forEach((b,i)=>{b.setAttribute("aria-pressed",String(i===active));b.querySelector("span").textContent=w.presets[i]});
    el("goal").value=pick(p.goal);el("goal").placeholder=w.empty;
    el("seq").setAttribute("aria-pressed",String(!p.parallel));el("par").setAttribute("aria-pressed",String(p.parallel));
    el("logic").textContent=p.parallel?w.parInfo+(n>3||new Set(p.rows.map(r=>r.key)).size<n?" "+w.limit:""):w.seqInfo;
    el("add").disabled=n>=12;
    const roles=el("roles"),cols=Math.min(n,3);
    roles.classList.toggle("parallel",p.parallel);
    roles.classList.toggle("solo",n===1||n%3===1);
    roles.style.setProperty("--columns",cols);roles.style.setProperty("--small",Math.min(2,n));
    el("finish").style.setProperty("--indent",50/cols+"%");
    roles.replaceChildren(...p.rows.map(card));
    el("finish").replaceChildren(card({key:p.lead},-1));
  }
  const dlg=el("edit-role"),details=el("plan-preview");
  function edit(i){
    editing=i;
    const p=plan(),last=i<0,adding=i===p.rows.length,r=p.rows[i];
    el("edit-title").textContent=last?w.last:adding?w.add:w.edit;
    for(const id of ["name-row","info-row","position-row"])el(id).hidden=last;
    el("result-row").hidden=!last;
    el("remove-role").hidden=adding||last||p.rows.length===1;
    const name=el("role-name");name.required=!last;name.setCustomValidity("");
    name.value=last?"":r?pick(r.name):w.newRole+" "+(i+1);
    el("role-info").value=r?pick(r.info):"";
    el("role-model").replaceChildren(...Object.keys(models).map(k=>new Option(display(k),k)));
    el("role-model").value=last?p.lead:r?.key||Object.keys(models).find(k=>!p.rows.some(s=>s.key===k))||"claude";
    el("role-position").replaceChildren(...Array.from({length:p.rows.length+Number(adding)},(_,j)=>new Option(w.step+(j+1)+w.unit,j)));
    el("role-position").value=String(i);
    el("result").value=p.outcome;
    dlg.showModal();
    if(last)el("role-model").focus();else {name.focus();name.select()}
  }
  function updateFocus(i){dlg.close();render();el(i===-1?"deliver":"stage-"+i).focus({preventScroll:true})}
  el("edit-x").onclick=el("discard").onclick=()=>dlg.close();
  el("remove-role").onclick=()=>{
    if(editing<0||plan().rows.length<=1)return;
    plan().rows.splice(editing,1);updateFocus(Math.min(editing,plan().rows.length-1))
  };
  el("role-name").oninput=e=>e.target.setCustomValidity("");
  el("edit-form").onsubmit=event=>{
    event.preventDefault();
    const p=plan(),key=el("role-model").value;
    if(editing===-1){
      p.lead=key;p.outcome=el("result").value;updateFocus(-1);return
    }
    const name=el("role-name").value.trim(),info=el("role-info").value.trim();
    if(!name){el("role-name").setCustomValidity(w.required);el("role-name").reportValidity();return}
    const [old]=p.rows.splice(editing,1),pos=Number(el("role-position").value);
    const keep=(orig,str)=>orig&&str===pick(orig)?orig:[str,str];
    p.rows.splice(pos,0,{key,name:keep(old?.name,name),info:keep(old?.info,info)});
    updateFocus(pos)
  };
  el("goal").oninput=e=>plan().goal=[e.target.value,e.target.value];
  el("add").onclick=()=>edit(plan().rows.length);
  el("seq").onclick=()=>{plan().parallel=false;render()};
  el("par").onclick=()=>{plan().parallel=true;render()};
  el("copy-plan").onclick=()=>{
    const p=plan();
    el("brief").value=[pick(p.goal).trim()||w.fallback,w[p.parallel?"par":"seq"],"",...p.rows.map((r,i)=>(i+1)+". "+pick(r.name)+" · "+display(r.key)+(pick(r.info)?"\n"+pick(r.info):"")),"",w.finalLabel+" · "+display(p.lead)+" · "+w[p.outcome]].join("\n");
    el("copy-status").textContent="";details.showModal();el("copy-text").focus()
  };
  el("copy-text").onclick=async()=>{
    const field=el("brief");
    try{await navigator.clipboard.writeText(field.value);el("copy-status").textContent=w.copied}
    catch{field.focus();field.select();el("copy-status").textContent=w.select}
  };
  el("close-preview").onclick=()=>details.close();
  return {translate(code){
    lang=code;w=words[lang];
    document.querySelectorAll("[data-word]").forEach(node=>node.textContent=w[node.dataset.word]);
    el("edit-x").setAttribute("aria-label",w.cancel);el("close-preview").setAttribute("aria-label",w.cancel);
    el("presets").setAttribute("aria-label",w.kicker);render()
  }}
}
