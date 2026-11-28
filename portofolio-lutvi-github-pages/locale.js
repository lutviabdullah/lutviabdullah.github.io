export const english = document.documentElement.lang === 'en';
export const locale = english ? 'en-US' : 'id-ID';
export const local = (indonesian, translated) => english ? translated : indonesian;

const languageLink = document.querySelector('[data-language-link]');
function updateLanguageLink() {
  const destination = new URL(languageLink.getAttribute('href'), window.location.href);
  destination.hash = window.location.hash;
  languageLink.href = destination.href;
}
window.addEventListener('hashchange', updateLanguageLink);
updateLanguageLink();
