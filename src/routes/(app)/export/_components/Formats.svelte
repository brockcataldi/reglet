<script lang="ts">
	import { FORMATS } from '#lib/domain/export/formats.js';

	import RadioCard from '#lib/ui/form/radio-card.svelte';

	import { exporter } from './export.svelte.js';

	let { labelledby }: { labelledby: string } = $props();
</script>

<div
	class="flex flex-col gap-2"
	role="radiogroup"
	aria-labelledby={labelledby}
>
	{#each FORMATS as format (format.value)}
		<RadioCard
			name="export-format"
			value={format.value}
			bind:group={exporter.format}
		>
			<span class="text-lg font-semibold">{format.name}</span>
		</RadioCard>
	{/each}
</div>
