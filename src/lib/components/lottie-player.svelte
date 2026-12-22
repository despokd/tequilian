<script>
	import { onMount } from 'svelte';

	let {
		src,
		height = undefined,
		width = undefined,
		background = 'transparent',
		speed = '1',
		autoplay = true,
		loop = false,
		renderer = 'svg'
	} = $props();

	// The web component touches `window`, so register it in the browser only
	let ready = $state(false);
	onMount(async () => {
		await import('@lottiefiles/lottie-player');
		ready = true;
	});
</script>

{#if src && ready}
	<lottie-player {src} {background} {autoplay} {loop} {renderer} {height} {width} {speed}
	></lottie-player>
{/if}
