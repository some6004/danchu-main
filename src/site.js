(() => {
  const brand = document.querySelector('[data-home-refresh]');
  if (!brand) return;
  brand.addEventListener('click', event => {
    event.preventDefault();
    if (location.pathname === '/' || location.pathname === '/index.html') {
      location.reload();
    } else {
      location.assign('/?refresh=' + Date.now());
    }
  });
})();
(() => {
  const stage = document.querySelector('.maju-preview-stage');
  const frame = stage?.querySelector('.maju-preview-frame');
  if (!stage || !frame) return;
  const resize = () => { frame.style.transform = 'scale(' + stage.clientWidth / 1258 + ')'; };
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);
  let started = false;
  let timer;
  const onReady = event => {
    if (event.origin !== 'https://maju-ai.vercel.app' || event.source !== frame.contentWindow || event.data?.type !== 'maju-preview-ready') return;
    clearTimeout(timer);
    stage.classList.add('is-ready');
  };
  window.addEventListener('message', onReady);
  const start = () => {
    if (started) return;
    started = true;
    frame.src = frame.dataset.src;
    timer = setTimeout(() => {
      if (!stage.classList.contains('is-ready')) {
        frame.removeAttribute('src');
        window.removeEventListener('message', onReady);
      }
    }, 30000);
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); start(); }
    }, {rootMargin:'200px'});
    observer.observe(stage);
  } else start();
})();

(()=>{try{
 const host=location.hostname,path=location.pathname.replace(/\/+$/,'')||'/';
 let page='';
 if((host==='danchu.me'||host==='www.danchu.me')&&path==='/')page='main';
 if(host==='3d.danchu.me'){
  if(path==='/')page='quote-main';
  else if(path==='/experience')page='demo-quote';
  else if(path==='/experience/admin')page='demo-admin';
  else if(/^\/[a-z0-9]{5,24}$/.test(path)&&!['/subscribe','/community','/privacy','/support','/operator','/experience','/terms'].includes(path))page='tenant:'+path.slice(1);
 }
 if(!page)return;
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const key='danchu-visit:'+page;let entry;try{entry=JSON.parse(localStorage.getItem(key)||'null')}catch{}
 if(entry?.day===today&&entry.sent)return;
 if(entry?.day!==today||!entry.visitor)entry={day:today,visitor:crypto.randomUUID(),sent:false};
 localStorage.setItem(key,JSON.stringify(entry));
 fetch('https://danchu-operator.vercel.app/api/visit',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({page,visitor:entry.visitor}),credentials:'omit',keepalive:true}).then(r=>r.json()).then(r=>{if(r.ok){entry.sent=true;localStorage.setItem(key,JSON.stringify(entry));}}).catch(()=>{});
}catch{}})();
