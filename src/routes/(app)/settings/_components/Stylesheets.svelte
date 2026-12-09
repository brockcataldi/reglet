<script lang="ts">
	import project from '#lib/stores/project.svelte.js';

	import Banner from '#lib/ui/display/banner.svelte';
	import Separator from '#lib/ui/display/separator.svelte';
	import TextArea from '#lib/ui/form/text-area.svelte';

	const placeholder = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?...`;

	const count = $derived(project.fonts.stylesheets.length);
</script>

<Separator as="label" for="settings-stylesheets" description="Optional"
	>Stylesheet URLs</Separator
>
<p class="mb-2 text-sm text-neutral-600">
	Paste the link tags or URLs that load your fonts; their families show up
	in every font picker.
</p>
<TextArea
	id="settings-stylesheets"
	bind:value={project.fonts.rawStylesheets}
	{placeholder}
/>

{#if project.fonts.rawStylesheets.trim() !== ''}
	{#if count > 0}
		<Banner scheme="success" class="mt-4">
			Found {count}
			{count === 1 ? 'stylesheet' : 'stylesheets'}
		</Banner>
	{:else}
		<Banner scheme="destructive" class="mt-4">
			Couldn't find any stylesheets
		</Banner>
	{/if}
{/if}
