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

// Keep catalogue navigation separate from the persistent radio transport.
(()=>{
 const catalogue=document.querySelector('#bu-panel a[href="catalogue.html"]');
 if(!catalogue)return;
 catalogue.textContent='Full catalogue';
 const link=document.createElement('a');
 link.href='#bu-radio';link.textContent='Radio';
 catalogue.after(link);
 function install(){
   if(window.BUPlayer?.openRadio)return;
   const script=document.createElement('script');
   script.src='persistent-player.js?v=51';
   script.onload=()=>window.BUPlayer?.loadRadio();
   document.head.append(script);
 }
 if(!document.querySelector('script[src*="persistent-player.js"]'))install();
 const prepare=()=>{if(!window.BUPlayer?.isPlaying())window.BUPlayer?.loadRadio()};
 document.getElementById('bu-toggle')?.addEventListener('click',prepare);
 link.onclick=e=>{
   e.preventDefault();
   if(window.BUPlayer?.openRadio)window.BUPlayer.openRadio();
   else link.textContent='Radio · try again';
 };
})();

// Add the commercial product to existing Explore menus without changing page layouts.
(()=>{const panel=document.getElementById('bu-panel');if(!panel||panel.querySelector('a[href="modern-producer-strategies.html"]'))return;const anchor=panel.querySelector('a[href="pixelmorph-v2.html"]')||panel.querySelector('a[href="BlackUnicornAudio.html"]');if(!anchor)return;const link=document.createElement('a');link.href='modern-producer-strategies.html';link.textContent='Modern Producer Strategies';anchor.after(link);})();

// Add PixelSpace to the shared Explore menu, without duplicating static links.
(()=>{const panel=document.getElementById('bu-panel');if(!panel||panel.querySelector('a[href="PixelSpace.html"]'))return;const anchor=panel.querySelector('a[href="pixelmorph-v2.html"]')||panel.querySelector('a[href="BlackUnicornAudio.html"]');if(!anchor)return;const link=document.createElement('a');link.href='PixelSpace.html';link.textContent='PixelSpace';anchor.after(link);})();

// Dedicated pages replace old product-section anchors in every Explore menu.
(()=>{const panel=document.getElementById('bu-panel');if(!panel)return;for(const [oldHref,newHref,label] of [['BlackUnicornAudio.html#features03-21','unicorn-art-collection.html','Unicorn Art Collection'],['BlackUnicornAudio.html#features027-2f','ear-and-gear-protection.html','Ear & Gear Protection']]){const existing=panel.querySelector('a[href="'+oldHref+'"]');if(existing){existing.href=newHref;continue}if(panel.querySelector('a[href="'+newHref+'"]'))continue;const anchor=panel.querySelector('a[href="BlackUnicornAudio.html"]');if(anchor){const link=document.createElement('a');link.href=newHref;link.textContent=label;anchor.after(link)}}})();
