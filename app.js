const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Ouvrir le menu' : 'Fermer le menu');
  mainNav.classList.toggle('open', !isOpen);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
  });
});

const donationForm = document.querySelector('#donation-form');
const feedback = document.querySelector('#form-feedback');
const donationKinds = {
  argent: 'don financier',
  scolaire: 'fournitures scolaires',
  vetements: 'vêtements / tenues',
};

donationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(donationForm);
  const kind = data.get('don-type');
  if (kind === 'argent') {
    window.open('https://funraise.org/give/Saffiyahfrica-inc/c16b4f19-baf8-482d-8482-6959cbadb74b', '_blank', 'noopener,noreferrer');
    feedback.textContent = 'La page sécurisée de don financier s’ouvre dans un nouvel onglet. Pour toute question, écrivez-nous à info@saffiyahfrica.org.';
    return;
  }
  const subject = `Proposition de don — ${donationKinds[kind]}`;
  const body = [
    `Bonjour Saffiyahfrica,`,
    '',
    `Je souhaite proposer un don de ${donationKinds[kind]}.`,
    `Nom : ${data.get('name')}`,
    `E-mail : ${data.get('email')}`,
    `Détails : ${data.get('message') || 'À préciser ensemble.'}`,
    '',
    'Merci !',
  ].join('\n');
  window.location.href = `mailto:info@saffiyahfrica.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  feedback.textContent = 'Votre application de messagerie va s’ouvrir avec les détails de votre proposition.';
});
