(() => {
  const projectGrid = document.querySelector('#project-grid');
  const searchInput = document.querySelector('#project-search');
  const filterList = document.querySelector('#filter-list');
  const resultsCount = document.querySelector('#results-count');
  const emptyState = document.querySelector('#empty-state');
  const clearFiltersButton = document.querySelector('#clear-filters');
  const themeToggle = document.querySelector('#theme-toggle');
  const previewDialog = document.querySelector('#preview-dialog');
  const previewShell = document.querySelector('.preview-shell');
  const previewFrame = document.querySelector('#preview-frame');
  const previewViewport = document.querySelector('#preview-viewport');
  const previewLoader = document.querySelector('#preview-loader');
  const previewTitle = document.querySelector('#preview-title');
  const openPreviewLink = document.querySelector('#open-preview');
  const deviceButtons = [...document.querySelectorAll('[data-device]')];
  let activeCategory = 'All Projects';
  let activePreviewButton;

  const createElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };

  function makeCard(project, index) {
    const card = createElement('article', 'project-card');
    card.id = `project-${project.id}`;
    card.style.setProperty('--card-index', index);

    const imageLink = createElement('a', 'project-image-link');
    imageLink.href = `#project-${project.id}`;
    imageLink.setAttribute('aria-label', `View ${project.name} project details`);
    const image = createElement('img', 'project-image');
    image.src = project.previewImage;
    image.alt = `Screenshot of the ${project.name} learning exercise`;
    image.width = 1440;
    image.height = 900;
    image.loading = 'lazy';
    image.decoding = 'async';
    imageLink.append(image);
    const imageLabel = createElement('span', 'image-label', 'fcc / responsive web design');
    imageLink.append(imageLabel);

    const content = createElement('div', 'project-content');
    const topLine = createElement('div', 'project-topline');
    topLine.append(createElement('span', 'project-number', String(index + 1).padStart(2, '0')));
    topLine.append(createElement('span', 'project-type', 'Curriculum exercise'));
    content.append(topLine);

    const title = createElement('h3', 'project-title');
    const permalink = createElement('a', '', project.name);
    permalink.href = `#project-${project.id}`;
    permalink.setAttribute('aria-label', `Shareable link to ${project.name}`);
    title.append(permalink);
    content.append(title);
    content.append(createElement('p', 'project-description', project.description));

    const categories = createElement('ul', 'project-tags');
    categories.setAttribute('aria-label', 'Project categories');
    project.categories.slice(0, 3).forEach(category => {
      categories.append(createElement('li', '', category));
    });
    content.append(categories);

    const technologies = createElement('p', 'technology-notes');
    technologies.setAttribute('aria-label', 'Technologies and concepts');
    project.technologies.forEach((technology, itemIndex) => {
      if (itemIndex) technologies.append(document.createTextNode(' · '));
      technologies.append(document.createTextNode(technology));
    });
    content.append(technologies);

    const actions = createElement('div', 'project-actions');
    const demoLink = createElement('a', 'button button-small button-primary', 'Live demo ↗');
    demoLink.href = project.liveUrl;
    demoLink.target = '_blank';
    demoLink.rel = 'noreferrer';
    const sourceLink = createElement('a', 'button button-small button-outline', 'Source code ↗');
    sourceLink.href = project.sourceUrl;
    sourceLink.target = '_blank';
    sourceLink.rel = 'noreferrer';
    const previewButton = createElement('button', 'preview-trigger', 'Interactive preview');
    previewButton.type = 'button';
    previewButton.addEventListener('click', () => openPreview(project, previewButton));
    actions.append(demoLink, sourceLink, previewButton);
    content.append(actions);
    card.append(imageLink, content);
    return card;
  }

  function renderFilters() {
    filterList.replaceChildren();
    ['All Projects', ...window.PROJECT_CATEGORIES].forEach(category => {
      const button = createElement('button', 'filter-chip', category);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(category === activeCategory));
      button.addEventListener('click', () => {
        activeCategory = category;
        renderFilters();
        renderProjects();
      });
      filterList.append(button);
    });
  }

  function renderProjects() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const filteredProjects = window.PROJECTS.filter(project => {
      const matchesCategory = activeCategory === 'All Projects' || project.categories.includes(activeCategory);
      const searchableText = [project.name, project.description, ...project.categories, ...project.technologies]
        .join(' ')
        .toLocaleLowerCase();
      return matchesCategory && searchableText.includes(query);
    });
    projectGrid.replaceChildren(...filteredProjects.map(makeCard));
    resultsCount.textContent = `${filteredProjects.length} ${filteredProjects.length === 1 ? 'project' : 'projects'}`;
    emptyState.hidden = filteredProjects.length > 0;
    projectGrid.hidden = filteredProjects.length === 0;
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const isDark = theme === 'dark';
    document.querySelector('meta[name="theme-color"]').content = isDark ? '#111311' : '#f3f4ee';
    themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
    themeToggle.querySelector('.theme-label').textContent = isDark ? 'Light mode' : 'Dark mode';
    themeToggle.querySelector('.theme-icon').textContent = isDark ? '☼' : '☾';
    localStorage.setItem('frontend-lab-theme', theme);
  }

  function setDevice(device) {
    previewViewport.dataset.device = device;
    deviceButtons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.device === device));
    });
  }

  function openPreview(project, trigger) {
    activePreviewButton = trigger;
    previewTitle.textContent = project.name;
    previewLoader.hidden = false;
    previewViewport.dataset.device = 'desktop';
    deviceButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.device === 'desktop')));
    previewFrame.title = `${project.name} live preview`;
    previewFrame.src = project.liveUrl;
    openPreviewLink.href = project.liveUrl;
    previewDialog.showModal();
    document.querySelector('#close-preview').focus();
  }

  document.querySelector('#project-count').textContent = window.PROJECTS.length;
  renderFilters();
  renderProjects();

  const savedTheme = localStorage.getItem('frontend-lab-theme');
  setTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark');

  themeToggle.addEventListener('click', () => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });
  searchInput.addEventListener('input', renderProjects);
  clearFiltersButton.addEventListener('click', () => {
    searchInput.value = '';
    activeCategory = 'All Projects';
    renderFilters();
    renderProjects();
    searchInput.focus();
  });
  document.querySelector('#close-preview').addEventListener('click', () => previewDialog.close());
  previewFrame.addEventListener('load', () => {
    previewLoader.hidden = true;
  });
  previewDialog.addEventListener('close', () => {
    previewFrame.removeAttribute('src');
    previewLoader.hidden = false;
    if (activePreviewButton?.isConnected) activePreviewButton.focus();
  });
  deviceButtons.forEach(button => button.addEventListener('click', () => setDevice(button.dataset.device)));
  document.querySelector('#reload-preview').addEventListener('click', () => {
    previewLoader.hidden = false;
    previewFrame.src = previewFrame.src;
  });
  document.querySelector('#fullscreen-preview').addEventListener('click', async event => {
    const button = event.currentTarget;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      button.setAttribute('aria-label', 'Enter fullscreen');
      button.title = 'Enter fullscreen';
    } else {
      await previewShell.requestFullscreen();
      button.setAttribute('aria-label', 'Exit fullscreen');
      button.title = 'Exit fullscreen';
    }
  });
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) {
      const button = document.querySelector('#fullscreen-preview');
      button.setAttribute('aria-label', 'Enter fullscreen');
      button.title = 'Enter fullscreen';
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      event.preventDefault();
      searchInput.focus();
    }
  });

  function focusHashTarget() {
    if (!location.hash.startsWith('#project-')) return;
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target) return;
    target.scrollIntoView({ block: 'center' });
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', focusHashTarget);
  if (location.hash.startsWith('#project-')) requestAnimationFrame(focusHashTarget);
})();
