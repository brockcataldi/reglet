<script lang="ts">
	import project from '#lib/stores/project.svelte.js';

	import IndexedSections from '#lib/ui/display/indexed-sections.svelte';

	import Breakpoints from './_components/Breakpoints.svelte';
	import Lanes from './_components/Lanes.svelte';
	import StartOver from './_components/StartOver.svelte';
	import Stylesheets from './_components/Stylesheets.svelte';
	import Tags from './_components/Tags.svelte';
	import Units from './_components/Units.svelte';

	const sections = $derived(
		[
			{ id: 'breakpoints', title: 'Breakpoints', body: Breakpoints },
			{ id: 'lanes', title: 'Lanes', body: Lanes },
			{ id: 'tags', title: 'Tags', body: Tags },
			{ id: 'units', title: 'Units', body: Units },
			{ id: 'fonts', title: 'Fonts', body: Stylesheets },
			{
				id: 'start-over',
				title: 'Start Over',
				body: StartOver,
				destructive: true
			}
		].filter(
			(section) =>
				section.id !== 'breakpoints' || project.type !== 'static'
		)
	);
</script>

<svelte:head>
	<title>Settings - Reglet</title>
</svelte:head>

<header class="bg-sunburst-500 py-4">
	<div class="mx-auto max-w-260 px-4">
		<h1 class="text-7xl font-bold tracking-tighter">Settings</h1>
	</div>
</header>

<IndexedSections {sections}>
	{#snippet section({ body: Body })}
		<Body />
	{/snippet}
</IndexedSections>
