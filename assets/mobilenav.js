/* Mobile menu, drill-down style. One file for every page, active at 900px wide and below.
   Layer 1: sections. Layer 2: a section's groups. Layer 3: a group's links.
   Each layer slides in with Back + a title; rows carry a title, a grey line under it, and › when they go deeper.
   The menu items are read from the homepage's own nav, so every page shows the same, current menu. */
(function(){
  var W=900;
  var I={ /* 24x24 stroke icons */
    icm:'<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    tools:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    resources:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    pipeline:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="12" r="3"/><path d="M6 9v6"/><path d="M8.6 7.5 15.4 10.5"/>',
    design:'<path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
    workflows:'<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h6a3 3 0 0 1 3 3v6"/>',
    activity:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    intel:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    dot:'<circle cx="12" cy="12" r="3"/>'
  };
  function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(I[k]||I.dot)+'</svg>'}
  var CHEV='<svg class="mn-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
  var BACK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>';

  var css=`
@media(max-width:${W}px){
  header.mnav-on{height:60px!important;min-height:60px!important;padding-top:0!important;padding-bottom:0!important;flex-wrap:nowrap!important}
  header.mnav-on>nav{display:none!important}
  .mnav-btn{display:flex!important}
  #menuBtn{display:none!important}
  body.mnav-lock{overflow:hidden}
}
.mnav-btn{display:none;margin-left:auto;width:44px;height:44px;align-items:center;justify-content:center;background:none;border:0;color:#fafafa;cursor:pointer;flex:none;padding:0}
.mnav-btn span{position:relative;display:block;width:22px;height:2px;background:currentColor;border-radius:2px}
.mnav-btn span::before,.mnav-btn span::after{content:"";position:absolute;left:0;width:22px;height:2px;background:currentColor;border-radius:2px}
.mnav-btn span::before{top:-7px}.mnav-btn span::after{top:7px}

.mn-sheet{position:fixed;inset:0;z-index:1000;background:#09090b;color:#fafafa;display:flex;flex-direction:column;font-family:Geist,system-ui,-apple-system,sans-serif;opacity:0;visibility:hidden;transition:opacity .2s,visibility .2s;-webkit-font-smoothing:antialiased}
.mn-sheet.on{opacity:1;visibility:visible}
.mn-head{flex:none;height:60px;display:flex;align-items:center;justify-content:space-between;padding:0 max(3vw,16px);border-bottom:1px solid #1f1f23}
.mn-brand{font-weight:700;font-size:17px;letter-spacing:-.03em;color:#fafafa;text-decoration:none}
.mn-x{width:44px;height:44px;margin-right:-10px;display:flex;align-items:center;justify-content:center;background:none;border:0;color:#a1a1aa;cursor:pointer}
.mn-x svg{width:22px;height:22px}
.mn-body{position:relative;flex:1;overflow:hidden}
.mn-panel{position:absolute;inset:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 12px 48px;transition:transform .28s cubic-bezier(.2,.8,.2,1),opacity .28s;background:#09090b}
.mn-panel.right{transform:translateX(100%);opacity:0}
.mn-panel.left{transform:translateX(-30%);opacity:0}
.mn-back{display:flex;align-items:center;gap:6px;padding:14px 12px 6px;background:none;border:0;color:#a1a1aa;font:inherit;font-size:15px;cursor:pointer}
.mn-back svg{width:16px;height:16px}
.mn-title{margin:0;padding:10px 12px 14px;font-size:22px;font-weight:400;letter-spacing:-.02em}
.mn-row{display:flex;align-items:center;gap:14px;width:100%;padding:13px 12px;border:0;border-radius:10px;background:none;color:#fafafa;text-align:left;text-decoration:none;font:inherit;cursor:pointer}
.mn-row:active,.mn-row:hover{background:#18181b}
.mn-row[aria-disabled=true]{cursor:default;background:none}
.mn-row[aria-disabled=true] .mn-t{color:#71717a}
.mn-row[aria-current=page] .mn-t{color:#ffc2dd}
.mn-ico{flex:none;width:20px;height:20px;color:#a1a1aa;display:flex}
.mn-ico svg{width:20px!important;height:20px!important;color:#a1a1aa!important}
.mn-txt{flex:1;min-width:0}
.mn-t{display:block;font-size:15px;font-weight:500;line-height:1.35}
.mn-d{display:block;margin-top:2px;font-size:13px;line-height:1.45;color:#a1a1aa;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.mn-chev{flex:none;width:18px;height:18px;color:#71717a}
.mn-l1 .mn-row{padding:16px 12px}
.mn-l1 .mn-t{font-size:18px;font-weight:500}
.mn-feat{display:flex;align-items:center;gap:16px;margin:0 0 10px;padding:12px;border-radius:12px;color:#fafafa;text-decoration:none}
a.mn-feat:hover,a.mn-feat:active{background:#18181b}
.mn-tile{flex:none;width:72px;height:72px;border-radius:12px;border:1px solid #27272a;background:linear-gradient(145deg,#18181b,#0e0e11);display:flex;align-items:center;justify-content:center;color:#ffc2dd}
.mn-tile svg{width:28px;height:28px}
.mn-sep{height:1px;margin:6px 12px 8px;background:#1f1f23}
.mn-tree{margin:0 0 0 22px;padding-left:12px;border-left:1px solid #27272a}`;

  /* ---------- read the menu ---------- */
  function txt(e){return e?e.textContent.replace(/\s+/g,' ').trim():''}
  function linkInfo(a){
    var title, desc='';
    if(a.classList.contains('icell')){title=txt(a.querySelector('b'));desc=txt(a.querySelector('span'))}
    else{var c=a.cloneNode(true);c.querySelectorAll('svg').forEach(function(s){s.remove()});
      var tail=a.querySelector(':scope>span:last-child');title=txt(c);
      if(tail&&a.childNodes.length>1&&tail.previousSibling){var t=txt(tail);if(t&&title.endsWith(t)){title=title.slice(0,-t.length).trim();desc=t}}}
    var svg=a.querySelector('svg');
    return {t:title,href:a.getAttribute('href'),d:desc,svg:svg?svg.outerHTML:'',ext:a.target==='_blank'};
  }
  function parse(nav){
    var out=[];
    Array.prototype.forEach.call(nav.children,function(c){
      var top=c.matches('a')?c:c.querySelector('a');if(!top)return;
      var s={t:txt(top),href:top.getAttribute('href'),key:txt(top).toLowerCase(),groups:[],items:[],note:''};
      var panel=c.querySelector('.mega,.kbmega,.sdrop,.kbdrop');
      if(panel){
        var secs=panel.querySelectorAll('.rsec');
        if(secs.length)secs.forEach(function(r){
          var h=r.querySelector('h4'),hs=h&&h.querySelector('svg');
          var g={t:txt(h),svg:hs?hs.outerHTML:'',items:[],note:txt(r.querySelector('.soon'))};
          r.querySelectorAll('a').forEach(function(a){g.items.push(linkInfo(a))});
          if(g.items.length||g.note)s.groups.push(g);
        });
        else panel.querySelectorAll('a').forEach(function(a){s.items.push(linkInfo(a))});
      }
      out.push(s);
    });
    return out;
  }
  function source(cb){
    var local=document.querySelector('header>nav');
    var good=local&&local.querySelector('.mega,.kbmega')?local:null;
    if(location.pathname==='/'||location.pathname==='/index.html'){return cb(parse(good||local))}
    var cached=null;try{cached=sessionStorage.getItem('mn-nav')}catch(e){}
    if(cached){try{return cb(JSON.parse(cached))}catch(e){}}
    fetch('/',{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(h){
      var d=new DOMParser().parseFromString(h,'text/html'),n=d.querySelector('header>nav');
      var data=parse(n);try{sessionStorage.setItem('mn-nav',JSON.stringify(data))}catch(e){}cb(data);
    }).catch(function(){cb(good?parse(good):[])});
  }

  /* ---------- draw ---------- */
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function here(href){if(!href||href.charAt(0)!=='/')return false;var p=location.pathname.replace(/index\.html$/,'');return href.split('#')[0]===p&&!href.includes('#')}
  function row(o){ /* o: t,d,href,ico(html),go(bool),off(bool),ext */
    var inner=(o.ico?'<span class="mn-ico">'+o.ico+'</span>':'')+'<span class="mn-txt"><span class="mn-t">'+esc(o.t)+'</span>'+(o.d?'<span class="mn-d">'+esc(o.d)+'</span>':'')+'</span>'+(o.go?CHEV:'');
    if(o.go)return '<button type="button" class="mn-row" data-go="'+o.go+'">'+inner+'</button>';
    if(o.off||!o.href)return '<div class="mn-row" aria-disabled="true">'+inner+'</div>';
    return '<a class="mn-row" href="'+esc(o.href)+'"'+(o.ext?' target="_blank" rel="noreferrer"':'')+(here(o.href)?' aria-current="page"':'')+'>'+inner+'</a>';
  }
  function feat(t,d,href,ico){return '<a class="mn-feat" href="'+esc(href)+'"><span class="mn-tile">'+ico+'</span><span class="mn-txt"><span class="mn-t">'+esc(t)+'</span><span class="mn-d">'+esc(d)+'</span></span></a><div class="mn-sep"></div>'}
  function names(list){return list.map(function(x){return x.t}).join(' · ')}
  function hasKids(s){return s.groups.length||s.items.length}

  function build(data,hd){
    var sheet=document.createElement('div');sheet.className='mn-sheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.setAttribute('aria-label','Menu');
    var brand=hd.querySelector('.brand,a[href="/"]');
    sheet.innerHTML='<div class="mn-head"><a class="mn-brand" href="/">'+esc(brand?txt(brand):'kobestar')+'</a><button type="button" class="mn-x" aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div><div class="mn-body"></div>';
    var body=sheet.querySelector('.mn-body'),stack=[];
    var screens={};

    /* layer 1 */
    screens.root=function(){
      return '<div class="mn-l1">'+data.map(function(s,i){
        return hasKids(s)?row({t:s.t,ico:icon(s.key),go:'s'+i}):row({t:s.t,ico:icon(s.key),href:s.href});
      }).join('')+'</div>';
    };
    data.forEach(function(s,i){
      /* layer 2 */
      screens['s'+i]=function(){
        var h='<button type="button" class="mn-back">'+BACK+'Back</button><h2 class="mn-title">'+esc(s.t)+'</h2>';
        h+=feat(s.t,'Go to the '+s.t+' page',s.href,icon(s.key));
        var live=s.groups.filter(function(g){return g.items.length});
        if(live.length===1&&live[0].t.toLowerCase()===s.key){ /* one group named like the section: skip the extra layer */
          live[0].items.forEach(function(it){h+=row({t:it.t,d:it.d,href:it.href,ico:it.svg,ext:it.ext})});
          s.groups.forEach(function(g){if(!g.items.length)h+=row({t:g.t,d:g.note||'No page yet',ico:g.svg,off:true})});
        }
        else if(s.groups.length)s.groups.forEach(function(g,j){
          var gi=g.svg||'';
          if(!g.items.length)h+=row({t:g.t,d:g.note||'No page yet',ico:gi,off:true});
          else if(g.items.length===1&&!g.note)h+=row({t:g.t,d:g.items[0].t+(g.items[0].d?' · '+g.items[0].d:''),ico:gi,href:g.items[0].href,ext:g.items[0].ext});
          else h+=row({t:g.t,d:names(g.items),ico:gi,go:'s'+i+'g'+j});
        });
        else s.items.forEach(function(it){h+=row({t:it.t,d:it.d,href:it.href,ico:it.svg,ext:it.ext})});
        return h;
      };
      /* layer 3 */
      s.groups.forEach(function(g,j){
        screens['s'+i+'g'+j]=function(){
          var h='<button type="button" class="mn-back">'+BACK+s.t+'</button><h2 class="mn-title">'+esc(g.t)+'</h2>';
          h+='<div class="mn-feat" style="cursor:default"><span class="mn-tile">'+(g.svg||icon(s.key))+'</span><span class="mn-txt"><span class="mn-t">'+esc(g.t)+'</span><span class="mn-d">'+esc(g.note||(g.items.length+' in '+s.t+' › '+g.t))+'</span></span></div><div class="mn-sep"></div>';
          h+='<div class="mn-tree">'+g.items.map(function(it){return row({t:it.t,d:it.d,href:it.href,ico:it.svg,ext:it.ext})}).join('')+'</div>';
          return h;
        };
      });
    });

    function panel(id){var p=document.createElement('div');p.className='mn-panel';p.innerHTML=screens[id]();p.dataset.id=id;return p}
    function show(id){
      var cur=stack[stack.length-1],p=panel(id);p.classList.add('right');body.appendChild(p);
      p.getBoundingClientRect();p.classList.remove('right');
      if(cur){cur.classList.add('left');setTimeout(function(){cur.style.visibility='hidden'},280)}
      stack.push(p);var f=p.querySelector('.mn-back,.mn-row');if(f&&sheet.classList.contains('on'))f.focus({preventScroll:true});
    }
    function back(){
      if(stack.length<2)return;var cur=stack.pop(),prev=stack[stack.length-1];
      prev.style.visibility='';prev.getBoundingClientRect();prev.classList.remove('left');cur.classList.add('right');
      setTimeout(function(){cur.remove()},300);
    }
    function reset(){body.innerHTML='';stack=[];var p=panel('root');body.appendChild(p);stack.push(p)}
    body.addEventListener('click',function(e){
      var g=e.target.closest('[data-go]');if(g){show(g.dataset.go);return}
      if(e.target.closest('.mn-back')){back();return}
      if(e.target.closest('a'))close();
    });
    var btn=hd.querySelector('.mnav-btn');
    function open(){reset();sheet.classList.add('on');document.body.classList.add('mnav-lock');btn.setAttribute('aria-expanded','true');setTimeout(function(){var f=sheet.querySelector('.mn-row');if(f)f.focus({preventScroll:true})},50)}
    function close(){sheet.classList.remove('on');document.body.classList.remove('mnav-lock');btn.setAttribute('aria-expanded','false')}
    sheet.querySelector('.mn-x').addEventListener('click',function(){close();btn.focus()});
    document.addEventListener('keydown',function(e){if(!sheet.classList.contains('on'))return;if(e.key==='Escape'){if(stack.length>1)back();else{close();btn.focus()}}});
    window.addEventListener('resize',function(){if(innerWidth>W)close()});
    window.addEventListener('pageshow',function(e){if(e.persisted)close()});
    document.body.appendChild(sheet);
    return {open:open};
  }

  function init(){
    var hd=document.querySelector('header'),nav=hd&&hd.querySelector(':scope>nav');
    if(!hd||!nav){if(!init.mo){init.mo=new MutationObserver(function(){if(document.querySelector('header>nav')){init.mo.disconnect();init()}});init.mo.observe(document.documentElement,{childList:true,subtree:true})}return}
    if(hd.querySelector('.mnav-btn'))return;
    var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
    hd.classList.add('mnav-on');
    var b=document.createElement('button');
    b.className='mnav-btn';b.type='button';b.setAttribute('aria-label','Open menu');b.setAttribute('aria-expanded','false');b.setAttribute('aria-haspopup','dialog');
    b.innerHTML='<span></span>';hd.appendChild(b);
    var menu=null,pending=false;
    source(function(data){menu=build(data,hd);if(pending)menu.open()});
    b.addEventListener('click',function(e){e.stopPropagation();if(menu)menu.open();else pending=true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
