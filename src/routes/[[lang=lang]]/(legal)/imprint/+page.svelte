<script>
	import { _ } from '#lib/i18n.js';
	import Meta from '#lib/components/Meta.svelte';
	import LegalText from '#lib/components/LegalText.svelte';

	let { data } = $props();
</script>

<Meta title={$_('imprint.title')} themed />

<LegalText title={$_('imprint.title')} text={data.text} />
