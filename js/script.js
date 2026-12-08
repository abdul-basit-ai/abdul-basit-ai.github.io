'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
let language = 'en';
try { language = localStorage.getItem('portfolio-language') === 'fr' ? 'fr' : 'en'; } catch {}
let filter = 'featured';
let openProjectId = null;
const dialog = $('#project-dialog');
const t = (en, fr) => language === 'fr' ? fr : en;
const localized = value => Array.isArray(value) ? value[language === 'fr' ? 1 : 0] : value;
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const projectTitle = project => language === 'fr' && project.titleFr || project.title;
const projectHash = id => '#project/' + id;
const matchesFilter = project => filter === 'all' || (filter === 'featured' ? project.featured : project.category === filter);
function visual(project, extra = '') {
  const graphics = {
    volt: '<svg class="circuit" viewBox="0 0 460 220" aria-hidden="true"><path d="M40 80h65m40 0h30l8-15 12 30 12-30 12 30 12-30 8 15h47m0 0h75v90H40V80m70 0v45m-12 0h24m-24 6h24m-12 0v39m176-90v35m-12 0h24m-24 7h24m-12 0v48"/><rect x="105" y="60" width="40" height="40" rx="3"/><circle cx="40" cy="125" r="16"/><text x="25" y="130">Vin</text><text x="113" y="85">SW</text><text x="194" y="50">L</text><text x="305" y="124">C</text><text x="319" y="65">Vout</text><path d="M65 205h55l5-15 10 25 10-25 10 25 10-25 10 25 10-25 10 15h115" opacity=".5"/></svg>',
    playora: '<div class="playora-screen"><span class="tiny">PLAYORA</span><strong>Your move.</strong><div class="board">'+ '<span></span>'.repeat(16) +'</div><span class="chess-piece">♞</span><span class="voice-small">∿ &nbsp; Knight to f3</span></div>',
    spatial: '<div class="spatial-scene"><div class="spatial-block"></div><div class="spatial-block round"></div><div class="spatial-block outline"></div></div>',
    finance: '<div class="finance-flow"><div class="flow-stack"><div class="flow-node">PDF</div><div class="flow-node">'+t('Tables','Tableaux')+'</div></div><span class="flow-line"></span><div class="flow-hub">'+t('Check','Vérifier')+'</div><span class="flow-line"></span><div class="flow-node">Sources</div></div>',
    vision: '<div class="satellite"><div class="sat-tile"><span>OPTICAL</span></div><div class="sat-tile"><span>SAR</span></div><div class="sat-tile"><span>MULTISPECTRAL</span></div></div>',
    feed: '<div class="feed-window"><header>FeedIntel <span style="float:right;font-weight:400;font-size:10px">ILLUSTRATIVE VIEW</span></header><div class="feed-chart">'+[32,55,42,75,61,90,73,100].map(h=>'<span style="--h:'+h+'%"></span>').join('')+'</div></div>',
    security: '<svg class="security-schematic" viewBox="0 0 460 220" aria-hidden="true"><rect x="35" y="46" width="116" height="116" rx="8"/><path d="M50 61h86v86H50z"/><path class="security-mask" d="M77 88h59v59H77z"/><path d="M166 104h33m-8-7 8 7-8 7"/><circle cx="239" cy="104" r="29"/><path d="m226 104 9 10 18-21M281 104h33m-8-7 8 7-8 7"/><path d="M344 61h72v88h-72zM358 84h44m-44 17h34m-34 17h39"/><text x="94" y="191">'+t('LOCALISE','LOCALISER')+'</text><text x="239" y="191">'+t('COMPARE','COMPARER')+'</text><text x="380" y="191">'+t('VERIFY','VÉRIFIER')+'</text></svg>'
  };
  return '<div class="project-visual visual-'+project.visual+' '+extra+'"><span class="visual-label">'+escapeHTML(project.title.toUpperCase())+'</span>'+(graphics[project.visual]||recentArtwork(project.visual))+'</div>';
}
function workflowPreview(project) {
  const stages = {
    volt: [['Specify','Size','Simulate','Verify'],['Définir','Dimensionner','Simuler','Vérifier']],
    playora: [['Speak','Validate','Play','Narrate'],['Parler','Valider','Jouer','Raconter']],
    finance: [['Upload','Extract','Check','Cite'],['Importer','Extraire','Vérifier','Sourcer']],
    robotics: [['Observe','Learn','Approach','Check'],['Observer','Apprendre','Approcher','Vérifier']],
    bio: [['Audit','Encode','Train','Compare'],['Auditer','Encoder','Entraîner','Comparer']],
    care: [['Upload','Extract','Review','Follow up'],['Importer','Extraire','Revoir','Suivre']],
    vision: [['Curate','Fine-tune','Ablate','Evaluate'],['Préparer','Adapter','Tester','Évaluer']],
    feed: [['Retrieve','Calculate','Interpret','Report'],['Collecter','Calculer','Interpréter','Rapporter']],
    spatial: [['Select','Place','Check','Guide'],['Choisir','Placer','Vérifier','Guider']],
    security: [['Observe','Compare','Refit','Verify'],['Observer','Comparer','Adapter','Vérifier']]
  };
  const artwork=visual(project);
  const overlay='<span class="workflow-hint" aria-hidden="true">'+t('Hover to follow the workflow','Survolez pour suivre le parcours')+'</span><div class="workflow-preview" aria-hidden="true">'+localized(stages[project.visual]).map((stage,index)=>'<span class="workflow-step" style="--step:'+index+'">'+escapeHTML(stage)+'</span>'+(index<3?'<span class="workflow-connector"></span>':'')).join('')+'</div>';
  return artwork.slice(0,-6)+overlay+'</div>';
}
function renderProjects() {
  $('#project-grid').dataset.view = filter;
  $('#project-grid').innerHTML = PROJECTS.map(p => '<article class="project-card"'+(!matchesFilter(p) ? ' hidden' : '')+'><a class="visual-button" href="'+projectHash(p.id)+'" data-project="'+p.id+'" aria-haspopup="dialog" aria-label="'+escapeHTML(t('Explore ','Découvrir ')+projectTitle(p))+'">'+workflowPreview(p)+'</a><div class="project-meta"><span>'+escapeHTML(localized(p.type))+'</span></div><h3><a href="'+projectHash(p.id)+'" data-project="'+p.id+'" aria-haspopup="dialog">'+escapeHTML(projectTitle(p))+'</a></h3><p>'+escapeHTML(localized(p.summary))+'</p><p class="project-result">'+escapeHTML(localized(p.evidence))+'</p><div class="tags">'+p.tags.map(tag=>'<span>'+escapeHTML(tag)+'</span>').join('')+'</div><div class="project-card-footer"><span class="project-status">'+escapeHTML(localized(p.status))+'</span><a class="text-link" href="'+projectHash(p.id)+'" data-project="'+p.id+'" aria-haspopup="dialog" aria-label="'+escapeHTML(t('Read case study: ','Lire l’étude de cas : ')+projectTitle(p))+'">'+t('Read case','Voir le cas')+' <span aria-hidden="true">↗</span></a></div></article>').join('');
  const count = PROJECTS.filter(matchesFilter).length;
  $('#project-count').textContent = filter === 'featured' ? count + t(' featured · ',' à la une · ') + PROJECTS.length + t(' total',' au total') : count + t(' projects', ' projets');
  $('#project-more').hidden = filter !== 'featured';
  $('#project-more').textContent = t('View all ','Voir les ') + PROJECTS.length + t(' projects',' projets');
}
function renderArchive() {
  $('#archive-list').innerHTML = ARCHIVE.map(([title,repo]) => '<div class="archive-item"><span>'+escapeHTML(title)+'</span><a href="'+escapeHTML(repo.startsWith('https://') ? repo : 'https://github.com/abdul-basit-ai/'+repo)+'" target="_blank" rel="noopener noreferrer">'+t('Explore','Explorer')+'</a></div>').join('');
}
function renderDialog() {
  const p = PROJECTS.find(p=>p.id === openProjectId);
  if (!p) return;
  const artifacts = (p.artifacts || []).map(a => '<figure class="case-artifact"><a href="'+escapeHTML(a.src)+'" target="_blank" rel="noopener" aria-label="'+escapeHTML(t('Open figure: ','Ouvrir la figure : ')+localized(a.alt))+'"><img src="'+escapeHTML(a.src)+'" alt="'+escapeHTML(localized(a.alt))+'" loading="lazy" decoding="async"/></a><figcaption>'+escapeHTML(localized(a.caption))+'</figcaption></figure>').join('');
  const sources = (p.sources || []).map(s => '<a href="'+escapeHTML(s.url)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(localized(s.label))+' <span aria-hidden="true">↗</span></a>').join('');
  $('#dialog-content').innerHTML = '<div class="dialog-body"><div class="case-heading"><p class="eyebrow">'+escapeHTML(localized(p.role))+'</p><h2 id="dialog-title">'+escapeHTML(projectTitle(p))+'</h2><p>'+escapeHTML(localized(p.summary))+'</p><span class="case-status">'+escapeHTML(localized(p.status))+'</span></div><div class="case-result"><span>'+t('EVIDENCE AT A GLANCE','LES PREUVES EN BREF')+'</span><p>'+escapeHTML(localized(p.evidence))+'</p><a class="text-link" href="'+escapeHTML(p.evidenceUrl)+'" target="_blank" rel="noopener noreferrer">'+t('Inspect the evaluation','Consulter l’évaluation')+' ↗</a></div><div class="dialog-actions"><a class="button dark" href="https://github.com/abdul-basit-ai/'+p.repo+'" target="_blank" rel="noopener noreferrer">'+t('Source & documentation','Code et documentation')+'</a><button type="button" class="text-link" id="copy-case-link">'+t('Copy case link','Copier le lien du cas')+'</button></div><div class="tags">'+p.tags.map(x=>'<span>'+escapeHTML(x)+'</span>').join('')+'</div><h3>'+t(p.id === 'apple-picking' ? 'My contribution & team context' : 'Work shown',p.id === 'apple-picking' ? 'Ma contribution et le contexte d’équipe' : 'Travail présenté')+'</h3><p>'+escapeHTML(localized(p.contribution))+'</p><h3>'+t('The problem','Le problème')+'</h3><p>'+escapeHTML(localized(p.challenge))+'</p><h3>'+t('How it works','Fonctionnement')+'</h3><p>'+escapeHTML(localized(p.approach))+'</p><h3>'+t('An engineering decision','Un choix d’ingénierie')+'</h3><p>'+escapeHTML(localized(p.decision))+'</p><h3>'+t('Results & validation','Résultats et validation')+'</h3><p>'+escapeHTML(localized(p.outcome))+'</p>'+artifacts+'<div class="case-limits"><h3>'+t('Limits & next steps','Limites et prochaines étapes')+'</h3><p>'+escapeHTML(localized(p.scope))+'</p></div><div class="case-sources">'+sources+(p.walkthrough?'<a href="'+escapeHTML(p.walkthrough)+'" target="_blank" rel="noopener noreferrer">'+t('Watch the walkthrough','Voir la présentation')+' ↗</a>':'')+'</div></div>';
  const shareStatus=document.createElement('p');
  shareStatus.id='case-share-status';
  shareStatus.setAttribute('role','status');
  $('.dialog-actions').after(shareStatus);
  document.title = projectTitle(p) + ' · Abdul Basit';
}
function applyLanguage() {
  document.documentElement.lang = language;
  $$('[data-en][data-fr]').forEach(el=>{el.textContent=el.dataset[language];});
  $('#language-toggle').textContent = t('FR','EN');
  $('#language-toggle').setAttribute('aria-label',t('Switch to French','Passer en anglais'));
  $('#cv-link').href = 'Abdul_Basit_CV-'+language+'.pdf';
  $('#copy-email').setAttribute('aria-label',t('Copy email address','Copier l’adresse e-mail'));
  $('#copy-email').title = t('Copy email address','Copier l’adresse e-mail');
  $('#dialog-close').setAttribute('aria-label',t('Close project','Fermer le projet'));
  $('#main-nav').setAttribute('aria-label',t('Main navigation','Navigation principale'));
  $('.nav-x').setAttribute('aria-label',t('Abdul Basit on X','Abdul Basit sur X'));
  $('.filters').setAttribute('aria-label',t('Filter projects','Filtrer les projets'));
  $('.recent-hackathons').setAttribute('aria-label',t('Recent hackathon projects','Projets récents de hackathon'));
  $('#pip-button').setAttribute('aria-label',t('Meet Pip, the little studio bird','Rencontrer Pip, le petit oiseau du studio'));
  $('#pip-close').setAttribute('aria-label',t('Close Pip menu','Fermer le menu de Pip'));
  renderProjects(); renderArchive();
  if (dialog.open) {
    const scrollPosition = dialog.scrollTop;
    renderDialog();
    dialog.scrollTop = scrollPosition;
  }
  document.dispatchEvent(new Event('portfolio:languagechange'));
}
$('#language-toggle').addEventListener('click',()=>{language = t('fr','en');try{localStorage.setItem('portfolio-language',language);}catch{}applyLanguage();});
function setFilter(nextFilter) {
  filter = nextFilter;
  $$('[data-filter]').forEach(b=>{const selected=b.dataset.filter===filter;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});
  renderProjects();
}
$$('[data-filter]').forEach(button=>button.addEventListener('click',()=>setFilter(button.dataset.filter)));
$('#project-more').addEventListener('click',()=>{
  setFilter('all');
  $('[data-filter="all"]').focus({preventScroll:true});
  $('.work-toolbar').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
});
let dialogTrigger = null;
let dialogTriggerId = null;
function openProject(id, trigger, navigate = true) {
  if (!PROJECTS.some(p=>p.id===id)) return;
  if (trigger) {
    dialogTrigger=trigger;
    dialogTriggerId=trigger.dataset?.project || null;
  }
  if (navigate && location.hash !== projectHash(id)) history.pushState({portfolioProject:true},'',projectHash(id));
  openProjectId=id;
  renderDialog();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  document.body.classList.add('modal-open');
  $('#dialog-close').focus({preventScroll:true});
}
function syncProjectLocation() {
  const match=location.hash.match(/^#project\/([a-z0-9-]+)$/);
  const id=match?.[1];
  if (PROJECTS.some(p=>p.id===id)) {
    if (!dialog.open || openProjectId!==id) openProject(id,null,false);
  } else if (dialog.open) {
    dialog.close();
  }
}
function requestProjectClose() {
  if (!dialog.open) return;
  if (history.state?.portfolioProject) {
    history.back();
  } else {
    history.replaceState(null,'',location.pathname+location.search+'#work');
    syncProjectLocation();
    $('#work').scrollIntoView({behavior:'instant',block:'start'});
  }
}
document.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-project]');
  if (!trigger || event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  openProject(trigger.dataset.project, trigger);
});
$('#dialog-close').addEventListener('click',requestProjectClose);
dialog.addEventListener('cancel',event=>{event.preventDefault();requestProjectClose();});
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)requestProjectClose();}});
dialog.addEventListener('close',()=>{
  document.body.classList.remove('modal-open');
  openProjectId=null;
  document.title='Abdul Basit — AI & Applied ML Engineer';
  const replacement=dialogTriggerId ? $$('[data-project="'+dialogTriggerId+'"]').find(el=>el.getClientRects().length) : null;
  const target=dialogTrigger?.isConnected && dialogTrigger.getClientRects().length ? dialogTrigger : replacement || $('[data-filter="'+filter+'"]');
  target?.focus({preventScroll:true});
});
addEventListener('popstate',syncProjectLocation);
addEventListener('hashchange',syncProjectLocation);
document.addEventListener('click',async event=>{
  if (!event.target.closest('#copy-case-link')) return;
  const url=location.href;
  let message;
  try { await navigator.clipboard.writeText(url); message=t('Case link copied.','Lien du cas copié.'); }
  catch { message=t('Copy this link: ','Copiez ce lien : ')+url; }
  const status=$('#case-share-status');
  if (status) status.textContent=message;
});
const menuButton=$('#menu-toggle'),nav=$('#main-nav');
function closeMenu(){nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
document.addEventListener('click',event=>{if(!event.target.closest('.site-header'))closeMenu();});
const navObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){$$('#main-nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id));}});},{rootMargin:'-15% 0px -55% 0px'});
$$('main section[id], #about').forEach(section=>navObserver.observe(section));
let toastTimeout;
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>el.classList.remove('visible'),3000);}
$('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('basitmal36@gmail.com');toast(t('Email copied. Say hello!','Adresse copiée. À bientôt !'));}catch{toast(t('Email: basitmal36@gmail.com','E-mail : basitmal36@gmail.com'));}});
function updateTime(){$('#paris-time').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit'}).format(new Date());}
updateTime();setInterval(updateTime,60000);$('#year').textContent=new Date().getFullYear();
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
applyLanguage();
syncProjectLocation();
const pipButton=$('#pip-button'),pipPanel=$('#pip-panel'),scene=$('.hero-scene');
let pipAnimationTimer,lastPick=-1,audioContext;
function closePip(restoreFocus=false){pipPanel.hidden=true;pipButton.setAttribute('aria-expanded','false');if(restoreFocus)pipButton.focus();}
function greetPip(){
  pipButton.classList.remove('pip-hop');
  clearTimeout(pipAnimationTimer);
  requestAnimationFrame(()=>{pipButton.classList.add('pip-hop');pipAnimationTimer=setTimeout(()=>pipButton.classList.remove('pip-hop'),700);});
}
pipButton.addEventListener('click',()=>{const open=pipPanel.hidden;pipPanel.hidden=!open;pipButton.setAttribute('aria-expanded',String(open));greetPip();});
$('#pip-close').addEventListener('click',()=>closePip(true));
document.addEventListener('click',event=>{if(!event.target.closest('.bird-companion'))closePip();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!pipPanel.hidden){closePip(true);}});
$('#pip-surprise').addEventListener('click',()=>{
  let index=Math.floor(Math.random()*PROJECTS.length);
  if(index===lastPick)index=(index+1)%PROJECTS.length;
  lastPick=index;closePip();openProject(PROJECTS[index].id,pipButton);
});
$('#pip-chirp').addEventListener('click',async()=>{
  greetPip();
  const message=$('#pip-message');
  message.dataset.en='Chirp! That’s bird for “thanks for stopping by.”';
  message.dataset.fr='Cui-cui ! Ça veut dire « merci pour la visite ».';
  message.textContent=message.dataset[language];
  const AudioEngine=window.AudioContext||window.webkitAudioContext;
  if(!AudioEngine)return;
  try{
    audioContext??=new AudioEngine();await audioContext.resume();
    for(let i=0;i<2;i++){
      const oscillator=audioContext.createOscillator(),gain=audioContext.createGain(),start=audioContext.currentTime+i*.15;
      oscillator.type='sine';oscillator.frequency.setValueAtTime(2100,start);oscillator.frequency.exponentialRampToValueAtTime(3600,start+.05);oscillator.frequency.exponentialRampToValueAtTime(2500,start+.11);
      gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(.035,start+.015);gain.gain.exponentialRampToValueAtTime(.001,start+.12);
      oscillator.connect(gain);gain.connect(audioContext.destination);oscillator.start(start);oscillator.stop(start+.13);oscillator.onended=()=>{oscillator.disconnect();gain.disconnect();};
    }
  }catch{}
});
scene.addEventListener('pointermove',event=>{
  if(reducedMotion.matches||event.pointerType==='touch')return;
  const rect=scene.getBoundingClientRect();
  scene.style.setProperty('--pip-look-x',Math.max(-2,Math.min(2,(event.clientX-rect.left-rect.width*.75)/100))+'px');
  scene.style.setProperty('--pip-look-y',Math.max(-1.5,Math.min(1.5,(event.clientY-rect.top-rect.height*.7)/100))+'px');
},{passive:true});
scene.addEventListener('pointerleave',()=>{scene.style.setProperty('--pip-look-x','0px');scene.style.setProperty('--pip-look-y','0px');});
