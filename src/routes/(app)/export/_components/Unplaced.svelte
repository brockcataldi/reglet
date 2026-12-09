<script lang="ts">
	import { exporter } from './export.svelte.js';
</script>

{#if exporter.unplaced.length > 0}
	<p class="text-sm text-neutral-600">
		Not placed anywhere, so left out:
		{#each exporter.unplaced as tag, index (tag.id)}
			<!-- eslint-disable svelte/no-navigation-without-resolve -- the path is resolved in tagHref; resolve() takes no hash -->
			<a
				class="font-mono underline hover:text-cobalt-500 focus-visible:text-cobalt-500"
				href={exporter.tagHref(tag.id)}
				>{tag.name}<span class="sr-only"> (place in the Tag View)</span></a
			>{index < exporter.unplaced.length - 1 ? ', ' : '.'}
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
		{/each}
	</p>
{/if}
