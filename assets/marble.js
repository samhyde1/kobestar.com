/* kobestar.com default background: a random black marble picture on every page
   except the homepage and Pipeline. A dark veil sits over it so white text stays clear. */
(function(){
  var n = 1 + Math.floor(Math.random() * 10);
  var url = '/assets/marble/marble-' + (n < 10 ? '0' + n : n) + '.jpg';
  var css =
    'html{background:#09090b}' +
    'body{background:transparent!important}' +
    'html::before{content:"";position:fixed;inset:0;z-index:-2;pointer-events:none;' +
      'background:#09090b url(' + url + ') center/cover no-repeat}' +
    'html::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;' +
      'background:linear-gradient(180deg,rgba(9,9,11,.72),rgba(9,9,11,.62) 40%,rgba(9,9,11,.74))}';
  var s = document.createElement('style');
  s.id = 'kb-marble';
  s.textContent = css;
  document.head.appendChild(s);
})();
