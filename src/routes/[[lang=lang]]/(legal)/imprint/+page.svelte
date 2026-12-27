<script>
	import { _ } from '#lib/i18n.js';
	import Meta from '#lib/components/Meta.svelte';
	import LegalText from '#lib/components/legal-text.svelte';

	let { data } = $props();
</script>

<Meta title={$_('imprint.title')} />

<LegalText text={data.text} />
