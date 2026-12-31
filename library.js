const priorities = ['Mathematics and Statistics','Calculus','Statistics','English',
  'Chemistry and Biology','Physics, Earth and Space Science','Biology','Chemistry','Physics','Science'];
const nzqa = 'https://www.nzqa.govt.nz';
const standardUrl = id => nzqa+'/ncea/assessment/view-detailed.do?standardNumber='+id;
const sourceLink = (href,label) => `<a target="_blank" rel="noopener" href="${href}">${esc(label)} ↗</a>`;
const route = (path,label,active) => `<a class="choice" href="#${path}" ${active?'aria-current="page"':''}>${esc(label)}</a>`;
function selector(title, options){
  return `<label>${title}<select onchange="go(this.value)">${options.map(([path,text,active]) =>
    `<option value="${path}" ${active?'selected':''}>${esc(text)}</option>`).join('')}</select></label>`;
}
function library(hash){
  const [mode,key,tab] = hash.split('/');
  const papers = mode==='papers';
  const list = standards.filter(s=>papers || !s.expired);
  const featured = s => !papers && questionsFor(s).length>0;
  const first = level => list.find(s=>s.level===level && s.subject==="Mathematics and Statistics" && featured(s)) || list.find(s=>s.level===level && s.subject===(level===3?'Calculus':'Mathematics and Statistics') && !s.expired);
  const current = list.find(s=>s.id===key) || first(hash==="practice"?2:1);
  const {id,level,subject,topic,version,expired,sheet} = current;
  const subjects = [...new Set(list.filter(s=>s.level===level).map(s=>s.subject))];
  const rank = name => priorities.includes(name)?priorities.indexOf(name):99;
  subjects.sort((a,b)=>rank(a)-rank(b)||a.localeCompare(b));
  const group = name => list.filter(s=>s.level===level && s.subject===name).sort((a,b)=>Number(a.expired)-Number(b.expired));
  const path = s => mode+'/'+s.id;
  return `<main class="library">
    <h2>${papers?'Past Papers':'Practice Zone'}</h2><div class="underline"></div>
    <p>${papers?'Browse public NZQA resources by standard and exam year.':'Choose a subject marked Quiz for original Level 2 questions. Exam practice and notes are available separately.'}</p>
    <div class="choices" aria-label="Level">${[1,2,3].map(l=>route(path(first(l)),'Level '+l,l===level)).join('')}</div>
    <div class="filters">
      ${selector('Subject',subjects.map(name=>[path(group(name).find(featured)||group(name)[0]),name+(group(name).some(featured)?" · Quiz":""),name===subject]))}
      ${selector('Achievement standard · topic',group(subject).map(s=>[path(s),'AS'+s.id+' v'+s.version+(featured(s)?' · Quiz':'')+' · '+(s.expired?'Expired · ':'')+s.topic,id===s.id]))}
    </div>
    <section class="selection">
      <strong>Level ${level} · ${esc(subject)} · AS${id} v${version}</strong>
      <h3>${esc(topic)}</h3>
      ${sourceLink(standardUrl(id),'NZQA listing')} · ${sourceLink(nzqa+sheet,'Standard PDF')}
      ${expired?'<p class="note">Historical · Expired standard. No public exam files listed in this catalogue.</p>':
        papers?yearPanel(current,tab):practicePanel(current,tab)}
    </section>
    ${papers?'<p class="fine">NZQA catalogue checked 30 Dec 2026. Version refers to the listed standard. Earlier exams may use a different version. Public documents may be redacted. Only confirmed omissions are labelled. Ask your teacher about restricted material.</p>':
      '<p class="fine"><a href="#subjects">See all subject guides</a></p>'}
  </main>`;
}
function yearPanel(s,tab){
  const years=Object.keys(s.years).sort().reverse();
  const year=years.includes(tab)?tab:years.includes('2025')?'2025':years[0];
  const docs=s.years[year]||[];
  const types=['Examination paper','Assessment schedule','Assessment report','Exemplar answer script','Assessment specification'];
  const other='Supporting files & translations';
  const groups=[...types,other].map(type=>{
    const items=docs.filter(([name])=>(types.find(t=>name.startsWith(t))||other)===type);
    if(type===other && !items.length) return '';
    const links=items.map(([name,file,redacted])=>{
      const label=name.startsWith('Exemplar')?name.split(' - ')[1]:name===type?'Open PDF':name;
      return sourceLink(nzqa+file,label)+(redacted?' <b class="warning">Redacted</b>':'');
    });
    return `<div class="resource"><strong>${type==='Exemplar answer script'?'Exemplars':type}</strong>
      <div>${links.join(' · ')||'<span>Unavailable · not listed</span>'}</div></div>`;
  });
  return `<div class="choices">${years.map(y=>route('papers/'+s.id+'/'+y,y,y===year)).join('')}</div>
    <h3>${year} resources</h3>
    ${docs.length===1 && docs[0][0]==='Assessment specification'?'<p>Specification only. No exam paper listed for this year.</p>':''}${groups.join('')}
    <p class="fine"><a href="#practice/${s.id}">Practise this topic →</a></p>`;
}
function practicePanel(s,tab){
  const types={quiz:'Quick quiz',exam:'Exam practice',notes:'Topic notes'};
  const type=Object.hasOwn(types,tab)?tab:'quiz';
  const papers=Object.keys(s.years).reverse().filter(y=>s.years[y].some(([name])=>name.startsWith('Examination paper')));
  let body = "";
  if(type==='notes'){
    const subject = ['Mathematics and Statistics','Calculus','Statistics'].includes(s.subject)?'Maths':s.subject;
    const material = P.subjects.find(item=>item.name===subject);
    body = '<p class="topic">No standard-specific notes yet.</p>';
    if(material){
      body += `<h3>General ${esc(subject)} notes</h3>
        ${material.notes.map(note=>`<div class="topic">${esc(note)}</div>`).join('')}
        <h3>Internal assessment tips</h3>
        ${material.internal.map(tip=>`<div class="tip">${esc(tip)}</div>`).join('')}
        <p class="fine">${esc(P.explainer)}</p>`;
    }
  }
  if(type==='quiz'){
    body=quizPanel(s);
  }
  if(type==='exam'){
    body=papers.length?'<p>Choose a paper year. Open the schedule after attempting the paper, where available.</p><div class="choices">'+papers.map(y=>route('papers/'+s.id+'/'+y,y,false)).join('')+'</div>':'<p class="topic">No examination paper listed. Other assessment resources may be available.</p>';
  }
  return `<div class="choices">${Object.entries(types).map(([k,label])=>route('practice/'+s.id+'/'+k,label,k===type)).join('')}</div>
    ${body}<p class="fine"><a href="#papers/${s.id}">All NZQA resources for AS${s.id} →</a></p>`;
}
function guideResources(s){
  const name=s.id.slice(3);
  const subjectName=({maths:'Mathematics and Statistics','maths-calculus':'Calculus','maths-statistics':'Statistics',design:'Visual Arts',painting:'Visual Arts','textile-technology':s.level===1?'Materials and Processing Technology':'Technology',classics:'Classical Studies'})[name]||s.name;
  const match=standards.find(r=>r.level===s.level && !r.expired && r.subject===subjectName);
  return match?`<p class="topic">Related subject · ${esc(match.subject)} &nbsp; <a href="#papers/${match.id}">Past papers</a> · <a href="#practice/${match.id}">Practice</a></p>`:
    '<p class="topic">Original subject guide · No matching external standard indexed at this level. <a href="#papers">Browse the library</a></p>';
}
