<script lang="ts">
	import { Plus } from '@lucide/svelte';

	import type { Tag } from '#lib/types.js';
	import project from '#lib/stores/project.svelte.js';

	import Button from '#lib/ui/button/button.svelte';
	import Dialog from '#lib/ui/display/dialog.svelte';

	import TagCreator from './TagCreator.svelte';
	import TagRow from './TagRow.svelte';

	let showCreator = $state(false);
	let announcement = $state('');

	const handleCreate = (created: Tag) => {
		announcement = `Added ${created.name}. Place it from the Specimen View.`;
		showCreator = false;
	};

	const remove = (tag: Tag) => {
		project.tags.delete(tag.id);
		announcement = `Deleted ${tag.name}.`;
		document.getElementById('add-tag')?.focus();
	};
</script>

{#if project.tags.tags.length === 0}
	<p class="text-sm text-neutral-600">No tags yet.</p>
{:else}
	<ul class="grid grid-cols-2 gap-4">
		{#each project.tags.tags as tag (tag.id)}
			<li class="border border-black bg-white p-4">
				<TagRow {tag} onDelete={() => remove(tag)} />
			</li>
		{/each}
	</ul>
{/if}

<Button
	id="add-tag"
	class="mt-4"
	label="Add Tag"
	icon={Plus}
	onclick={() => (showCreator = true)}
/>

<Dialog showModal={showCreator} onClose={() => (showCreator = false)}>
	{#if showCreator}
		<TagCreator
			onCreate={handleCreate}
			onCancel={() => (showCreator = false)}
		/>
	{/if}
</Dialog>

<p class="sr-only" aria-live="polite">{announcement}</p>
