'use strict';
/* Only the original platform capture appears in the display. The links over
   it are transparent buttons positioned in the source image's coordinates. */
window.mountWorkspace = function ({ $, $$, byId, modules, mapScreen, moduleIcon, icon, reduced }) {
  const scene = $('#modules'), machine = $('#machine'), viewport = $('#screen-scroll');
  const sheet = $('#display-sheet'), nav = $('#screen-nav'), display = $('#platform-screen');
  const expand = $('#os-expand'), fit = $('#fit-screen'), play = $('#play-demo');
  const picker = $('#module-picker'), search = $('#search-modules'), group = $('#group-modules');
  const list = $('#picker-list'), clear = $('#clear-modules'), launcher = $('#all-apps');
  const cursor = $('#tour-cursor'), guide = $('#screen-guide'), tagline = $('#selection-tagline');
  const portrait = matchMedia('(max-aspect-ratio:11/10) and (min-height:515px)');
  const sequence = ['core-hub', ...modules.map(m => m.id), 'marketplace'];
  let current = 'core-hub', size = 'auto', playing = false, timer = 0;
  let drag = null, didDrag = false, request = 0;
  const expanded = () => scene.classList.contains('os-expanded');
  const pans = el => viewport.contains(el) && viewport.scrollWidth > viewport.clientWidth + 2;
  const setLabel = (el, name) => {
    el.title = name;
    el.setAttribute('aria-label', name);
  };
  function edges(el) {
    if (!viewport.contains(el)) return null;
    return {
      top: viewport.scrollTop <= 2,
      bottom: viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 2
    };
  }
  function canScroll(el, dir) {
    const p = edges(el);
    return p && !(dir > 0 ? p.bottom : p.top);
  }
  function adjust(reset = false) {
    machine.dataset.size = size;
    expand.setAttribute('aria-pressed', String(expanded()));
    expand.innerHTML = icon(expanded() ? 'collapse' : 'expand');
    setLabel(expand, expanded() ? 'Exit expanded view' : 'Expand workspace');
    const overflow = viewport.scrollHeight > viewport.clientHeight + 2 || pans(viewport);
    fit.innerHTML = icon(overflow ? 'fit' : 'plus');
    fit.classList.toggle('is-fit',overflow);
    setLabel(fit, overflow ? 'Fit whole screen' : 'Zoom in');
    if (reset) viewport.scrollTo({top:0,left:0,behavior:'instant'});
  }
  function setExpanded(open) {
    scene.classList.toggle('os-expanded', open);
    document.body.classList.toggle('using-os', open);
    scene.scrollTop = 0;
    size = open ? (portrait.matches ? 'zoom' : 'wide') : 'auto';
    adjust(true);
  }
  function collapse() {
    stop();
    if (expanded()) setExpanded(false);
  }
  function zoomAt(event) {
    stop();
    const box = sheet.getBoundingClientRect();
    const x = event ? (event.clientX-box.left)/box.width : 0;
    const y = event ? (event.clientY-box.top)/box.height : 0;
    const overflow = viewport.scrollHeight > viewport.clientHeight+2 || pans(viewport);
    if (!event && overflow) {
      size = 'fit';
      adjust(true);
      return;
    }
    if (!expanded() && portrait.matches) {
      setExpanded(true);
    } else {
      size = portrait.matches || expanded() || machine.clientWidth >= $('.device-area').clientWidth-3 ? 'zoom' : 'wide';
      adjust(true);
      if (!pans(viewport) && viewport.scrollHeight <= viewport.clientHeight+2) {
        size='zoom';
        adjust(true);
      }
    }
    const left=x*sheet.offsetWidth-viewport.clientWidth/2;
    viewport.scrollLeft=left<sheet.offsetWidth*.075 ? 0 : left;
    viewport.scrollTop=y*sheet.offsetHeight-viewport.clientHeight/2;
  }
  expand.onclick = () => { stop(); setExpanded(!expanded()); };
  fit.onclick = () => zoomAt();
  sheet.onclick = e => {
    if (e.target.closest('button') || didDrag) return;
    if (portrait.matches && !expanded()) zoomAt(e);
  };
  viewport.addEventListener('pointerdown', e => {
    stop();
    didDrag = false;
    if (e.pointerType !== 'mouse' || e.button !== 0 || !pans(e.target)) return;
    drag = {x:e.clientX,y:e.clientY,sx:viewport.scrollLeft,sy:viewport.scrollTop};
  });
  viewport.addEventListener('pointermove', e => {
    if (!drag || e.buttons !== 1) return;
    const x = e.clientX-drag.x, y=e.clientY-drag.y;
    if (!didDrag && Math.hypot(x,y)<5) return;
    didDrag = true;
    viewport.setPointerCapture(e.pointerId);
    machine.classList.add('dragging');
    viewport.scrollTo(drag.sx-x,drag.sy-y);
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) {
    viewport.addEventListener(type, () => {
      drag = null;
      machine.classList.remove('dragging');
    });
  }
  viewport.addEventListener('wheel', stop, {passive:true});
  viewport.addEventListener('click', e => {
    if (didDrag) {
      e.preventDefault();
      e.stopImmediatePropagation();
      didDrag = false;
    }
  },true);

  // Leave the previous image intact until the destination PNG is decoded.
  function show(id, automatic = false, ready) {
    if (!automatic) stop();
    if (!byId.has(id)) return;
    const item = byId.get(id), token = ++request;
    const apply = () => {
      if (token !== request) return;
      const changed = current !== id;
      const hadFocus = nav.contains(document.activeElement);
      const height = id === 'core-hub' ? 640 : 837;
      current = id;
      display.src = item.screenshot;
      display.alt = (item.name.startsWith('TRESLE8') ? '' : 'TRESLE8 ') + item.name + '. ' + item.tagline;
      display.height = height;
      machine.style.setProperty('--ratio', 1024/height);
      $('#selection-mark').innerHTML = moduleIcon(id);
      $('#selection-name').textContent = $('#modules-title').textContent = item.name;
      if (tagline) {
        tagline.textContent = item.tagline;
        tagline.title = item.tagline;
      }
      launcher.title = item.name + ' · Browse all 18 modules';
      guide.textContent = item.tagline;
      mapScreen(item, nav, show, openPicker);
      if (hadFocus) viewport.focus({preventScroll:true});
      adjust(true);
      if (changed && !reduced.matches && sheet.animate) {
        sheet.animate([{opacity:.58},{opacity:1}],{duration:240,easing:'ease-out'});
      }
      ready?.();
    };
    if (display.getAttribute('src') === item.screenshot) return apply();
    const next = new Image();
    next.src = item.screenshot;
    next.decode().then(apply).catch(() => {
      if (token === request) {
        stop();
        guide.textContent = 'Screen unavailable. Select another module or try again.';
        $('#selection-name').textContent = 'Try again';
      }
    });
  }
  function step(delta) {
    show(sequence[(sequence.indexOf(current)+sequence.length+delta)%sequence.length]);
  }
  $$('[data-step]',scene).forEach(b => b.onclick = () => step(Number(b.dataset.step)));

  // The catalogue belongs to the site and stays separate from the product.
  function filter() {
    const term = search.value.trim().toLowerCase();
    const system = ['core-hub','marketplace'].map(id => byId.get(id));
    const results = [...system, ...modules].filter(item =>
      item.filterGroups.includes(group.value) &&
      [item.name,item.tagline,item.category,item.id].join(' ').toLowerCase().includes(term));
    const matches = results.filter(m => m.category !== 'Platform').length;
    list.replaceChildren();
    for (const item of results) {
      const b = document.createElement('button');
      b.innerHTML = moduleIcon(item.id);
      b.append(document.createTextNode(item.name));
      b.title = item.tagline;
      if (current === item.id) b.setAttribute('aria-current','true');
      b.onclick = () => { picker.close(); show(item.id); };
      list.append(b);
    }
    list.scrollTop = 0;
    const summary = matches === 1 ? '1 module' : matches + ' modules';
    $('#match-count').textContent = !results.length ? 'No matching modules' :
      !matches ? 'Platform screens' : summary + (results.length>matches ? ' · ' + results.filter(m=>m.category==='Platform').map(m=>m.name).join(' · ') : '');
    clear.hidden = !term && group.value === 'all';
  }
  function openPicker(category='all') {
    stop();
    search.value='';
    group.value=category;
    filter();
    const touch = matchMedia('(pointer:coarse)').matches;
    search.autofocus = !touch;
    picker.showModal();
    if (touch) $('.close',picker).focus({preventScroll:true});
    else search.focus({preventScroll:true});
  }
  launcher.onclick=()=>openPicker();
  search.oninput = group.onchange = filter;
  search.onkeydown = e => {
    if (e.key==='Enter' && list.childElementCount===1) list.firstElementChild.click();
  };
  clear.onclick = () => { group.value='all'; search.value=''; filter(); search.focus({preventScroll:true}); };

  // The tour follows the visible links on the actual pages.
  const route = ['core-hub','marketplace','tresle8-live','marketing-studio','file-vault',
    'knowledge-base','training','compliance-management-system','core-hub','personal-ops'];
  function stop() {
    if (!playing) return;
    clearTimeout(timer);
    request++;
    playing = false;
    cursor.hidden = true;
    cursor.classList.remove('pressing');
    play.classList.remove('is-playing');
    setLabel(play,'Play tour');
    viewport.scrollTo({top:viewport.scrollTop,left:viewport.scrollLeft,behavior:'instant'});
  }
  function glide(x,y) {
    cursor.style.transform = 'translate3d('+(viewport.offsetLeft+x)+'px,'+(viewport.offsetTop+y)+'px,0)';
  }
  function advance(i) {
    if (!playing) return;
    if (i === route.length) return stop();
    const id = route[i], target = $('[data-open="'+id+'"]',nav);
    if (!target) return stop();
    const x = target.offsetLeft + target.offsetWidth*.56;
    const y = target.offsetTop + target.offsetHeight*.52;
    const out = x < viewport.scrollLeft || y < viewport.scrollTop ||
      x > viewport.scrollLeft+viewport.clientWidth-20 || y > viewport.scrollTop+viewport.clientHeight-16;
    const move = () => {
      if (!playing) return;
      if (!reduced.matches) {
        cursor.hidden=false;
        cursor.getBoundingClientRect();
        glide(Math.min(viewport.clientWidth-22, x-viewport.scrollLeft), Math.min(viewport.clientHeight-26, y-viewport.scrollTop));
      }
      timer=setTimeout(() => {
        cursor.classList.add('pressing');
        timer=setTimeout(() => {
          cursor.classList.remove('pressing');
          cursor.hidden=true;
          show(id,true, () => {
            timer=setTimeout(() => advance(i+1),2850);
          });
        },180);
      },reduced.matches?0:900);
    };
    if (!out) return move();
    viewport.scrollTo({left:x-viewport.clientWidth/2,top:y-viewport.clientHeight/2,behavior:reduced.matches?'instant':'smooth'});
    timer=setTimeout(move,650);
  }
  play.onclick = () => {
    if (playing) return stop();
    playing=true;
    play.classList.add('is-playing');
    setLabel(play,'Stop tour');
    if (size==='zoom') size='fit';
    show(route[0],true, () => {
      glide(viewport.clientWidth*.53, viewport.clientHeight*.56);
      timer=setTimeout(() => advance(1),1900);
    });
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  function key(e) {
    const k=e.key;
    if (k==='Escape' && (playing || expanded())) {
      e.preventDefault();
      if (playing) stop(); else collapse();
      return true;
    }
    if (k==='ArrowLeft' || k==='ArrowRight') {
      e.preventDefault();
      step(k==='ArrowRight'?1:-1);
      return true;
    }
    if (expanded() && (k==='Home'||k==='End')) {
      e.preventDefault();stop();
      viewport.scrollTop=k==='Home'?0:viewport.scrollHeight;
      return true;
    }
    if (!['ArrowDown','ArrowUp','PageDown','PageUp',' '].includes(k)) return false;
    const dir = ['ArrowUp','PageUp'].includes(k) || (k===' ' && e.shiftKey) ? -1 : 1;
    if (!expanded() && !canScroll(viewport,dir)) return false;
    e.preventDefault();
    stop();
    viewport.scrollBy({top:dir*(k.startsWith('Arrow')?70:viewport.clientHeight*.75)});
    return true;
  }
  portrait.addEventListener('change', () => {
    stop();
    size=expanded()?(portrait.matches?'zoom':'wide'):'auto';
    adjust(true);
  });
  new ResizeObserver(() => adjust()).observe(viewport);
  show(current);
  return {step,edges,canScroll,pans,expanded,collapse,key};
};
