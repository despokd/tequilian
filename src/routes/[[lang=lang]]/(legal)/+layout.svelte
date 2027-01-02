<script>
	import KdPage from '#lib/layout/KdPage.svelte';

	let { children } = $props();
</script>

<KdPage>
	{@render children()}
</KdPage>
