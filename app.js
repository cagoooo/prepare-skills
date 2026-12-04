if ('serviceWorker' in navigator && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
 let requested = false;
 navigator.serviceWorker.addEventListener('controllerchange', () => { if (requested) location.reload(); });
 navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
  const show = worker => {
   if (!worker || !navigator.serviceWorker.controller || document.getElementById('update-notice')) return;
   const bar = document.createElement('div'); bar.id = 'update-notice'; bar.setAttribute('role','status');
   bar.style.cssText = 'position:fixed;z-index:1000;bottom:16px;left:16px;right:16px;max-width:500px;margin:auto;padding:16px;background:#203e3b;color:white;border-radius:16px;box-shadow:0 8px 30px #0004;display:flex;flex-wrap:wrap;align-items:center;gap:12px';
   bar.innerHTML = '<span>✨ 有新版本了，重新整理即可使用。</span><button style="padding:10px;border:0;border-radius:8px;cursor:pointer">載入最新版</button><button aria-label="稍後再說" style="padding:10px;border:0;border-radius:8px;cursor:pointer">稍後</button>';
   document.body.append(bar); const buttons=bar.querySelectorAll('button'); buttons[0].onclick=()=>{ requested=true; worker.postMessage({type:'SKIP_WAITING'}); setTimeout(()=>location.reload(),8000); }; buttons[1].onclick=()=>bar.remove();
  };
  if(reg.waiting) show(reg.waiting); reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed')show(worker)});});
  const check=()=>reg.update().catch(()=>{}); setInterval(check,1800000); document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()}); window.addEventListener('online',check);
 }).catch(()=>{});
}

const copyButton = document.getElementById('copy-example');
const copyStatus = document.getElementById('copy-status');
copyButton?.addEventListener('click', async () => {
 const text = document.getElementById('example-text').textContent.trim();
 try {
  await navigator.clipboard.writeText(text);
  copyStatus.textContent = '已複製，可以貼到 AI 對話中。';
 } catch {
  copyStatus.textContent = '無法自動複製，請選取上方文字後複製。';
 }
});
