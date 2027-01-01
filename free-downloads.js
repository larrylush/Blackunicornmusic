const downloadEndpoint = 'https://script.google.com/macros/s/AKfycbycrTRFKkYOgtAHeebRojDAosy2zNKkSyooHiSn6UCodhAEG-PTlALEMIULZgK9sIX8pg/exec';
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
      status.textContent = 'Preparing your download email…';
      try {
        const data = new URLSearchParams(new FormData(form));
        data.set('product', product);
        const response = await fetch(downloadEndpoint, {method:'POST', body:data});
        const result = await response.json();
        if (!response.ok || result.error || !(result.success === true || (typeof result.url === 'string' && new URL(result.url).protocol === 'https:'))) throw new Error();
        if (result.emailFailed) throw new Error();
        status.textContent = 'Check your email for your download link. It is valid for 48 hours. If you cannot find it, check your spam folder.';
      } catch {
        status.textContent = 'Your download email could not be prepared. Please try again.';
      } finally { button.disabled = false; }
    });
  }
}
