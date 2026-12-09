<script lang="ts">
	import { Check, Copy, Download } from '@lucide/svelte';

	import Button from '#lib/ui/button/button.svelte';

	import { exporter } from './export.svelte.js';
</script>

<div class="flex gap-2">
	<Button
		icon={exporter.copied ? Check : Copy}
		label={exporter.copied ? 'Copied' : 'Copy'}
		onclick={exporter.copy}
	/>
	<Button icon={Download} label="Download" onclick={exporter.download} />
</div>
<p class="sr-only" aria-live="polite">
	{exporter.copied ? 'Copied to the clipboard' : ''}
</p>
