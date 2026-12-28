'use strict';
(() => {
  const one = s => document.querySelector(s);
  const opener = one('#opener');
  if (!opener) return;
  const root = document.documentElement;
  const groups = document.querySelectorAll('.helplinks > details');
  if (groups.length) {
    const columns = matchMedia('(min-width: 550px)');
    const setGroups = () => {
      for (const group of groups)
        group.open = columns.matches || group.contains(document.activeElement);
    };
    setGroups();
    columns.addEventListener('change', setGroups);
  }
  const mast = one('.mast'), dock = one('body > .dock');
  const brand = one('.mast .brand'), name = brand.querySelector('span');
  const measure = () => {
    brand.classList.remove('compact');
    if (name.scrollWidth > name.clientWidth + 1 || name.offsetHeight > 52 || name.getBoundingClientRect().right > opener.getBoundingClientRect().left - 4)
      brand.classList.add('compact');
    root.style.setProperty('--head', mast.offsetHeight + 'px');
    root.style.setProperty('--foot', dock.offsetHeight + 'px');
  };
  measure();
  const watcher = new ResizeObserver(measure);
  [mast,dock,root].forEach(n => watcher.observe(n));
  const fallback = one('#menu'), menu = document.createElement('dialog');
  menu.id = 'menu';
  menu.setAttribute('aria-labelledby','menutitle');
  menu.append(...fallback.childNodes);
  fallback.replaceWith(menu);
  const ring = one('#ringbox');
  const opened = new Map();
  function show(box, from) {
    opened.set(box,from);
    box.showModal();
    const area = box.querySelector(box === menu ? '.rows' : '.callbody');
    function hint() {
      const more = area.scrollHeight > area.clientHeight + 1;
      if (more) box.classList.add('hasMore');
      else box.classList.remove('hasMore');
    }
    hint();
    if (box.hintObserver === undefined) {
      box.hintObserver = new ResizeObserver(hint);
      box.hintObserver.observe(area);
    }
    box.querySelector('.close').focus();
    if (box === menu) {
      opener.setAttribute('aria-expanded','true');
      box.querySelector('.rows').scrollTop = 0;
    }
  }
  for (const box of [menu,ring]) {
    box.addEventListener('close', () => {
      if (box === menu) opener.setAttribute('aria-expanded','false');
      const back = opened.get(box);
      if (back && back.isConnected) back.focus({preventScroll:true});
      opened.delete(box);
    });
    box.querySelector('.close').onclick = e => {e.preventDefault();box.close()};
    box.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        box.close();
        return;
      }
      if (e.key !== 'Tab') return;
      const controls = [...box.querySelectorAll('a,button')].filter(n=>n.getClientRects().length);
      const last = controls.at(-1), first = controls[0];
      if (e.shiftKey && document.activeElement === first) {e.preventDefault();last.focus()}
      if (!e.shiftKey && document.activeElement === last) {e.preventDefault();first.focus()}
    });
  }
  opener.setAttribute('aria-haspopup','dialog');
  opener.setAttribute('aria-controls','menu');
  opener.setAttribute('aria-expanded','false');
  opener.onclick = e => {e.preventDefault();show(menu,opener)};
  let timer;
  document.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!link || link.classList.contains('close') || link === opener) return;
    const dest = link.getAttribute('href');
    if (dest && dest.indexOf('tel:') === 0 && !link.closest('#ringbox') && matchMedia('(min-width:768px) and (hover:hover)').matches) {
      e.preventDefault();
      show(ring,link);
      return;
    }
    if (menu.open) {opened.delete(menu);menu.close()}
    if (dest === location.hash) setTimeout(follow,0);
  });
  function follow() {
    if (menu.open && location.hash !== '#menu') {opened.delete(menu);menu.close()}
    if (location.hash === '#menu') {
      if (!menu.open) show(menu,opener);
      return;
    }
    const n = document.getElementById(location.hash.slice(1));
    if (!n) return;
    if (/^#(day|details|confirmed|calendar|choice)/.test(location.hash)) {
      n.focus({preventScroll:true});
      const start = location.hash.startsWith('#day') ? one('#calendar') : n;
      start.scrollIntoView({block:'start'});
    }
  }
  window.addEventListener('hashchange',follow);
  follow();
  document.addEventListener('focusin',e=>{
    const n=e.target;
    if (!n.matches('a,button,summary,input') || n.closest('dialog,header,.dock') || n.matches('.skip')) return;
    const b=n.getBoundingClientRect();
    if (b.top<mast.offsetHeight || b.bottom>innerHeight-dock.offsetHeight)
      n.scrollIntoView({block:'center'});
  });
})();

(function(){var n=document.querySelector('.ny-band');if(n&&new Date()>new Date('2027-02-01T00:00:00Z'))n.remove()})();

document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button.vfacade');if(!b)return;var x=b.parentElement,r=x.getBoundingClientRect();if(r.width&&r.height){x.style.aspectRatio=r.width+' / '+r.height;x.classList.add('playing-film')}},true);

(function(){var opener=null,was=false;document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="widget/booking"]');if(a)opener=a},true);function sync(){var m=document.querySelector('.book-modal');if(!m)return;var open=!m.hidden;if(open===was)return;was=open;[].forEach.call(document.body.children,function(c){if(c!==m&&c.tagName!=='SCRIPT'){if(open)c.setAttribute('inert','');else c.removeAttribute('inert')}});if(open){var b=m.querySelector('.bmclose');if(b)b.focus()}else if(opener&&opener.focus){opener.focus()}}new MutationObserver(sync).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']})})();

(function(){window.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#menu a'),m=document.getElementById('menu');if(a&&m&&m.open&&!a.classList.contains('close')){m.close();setTimeout(function(){var id=(a.hash||'').slice(1),t=id&&a.pathname===location.pathname&&document.getElementById(id);if(t){if(!t.hasAttribute('tabindex'))t.setAttribute('tabindex','-1');t.focus({preventScroll:true})}},0)}},true)})();
(function(){var g=document.querySelector('.eye .eye-iris');if(!g||!window.matchMedia)return;var rm=matchMedia('(prefers-reduced-motion: reduce)'),tx=0,ty=0,cx=0,cy=0,raf=0;function step(){cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;g.setAttribute('transform','translate('+cx.toFixed(2)+' '+cy.toFixed(2)+')');raf=(Math.abs(tx-cx)>.05||Math.abs(ty-cy)>.05)?requestAnimationFrame(step):0}function still(){tx=0;ty=0;cx=0;cy=0;if(raf){cancelAnimationFrame(raf);raf=0}g.removeAttribute('transform')}function move(x,y){if(rm.matches)return;var r=g.ownerSVGElement.getBoundingClientRect(),dx=x-(r.left+r.width/2),dy=y-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,m=Math.min(1,d/420);tx=dx/d*m*15;ty=dy/d*m*6;if(!raf)raf=requestAnimationFrame(step)}if(rm.addEventListener)rm.addEventListener('change',function(){if(rm.matches)still()});if(matchMedia('(hover:hover) and (pointer:fine)').matches)addEventListener('pointermove',function(e){if(e.pointerType==='mouse')move(e.clientX,e.clientY)},{passive:true})})();
