(() => {
  'use strict';
  const socialIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/></svg>';
  const status = document.createElement('div');
  status.className = 'story-share-status';
  status.setAttribute('role','status');
  status.setAttribute('aria-live','polite');
  document.body.append(status);
  let statusTimeout;
  let trigger = null;
  let current = null;

  const dialog = document.createElement('dialog');
  dialog.className = 'story-social-dialog';
  dialog.setAttribute('aria-labelledby','story-share-heading');
  dialog.setAttribute('aria-describedby','story-share-title');
  dialog.innerHTML = '<div class="story-social-panel"><div class="story-social-head"><h2 id="story-share-heading">Share this story</h2><button class="story-social-close" type="button" aria-label="Close share options">×</button></div><p id="story-share-title" class="story-social-title"></p><div class="story-social-links"><a data-network="facebook" target="_blank" rel="noopener noreferrer"><span class="share-network-mark" aria-hidden="true">f</span>Facebook</a><a data-network="whatsapp" target="_blank" rel="noopener noreferrer"><span class="share-network-mark" aria-hidden="true">↗</span>WhatsApp</a><a data-network="x" target="_blank" rel="noopener noreferrer"><span class="share-network-mark" aria-hidden="true">𝕏</span>X</a><a data-network="linkedin" target="_blank" rel="noopener noreferrer"><span class="share-network-mark" aria-hidden="true">in</span>LinkedIn</a><a data-network="email"><span class="share-network-mark" aria-hidden="true">✉</span>Email</a><button type="button" class="story-social-copy"><span class="share-network-mark" aria-hidden="true">⎘</span>Copy link</button></div></div>';
  document.body.append(dialog);
  const panel = dialog.querySelector('.story-social-panel');
  const closeButton = dialog.querySelector('.story-social-close');
  const titleField = dialog.querySelector('.story-social-title');
  const copyButton = dialog.querySelector('.story-social-copy');
  function closeMenu() {
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else { dialog.removeAttribute('open'); finishClose(); }
  }
  function finishClose() {
    if (trigger) { trigger.setAttribute('aria-expanded','false'); trigger.focus({preventScroll:true}); }
    trigger = null;
    current = null;
  }
  dialog.addEventListener('close',finishClose);
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); closeMenu(); });
  closeButton.addEventListener('click',closeMenu);
  dialog.addEventListener('click',event => { if (event.target === dialog) closeMenu(); });
  dialog.addEventListener('keydown',event => {
    if (event.key === 'Escape') { event.preventDefault(); closeMenu(); }
    if (event.key === 'Tab' && typeof dialog.showModal !== 'function') {
      const controls = Array.from(dialog.querySelectorAll('a[href],button'));
      if (event.shiftKey && document.activeElement === controls[0]) { event.preventDefault(); controls.at(-1).focus(); }
      else if (!event.shiftKey && document.activeElement === controls.at(-1)) { event.preventDefault(); controls[0].focus(); }
    }
  });
  function openMenu(button,url,title) {
    if (trigger) trigger.setAttribute('aria-expanded','false');
    trigger = button; current = {url,title};
    const encodedUrl = encodeURIComponent(url), encodedTitle = encodeURIComponent(title);
    const text = encodeURIComponent(title+' — '+url);
    const destinations = {
      facebook: 'https://www.facebook.com/sharer/sharer.php?u='+encodedUrl,
      whatsapp: 'https://api.whatsapp.com/send?text='+text,
      x: 'https://twitter.com/intent/tweet?url='+encodedUrl+'&text='+encodedTitle,
      linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url='+encodedUrl,
      email: 'mailto:?subject='+encodedTitle+'&body='+text
    };
    titleField.textContent = title;
    dialog.querySelector('#story-share-heading').textContent=button.closest('.product-share-actions')?'Share this product':'Share this story';
    for (const link of dialog.querySelectorAll('[data-network]')) link.href=destinations[link.dataset.network];
    button.setAttribute('aria-expanded','true');
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else { dialog.setAttribute('open',''); dialog.setAttribute('aria-modal','true'); }
    }
    closeButton.focus();
  }
  copyButton.addEventListener('click',async () => {
    if (!current) return;
    const url = current.url;
    try {
      await navigator.clipboard.writeText(url);
      status.textContent='Link copied';
      clearTimeout(statusTimeout);
      statusTimeout=setTimeout(()=>{status.textContent='';},2500);
      closeMenu();
    } catch { window.prompt('Copy this link',url); }
  });
  function addShareButton(container,url,title,isProduct=false) {
    if (!container || !url || !title) return;
    let canonical;
    try { canonical = new URL(url,document.baseURI); } catch { return; }
    if (!['http:','https:'].includes(canonical.protocol)) return;
    const button=document.createElement('button');
    button.type='button';button.className='story-share-button';button.title=isProduct?'Share product on social media':'Share story on social media';
    button.setAttribute('aria-label','Share '+title+' on social media');
    button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-expanded','false');
    button.innerHTML=socialIcon+(isProduct?' <span>Share</span>':'');
    button.addEventListener('click',event=>{event.preventDefault(); event.stopPropagation();openMenu(button,canonical.href,title);});
    container.classList.add('story-share-row');container.append(button);
  }
  for (const card of document.querySelectorAll('.story-index article, #bu-story-track .bu-preview-card')) {
    const heading=card.querySelector('h2,h3'); if (!heading) continue;
    const link=heading.querySelector('a')||heading.closest('a'); if (!link) continue;
    const actions=card.querySelector('.bu-preview-actions');
    addShareButton(actions||heading,link.href,heading.textContent.trim());
  }
  const christmas=document.querySelector('#christmas-story');
  const christmasActions=christmas?.querySelector('.bu-christmas-actions');
  const christmasLink=christmasActions?.querySelector('a[href]');
  if (christmasLink) addShareButton(christmasActions,christmasLink.href,christmas.querySelector('h2')?.textContent.trim() || 'The Last Mix');

  const heading=document.querySelector('article.story h1');
  const canonical=document.querySelector('link[rel="canonical"]');
  if (heading && canonical) addShareButton(heading,canonical.href,heading.textContent.trim());
  if (document.querySelector('script[data-product-share]') && canonical) {
    const productHeading=document.querySelector('main h1')||document.querySelector('h1');
    if (productHeading) {
      const actions=document.createElement('div'); actions.className='product-share-actions';
      productHeading.insertAdjacentElement('afterend',actions);
      addShareButton(actions,canonical.href,productHeading.textContent.trim(),true);
    }
  }
})();
