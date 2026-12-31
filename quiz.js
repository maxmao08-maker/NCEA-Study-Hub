function questionsFor(s){
  return questionBank.filter(q=>q.curriculum==="NCEA" && q.level===s.level &&
    q.subject===s.subject && q.standard===s.id && String(q.version)===s.version);
}

function quizPanel(s){
  const items = questionsFor(s);
  if(!items.length) return `<p class="topic">No practice questions yet for this standard. <a href="#practice/${s.id}/exam">Explore exam practice →</a></p>`;
  const modules = practiceModules.filter(m=>items.some(q=>q.moduleId===m.id));
  return modules.map(m=>{
    const set = items.filter(q=>q.moduleId===m.id);
    return `<h3>${esc(m.topic)} · ${set.length} questions</h3>
      <p class="fine">Independent practice. No NZQA endorsement. Difficulty describes the task, not an NCEA grade. Responses stay on this page and clear when you navigate away.</p>
      <p class="tip scenario">${esc(m.context)}</p>
      ${set.map(quizCard).join("")}`;
  }).join("");
}

function quizCard(q,i){
  const labels = {choice:"Multiple choice",calculation:"Calculation",short:"Short answer",analysis:"Analysis"};
  const written = q.type==="short" || q.type==="analysis";
  const source=q.originalId||q.id;
  const supported=!!pilotTemplates[source];
  const generated=q.seed!==undefined;
  const field = q.type==="choice" ? q.options.map((choice,n)=>
    `<label class="option"><input type="radio" required name="response" value="${n}">${esc(choice)}</label>`).join("") :
    written ? '<label>Your response<textarea name="response" rows="4"></textarea></label>' :
    `<label>Your answer (${esc(q.unit)})<input name="response" type="text" autocomplete="off" required placeholder="${supported?'Number or number with matching unit':'Number only'}"></label>`;
  const answer = typeof q.answer==="number" ? (generated?q.answer.toFixed(2):q.answer)+(q.unit==="%"?"%":["decimal","ratio as a number"].includes(q.unit)?"":" "+q.unit) : q.answer;
  return `<form class="exercise" data-question="${source}" data-index="${i}" ${generated?`data-seed="${q.seed}"`:""}>
    <p class="fine">${i+1} · ${labels[q.type]} · ${esc(q.difficulty)} · ${q.reviewStatus==="teacher-reviewed"?"Teacher reviewed":"Internally checked"}</p>
    ${supported?`<p class="version"><b>${generated?"Generated variant":"Fixed original"}</b> · ${q.id}</p>
      <div class="variant-actions">
        <button type="button" data-variation="next">Try another variation</button>
        ${generated?'<button type="button" data-variation="reset">Return to original</button>':""}
      </div>
      ${generated?'<p class="fine">Use only the values below for this variation.</p>':""}`:""}
    <fieldset><legend tabindex="-1">${esc(q.prompt)}</legend>${field}</fieldset>
    ${written?'<p>Self-assessment only. Compare your reasoning with the model below.</p>':
      '<button class="form-btn" type="submit">Check answer</button><p role="status"></p>'}
    ${explanationPanel(q,written,answer)}
  </form>`;
}

function explanationPanel(q,written,answer){
  const list=lines=>lines.map(line=>`<li>${esc(line)}</li>`).join("");
  const template=pilotTemplates[q.originalId||q.id];
  if(!template) return `<details><summary>${written?"Model answer & marking guide":"Answer & worked steps"}</summary>
      <p><b>${written?"Sample response":"Answer"}</b> · ${esc(answer)}</p>
      <ol>${list(q.steps)}</ol>
      ${written?`<b>Check your response</b><ul>${list(q.guidance)}</ul>`:""}
    </details>`;
  const layer=(name,body)=>`<details><summary>${name}</summary>${body}</details>`;
  const quick={
    "qs-102":"Divide the event count by the selected group total and multiply by 100.",
    "qs-103":"Divide the first group’s event proportion by the baseline proportion.",
    "qs-121":"Multiply mass by velocity, keeping the sign of the direction.",
    "qs-123":"Multiply mass by the signed velocity change and divide by the time interval."
  };
  return `<div class="layers">
    ${layer("Quick explanation",`<p><b>${esc(answer)}</b> · ${quick[q.originalId||q.id]}</p>`)}
    ${layer("Step-by-step solution",`<ol>${list(q.steps)}</ol>`)}
    ${layer("Underlying concepts and reasoning",esc(template.concept))}
    ${layer("Common mistakes",esc(q.mistake||template.mistake))}
    ${layer("Exam technique",esc(template.technique))}
    ${layer("Related knowledge points",esc(template.related))}
  </div>`;
}

function displayedQuestion(form){
  const {question,seed}=form.dataset;
  return seed===undefined?questionBank.find(item=>item.id===question):makeVariant(question,Number(seed));
}

document.addEventListener("click",event=>{
  const button=event.target.closest("button[data-variation]");
  if(!button) return;
  const form=button.closest(".exercise");
  const {question,index,seed,next}=form.dataset;
  const first=Number(next??Math.floor(Math.random()*variationCount));
  const chosen=seed===undefined?first:(Number(seed)+1)%variationCount;
  const original=questionBank.find(item=>item.id===question);
  const item=button.dataset.variation==="reset"?original:makeVariant(question,chosen);
  const holder=document.createElement("template");
  holder.innerHTML=quizCard(item,Number(index)).trim();
  const replacement=holder.content.firstElementChild;
  replacement.dataset.next=String(chosen);
  form.replaceWith(replacement);
  replacement.querySelector("legend").focus({preventScroll:true});
  replacement.scrollIntoView({block:"start"});
});

function checkResponse(q,value){
  if(pilotTemplates[q.originalId||q.id]) return checkPilotNumber(q,value);
  if(q.type==="choice") return q.options[Number(value)]===q.answer;
  const number = value.trim().replace("−","-");
  if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(number)) return null;
  return Number(number)===q.answer;
}

document.addEventListener("submit",event=>{
  const form=event.target;
  if(!form.matches("form.exercise")) return;
  event.preventDefault();
  const q=displayedQuestion(form);
  if(q.type!=="choice" && q.type!=="calculation") return;
  const result=checkResponse(q,new FormData(form).get("response"));
  form.querySelector('[role="status"]').textContent=result===null?(pilotTemplates[q.originalId||q.id]?"Enter a number alone or with the indicated unit.":"Enter a number without units."):result?"Correct.":"Try again or open the worked steps.";
  if(result) form.querySelector("details").open=true;
});
document.addEventListener("input",event=>{
  const form=event.target.closest("form.exercise");
  if(!form) return;
  const status=form.querySelector('[role="status"]');
  if(status){
    status.textContent="";
    form.querySelectorAll("details").forEach(section=>section.open=false);
  }
});
