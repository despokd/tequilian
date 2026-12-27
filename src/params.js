import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
	/** German has no prefix, every other language does */
	lang: (param) => (param === 'en' ? param : undefined)
});
