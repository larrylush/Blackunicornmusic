(() => {
  const site = new URL('./', document.currentScript.src);
  const selector = 'a[href], area[href]';

  const audioLink = document.querySelector('#bu-panel a[href*="BlackUnicornAudio.html"]');
  if (audioLink && !document.querySelector('#bu-panel a[href="downloads.html"]')) {
    const downloads = document.createElement('a');
    downloads.href = 'downloads.html';
    downloads.textContent = 'Downloads';
    audioLink.after(downloads);
  }

  function setExternalTarget(link) {
    const url = new URL(link.href);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
    if (url.origin === site.origin && url.pathname.startsWith(site.pathname)) return;
    link.target = '_blank';
    link.relList.add('noopener');
  }

  function updateLinks(root) {
    if (root.nodeType === 1 && root.matches(selector)) setExternalTarget(root);
    root.querySelectorAll?.(selector).forEach(setExternalTarget);
  }

  updateLinks(document);
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') {
        if (record.target.matches(selector)) setExternalTarget(record.target);
      } else {
        record.addedNodes.forEach(updateLinks);
      }
    }
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
})();

(() => {
const panel=document.getElementById('bu-panel'),picker=panel?.querySelector('.bu-artist-picker');if(!picker)return;
for(const link of picker.querySelectorAll('a[href*="#"]')){const url=new URL(link.href);url.searchParams.set('artist',url.hash.slice(1));link.href=url.href;}
if(typeof HTMLDialogElement==='undefined'||!HTMLDialogElement.prototype.showModal)return;
const summary=picker.querySelector('summary'),dialog=document.createElement('dialog');dialog.className='bu-artist-dialog';dialog.setAttribute('aria-labelledby','artist-dialog-title');dialog.innerHTML='<button type="button" aria-label="Close">×</button><h2 id="artist-dialog-title">Artists</h2>';
for(const link of picker.querySelectorAll('a'))dialog.append(link.cloneNode(true));document.body.append(dialog);
summary.setAttribute('aria-haspopup','dialog');summary.addEventListener('click',e=>{e.preventDefault();dialog.showModal()});
dialog.querySelector('button').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}else if(e.target.closest('a')){dialog.close();panel.hidden=true;document.getElementById('bu-toggle')?.setAttribute('aria-expanded','false')}});
dialog.addEventListener('close',()=>{if(!panel.hidden)summary.focus()});
new MutationObserver(()=>{if(panel.hidden&&dialog.open)dialog.close()}).observe(panel,{attributes:true,attributeFilter:['hidden']});
})();
