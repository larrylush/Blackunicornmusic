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

(() => {
  let animation;
  const stop = () => {
    cancelAnimationFrame(animation);
    animation = undefined;
  };
  window.addEventListener('wheel', stop, { passive: true });
  window.addEventListener('touchstart', stop, { passive: true });
  window.addEventListener('popstate', stop);

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a[href]');
    if (!link || (link.target && link.target !== '_self') ||
        link.matches('[download], [data-analytics-preferences], [data-bs-toggle], [data-toggle], [data-bs-slide], [data-slide]')) return;
    const url = new URL(link.href);
    const pagePath = path => path.replace(/\/index\.html$/, '/');
    if (!url.hash || url.origin !== location.origin || url.search !== location.search ||
        pagePath(url.pathname) !== pagePath(location.pathname)) return;

    let id;
    try { id = decodeURIComponent(url.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id) || document.getElementsByName(id)[0];
    if (!target && id.toLowerCase() !== 'top') return;

    event.preventDefault();
    stop();
    animation = requestAnimationFrame(startTime => {
      const root = document.scrollingElement;
      const start = window.scrollY;
      const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const margin = target ? parseFloat(getComputedStyle(target).scrollMarginTop) || 0 : 0;
      const position = target ? start + target.getBoundingClientRect().top - padding - margin : 0;
      const end = Math.max(0, Math.min(position, root.scrollHeight - root.clientHeight));
      const distance = end - start;
      const duration = Math.min(1100, 650 + Math.abs(distance) * 0.12);

      if (location.hash !== url.hash) history.pushState(null, '', url.hash);
      if (target) {
        if (target.tabIndex < 0 && !target.hasAttribute('tabindex')) {
          target.setAttribute('tabindex', '-1');
          target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
        }
        target.focus({ preventScroll: true });
      }

      const move = y => window.scrollTo({ top: y, behavior: 'instant' });
      if (Math.abs(distance) < 1 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        move(end);
        return;
      }
      const step = now => {
        const progress = Math.min((now - startTime) / duration, 1);
        move(start + distance * (1 - (1 - progress) ** 3));
        if (progress < 1) animation = requestAnimationFrame(step);
      };
      step(startTime);
    });
  }, true);
})();
