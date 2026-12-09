<script lang="ts">
	import { Plus } from '@lucide/svelte';

	import type { Lane as TLane } from '#lib/types.js';
	import project from '#lib/stores/project.svelte.js';

	import Button from '#lib/ui/button/button.svelte';
	import Dialog from '#lib/ui/display/dialog.svelte';

	import LaneCreator from './LaneCreator.svelte';
	import Lane from './Lane.svelte';

	let showCreator = $state(false);

	const handleCreate = (lane: Omit<TLane, 'id'>) => {
		project.lanes.create(lane);
		showCreator = false;
	};
</script>

<ul class="flex flex-col gap-4">
	{#each project.lanes.lanes as lane (lane.id)}
		<li><Lane {lane} /></li>
	{/each}
</ul>

<Button
	class="mt-4"
	label="Add Lane"
	icon={Plus}
	onclick={() => (showCreator = true)}
/>

<Dialog
	class="max-w-3xl"
	showModal={showCreator}
	onClose={() => (showCreator = false)}
>
	<LaneCreator
		onCreate={handleCreate}
		onCancel={() => (showCreator = false)}
	/>
</Dialog>
