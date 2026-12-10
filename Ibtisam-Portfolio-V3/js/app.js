'use strict';
const pages=['home','about','work','skills','background','cv','contact'];
const projectData=[
 {id:'pharmacy',name:'Al Abbas Pharmacy',mark:'A / P',type:'web',category:'Client website',tags:['HTML','CSS','JavaScript'],short:'Responsive pharmacy website developed for my first client.',description:'A client website built to present pharmacy services and products in a professional, accessible interface.',features:['Responsive layouts and mobile navigation','Persistent theme switching and interactive FAQs','WhatsApp contact links for customer enquiries'],url:'https://github.com/Ibtisam-Sawal/Al-Abbas-Pharmacy'},
 {id:'monopoly',name:'GUI-Based Monopoly',mark:'M / G',type:'cpp',category:'Graphical game',tags:['C++','SFML','OOP'],short:'An interactive board game with configurable settings and saved scores.',description:'A graphical Monopoly-style board game that applies object-oriented programming to game mechanics and player interactions.',features:['Player turns, property purchases, rent and card events','Configurable settings and exception handling','Persistent leaderboard storage'],url:'https://github.com/Ibtisam-Sawal/GUI-BASED-MONOPOLY-GAME'},
 {id:'discrete',name:'Discrete Structures Toolkit',mark:'D / S',type:'cpp',category:'Team academic project',tags:['C++','Graphs','Algorithms'],short:'A team-built toolkit for logic and graph analysis.',description:'An academic team project combining discrete mathematics and algorithmic problem-solving in an interactive toolkit.',features:['Logical-expression simplification and truth-table validation','Graph traversal using BFS and backtracking','Kruskal’s algorithm for graph analysis'],url:'https://github.com/Ibtisam-Sawal/PROJECT-DISCRETE--STRUCTURE'},
 {id:'automation',name:'Automated GitHub Profile',mark:'G / A',type:'automation',category:'Profile automation',tags:['Python','GitHub Actions','SVG'],short:'Python-generated profile visuals updated using automation.',description:'A personal GitHub profile with programmatically generated visual assets and a GitHub Actions workflow.',features:['Python-generated SVG profile graphics','Scheduled and manual workflow triggers','Automatic asset regeneration and commits'],url:'https://github.com/Ibtisam-Sawal/Ibtisam-Sawal'}
];
const skills=[['C++','C++','Object-oriented programming, data structures and graphical applications including Monopoly.'],['Py','Python','Python scripting and automated generation of profile SVG assets.'],['JS','JavaScript','Interactive website functionality, navigation, FAQs and responsive interfaces.'],['H5','HTML5','Semantic structure for responsive and accessible website projects.'],['C3','CSS3','Responsive layouts, visual styling, transitions and component design.'],['Git','Git','Version control for tracking changes and managing project development.'],['GH','GitHub','Source code hosting, project collaboration and repository management.'],['CI','GitHub Actions','Automated workflows that regenerate and commit profile assets.'],['SF','SFML','Graphical interfaces and game development with C++.'],['ASM','NASM Assembly','Low-level programming and fundamentals of computer architecture.'],['DS','Data Structures','Algorithmic problem-solving, graph traversal and programming foundations.'],['AI','AI & DevOps','Career direction: building knowledge of AI-assisted development and automation.']];
const stage=document.querySelector('#stage');const nav=document.querySelector('#navigation');const menu=document.querySelector('#menu-toggle');const motion=document.querySelector('#motion');const reduced=matchMedia('(prefers-reduced-motion: reduce)');let paused=reduced.matches, timer=0, current='home';
function syncMotion(){document.body.classList.toggle('paused',paused);motion.textContent=paused?'Resume motion':'Pause motion';motion.setAttribute('aria-pressed',String(paused));}
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.querySelector('span').textContent='+';}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.querySelector('span').textContent=open?'−':'+';});
function go(name){navigate(name,true);}
function tags(p){return p.tags.map(x=>`<span class="tag">${x}</span>`).join('');}
function visual(p){return `<div class="project-visual" aria-hidden="true"><span class="monogram">${p.mark}</span><span class="num">0${projectData.indexOf(p)+1}</span></div>`;}
function drawProjects(filter='all'){const el=document.querySelector('#projects');el.innerHTML=projectData.filter(p=>filter==='all'||p.type===filter).map(p=>`<article class="project-card">${visual(p)}<div class="project-body"><span class="eyebrow">${p.category}</span><h2>${p.name}</h2><p>${p.short}</p><div class="tags">${tags(p)}</div><div class="project-links"><a class="button dark" href="#project/${p.id}">View project ↗</a><a class="button outline" href="${p.url}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div></article>`).join('');}
function drawProject(p){document.querySelector('#project-detail').innerHTML=`<div class="section-heading"><div class="eyebrow">CASE STUDY / ${p.category}</div><h1 id="project-title">${p.name}<span>.</span></h1><p>${p.short}</p></div><div class="detail-grid">${visual(p)}<article class="panel"><span class="eyebrow">PROJECT OVERVIEW</span><h2>${p.name}</h2><p>${p.description}</p><div class="tags">${tags(p)}</div><ul>${p.features.map(x=>`<li>${x}</li>`).join('')}</ul><a class="button dark" href="${p.url}" target="_blank" rel="noopener noreferrer">View source on GitHub ↗</a></article></div>`;}
function drawSkills(){const grid=document.querySelector('#skill-grid');grid.innerHTML=skills.map((s,i)=>`<button class="skill" data-index="${i}" aria-pressed="false"><span class="skill-symbol">${s[0]}</span><span class="skill-name">${s[1]}</span></button>`).join('');function select(i){grid.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));const s=skills[i];document.querySelector('#skill-detail').innerHTML=`<span class="eyebrow">SELECTED SKILL / ${String(i+1).padStart(2,'0')}</span><h2>${s[1]}</h2><p>${s[2]}</p><a class="inline-link" href="#work">Explore my projects ↗</a>`;}grid.addEventListener('click',e=>{const b=e.target.closest('button');if(b)select(Number(b.dataset.index));});select(0);}
function setupHome(){const field=document.querySelector('.cube-field');const coords=[];for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++)if((x+y+z)%3!==0)coords.push([x,y,z]);for(const [x,y,z] of coords){const cube=document.createElement('div');cube.className='cube';cube.style.setProperty('--x',`${x*47}px`);cube.style.setProperty('--y',`${y*47}px`);cube.style.setProperty('--z',`${z*47}px`);cube.style.setProperty('--face',x===0?'#f5f5f5':'#b4b4b4');cube.innerHTML=['front','back','right','left','top','bottom'].map(c=>`<div class="face ${c}"></div>`).join('');field.append(cube);}const art=document.querySelector('.hero-art');art.addEventListener('pointermove',e=>{if(paused)return;const r=art.getBoundingClientRect();field.style.setProperty('--rx',`${-21+(e.clientY-r.top-r.height/2)/10}deg`);field.style.setProperty('--ry',`${36+(e.clientX-r.left-r.width/2)/7}deg`);});art.addEventListener('pointerleave',()=>{field.style.setProperty('--rx','-21deg');field.style.setProperty('--ry','36deg');});startTyping();}
function startTyping(){clearTimeout(timer);const el=document.querySelector('#typed');if(!el)return;const roles=['Real Life Scenarios Solver','Computer Science Student','Aspiring DevOps and AI Engineer'];let idx=0,pos=roles[0].length,erase=true;el.textContent=roles[0];if(paused)return;function tick(){if(paused||!el.isConnected)return;const role=roles[idx];if(erase){pos--;el.textContent=role.slice(0,Math.max(0,pos));if(pos<=0){idx=(idx+1)%roles.length;erase=false;timer=setTimeout(tick,180);return;}}else{pos++;el.textContent=roles[idx].slice(0,pos);if(pos>=roles[idx].length){erase=true;timer=setTimeout(tick,1850);return;}}timer=setTimeout(tick,erase?30:55);}timer=setTimeout(tick,1800);}
motion.addEventListener('click',()=>{paused=!paused;syncMotion();if(paused){clearTimeout(timer);const typed=document.querySelector('#typed');if(typed)typed.textContent='Aspiring DevOps and AI Engineer';}else startTyping();});
function setupContact(){const status=document.querySelector('#copy-status');document.querySelector('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('ibtisamsawal888@gmail.com');status.textContent='Email copied.';}catch{const input=document.createElement('textarea');input.value='ibtisamsawal888@gmail.com';document.body.append(input);input.select();const ok=document.execCommand('copy');input.remove();status.textContent=ok?'Email copied.':'Copy manually: ibtisamsawal888@gmail.com';}});document.querySelector('#contact-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const subject=encodeURIComponent(`Portfolio enquiry from ${f.get('sender')}`);const body=encodeURIComponent(`Name: ${f.get('sender')}\nEmail: ${f.get('email')}\n\n${f.get('message')}`);location.href=`mailto:ibtisamsawal888@gmail.com?subject=${subject}&body=${body}`;});}
// All main sections remain mounted in a single vertical document.
const themeToggle=document.querySelector('#theme-toggle');
const dialog=document.querySelector('#project-dialog');
const dialogContent=document.querySelector('#dialog-content');
let lastProjectTrigger=null;
function applyTheme(theme){
 const dark=theme==='dark'; document.documentElement.dataset.theme=dark?'dark':'light';
 themeToggle.setAttribute('aria-pressed',String(dark));
 themeToggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
 document.querySelector('#theme-icon').textContent=dark?'☀':'☾';
 document.querySelector('#theme-label').textContent=dark?'Light':'Dark';
 document.querySelector('meta[name="theme-color"]').content=dark?'#100E09':'#F5F5F5';
 try{localStorage.setItem('ibtisam-theme',dark?'dark':'light');}catch(e){}
}
themeToggle.addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
applyTheme(document.documentElement.dataset.theme||'light');
function setActive(name){
 current=name;const i=pages.indexOf(name);
 nav.querySelectorAll('a').forEach(a=>{if(a.hash===`#${name}`)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 document.querySelector('#page-count').textContent=`${String(i+1).padStart(2,'0')} / 07`;
 document.querySelector('#prev').disabled=i===0;document.querySelector('#next').disabled=i===pages.length-1;
}
function closeProject(){if(dialog.open)dialog.close();}
function navigate(raw,record=false,instant=false){
 const detail=raw.startsWith('project/')?projectData.find(p=>p.id===raw.split('/')[1]):null;
 const name=detail?'work':pages.includes(raw)?raw:'home';
 if(record && location.hash!==`#${raw}`){try{history.pushState(null,'',`#${raw}`);}catch(e){location.hash=raw;}}
 closeMenu();setActive(name);
 if(detail){
  if(!dialog.open)lastProjectTrigger=document.activeElement;
  document.getElementById('work').scrollIntoView({block:'start',behavior:'instant'});
  dialogContent.replaceChildren(document.querySelector('#project-template').content.cloneNode(true));drawProject(detail);
  if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
  document.title=`${detail.name} | Muhammad Ibtisam Sawal`;return;
 }
 closeProject();
 document.getElementById(name).scrollIntoView({block:'start',behavior:instant||paused||reduced.matches?'instant':'smooth'});
 document.title=`${name.charAt(0).toUpperCase()+name.slice(1)} | Muhammad Ibtisam Sawal`;
}
function init(){
 for(const name of pages){const section=document.querySelector(`#${name}-template`).content.cloneNode(true).firstElementChild;section.id=name;stage.append(section);}
 setupHome();drawProjects();drawSkills();setupContact();
 document.querySelector('.filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});drawProjects(b.dataset.filter);});
}
// Normal wheel, touch and keyboard scrolling all work; no scroll hijacking.
let raf=0;
function onScroll(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;if(dialog.open)return;const header=document.querySelector('.header').getBoundingClientRect().bottom;let active=pages[0];for(const name of pages){if(document.getElementById(name).getBoundingClientRect().top<=header+Math.min(150,innerHeight*.23))active=name;}if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)active=pages.at(-1);setActive(active);});}
window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.hash==='#main'||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();go(a.hash.slice(1));});
document.querySelector('#close-project').addEventListener('click',()=>go('work'));
dialog.addEventListener('cancel',e=>{e.preventDefault();go('work');});
dialog.addEventListener('close',()=>{if(lastProjectTrigger?.isConnected)lastProjectTrigger.focus({preventScroll:true});lastProjectTrigger=null;});
document.querySelector('#prev').addEventListener('click',()=>{const i=pages.indexOf(current);if(i>0)go(pages[i-1]);});
document.querySelector('#next').addEventListener('click',()=>{const i=pages.indexOf(current);if(i<pages.length-1)go(pages[i+1]);});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
function onRoute(){if(location.hash!=='#main')navigate(location.hash.slice(1),false,true);}
window.addEventListener('popstate',onRoute);window.addEventListener('hashchange',onRoute);
syncMotion();init();onRoute();
