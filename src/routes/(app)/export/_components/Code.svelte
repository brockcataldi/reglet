<script lang="ts">
	import type { ClassValue } from 'svelte/elements';

	import { exporter } from './export.svelte.js';

	let { class: className }: { class?: ClassValue } = $props();
</script>

<!-- scrolls, so keyboard users need to reach it -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<pre
	class={[
		'overflow-auto border border-black bg-white p-4 text-sm',
		className
	]}
	role="region"
	aria-label={`Exported ${exporter.info.name}`}
	tabindex="0"><code>{exporter.output}</code></pre>
