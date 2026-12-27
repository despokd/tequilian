const PORTFOLIO_URL = 'https://kdomaratius.de';

/** The link collection moved here */
export const LINKS_URL = PORTFOLIO_URL + '/links';

/** @param {import('./lang.js').Lang} lang */
export const aboutUrl = (lang) => (lang === 'en' ? PORTFOLIO_URL + '/en' : PORTFOLIO_URL);
