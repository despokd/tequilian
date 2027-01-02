import { dictionary, locale, _ } from 'svelte-i18n';

dictionary.set({
	en: {
		general: {
			title: 'Tequilian',
			description: 'When life gives you a lemon, ask for salt and Tequilian',
			claim: 'When life gives you a lemon, ask for salt and',
			home: 'Home',
			email: 'Email',
			aboutMe: 'About me'
		},
		bar: {
			label: 'Site options',
			design: 'Design',
			language: 'Language',
			more: 'More',
			privacy: 'Privacy',
			newTab: '(opens in a new tab)',
			skip: 'Skip to content'
		},
		theme: {
			label: 'Colour scheme',
			system: 'System',
			dark: 'Dark',
			light: 'Light'
		},
		designs: {
			prism: 'Prism',
			'coming-soon': 'Coming soon',
			fiesta: 'Fiesta',
			lime: 'Lime',
			dark: 'Dark'
		},
		imprint: {
			title: 'Imprint'
		},
		privacy: {
			title: 'Privacy policy'
		}
	},
	de: {
		general: {
			title: 'Tequilian',
			description: 'Wenn dir das Leben eine Zitrone gibt, frag nach Salz und Tequilian',
			claim: 'Wenn dir das Leben eine Zitrone gibt, frag nach Salz und',
			home: 'Start',
			email: 'E-Mail',
			aboutMe: 'Über mich'
		},
		bar: {
			label: 'Website-Optionen',
			design: 'Design',
			language: 'Sprache',
			more: 'Mehr',
			privacy: 'Datenschutz',
			newTab: '(öffnet einen neuen Tab)',
			skip: 'Zum Inhalt springen'
		},
		theme: {
			label: 'Farbschema',
			system: 'System',
			dark: 'Dunkel',
			light: 'Hell'
		},
		designs: {
			prism: 'Prisma',
			'coming-soon': 'Coming soon',
			fiesta: 'Fiesta',
			lime: 'Limette',
			dark: 'Dunkel'
		},
		imprint: {
			title: 'Impressum'
		},
		privacy: {
			title: 'Datenschutzerklärung'
		}
	}
});

export { _, locale };
