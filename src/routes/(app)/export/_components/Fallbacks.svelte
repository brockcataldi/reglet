<script lang="ts">
	import { FALLBACKS, isFallback } from '#lib/domain/export/fallback.js';
	import project from '#lib/stores/project.svelte.js';

	import InlineField, {
		inlineControlClass
	} from '#lib/ui/form/inline-field.svelte';

	import { exporter } from './export.svelte.js';
</script>

<div class="flex flex-col gap-2">
	{#each exporter.families as family, index (family)}
		<InlineField
			for={`export-fallback-${index}`}
			label={family}
			labelClass="w-auto max-w-1/2 truncate"
		>
			<select
				id={`export-fallback-${index}`}
				class={inlineControlClass}
				value={project.fallbackFor(family)}
				onchange={(event) => {
					const value = event.currentTarget.value;
					if (isFallback(value)) project.setFallback(family, value);
				}}
			>
				{#each FALLBACKS as fallback (fallback)}
					<option value={fallback}>{fallback || 'None'}</option>
				{/each}
			</select>
		</InlineField>
	{/each}
</div>
