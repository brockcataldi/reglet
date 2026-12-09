<script lang="ts">
	import { resolve } from '$app/paths';

	import project from '#lib/stores/project.svelte.js';

	import Actions from './_components/Actions.svelte';
	import Code from './_components/Code.svelte';
	import Fallbacks from './_components/Fallbacks.svelte';
	import Formats from './_components/Formats.svelte';
	import Options from './_components/Options.svelte';
	import Unplaced from './_components/Unplaced.svelte';
	import { exporter } from './_components/export.svelte.js';
</script>

<svelte:head>
	<title>Export - Reglet</title>
</svelte:head>

<header class="bg-sunburst-500 py-4">
	<div class="mx-auto max-w-260 px-4">
		<h1 class="text-7xl font-bold tracking-tighter">Export</h1>
	</div>
</header>

{#if project.tags.tags.length === 0}
	<section class="mx-auto max-w-260 px-4 py-8">
		<h2 class="text-4xl font-bold tracking-tighter">No tags yet</h2>
		<p class="mt-4 text-sm text-neutral-600">
			Add tags in
			<a
				class="font-mono underline hover:text-cobalt-500 focus-visible:text-cobalt-500"
				href={resolve('/(app)/settings')}>Settings</a
			> and place them in the Tag View to export them.
		</p>
	</section>
{:else}
	<!-- options on the left; the code stays beside them while they scroll -->
	<div
		class="mx-auto grid max-w-260 grid-cols-[18rem_minmax(0,1fr)] gap-8 px-4 py-8"
	>
		<div class="flex flex-col gap-8">
			<section aria-labelledby="export-format-title">
				<h2
					id="export-format-title"
					class="mb-3 text-2xl font-bold tracking-tight"
				>
					Format
				</h2>
				<Formats labelledby="export-format-title" />
				<p class="mt-2 text-sm text-neutral-600">
					{exporter.info.description}
				</p>
			</section>

			{#if exporter.format !== 'json'}
				<section aria-labelledby="export-options-title">
					<h2
						id="export-options-title"
						class="mb-3 text-2xl font-bold tracking-tight"
					>
						Options
					</h2>
					<Options />
				</section>
			{/if}

			<section aria-labelledby="export-fallbacks-title">
				<h2
					id="export-fallbacks-title"
					class="mb-3 text-2xl font-bold tracking-tight"
				>
					Fallbacks
				</h2>
				<p class="mb-2 text-sm text-neutral-600">
					The generic family each font falls back to while it loads, or if
					it can't.
				</p>
				<Fallbacks />
			</section>
		</div>

		<section
			aria-labelledby="export-code-title"
			class="sticky top-4 flex max-h-[calc(100dvh-8rem)] flex-col self-start"
		>
			<div class="mb-3 flex items-center justify-between gap-4">
				<h2
					id="export-code-title"
					class="text-2xl font-bold tracking-tight"
				>
					{exporter.info.name}
				</h2>
				<Actions />
			</div>
			<div class="mb-3 empty:hidden"><Unplaced /></div>
			<Code class="min-h-0 flex-1" />
		</section>
	</div>
{/if}
