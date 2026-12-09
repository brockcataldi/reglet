<script lang="ts">
	import { Plus } from '@lucide/svelte';

	import type { Breakpoint } from '#lib/types.js';
	import project from '#lib/stores/project.svelte.js';

	import Button from '#lib/ui/button/button.svelte';
	import Dialog from '#lib/ui/display/dialog.svelte';

	import BreakpointCreator from './BreakpointCreator.svelte';
	import BreakpointRow from './BreakpointRow.svelte';

	let showCreator = $state(false);
	let announcement = $state('');

	const handleCreate = (created: Breakpoint) => {
		announcement = `Added ${created.name} at ${created.width}px.`;
		showCreator = false;
	};

	const remove = (id: string, name: string) => {
		project.removeBreakpoint(id);
		announcement = `Removed ${name} and the tag placements on it.`;
		document.getElementById('add-breakpoint')?.focus();
	};
</script>

<ol class="flex flex-col gap-4">
	{#each project.breakpoints.breakpoints as breakpoint, index (breakpoint.id)}
		<li class="border border-black bg-white p-4">
			<BreakpointRow
				{breakpoint}
				root={index === 0}
				onRemove={() => remove(breakpoint.id, breakpoint.name)}
			/>
		</li>
	{/each}
</ol>

{#if project.type === 'standard'}
	<Button
		id="add-breakpoint"
		class="mt-4"
		label="Add Breakpoint"
		icon={Plus}
		onclick={() => (showCreator = true)}
	/>

	<Dialog showModal={showCreator} onClose={() => (showCreator = false)}>
		{#if showCreator}
			<BreakpointCreator
				onCreate={handleCreate}
				onCancel={() => (showCreator = false)}
			/>
		{/if}
	</Dialog>
{/if}

<p class="sr-only" aria-live="polite">{announcement}</p>
