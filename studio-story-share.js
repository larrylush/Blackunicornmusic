(() => {
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m-4 4 4-4 4 4M7 10H5v10h14V10h-2"/></svg>';
  const status = document.createElement('div');
  status.className = 'story-share-status';
  status.setAttribute('role', 'status');
  document.body.append(status);
  let statusTimeout;

  function addShareButton(container, url, title, description) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'story-share-button';
    button.title = 'Share story';
    button.setAttribute('aria-label', 'Share ' + title);
    button.innerHTML = arrow;
    button.addEventListener('click', async () => {
      if (navigator.share) {
        try {
          await navigator.share({ title, url, ...(description ? { text: description } : {}) });
          return;
        } catch (error) {
          if (error.name === 'AbortError') return;
        }
      }
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = 'Story link copied';
        clearTimeout(statusTimeout);
        statusTimeout = setTimeout(() => { status.textContent = ''; }, 2500);
      } catch {
        window.prompt('Copy this story link', url);
      }
    });
    container.classList.add('story-share-row');
    container.append(button);
  }

  for (const card of document.querySelectorAll('.story-index article, #bu-story-track .bu-preview-card')) {
    const heading = card.querySelector('h2, h3');
    const link = heading.querySelector('a') || heading.closest('a');
    const actions = card.querySelector('.bu-preview-actions');
    addShareButton(actions || heading, link.href, heading.textContent.trim(), card.querySelector('p')?.textContent.trim());
  }

  const heading = document.querySelector('article.story h1');
  const canonical = document.querySelector('link[rel="canonical"]');
  if (heading && canonical) {
    addShareButton(heading, canonical.href, heading.textContent.trim(), document.querySelector('meta[name="description"]')?.content);
  }
})();
