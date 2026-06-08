document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('p');
  const project = slug && PROJECTS[slug];

  const main = document.getElementById('project-main');
  const notFound = document.getElementById('project-not-found');

  if (!project) {
    if (main) main.hidden = true;
    if (notFound) notFound.hidden = false;
    document.title = 'Project Not Found | Lightcube Design';
    return;
  }

  document.title = `${project.title} | Lightcube Design`;
  document.querySelector('meta[name="description"]')?.setAttribute(
    'content',
    `${project.title} — ${project.description.slice(0, 150)}...`
  );

  document.getElementById('project-title').textContent = project.title;
  document.getElementById('project-type').textContent = project.type;
  document.getElementById('project-date').textContent = project.date;
  document.getElementById('project-description').textContent = project.description;

  const gallery = document.getElementById('project-gallery');
  if (gallery) {
    gallery.innerHTML = project.gallery
      .map(src => `<div class="project-gallery-item"><img src="${src}" alt="${project.title}" loading="lazy"></div>`)
      .join('');
  }

  const slugs = Object.keys(PROJECTS);
  const currentIndex = slugs.indexOf(slug);
  const nav = document.getElementById('project-nav');

  if (nav && currentIndex !== -1) {
    const prevSlug = currentIndex > 0 ? slugs[currentIndex - 1] : null;
    const nextSlug = currentIndex < slugs.length - 1 ? slugs[currentIndex + 1] : null;

    nav.innerHTML = `
      ${prevSlug ? `<a href="project.html?p=${prevSlug}" class="project-nav-link prev">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <span><small>Previous</small>${PROJECTS[prevSlug].title}</span>
      </a>` : '<span></span>'}
      ${nextSlug ? `<a href="project.html?p=${nextSlug}" class="project-nav-link next">
        <span><small>Next</small>${PROJECTS[nextSlug].title}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </a>` : '<span></span>'}
    `;
  }
});
