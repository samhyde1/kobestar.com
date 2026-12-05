/* Mobile menu: classic three-bar button, full-width dropdown, sections open like an accordion.
   One file for every page. Active at 900px wide and below. */
(function(){
  var css=`
@media(max-width:900px){
  header.mnav-on{height:60px!important;min-height:60px!important;padding-top:0!important;padding-bottom:0!important;flex-wrap:nowrap!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:#09090b!important}
  header.mnav-on>nav{display:none!important}
  header.mnav-on.mnav-open>nav{display:flex!important;position:fixed!important;top:60px!important;left:0!important;right:0!important;bottom:auto!important;height:calc(100dvh - 60px)!important;margin:0!important;flex-direction:column!important;align-items:stretch!important;flex-wrap:nowrap!important;gap:0!important;padding:8px 16px 40px!important;overflow-y:auto!important;background:#09090b!important;z-index:100!important;animation:mnavIn .18s ease-out}
  header.mnav-on>nav>*{width:100%;border-bottom:1px solid #1f1f23}
  header.mnav-on>nav a.kblink,header.mnav-on>nav>a,header.mnav-on>nav .reslink,header.mnav-on>nav .kbwrap>a{font-size:18px!important;padding:16px 4px!important;min-height:56px!important;color:#fafafa!important;flex:1}
  header.mnav-on>nav .reswrap,header.mnav-on>nav .kbwrap{display:flex;width:100%;justify-content:space-between;align-items:center}
  header.mnav-on>nav .resbtn,header.mnav-on>nav #resBtn,header.mnav-on>nav .sdbtn,header.mnav-on>nav .kbbtn{width:56px!important;height:56px!important;min-height:56px!important;display:flex!important;align-items:center;justify-content:center;padding:0!important;color:#a1a1aa!important}
  header.mnav-on>nav .chev{width:14px!important;height:14px!important}
  header.mnav-on>nav .open .chev{transform:rotate(180deg)}
  header.mnav-on>nav .mega,header.mnav-on>nav .kbmega,header.mnav-on>nav .sdrop,header.mnav-on>nav .kbdrop{position:static!important;top:auto!important;border:0!important;background:none!important;box-shadow:none!important;padding:0 0 14px 6px!important;min-width:0!important;max-height:none!important}
  header.mnav-on>nav .mega-in,header.mnav-on>nav .kbmega-in{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:14px!important;max-width:none!important}
  header.mnav-on>nav .rsec h4,header.mnav-on>nav .kbmega h4{margin:6px 0 4px!important}
  header.mnav-on>nav .mega a,header.mnav-on>nav .kbmega a,header.mnav-on>nav .sdrop a,header.mnav-on>nav .kbdrop a{font-size:15px!important;padding:11px 8px!important;margin:0!important;white-space:normal!important}
  header.mnav-on>nav .rsec[style]{grid-column:auto!important}
  header.mnav-on>nav .mega-foot{display:none!important}
  header.mnav-on>nav>a{flex:none!important;border-radius:0!important}
  header.mnav-on>nav .mega a,header.mnav-on>nav .mega a span,header.mnav-on>nav .soon{font-family:Geist,system-ui,sans-serif!important}
  .mnav-btn{display:flex!important}
  #menuBtn{display:none!important}
  body.mnav-lock{overflow:hidden}
}
.mnav-btn{display:none;margin-left:auto;width:44px;height:44px;align-items:center;justify-content:center;background:none;border:0;color:#fafafa;cursor:pointer;flex:none;padding:0}
.mnav-btn span{position:relative;display:block;width:22px;height:2px;background:currentColor;border-radius:2px;transition:background .2s}
.mnav-btn span::before,.mnav-btn span::after{content:"";position:absolute;left:0;width:22px;height:2px;background:currentColor;border-radius:2px;transition:transform .2s,top .2s}
.mnav-btn span::before{top:-7px}.mnav-btn span::after{top:7px}
.mnav-open .mnav-btn span{background:transparent}
.mnav-open .mnav-btn span::before{top:0;transform:rotate(45deg)}
.mnav-open .mnav-btn span::after{top:0;transform:rotate(-45deg)}
@keyframes mnavIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}`;
  var LINKS=[['ICM','/icm/'],['Tools','/tools/'],['Resources','/resources/'],['Pipeline','/pipeline/'],['Design','/design-formatting/'],['Workflows','/workflows/'],['Activity','/activity/'],['Intel','/intel/']];
  function init(){
    var hd=document.querySelector('header'),nav=hd&&hd.querySelector(':scope>nav');
    if(!hd||!nav){if(!init.mo){init.mo=new MutationObserver(function(){if(document.querySelector('header>nav')){init.mo.disconnect();init()}});init.mo.observe(document.documentElement,{childList:true,subtree:true})}return}
    if(hd.querySelector('.mnav-btn'))return;
    if(!nav.querySelector('a')){var m=document.createElement('nav');m.className='mnav-list';m.innerHTML=LINKS.map(function(l){return '<a href="'+l[1]+'">'+l[0]+'</a>'}).join('');hd.appendChild(m);nav.classList.add('mnav-crumb');nav=m;css+='\n.mnav-list{display:none}@media(min-width:901px){.mnav-crumb{display:flex}}@media(max-width:900px){header.mnav-on>nav.mnav-crumb{display:none!important}header.mnav-on>nav.mnav-list>a{color:#fafafa}}'}
    var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
    hd.classList.add('mnav-on');
    var b=document.createElement('button');
    b.className='mnav-btn';b.type='button';b.setAttribute('aria-label','Open menu');b.setAttribute('aria-expanded','false');
    b.innerHTML='<span></span>';hd.appendChild(b);
    function set(o){hd.classList.toggle('mnav-open',o);document.body.classList.toggle('mnav-lock',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')}
    b.addEventListener('click',function(e){e.stopPropagation();set(!hd.classList.contains('mnav-open'))});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
    window.addEventListener('resize',function(){if(innerWidth>900)set(false)});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
