const downloadEndpoint = 'https://script.google.com/macros/s/AKfycbysuIq7r__Y2bDh0yNqzf-qpSdAf5hKOJkFMO6wDAXYfVJc9FRuqDOMnbOX8RenZofUdA/exec';
if (downloadEndpoint) {
  for (const section of document.querySelectorAll('[data-product]')) {
    const form = document.querySelector('#download-form').content.firstElementChild.cloneNode(true);
    const product = section.dataset.product;
    section.querySelector('.delivery').replaceChildren(form);
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const button = form.querySelector('button');
      const status = form.querySelector('[role=status]');
      button.disabled = true;
      status.textContent = 'Preparing your download…';
      try {
        const data = new URLSearchParams(new FormData(form));
        data.set('product', product);
        const response = await fetch(downloadEndpoint, {method:'POST', body:data});
        const result = await response.json();
        if (!response.ok || !result.url || new URL(result.url).protocol !== 'https:') throw new Error();
        const link = document.createElement('a');
        link.className = 'action';
        link.href = result.url;
        link.referrerPolicy = 'no-referrer';
        link.textContent = 'Download for ' + (data.get('platform') === 'mac' ? 'Mac' : 'Windows');
        status.replaceChildren(link);
        if (result.expiresAt) status.append(' — your link is valid for 48 hours.');
        if (result.emailFailed) status.append(' Please save this link. Email delivery was unavailable.');
      } catch {
        status.textContent = 'Your download could not be prepared. Please try again.';
      } finally { button.disabled = false; }
    });
  }
}

