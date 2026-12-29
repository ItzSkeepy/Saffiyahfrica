const requestedLocale = new URLSearchParams(window.location.search).get('lang');
const preferredLanguages = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
const locale = ['fr', 'en'].includes(requestedLocale)
  ? requestedLocale
  : (preferredLanguages.find((language) => language.toLowerCase().startsWith('fr')) ? 'fr' : 'en');
const isEnglish = locale === 'en';

const icons = {
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
  down: '<path d="M12 4v16m0 0 7-7m-7 7-7-7"/>',
  up: '<path d="M12 20V4m0 0L5 11m7-7 7 7"/>',
  heart: '<path d="M20.8 8.7c0 5.7-8.8 11-8.8 11s-8.8-5.3-8.8-11A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.5Z"/>',
  money: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5c-.7-.8-1.6-1.2-3.1-1.2-1.5 0-2.7.8-2.7 2s1 1.8 2.8 2.1 3 .8 3 2.2-1.2 2.4-3 2.4c-1.3 0-2.6-.5-3.4-1.4M12 5v14"/>',
  book: '<path d="M12 7v14m0-14C10.5 5.5 8 5 4 5v13c4 0 6.5.5 8 2m0-13c1.5-1.5 4-2 8-2v13c-4 0-6.5.5-8 2"/>',
  shirt: '<path d="m8 4 4 2 4-2 5 3-2 5-3-1v9H8v-9l-3 1-2-5 5-3Z"/><path d="m8 4 1 4h6l1-4"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
};
const iconMarkup = (name, extraClasses = '') => `<svg class="ui-icon icon-${name} ${extraClasses}" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.arrow}</svg>`;

const navLabels = isEnglish
  ? { about: 'About', mission: 'Our mission', actions: 'Our work', gallery: 'Gallery', program: 'Program', jobs: 'Jobs', contact: 'Contact', donate: 'Donate' }
  : { about: 'À propos', mission: 'Notre mission', actions: 'Nos actions', gallery: 'Galerie', program: 'Programme', jobs: 'Jobs', contact: 'Contact', donate: 'Faire un don' };
const navItems = [
  ['about', 'about.html'], ['mission', 'mission.html'], ['actions', 'actions.html'], ['gallery', 'galerie.html'],
  ['program', 'programme.html'], ['jobs', 'jobs.html'], ['contact', 'contact.html'], ['donate', 'don.html'],
];
const page = document.body.dataset.page || 'home';
const menuButtonLabel = isEnglish ? 'Open menu' : 'Ouvrir le menu';
document.querySelector('#site-header').innerHTML = `
  <header class="site-header">
    <a class="brand" href="index.html" aria-label="${isEnglish ? 'Saffiyahfrica, home' : 'Saffiyahfrica, accueil'}">
      <span class="brand-mark"><img src="public/images/logo.png" alt=""></span>
      <span class="brand-name">saffiyah<span>frica</span><small>Filling humanities gap</small></span>
    </a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="${menuButtonLabel}"><span></span><span></span></button>
    <nav id="main-nav" class="main-nav" aria-label="${isEnglish ? 'Main navigation' : 'Navigation principale'}">
      ${navItems.map(([key, href]) => `<a class="${key === 'donate' ? 'nav-donate' : ''}" href="${href}"${href === `${page === 'gallery' ? 'galerie' : page === 'program' ? 'programme' : page === 'donate' ? 'don' : page}.html` ? ' aria-current="page"' : ''}>${navLabels[key]}${key === 'donate' ? ` ${iconMarkup('arrow')}` : ''}</a>`).join('')}
    </nav>
  </header>`;
document.querySelector('#site-footer').innerHTML = `
  <footer class="site-footer">
    <a class="brand footer-brand" href="index.html" aria-label="${isEnglish ? 'Saffiyahfrica, home' : 'Saffiyahfrica, accueil'}"><span class="brand-mark"><img src="public/images/logo.png" alt=""></span><span class="brand-name">saffiyah<span>frica</span><small>Filling humanities gap</small></span></a>
    <p>${isEnglish ? 'Growing connections<br>and opening possibilities.' : 'Faire grandir les liens<br>et les possibles.'}</p>
    <div class="footer-links">${navItems.map(([key, href]) => `<a href="${href}">${navLabels[key]}</a>`).join('')}</div>
    <span class="copyright">© 2026 Saffiyahfrica Inc.</span>
  </footer>`;

const pageTitles = {
  home: ['Saffiyahfrica — Growing together', 'Saffiyahfrica — Grandir ensemble'],
  about: ['Saffiyahfrica — About', 'Saffiyahfrica — À propos'],
  mission: ['Saffiyahfrica — Our mission', 'Saffiyahfrica — Notre mission'],
  actions: ['Saffiyahfrica — Our work', 'Saffiyahfrica — Nos actions'],
  gallery: ['Saffiyahfrica — Gallery', 'Saffiyahfrica — Galerie'],
  program: ['Saffiyahfrica — After-school program', 'Saffiyahfrica — Programme périscolaire'],
  jobs: ['Saffiyahfrica — Jobs', 'Saffiyahfrica — Emplois'],
  contact: ['Saffiyahfrica — Contact', 'Saffiyahfrica — Contact'],
  donate: ['Saffiyahfrica — Donate', 'Saffiyahfrica — Faire un don'],
};
const descriptions = {
  home: ['Saffiyahfrica supports families and communities through education, health and mentorship.', 'Saffiyahfrica accompagne les familles et les communautés grâce à l’éducation, à la santé et au mentorat.'],
  about: ['Meet the Saffiyahfrica board of directors and learn about their shared commitment to Bronx families.', 'Découvrez le conseil d’administration de Saffiyahfrica et son engagement auprès des familles du Bronx.'],
  mission: ['Discover the mission and values of Saffiyahfrica Inc.', 'Découvrez la mission et les valeurs de Saffiyahfrica Inc.'],
  actions: ['Explore Saffiyahfrica programs in education, technology, health and mentorship.', 'Découvrez les actions de Saffiyahfrica en éducation, technologie, santé et mentorat.'],
  gallery: ['Moments from the life and work of Saffiyahfrica.', 'Quelques instants de la vie et des actions de Saffiyahfrica.'],
  program: ['Learn about the after-school program and the resources offered by After School Programs.', 'Découvrez le programme périscolaire et les ressources proposées par After School Programs.'],
  jobs: ['Explore current job opportunities shared by Saffiyahfrica on Indeed.', 'Découvrez les offres d’emploi partagées par Saffiyahfrica sur Indeed.'],
  contact: ['Contact Saffiyahfrica by phone or email.', 'Contactez Saffiyahfrica par téléphone ou par e-mail.'],
  donate: ['Support Saffiyahfrica with a financial gift, school supplies or clothing.', 'Soutenez Saffiyahfrica par un don financier, des fournitures scolaires ou des vêtements.'],
};
document.documentElement.lang = locale;
document.title = pageTitles[page]?.[isEnglish ? 0 : 1] || pageTitles.home[isEnglish ? 0 : 1];
document.querySelector('meta[name="description"]').content = descriptions[page]?.[isEnglish ? 0 : 1] || descriptions.home[isEnglish ? 0 : 1];

if (isEnglish) {
  document.querySelectorAll('[data-en]').forEach((element) => { element.innerHTML = element.dataset.en; });
  document.querySelectorAll('[data-en-placeholder]').forEach((element) => { element.placeholder = element.dataset.enPlaceholder; });
  document.querySelectorAll('[data-en-alt]').forEach((element) => { element.alt = element.dataset.enAlt; });
  document.querySelectorAll('[data-en-aria]').forEach((element) => { element.setAttribute('aria-label', element.dataset.enAria); });
}
document.querySelectorAll('[data-icon]').forEach((element) => {
  element.outerHTML = iconMarkup(element.dataset.icon, [...element.classList].join(' '));
});

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isEnglish ? (isOpen ? 'Open menu' : 'Close menu') : (isOpen ? 'Ouvrir le menu' : 'Fermer le menu'));
  mainNav.classList.toggle('open', !isOpen);
});
mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', menuButtonLabel);
}));
window.addEventListener('languagechange', () => window.location.reload());

const galleryGrid = document.querySelector('#gallery-grid');
if (galleryGrid) {
  const galleryDialog = document.querySelector('#gallery-dialog');
  const galleryDialogImage = document.querySelector('#gallery-dialog-image');
  const galleryDialogCaption = document.querySelector('#gallery-dialog-caption');
  fetch('public/images/gallery/gallery-list.json')
    .then((response) => response.json())
    .then((photos) => {
      photos.forEach((photo, index) => {
        const number = index + 1;
        const alt = isEnglish ? `Saffiyahfrica community photo, ${number}` : `Photo de la communauté Saffiyahfrica, ${number}`;
        const button = document.createElement('button');
        button.className = 'gallery-item';
        button.type = 'button';
        button.setAttribute('aria-label', `${alt} — ${isEnglish ? 'view larger' : 'agrandir'}`);
        const image = document.createElement('img');
        image.src = photo.src;
        image.alt = alt;
        image.loading = 'lazy';
        const count = document.createElement('span');
        count.className = 'gallery-count';
        count.textContent = String(number).padStart(2, '0');
        button.append(image, count);
        button.addEventListener('click', () => {
          galleryDialogImage.src = photo.src;
          galleryDialogImage.alt = alt;
          galleryDialogCaption.textContent = `Saffiyahfrica · ${String(number).padStart(2, '0')}`;
          galleryDialog.showModal();
        });
        galleryGrid.append(button);
      });
    })
    .catch(() => { galleryGrid.textContent = isEnglish ? 'The gallery is not available right now.' : 'La galerie est momentanément indisponible.'; });
}

const donationForm = document.querySelector('#donation-form');
if (donationForm) {
  const feedback = document.querySelector('#form-feedback');
  const donationKinds = isEnglish
    ? { argent: 'financial gift', scolaire: 'school supplies', vetements: 'clothing' }
    : { argent: 'don financier', scolaire: 'fournitures scolaires', vetements: 'vêtements / tenues' };
  donationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(donationForm);
    const kind = data.get('don-type');
    if (kind === 'argent') {
      window.open('https://funraise.org/give/Saffiyahfrica-inc/c16b4f19-baf8-482d-8482-6959cbadb74b', '_blank', 'noopener,noreferrer');
      feedback.textContent = isEnglish
        ? 'The secure giving page is opening in a new tab. For questions, email info@saffiyahfrica.org.'
        : 'La page sécurisée de don s’ouvre dans un nouvel onglet. Pour toute question, écrivez-nous à info@saffiyahfrica.org.';
      return;
    }
    const subject = isEnglish ? `Donation offer — ${donationKinds[kind]}` : `Proposition de don — ${donationKinds[kind]}`;
    const body = isEnglish
      ? [`Hello Saffiyahfrica,`, '', `I would like to offer a donation of ${donationKinds[kind]}.`, `Name: ${data.get('name')}`, `Email: ${data.get('email')}`, `Details: ${data.get('message') || 'To discuss together.'}`, '', 'Thank you!'].join('\n')
      : [`Bonjour Saffiyahfrica,`, '', `Je souhaite proposer un don de ${donationKinds[kind]}.`, `Nom : ${data.get('name')}`, `E-mail : ${data.get('email')}`, `Détails : ${data.get('message') || 'À préciser ensemble.'}`, '', 'Merci !'].join('\n');
    window.location.href = `mailto:info@saffiyahfrica.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    feedback.textContent = isEnglish
      ? 'Your email app will open with the details of your offer.'
      : 'Votre application de messagerie va s’ouvrir avec les détails de votre proposition.';
  });
}
