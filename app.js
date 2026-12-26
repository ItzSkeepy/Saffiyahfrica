const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  const menuLanguage = document.documentElement.lang;
  menuToggle.setAttribute('aria-label', menuLanguage === 'fr' ? (isOpen ? 'Ouvrir le menu' : 'Fermer le menu') : (isOpen ? 'Open menu' : 'Close menu'));
  mainNav.classList.toggle('open', !isOpen);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', document.documentElement.lang === 'fr' ? 'Ouvrir le menu' : 'Open menu');
  });
});

const requestedLocale = new URLSearchParams(window.location.search).get('lang');
const preferredLanguages = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
const locale = ['fr', 'en'].includes(requestedLocale)
  ? requestedLocale
  : (preferredLanguages.find((language) => language.toLowerCase().startsWith('fr')) ? 'fr' : 'en');
const setText = (selector, text) => {
  const element = document.querySelector(selector);
  if (element) element.textContent = text;
};
const setHtml = (selector, html) => {
  const element = document.querySelector(selector);
  if (element) element.innerHTML = html;
};
const setFirstText = (selector, text) => {
  const element = document.querySelector(selector);
  const textNode = [...(element?.childNodes || [])].find((node) => node.nodeType === Node.TEXT_NODE);
  if (textNode) textNode.nodeValue = `${text} `;
};
const setLastText = (element, text) => {
  const textNode = [...(element?.childNodes || [])].reverse().find((node) => node.nodeType === Node.TEXT_NODE);
  if (textNode) textNode.nodeValue = ` ${text}`;
};

window.addEventListener('languagechange', () => window.location.reload());

if (locale === 'en') {
  document.documentElement.lang = 'en';
  document.title = 'Saffiyahfrica — Growing together';
  document.querySelector('meta[name="description"]').content = 'Saffiyahfrica supports families and communities through education, health and mentorship.';

  const translations = [
    ['.skip-link', 'Skip to content'],
    ['.brand', 'Saffiyahfrica, home', 'aria'],
    ['#main-nav', 'Main navigation', 'aria'],
    ['.main-nav a[href="#mission"]', 'Our mission'],
    ['.main-nav a[href="#actions"]', 'Our work'],
    ['.main-nav a[href="#galerie"]', 'Gallery'],
    ['.main-nav a[href="#programme"]', 'Program'],
    ['.main-nav a[href="#contact"]', 'Contact'],
    ['.main-nav .nav-donate', 'Donate <span aria-hidden="true">↗</span>'],
    ['.hero-copy > .eyebrow', '<span class="eyebrow-line"></span> A community of possibility'],
    ['.hero h1', 'Together,<br>we make <em>room to grow.</em>'],
    ['.hero-text', 'Standing with families, supporting young people and opening new possibilities — one person, one connection, one step at a time.'],
    ['.hero-actions .button', 'Explore our work <span>↗</span>'],
    ['.hero-actions .text-link', 'Who we are <span>↓</span>'],
    ['.hero-note span:last-child', 'Education · Health · Support'],
    ['.image-caption span:last-child', 'Building connection.<br><b>Making room for everyone.</b>'],
    ['.hero-index', '01 <span>—</span> GROWING TOGETHER'],
    ['#mission .section-kicker > span:first-child', '01 / WHY WE ARE HERE'],
    ['#mission h2', 'Dignity and<br>a future, <em>for all.</em>'],
    ['#mission .mission-copy .lead', 'Saffiyah means “pure.” We chose the name to honor a resilient, courageous woman and the strength of everyone who keeps moving forward.'],
    ['#mission .mission-copy p:not(.lead)', 'Saffiyahfrica Inc. is a nonprofit working alongside underserved communities. We help connect people with essential resources and support immigrants and marginalized families as they build a life where they can thrive.'],
    ['#mission .under-link', 'Let’s connect <span>↗</span>'],
    ['#actions .section-kicker > span:first-child', '02 / WHAT WE DO'],
    ['#actions .actions-heading h2', 'Practical support,<br><em>at every step.</em>'],
    ['#actions .actions-heading > p', 'From learning to health, we help bring people closer to the resources and support they need.'],
    ['#actions .action-card:nth-child(1) .card-meta', 'LEARN & EXPLORE'],
    ['#actions .action-card:nth-child(1) h3', 'Education & technology'],
    ['#actions .action-card:nth-child(1) .card-body p', 'Places to learn, follow curiosity and grow confidence in what you can do.'],
    ['#actions .action-card:nth-child(1) a', 'Learn more'],
    ['#actions .action-card:nth-child(1) a', 'Learn more about education and technology', 'aria'],
    ['#actions .action-card:nth-child(2) .card-meta', 'CARE & WELL-BEING'],
    ['#actions .action-card:nth-child(2) h3', 'Health & well-being'],
    ['#actions .action-card:nth-child(2) .card-body p', 'Helping people and families find accessible health resources.'],
    ['#actions .action-card:nth-child(2) a', 'Learn more'],
    ['#actions .action-card:nth-child(2) a', 'Learn more about health', 'aria'],
    ['#actions .action-card:nth-child(3) .card-meta', 'FIND YOUR WAY'],
    ['#actions .action-card:nth-child(3) h3', 'Mentorship & mutual support'],
    ['#actions .action-card:nth-child(3) .card-body p', 'A person in your corner as you move forward with your goals, everyday needs and next steps.'],
    ['#actions .action-card:nth-child(3) a', 'Learn more'],
    ['#actions .action-card:nth-child(3) a', 'Learn more about mentorship', 'aria'],
    ['#galerie .section-kicker > span:first-child', '03 / IN PICTURES'],
    ['#galerie .gallery-heading h2', 'Life, <em>shared together.</em>'],
    ['#galerie .gallery-heading > p', 'A few moments from our gatherings, learning and community life.'],
    ['#gallery-grid', 'Saffiyahfrica photo gallery', 'aria'],
    ['#programme .section-kicker > span:first-child', '04 / AFTER-SCHOOL PROGRAM'],
    ['.program-photo-label', 'AFTER SCHOOL, ROOM TO GROW'],
    ['.program-eyebrow', 'LEARN · PLAY · GROW'],
    ['#programme h2', 'After school,<br><em>new things begin.</em>'],
    ['.program-copy > p:not(.eyebrow)', 'A chance to unwind, get homework done, try something new and grow alongside others. Visit After School Programs for details about their program.'],
    ['.program-details span:nth-child(1)', 'Homework support'],
    ['.program-details span:nth-child(2)', 'Activities & discovery'],
    ['.program-details span:nth-child(3)', 'A space made for children'],
    ['.program-copy .button', 'Explore After School Programs <span>↗</span>'],
    ['.external-note', 'You’ll be visiting the After School Programs website.'],
    ['#don .section-kicker > span:first-child', '05 / GET INVOLVED'],
    ['#don .donation-intro h2', 'Your support<br><em>makes a difference.</em>'],
    ['#don .donation-intro > p', 'There are several ways to help. Tell us what you have in mind, and we’ll get in touch to plan the next step.'],
    ['.donation-aside span:last-child', 'Every contribution helps<br>keep our work moving.'],
    ['.form-heading span:first-child', 'SUPPORT FORM'],
    ['#donation-form legend', 'What kind of donation would you like to make?'],
    ['.donation-option:nth-child(1) b', 'Financial gift'],
    ['.donation-option:nth-child(1) small', 'Give online'],
    ['.donation-option:nth-child(2) b', 'School supplies'],
    ['.donation-option:nth-child(2) small', 'Notebooks, pencils, backpacks…'],
    ['.donation-option:nth-child(3) b', 'Clothing'],
    ['.donation-option:nth-child(3) small', 'Gently used clothing'],
    ['.form-fields label:nth-child(1)', 'Your name'],
    ['.form-fields label:nth-child(2)', 'Your email address'],
    ['.message-label', 'Anything else to share?'],
    ['.form-submit-row .button', 'Continue <span>↗</span>'],
    ['.form-footnote', 'No commitment until we connect.'],
    ['#contact .section-kicker > span:first-child', '06 / SAY HELLO'],
    ['#contact h2', 'One hello<br><em>is a start.</em>'],
    ['.contact-bottom > span', 'A question, an idea, or interested in joining the team? Write or call us.'],
    ['.contact-donate', 'Offer a donation <span>↑</span>'],
    ['.site-footer > p', 'Growing connections<br>and opening possibilities.'],
    ['.footer-links a[href="#mission"]', 'Mission'],
    ['.footer-links a[href="#actions"]', 'Our work'],
    ['.footer-links a[href="#galerie"]', 'Gallery'],
    ['.footer-links a[href="#programme"]', 'Program'],
    ['.gallery-dialog', 'Gallery photo', 'aria'],
    ['.gallery-close', 'Close photo', 'aria'],
  ];

  translations.forEach(([selector, value, attribute]) => {
    const element = document.querySelector(selector);
    if (!element) return;
    if (attribute === 'aria') element.setAttribute('aria-label', value);
    else if (selector.includes('.card-body a')) setFirstText(selector, value);
    else if (selector === '.form-fields label:nth-child(1)' || selector === '.form-fields label:nth-child(2)' || selector === '.message-label') setLastText(element, value);
    else if (selector === '.site-footer > p' || selector === '.donation-aside span:last-child' || selector === '.image-caption span:last-child' || selector === '.hero-copy > .eyebrow' || selector === '.hero h1' || selector === '.hero-actions .button' || selector === '.hero-actions .text-link' || selector === '.hero-index' || selector === '#mission h2' || selector === '#mission .under-link' || selector === '#actions .actions-heading h2' || selector === '#galerie .gallery-heading h2' || selector === '#programme h2' || selector === '.program-copy .button' || selector === '#don .donation-intro h2' || selector === '.form-submit-row .button' || selector === '#contact h2' || selector === '.contact-donate' || selector === '.main-nav .nav-donate') setHtml(selector, value);
    else setText(selector, value);
  });

  document.querySelectorAll('.card-body a').forEach((link, index) => {
    const aria = ['Learn more about education and technology', 'Learn more about health', 'Learn more about mentorship'][index];
    link.setAttribute('aria-label', aria);
    setFirstText(`#actions .action-card:nth-child(${index + 1}) .card-body a`, 'Learn more');
  });
  document.querySelectorAll('.values-row > div').forEach((item, index) => {
    setLastText(item, ['Listen first', 'Help talents grow', 'Move forward together'][index]);
  });
  document.querySelector('.menu-toggle').setAttribute('aria-label', 'Open menu');
  document.querySelector('.hero-image').alt = 'Community members gathered together';
  document.querySelectorAll('#actions .action-card img')[0].alt = 'A young person explores a technology project';
  document.querySelectorAll('#actions .action-card img')[1].alt = 'Neighbors and families at a community gathering';
  document.querySelectorAll('#actions .action-card img')[2].alt = 'Volunteers talking with local residents';
  document.querySelector('#programme .program-photo img').alt = 'A young person learning about robotics and electronics';
  document.querySelectorAll('.form-fields label').forEach((label, index) => {
    const textNode = [...label.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
    if (textNode) textNode.nodeValue = index === 0 ? 'Your name ' : 'Your email address ';
  });
  const messageLabel = document.querySelector('.message-label');
  const messageText = [...messageLabel.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
  if (messageText) messageText.nodeValue = 'Anything else to share? ';
  document.querySelector('[name="name"]').placeholder = 'First and last name';
  document.querySelector('[name="email"]').placeholder = 'you@example.com';
  document.querySelector('[name="message"]').placeholder = 'Quantity, size, a question… (optional)';
}

const galleryGrid = document.querySelector('#gallery-grid');
const galleryDialog = document.querySelector('#gallery-dialog');
const galleryDialogImage = document.querySelector('#gallery-dialog-image');
const galleryDialogCaption = document.querySelector('#gallery-dialog-caption');
const galleryLocale = {
  fr: { alt: (number) => `Photo de la communauté Saffiyahfrica, ${number}`, caption: (number) => `Saffiyahfrica · ${String(number).padStart(2, '0')}` },
  en: { alt: (number) => `Saffiyahfrica community photo, ${number}`, caption: (number) => `Saffiyahfrica · ${String(number).padStart(2, '0')}` },
}[locale];

fetch('public/images/gallery/gallery-list.json')
  .then((response) => response.json())
  .then((photos) => {
    photos.forEach((photo, index) => {
      const number = index + 1;
      const button = document.createElement('button');
      button.className = 'gallery-item';
      button.type = 'button';
      button.setAttribute('aria-label', `${galleryLocale.alt(number)} — ${locale === 'fr' ? 'agrandir' : 'view larger'}`);
      const image = document.createElement('img');
      image.src = photo.src;
      image.alt = galleryLocale.alt(number);
      image.loading = 'lazy';
      const count = document.createElement('span');
      count.className = 'gallery-count';
      count.textContent = String(number).padStart(2, '0');
      button.append(image, count);
      button.addEventListener('click', () => {
        galleryDialogImage.src = photo.src;
        galleryDialogImage.alt = image.alt;
        galleryDialogCaption.textContent = galleryLocale.caption(number);
        galleryDialog.showModal();
      });
      galleryGrid.append(button);
    });
  })
  .catch(() => {
    galleryGrid.textContent = locale === 'fr' ? 'La galerie sera bientôt disponible.' : 'The gallery will be available soon.';
  });

const donationForm = document.querySelector('#donation-form');
const feedback = document.querySelector('#form-feedback');
const donationKinds = {
  fr: { argent: 'don financier', scolaire: 'fournitures scolaires', vetements: 'vêtements / tenues' },
  en: { argent: 'financial gift', scolaire: 'school supplies', vetements: 'clothing' },
}[locale];

donationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(donationForm);
  const kind = data.get('don-type');
  if (kind === 'argent') {
    window.open('https://funraise.org/give/Saffiyahfrica-inc/c16b4f19-baf8-482d-8482-6959cbadb74b', '_blank', 'noopener,noreferrer');
    feedback.textContent = locale === 'fr'
      ? 'La page sécurisée de don financier s’ouvre dans un nouvel onglet. Pour toute question, écrivez-nous à info@saffiyahfrica.org.'
      : 'The secure giving page is opening in a new tab. For questions, email info@saffiyahfrica.org.';
    return;
  }
  const subject = locale === 'fr' ? `Proposition de don — ${donationKinds[kind]}` : `Donation offer — ${donationKinds[kind]}`;
  const body = locale === 'fr'
    ? [`Bonjour Saffiyahfrica,`, '', `Je souhaite proposer un don de ${donationKinds[kind]}.`, `Nom : ${data.get('name')}`, `E-mail : ${data.get('email')}`, `Détails : ${data.get('message') || 'À préciser ensemble.'}`, '', 'Merci !'].join('\n')
    : [`Hello Saffiyahfrica,`, '', `I would like to offer a donation of ${donationKinds[kind]}.`, `Name: ${data.get('name')}`, `Email: ${data.get('email')}`, `Details: ${data.get('message') || 'To discuss together.'}`, '', 'Thank you!'].join('\n');
  window.location.href = `mailto:info@saffiyahfrica.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  feedback.textContent = locale === 'fr'
    ? 'Votre application de messagerie va s’ouvrir avec les détails de votre proposition.'
    : 'Your email app will open with the details of your offer.';
});
