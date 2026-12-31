(() => {
  'use strict';
  const $ = (selector, base = document) => base.querySelector(selector);
  const $$ = (selector, base = document) => Array.from(base.querySelectorAll(selector));
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const screens = window.TRESLE8_SCREENS;
  const byId = new Map(screens.map((s) => [s.id, s]));
  const slots = $$('main section[id]');
  // Website controls only. Module artwork comes directly from the dashboard.
  const paths = {
    close: 'M6 6l12 12M6 18 18 6',
    left: 'm15 5-7 7 7 7',
    right: 'm9 5 7 7-7 7',
    down: 'm6 9 6 6 6-6',
    flow: 'M3 3h7v6H3zM14 15h7v6h-7zM6.5 9v6a3 3 0 0 0 3 3H14M17.5 15V9a3 3 0 0 0-3-3H10',
    collapse: 'M9 4v5H4m11-5v5h5M4 15h5v5m11-5h-5v5',
    fit: 'M2.5 5.5h19v13h-19zM6 9h12v6H6z',
    expand: 'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
    search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
    lock: 'M5 10h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zM8 10V7a4 4 0 1 1 8 0v3m-4 5v2',
    cloud: 'M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.8 8.2 4.2 4.2 0 0 0 6.5 19Z',
    shield: 'M12 2 3.5 5.5V11c0 5 4.7 8.9 8.5 11 3.8-2.1 8.5-6 8.5-11V5.5ZM8 12l2.8 2.8L16 9',
    history: 'M3.5 11a9 9 0 1 1 1.7 6.4M3.5 5v6h5.2M12 7v5l3.3 2.5',
    swipe: 'M12 18V6m-4.5 4.5L12 6l4.5 4.5M8 21h8',
    check: 'M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9ZM8 12l3 3 5-6',
    plus: 'M12 5v14M5 12h14',
    minus: 'M5 12h14',
  };
  const icon = (name) =>
    '<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
    paths[name] +
    '"/></svg>';
  $$('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
  const modules = screens.filter((s) => s.category !== 'Platform');
  // Same PNGs and name mapping as the platform’s MetallicIcon component.
  const metallic = {
    "core-hub": "dashboard",
    "file-vault": "file-vault",
    "farm": "sustainability",
    "field-service": "maintenance",
    "inventory-erp": "logistics",
    "compliance-management-system": "audits",
    "commerce-billing": "finance",
    "agents": "automation",
    "tresle8-live": "tresle8-live",
    "personal-ops": "calendar",
    "marketing-studio": "marketing",
    "operational-resilience": "business_continuity",
    "devops": "api",
    "icctv": "icctv",
    "hr-people": "hr",
    "search-listening": "inspections",
    "knowledge-base": "knowledge_base",
    "training": "training",
    "agent-comms": "communications",
    "marketplace": "marketplace"
  };
  const moduleIcon = id =>
    '<img class="module-icon" width="28" height="28" alt="" draggable="false" src="assets/metallic/' + metallic[id] + '.png">';
  $$('[data-screen],[data-module]').forEach(el => {
    el.innerHTML = moduleIcon(el.dataset.screen || el.dataset.module);
  });
  const priority = ['marketing-studio','agents','tresle8-live','training','operational-resilience','knowledge-base','file-vault','farm','personal-ops','compliance-management-system','agent-comms','devops','icctv','search-listening','commerce-billing','hr-people','inventory-erp','field-service'];
  modules.sort((a,b)=> priority.indexOf(a.id) - priority.indexOf(b.id));

  const jump=$('#jump'), hotspots=$('#hotspots'),viewer=$('#viewer'),shot=$('#view-image'),pane=$('.view-body'), zoom=$('#magnify');
  let collection=screens,shown,enlarged=false;
  function setZoom(on) {
    enlarged = on;
    pane.classList.toggle('zoomed', enlarged);
    zoom.innerHTML = icon(enlarged ? 'minus' : 'plus');
    zoom.title = enlarged ? 'Zoom out' : 'Zoom in';
    zoom.setAttribute('aria-label', zoom.title);
    zoom.setAttribute('aria-pressed', String(enlarged));
    pane.scrollLeft = 0;
    pane.scrollTop = 0;
  }
  // Match the order of the visible rail in the original 1024px captures.
  // The clipboard opens Quality and the shield opens Resilience. Calendar
  // is available via Core Hub and the Store and has no icon on this rail.
  const railIDs = [
    'tresle8-live',
    'agents',
    'commerce-billing',
    'file-vault',
    'marketing-studio',
    'search-listening',
    'agent-comms',
    'compliance-management-system',
    'knowledge-base',
    'training',
    'operational-resilience',
    'farm',
    'devops',
    'icctv',
    'inventory-erp',
    'hr-people',
    'field-service',
  ];
  const changes = [byId.get('core-hub'), byId.get('marketplace'), ...modules];
  changes.forEach((m) => jump.add(new Option(m.name, m.id)));
  jump.addEventListener('change', () => inspect(jump.value));
  function mapScreen(shown, target, navigate, browse) {
    target.replaceChildren();
    const home = shown.id === 'core-hub',
      height = home ? 640 : 837;
    function shortcut(id, x, y, w, h, left = true, action) {
      const key = document.createElement('button'),
        title = action ? 'Browse modules' : byId.get(id).name;
      key.setAttribute('aria-label', action ? title : 'Open ' + title);
      key.style.cssText =
        'left:' +
        x / 10.24 +
        '%;top:' +
        (y / height) * 100 +
        '%;width:' +
        w / 10.24 +
        '%;height:' +
        (h / height) * 100 +
        '%';
      key.dataset.tip = title;
      if (id) key.dataset.open = id;
      if (left) key.classList.add('rail-key');
      key.addEventListener('click', action || (() => navigate(id)));
      target.append(key);
    }
    railIDs.slice(home ? 1 : 0, home ? 16 : 17).forEach((id, i) => {
      shortcut(
        id,
        home ? 12 : 14,
        home ? 23 + i * 39.9 : 33 + i * 45.28,
        home ? 44 : 48,
        home ? 38 : 44
      );
    });
    if (browse) shortcut(null, home ? 48 : 54, home ? 34 : 39, 20, 20, false, () => browse());
    if (!home) shortcut('core-hub', 950, 763, 52, 52, false);
    if (home) {
      shortcut('marketplace', 780, 47, 98, 30, false);
      ['commerce-billing','agents','compliance-management-system','personal-ops'].forEach((id,i) =>
        shortcut(id,84+228.5*i,110,219,82,false)
      );
      shortcut('commerce-billing', 884, 47, 88, 30, false);
      shortcut('agents', 522, 219, 76, 33, false);
      shortcut('personal-ops', 853, 218, 119, 35, false);
      ['icctv', 'personal-ops', 'knowledge-base'].forEach((id, i) =>
        shortcut(id, 84 + 305 * i, 453, 295, 110, false)
      );
    }
    if (shown.id === 'marketplace') {
      shortcut('commerce-billing', 862, 54, 104, 34, false);
      if (browse) {
        shortcut(null,711,139,262,30,false,() => browse());
        shortcut(null,451,139,90,30,false,() => browse('operations'));
        shortcut(null,541,139,73,30,false,() => browse('growth'));
      }
      shortcut('personal-ops', 96, 226, 435, 335, false);
      shortcut('tresle8-live', 546, 226, 436, 335, false);
      shortcut('agents', 96, 575, 435, 184, false);
      shortcut('commerce-billing', 546, 575, 436, 184, false);
    }
  }
  function inspect(id, items = screens) {
    collection = items;
    shown = byId.get(id);
    shot.hidden = false;
    shot.src = shown.screenshot;
    shot.alt = shown.name + ' workspace';
    jump.value = id;
    $('#mapped-image').classList.toggle('home-map', shown.id === 'core-hub');
    mapScreen(shown, hotspots, inspect);
    $('#view-title').textContent = shown.name;
    $('#view-description').textContent = shown.tagline;
    $('#previous').disabled = $('#next').disabled = collection.length < 2;
    if (!viewer.open) viewer.showModal();
    else if (!viewer.contains(document.activeElement)) pane.focus({ preventScroll: true });
    setZoom(false);
  }
  viewer.addEventListener('close', () => {
    shot.hidden = true;
    shot.removeAttribute('src');
    shot.alt = '';
  });
  const move = (delta) => {
    const n = collection.length;
    if (n > 1) inspect(collection[(collection.indexOf(shown) + n + delta) % n].id, collection);
  };
  $('#previous').addEventListener('click', () => move(-1));
  $('#next').addEventListener('click', () => move(1));
  zoom.addEventListener('click', () => setZoom(!enlarged));
  shot.addEventListener('click', (e) => {
    const bounds = shot.getBoundingClientRect();
    const x = (e.clientX - bounds.x) / bounds.width,
      y = (e.clientY - bounds.y) / bounds.height;
    setZoom(!enlarged);
    if (enlarged) {
      pane.scrollLeft = x * shot.offsetWidth - pane.clientWidth / 2;
      pane.scrollTop = y * shot.offsetHeight - pane.clientHeight / 2;
    }
  });
  let touch;
  pane.addEventListener(
    'touchstart',
    (e) => {
      touch = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true }
  );
  pane.addEventListener(
    'touchend',
    (e) => {
      if (enlarged || !touch) return;
      const dx = e.changedTouches[0].clientX - touch.clientX,
        dy = e.changedTouches[0].clientY - touch.clientY;
      if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.45) move(dx < 0 ? 1 : -1);
      touch = null;
    },
    { passive: true }
  );
  viewer.addEventListener('keydown', (e) => {
    if (e.target !== jump && !enlarged && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
      move(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  $$('[data-screen]').forEach((b) => b.addEventListener('click', () => inspect(b.dataset.screen)));

  const desktop = window.mountWorkspace({$, $$, byId, modules, mapScreen, moduleIcon, icon, reduced});

  // The guided examples use local sample data. Confirmation never contacts a service.
  const questions = [
    {
      sources:[['personal-ops','Calendar'],['agent-comms','Inbox']],
      states:[
        ['Two plans clash at 10:00.','A customer call overlaps your site visit. Everyone on the call is free at 11:30.','Review change'],
        ['Move the call to 11:30?','Keep the site visit at 10:00. Move the customer call to 11:30 and send a revised invite to both guests.','Confirm change'],
        ['Morning reorganised.','The site visit stays at 10:00. The customer call is now at 11:30. This example hasn’t changed your real calendar.']
      ]
    },
    {
      sources:[['hr-people','Roster'],['training','Training']],
      states:[
        ['Naledi is available.','Sam is on leave on Friday. Naledi has the required training and is free for the 14:00 shift.','Review request'],
        ['Ask Naledi to cover?','“Hi Naledi, can you cover the packing team from 14:00 to 18:00 this Friday? Please confirm before I update the roster.”','Approve draft'],
        ['Request approved.','The shift stays open until Naledi confirms. This example hasn’t sent a message or changed the roster.']
      ]
    },
    {
      sources:[['search-listening','Search'],['marketing-studio','Marketing']],
      states:[
        ['Weekend delivery.','Customers keep asking about Saturday delivery. The same question is gaining ground in search suggestions.','Review brief'],
        ['Test Saturday delivery.','Draft a campaign for the areas your drivers already cover. Ask customers to register interest and compare replies by area.','Approve brief'],
        ['Brief ready for marketing.','The team can use replies to choose a trial area. This example hasn’t published a campaign.']
      ]
    }
  ];
  function reveal(el) {
    if(!reduced.matches && el.animate) el.animate([{opacity:.25,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:330,easing:'ease-out'});
  }
  let question=0,state=0;
  const voice=$('.voice').innerHTML;
  function answer(i,n=0,animate=true){
    question=i;state=n;
    const q=questions[i], [title,copy,action]=q.states[n];
    $$('[data-question]').forEach((button,id)=>button.setAttribute('aria-pressed',String(id===i)));
    $('.brief').classList.toggle('done',n===2);
    $('.voice').innerHTML=n===2 ? icon('check') : voice;
    $('#response-title').textContent=title;
    $('#response-copy').textContent=copy;
    $('#action').textContent=action || 'Try another example';
    $('#undo').textContent=n===1?'Cancel':'Start again';
    $('#undo').hidden=n===0;
    const sources=$('#sources');
    sources.replaceChildren();
    for(const [id,label] of q.sources){
      const b=document.createElement('button');
      b.innerHTML=moduleIcon(id)+label;
      b.title='Explore '+byId.get(id).name;
      b.onclick=()=>inspect(id);
      sources.append(b);
    }
    if(animate)reveal($('#response'));
  }
  $$('[data-question]').forEach((b,i)=>b.onclick=()=>answer(i));
  $('#action').onclick=()=>state===2?answer((question+1)%questions.length):answer(question,state+1);
  $('#undo').onclick=()=>{answer(question);$('#action').focus({preventScroll:true})};
  answer(0,0,false);

  // Each path connects an outcome to three different modules.
  const pathways=[
    {
      title:['A delivery slips.','Who needs to know?'],copy:$('#solution-story p').textContent,
      name:'Protect the delivery date',
      steps:[
        ['operational-resilience','Review a supplier delay against the deliveries your team is expecting.'],
        ['inventory-erp','Check which orders you can fill from stock and which may need a new date.'],
        ['agent-comms','Review the update AI drafts for affected customers. Confirm the date before you send it.']
      ]
    },
    {
      title:['An expert leaves.','What stays behind?'],
      copy:'Ask your specialist to talk through a task. AI turns the recording into a draft guide. A colleague tests it, the team signs off, and the next person has a way to learn.',
      name:'Keep expertise in the team',
      steps:[
        ['tresle8-live','Transcribe a walkthrough while your specialist explains the decisions that matter.'],
        ['knowledge-base','Turn the transcript into a draft procedure. Ask a colleague to test the steps before publishing.'],
        ['training','Build a short course around the approved guide and check where the next person needs help.']
      ]
    },
    {
      title:['They told you twice.','Why ask again?'],
      copy:'A customer replies to a campaign on WhatsApp and follows up by email. AI drafts a reply using both messages, so your team can pick up where the customer left off.',
      name:'Keep the conversation going',
      steps:[
        ['marketing-studio','Check which offer prompted the enquiry and what the campaign promised.'],
        ['agent-comms','Review the customer’s messages from WhatsApp and email together.'],
        ['agents','Use the offer and messages to draft a reply. Let the account owner check the details before sending.']
      ]
    }
  ];
  let path=0;
  const pathDialog=$('#path-dialog');
  function changeStory(i) {
    path=i;
    const data=pathways[i];
    $$('[data-path]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    $$('#solutions .plates img').forEach((im,j)=>im.classList.toggle('selected',i===j));
    $('#solutions-title').innerHTML=data.title[0]+'<br><em>'+data.title[1]+'</em>';
    $('#solution-story p').textContent=data.copy;
    reveal($('#solution-story'));
  }
  $$('[data-path]').forEach((b,i)=>b.onclick=()=>changeStory(i));
  $('#workflow').onclick=()=>{
    $('#path-title').textContent=pathways[path].name;
    $('#connections').replaceChildren();
    for(const [id,note] of pathways[path].steps) {
      const b=document.createElement('button');
      b.innerHTML=moduleIcon(id)+'<span><strong>'+byId.get(id).name+'</strong><p>'+note+'</p></span>'+icon('expand');
      b.onclick=()=>inspect(id);
      $('#connections').append(b);
    }
    pathDialog.showModal();
    pathDialog.scrollTop=0;
  };

  const films={
    opening:{name:'Opening day',poster:'studio',text:'[Instrumental music] A team in Cape Town opens a new site tomorrow. The site inspection has passed and the opening campaign is scheduled, but two staff inductions are outstanding. Asked what could delay opening, TRESLE8 Live finds a time when both people are free. A manager confirms the 15:00 session. Later that day both inductions are complete. The team is ready to open.'},
    evidence:{name:'Five to nine',poster:'evidence',text:'It’s five to nine. Your auditor has one question. Which procedure did the night shift actually sign? AI compares the signed record with the current procedure. They differ. Your supervisor gets the new sign-off and files both records together. What would you want to find before nine?'}
  };
  const projector=$('#projector'),movie=$('#movie');
  function screenFilm(id) {
    const film=films[id],base='assets/films/'+id;
    $('#movie-name').textContent=film.name;
    $('#transcript p').textContent=film.text;
    $('#transcript').open=false;
    $('#media-error').hidden=true;
    $('#direct').href=base+'.mp4';
    movie.poster='assets/motion/'+film.poster+'.webp';
    movie.setAttribute('aria-label',film.name);
    movie.innerHTML='<source type="video/mp4" src="'+base+'.mp4"><source type="video/webm" src="'+base+'.webm"><track kind="captions" label="English" srclang="en" src="'+base+'.vtt">';
    movie.querySelector('source:last-of-type').onerror=()=>{if(projector.open)$('#media-error').hidden=false};
    movie.load();
    projector.showModal();
    projector.scrollTop=0;
    movie.play().catch(()=>{if(movie.error)$('#media-error').hidden=false});
  }
  $$('[data-film]').forEach(b=>b.onclick=()=>screenFilm(b.dataset.film));
  projector.onclose=()=>{ movie.pause();movie.replaceChildren();movie.removeAttribute('src');movie.load() };
  const plansDialog = $('#plans-dialog'), openPlans = $('#open-plans');
  if (plansDialog && openPlans) {
    openPlans.onclick = () => {
      plansDialog.showModal();
      plansDialog.scrollTop = 0;
    };
    plansDialog.addEventListener('close', () => {
      if (slots[current].id === 'founders') openPlans.focus({ preventScroll: true });
    });
  }
  $$('dialog').forEach(d=>{
    $('.close',d).onclick=()=>d.close();
    d.onclick=e=>{
      if(e.target!==d)return;
      const r=d.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
    }
  });

  const menu=$('.menu'),head=$('.head'), pager=$('#steps'), advance=$('#advance'),retreat=$('#retreat');
  const slidePrev=$('#slide-prev'), slideNext=$('#slide-next');
  const lens=$('#aperture'), aliases={showcase:'platform',approach:'solutions'};
  const ease='cubic-bezier(.65,.01,.16,1)', lift='cubic-bezier(.2,.74,.23,1)';
  let current=0, animations=[], unlockAt=0, timer, revealTimer;
  function closeMenu(){
    head.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
  }
  menu.onclick=(event)=>{
    const open=head.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(open));
    if(open&&!event.detail)$('#nav-links a').focus({preventScroll:true});
  };
  head.addEventListener('focusout',e=>{ if(!head.contains(e.relatedTarget))closeMenu() });
  slots.forEach((section,n)=>{
    const b=document.createElement('button');
    b.title=section.dataset.name;
    b.setAttribute('aria-label',section.dataset.name);
    b.onclick=()=>go(n);
    pager.append(b);
  });
  const stepButtons=$$('button',pager);
  function indexOfHash(hash){
    const name=hash.slice(1);
    return slots.findIndex(el=>el.id===(aliases[name]||name));
  }
  function updateNavigation(){
    const section=slots[current],last=current===slots.length-1;
    if (section.id !== 'modules') desktop.collapse();
    document.body.dataset.view=section.id;
    slots.forEach((s,i)=>{
      s.inert=i!==current;
      s.classList.toggle('active',i===current);
      if(i===current)stepButtons[i].setAttribute('aria-current','step');
      else stepButtons[i].removeAttribute('aria-current');
    });
    for(const a of $$('#nav-links a')){
      if(a.hash==='#'+section.id)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
    $('#art-controls').hidden=current!==0;
    retreat.hidden=!current;
    for (const hint of $$('.mouse,.swipe-hint', advance)) hint.hidden = last;
    $('span',advance).textContent=!current?(matchMedia('(pointer:coarse)').matches?'Swipe to explore':'Scroll to explore'):last?'© TRESLE8 (PTY) LTD 2026':'Next · '+slots[current+1].dataset.name;
    advance.disabled=last;
    advance.style.opacity=last?'1':'';
    if (slidePrev) {
      const prevSlot = slots[current - 1];
      slidePrev.disabled = !prevSlot;
      const label = prevSlot ? 'Previous section: ' + prevSlot.dataset.name : 'Previous section';
      slidePrev.title = label;
      slidePrev.setAttribute('aria-label', label);
    }
    if (slideNext) {
      const nextSlot = slots[current + 1];
      slideNext.disabled = !nextSlot;
      const label = nextSlot ? 'Next section: ' + nextSlot.dataset.name : 'Next section';
      slideNext.title = label;
      slideNext.setAttribute('aria-label', label);
    }
    if(current===0)window.dispatchEvent(new CustomEvent('mark-state',{detail:'active'}));
  }
  function finish(){
    for(const a of animations)a.cancel();
    animations=[];
    clearTimeout(timer);
    clearTimeout(revealTimer);
    document.body.classList.remove("switching");
    for(const section of slots)section.classList.remove('out');
    if(current)window.dispatchEvent(new CustomEvent('mark-state',{detail:'hidden'}));
  }
  function animate(el,frames,duration,delay=0,easing=ease){
    if(el)animations.push(el.animate(frames,{duration,delay,easing,fill:'both'}));
  }
  // Map the rim, the workspace window and the cinematic masks to the same screen coordinates.
  function bounds(section){
    let target=$('.target',section);
    if(!target?.offsetWidth)return {x:0,y:0,w:innerWidth,h:innerHeight,r:0};
    const {x,y,width:w,height:h}=target.getBoundingClientRect();
    return {x,y,w,h,r:section.id==='top'?w/2:parseFloat(getComputedStyle(target).borderRadius)||22}
  }
  function morph(from,to,dir){
    const a=bounds(from),b=bounds(to);
    const xy=({x,y,w,h,r})=>({left:x+'px',top:y+'px',width:w+'px',height:h+'px',borderRadius:r+'px'});
    const mask=({x,y,w,h,r})=>'inset('+[y,innerWidth-x-w,innerHeight-y-h,x].map(v=>v+'px').join(' ')+' round '+r+'px)';
    const va=$('.visual',from),vb=$('.visual',to);
    const full={x:0,y:0,w:innerWidth,h:innerHeight,r:0};
    const fullA=from.classList.contains('cinema'),fullB=to.classList.contains('cinema');
    const curvedA=from.id==='top',curvedB=to.id==='top';
    const point=(sign,d)=>'translate3d(0,'+sign*d+'px,0)';
    from.classList.add('out');
    document.body.classList.add('switching');
    revealTimer=setTimeout(()=>document.body.classList.remove('switching'),625);
    animate(lens,[xy(a),xy(b)],890);
    animate(lens,[{opacity:0},{opacity:.82,offset:.32},{opacity:.48,offset:.62},{opacity:0}],890,0,'linear');
    if(curvedA)window.dispatchEvent(new CustomEvent('mark-state',{detail:'leave'}));
    if(curvedB)window.dispatchEvent(new CustomEvent('mark-state',{detail:'enter'}));
    // Editorial copy changes in place while the shared frame moves, with no page-height translation.
    animate($('.copy',from),[{opacity:1,transform:'none'},{opacity:0,transform:point(-dir,28)+' scale(.978)'}],315,0,'ease-in');
    const pieces=$$('.copy > *',to);
    pieces.forEach((p,i)=>animate(p,[{opacity:0,transform:point(dir,28)},{opacity:1,transform:'none'}],515,310+i*47,lift));
    if(fullA){
      animate(va,[{clipPath:mask(full),opacity:1},{clipPath:mask(b),opacity:0}],820);
    }else if(!fullB){
      // A rounded workspace changes aspect ratio as the old contents dissolve.
      animate(va,[{transform:'none',opacity:1},{transform:curvedA?'scale(1.26)':'perspective(1300px) scale(.91) rotateY(-6deg)',opacity:0}],490);
    }else{
      animate(va,[{opacity:1,transform:'none'},{opacity:0,transform:'scale(1.12)'}],635);
    }
    if(fullB){
      animate(vb,[{clipPath:mask(a),opacity:0},{clipPath:mask(full),opacity:1}],890);
    }else{
      const vx=a.x+a.w/2-b.x-b.w/2,vy=a.y+a.h/2-b.y-b.h/2;
      const origin='translate3d('+vx*.17+'px,'+vy*.17+'px,0) scale('+(fullA?1.12:.86)+')';
      animate(vb,[{opacity:0,transform:origin,borderRadius:curvedA?'110px':'25px'},{opacity:1,transform:'none',borderRadius:curvedB?'50%':b.r+'px'}],630,252,lift);
    }
    timer=setTimeout(finish,1060);
  }
  function go(n,hashMode='push',focus=true) {
    if(n<0||n>=slots.length||$('dialog[open]'))return;
    closeMenu();
    const from=slots[current],to=slots[n],dir=Math.sign(n-current);
    if(n===current){to.scrollTop=0;return}
    finish();
    document.body.classList.add('navigated');
    current=n;
    to.scrollTop=0;
    updateNavigation();
    if(hashMode!=='read'){
      try {history[hashMode==='push'?'pushState':'replaceState'](null,'','#'+to.id)} catch {}
    }
    if(focus&&(!head.contains(document.activeElement)||document.activeElement.closest('#nav-links'))) {
      $('h1,h2',to).focus({preventScroll:true});
    }
    const motion=!reduced.matches&&typeof to.animate==='function';
    if(motion)morph(from,to,dir);
    else finish();
    unlockAt=performance.now()+(motion?810:260);
  }
  function next(d){
    if(performance.now()<unlockAt)return;
    go(current+d,'replace',false);
  }
  advance.onclick=()=>go(current+1);
  retreat.onclick=()=>go(current-1);
  if(slidePrev)slidePrev.onclick=()=>go(current-1);
  if(slideNext)slideNext.onclick=()=>go(current+1);
  $('#return').onclick=()=>go(0);
  document.addEventListener('click',e=>{
    if(!e.target.closest('.menu'))closeMenu();
    const a=e.target.closest('a[href^="#"]');
    if(!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return;
    const n=indexOfHash(a.hash);
    if(n===-1)return;
    e.preventDefault();go(n);
  });
  window.addEventListener('hashchange',()=>go(Math.max(0,indexOfHash(location.hash)),'read'));
  const editing=el=>!!(el?.closest?.('input,textarea,select,[contenteditable=true]'));
  const blocked=()=>!!$('dialog[open]')||head.classList.contains('open');
  const position=()=>{
    const el=slots[current];
    return {top:el.scrollTop<=2,bottom:el.scrollTop+el.clientHeight>=el.scrollHeight-2}
  };
  function room(d,p=position()){ return d>0?!p.bottom:!p.top }
  // Leave zoom gestures, small screens with overflow and open dialogs to native scrolling.
  let accumulated=0,lastWheel=0,wheelDirection=0,consumed=false;
  window.addEventListener('wheel',e=>{
    if(e.ctrlKey||e.metaKey||blocked()||e.defaultPrevented||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;
    if(e.target?.closest?.('select') || desktop.expanded())return;
    const now=performance.now(),dir=Math.sign(e.deltaY),raw=Math.abs(e.deltaY)*(e.deltaMode===1?18:e.deltaMode===2?innerHeight:1);
    if(now-lastWheel>175||dir!==wheelDirection){accumulated=0;consumed=false}
    lastWheel=now;wheelDirection=dir;
    if(desktop.canScroll(e.target,dir)){consumed=true;return}
    if(room(dir)){
      if(!slots[current].contains(e.target)){e.preventDefault();slots[current].scrollBy({top:dir*raw});}
      return;
    }
    if(e.cancelable)e.preventDefault();
    if(consumed||now<unlockAt)return;
    accumulated+=raw;
    if(accumulated>=32){consumed=true;next(dir)}
  },{passive:false});
  let gesture;
  document.addEventListener('touchstart',e=>{
    gesture=null;
    if(e.touches.length!==1||blocked()||editing(e.target))return;
    const finger=e.touches[0];
    gesture={pan:desktop.pans(e.target),inside:desktop.edges(e.target),x:finger.clientX,y:finger.clientY,index:current,edges:position(),time:performance.now(),art:e.target?.closest?.('.object')};
  },{passive:true});
  document.addEventListener('touchcancel',()=>gesture=null,{passive:true});
  document.addEventListener('touchend',e=>{
    const g=gesture; gesture=null;
    if(!g||blocked()||g.index!==current||e.touches.length)return;
    const dx=g.x-e.changedTouches[0].clientX,dy=g.y-e.changedTouches[0].clientY;
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5&&!g.art){
      if(slots[current].id==='solutions')changeStory((path+Math.sign(dx)+pathways.length)%pathways.length);
      if(slots[current].id==='modules'&&!g.pan)desktop.step(Math.sign(dx));
      return;
    }
    if(Math.abs(dy)<Math.abs(dx)*1.18||Math.abs(dy)<(performance.now()-g.time<380?29:51))return;
    const dir=Math.sign(dy);
    if(!desktop.expanded() && !room(dir,g.edges) && (!g.inside || !room(dir,g.inside)))next(dir);
  },{passive:true});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&head.classList.contains('open')){closeMenu();menu.focus();return}
    if(e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||blocked()||editing(e.target))return;
    if(e.key===' '&&e.target?.closest?.('a,button,summary'))return;
    if(slots[current].id==='modules' && desktop.key(e))return;
    if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:slots.length-1);return}
    const d=['ArrowDown','ArrowRight','PageDown'].includes(e.key)?1:
      ['ArrowUp','ArrowLeft','PageUp'].includes(e.key)?-1:e.key===' '?e.shiftKey?-1:1:0;
    if(!d)return;
    if(room(d)){e.preventDefault();slots[current].scrollBy({top:d*(e.key.startsWith('Arrow')?65:innerHeight*.7)});return;}
    e.preventDefault();
    if(!e.repeat)go(current+d);
  });
  document.documentElement.classList.add('deck');
  current=Math.max(0,indexOfHash(location.hash));
  updateNavigation();
})();
